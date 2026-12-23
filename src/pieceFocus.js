// Which pieces light up on the cube: those of the part that is being watched, or
// those that a hint is about. The solved ones keep a soft colour. Arrows show the
// next turn while watching, and for a hint if the user asks for it. The cube is seen
// from the side where most happens.
import { useEffect, useState, useSyncExternalStore } from "react";
import { useThreeAppActions } from "./context";
import {
  areInPlace,
  findGroupFocus,
  findPartFocus,
  findSettled,
  getDrawnPieces,
} from "./lessons/focus";
import { findNextMove } from "./lessons/nextMove";
import { getCubeSize, getMovesOfSize, solveFrom } from "./lessons/lessons";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { getStage } from "./lessons/stages";
import { findBestSide, findTurnedSide } from "./lessons/viewSide";
import { hasFocus, subscribeToWatching } from "./watching";

const makeMoves = (cubeSize, cube, algorithm) =>
  getMovesOfSize(cubeSize)
    .parseAlgorithm(algorithm)
    .reduce((turned, move) => move.makeMove(turned), cube);

// The cube at another place in the list of moves.
const getCubeAt = (cubeSize, { cube, position, notations }, target) =>
  makeMoves(
    cubeSize,
    cube,
    target < position
      ? getMovesOfSize(cubeSize).invertAlgorithm(
          notations.slice(target, position).join(" ")
        )
      : notations.slice(position, target).join(" ")
  );

const getShown = ({ focus, shown }) => focus ?? shown;

// Everything about a part: the pieces that light up, those that keep a soft colour,
// and the side to look from. The cubes are before and after it, and at the end.
const describePart = ({ ids, shown, moves, laterMoves, cubes }) => {
  const [cube, endCube, lastCube] = cubes;
  return {
    ids,
    settledIds: findSettled(cube, lastCube, shown, `${moves} ${laterMoves}`),
    side: findBestSide({ moves, ids, cube, endCube }),
  };
};

const findFocusOfGroups = (cubeSize, cube, groups, step) => {
  const cubes = [cube];
  groups.forEach((group) =>
    cubes.push(makeMoves(cubeSize, cubes.at(-1), group))
  );
  const drawn = cubes.map((each) => getDrawnPieces(cubeSize, each));
  const shown = getShown(step);
  const focus = canFocus(step)
    ? findGroupFocus(groups, drawn, shown)
    : groups.map(() => []);

  // Groups about the same pieces are one algorithm, so they are seen from one side.
  return focus.map((ids) => {
    const start = focus.indexOf(ids);
    const end = focus.lastIndexOf(ids) + 1;
    const part = describePart({
      ids,
      shown,
      moves: groups.slice(start, end).join(" "),
      laterMoves: groups.slice(end).join(" "),
      cubes: [drawn[start], drawn[end], drawn.at(-1)],
    });
    return { ...part, side: step.views?.[start] ?? part.side };
  });
};

// Finding the pieces takes a moment on a phone, so do it once for each part.
const focusByPart = new WeakMap();

// The same for the moves of a lesson, which keep their case.
const focusByCase = new WeakMap();

const findFocusOfStep = (cubeSize, playerState, step) => {
  const { shownCase, notations } = playerState;
  const groups = step.moves ?? [notations.join(" ")];
  if (!focusByCase.has(shownCase)) {
    const cube = getCubeAt(cubeSize, playerState, 0);
    focusByCase.set(shownCase, findFocusOfGroups(cubeSize, cube, groups, step));
  }
  return focusByCase.get(shownCase)[getGroupIndex(groups, playerState)];
};

// A big cube takes many moves, so go to the end only once.
const lastCubeByParts = new WeakMap();

const getLastCube = (cubeSize, playerState) => {
  const { solutionParts, notations } = playerState;
  if (!lastCubeByParts.has(solutionParts)) {
    const cube = getCubeAt(cubeSize, playerState, notations.length);
    lastCubeByParts.set(solutionParts, getDrawnPieces(cubeSize, cube));
  }
  return lastCubeByParts.get(solutionParts);
};

const findFocusOfPart = (cubeSize, playerState) => {
  const { solutionParts, notations } = playerState;
  const groups = solutionParts.map(({ moves }) => moves);
  const index = getGroupIndex(groups, playerState);
  const part = solutionParts[index];
  if (!focusByPart.has(part)) {
    const { start, end } = getGroupRange(groups, index, notations);
    const cubes = [start, end].map((position) =>
      getDrawnPieces(cubeSize, getCubeAt(cubeSize, playerState, position))
    );
    focusByPart.set(
      part,
      describePart({
        ids: findPartFocus(part, ...cubes),
        shown: getStage(part.stage).shown,
        moves: part.moves,
        laterMoves: groups.slice(index + 1).join(" "),
        cubes: [...cubes, getLastCube(cubeSize, playerState)],
      })
    );
  }
  return focusByPart.get(part);
};

// Lessons about the cube itself have nothing to solve.
export const canFocus = ({ lesson, focus }) =>
  lesson.level > 0 && focus?.length !== 0;

const findWatchedFocus = (cubeSize, playerState, step) => {
  const { hasSolution, solutionParts, position, total, direction } =
    playerState;
  // At the end everything can be seen again.
  if (!hasSolution || (position === total && direction === 0)) return null;
  if (solutionParts.length > 0) return findFocusOfPart(cubeSize, playerState);
  return step ? findFocusOfStep(cubeSize, playerState, step) : null;
};

// The side to look from when the user makes the moves, or null to leave it.
const findSideOfUser = ({ hasSolution, notations, position, direction }) => {
  if (position === 0 && direction === 0) return "right";
  if (hasSolution) return null;
  return findTurnedSide(notations.slice(0, position + Math.max(0, direction)));
};

// view: what the screen is about, if it shows cases.
// step: only for a lesson, as a solution says itself what its parts are about.
// hint: when the user turns the cube.
// isTimed: the cube is only seen from another side if the user wants that.
export const usePieceFocus = ({
  cubeSize,
  playerState,
  view,
  step,
  hint,
  isTimed = false,
}) => {
  const threeAppActions = useThreeAppActions();
  const isOn = useSyncExternalStore(subscribeToWatching, hasFocus);
  const { shownCase } = playerState;
  // Until the new cube is shown, the player is still about the previous one.
  const watched =
    shownCase === view ? findWatchedFocus(cubeSize, playerState, step) : null;
  const focus = hint ?? (isOn ? watched : null);
  const key = focus?.ids.join();
  const settledKey = focus?.settledIds.join();
  const side =
    (hint ?? watched)?.side ??
    (shownCase === view && !isTimed ? findSideOfUser(playerState) : null);

  useEffect(
    () => threeAppActions.setArrowsEnabled(isOn),
    [threeAppActions, isOn]
  );

  useEffect(() => {
    const [ids, settledIds] = [key, settledKey].map((each) =>
      each ? each.split(",").map(Number) : []
    );
    threeAppActions.setFocus(ids.length > 0 ? { ids, settledIds } : null);
  }, [threeAppActions, key, settledKey, shownCase]);

  useEffect(() => {
    if (side) threeAppActions.setSide(side);
  }, [threeAppActions, side, shownCase]);

  const hintedMove = hint?.nextMove?.notation;
  useEffect(() => {
    threeAppActions.setHintedMove(hintedMove);
  }, [threeAppActions, hintedMove, shownCase]);
};

// The next part of a random cube that has something to solve.
const findNextPart = (step, currentCase, movesMade) => {
  const cubeSize = getCubeSize(step.lesson);
  const { setup, solution, parts } = solveFrom(step, currentCase, movesMade);
  let cube = getMovesOfSize(cubeSize).makeCube(setup);
  let moves = "";
  for (const [index, part] of parts.entries()) {
    const endCube = makeMoves(cubeSize, cube, part.moves);
    const [before, after] = [cube, endCube].map((each) =>
      getDrawnPieces(cubeSize, each)
    );
    moves = `${moves} ${part.moves}`.trim();
    // Holding the cube in another way does not solve anything yet.
    if (/[^xyz'2 ]/.test(part.moves)) {
      const laterMoves = parts
        .slice(index + 1)
        .map((later) => later.moves)
        .join(" ");
      const lastCube = makeMoves(cubeSize, endCube, laterMoves);
      return {
        ...describePart({
          ids: findPartFocus(part, before, after),
          shown: getStage(part.stage).shown,
          moves: part.moves,
          laterMoves,
          cubes: [before, after, getDrawnPieces(cubeSize, lastCube)],
        }),
        moves,
        endCube: after,
        plan: { start: movesMade.length, moves: solution },
      };
    }
    cube = endCube;
  }
  return null;
};

// The pieces of an exercise with a known solution, if they are few enough to look
// at. If not, only what comes next.
const MAX_PIECES = 4;

const findHint = (step, currentCase, movesMade) => {
  if (!step.mixedStage) {
    const cubeSize = getCubeSize(step.lesson);
    const cube = getMovesOfSize(cubeSize).makeCube(currentCase.setup);
    const groups = [currentCase.solution];
    const [focus] = findFocusOfGroups(cubeSize, cube, groups, step);
    if (focus.ids.length <= MAX_PIECES) {
      return { ...focus, plan: { start: 0, moves: currentCase.solution } };
    }
  }
  return findNextPart(step, currentCase, movesMade);
};

const isStillNeeded = (hint, cubeSize, { cube, notations, position }) =>
  !hint.endCube ||
  position === hint.plan.start ||
  (position > hint.plan.start &&
    !areInPlace(
      hint.ids,
      getDrawnPieces(cubeSize, cube),
      hint.endCube,
      notations.slice(hint.plan.start, position).join(" "),
      hint.moves
    ));

// Adds the next move to a hint. If it belongs to a new solution, the pieces do too.
const addNextMove = (hint, step, currentCase, movesMade) => {
  let newPart = null;
  const next = findNextMove(hint.plan, movesMade, () => {
    newPart = findNextPart(step, currentCase, movesMade);
    return newPart?.plan;
  });
  if (!next) return hint;
  const { plan, notation, isBack } = next;
  const isNew = plan !== hint.plan;
  return {
    ...hint,
    ...(isNew && (hint.endCube ? newPart : { plan })),
    nextMove: { notation, isBack, movesMade: movesMade.join(" ") },
  };
};

// What to solve next in an exercise. It stays the same until those pieces are in
// place, as the cube looks mixed up in the middle of an algorithm. The next move
// is only shown when the user asks for it, and until they turn.
export const useHint = ({ isOn, view, step, currentCase, playerState }) => {
  const [hint, setHint] = useState(null);
  const current = hint?.view === view ? hint : null;

  useEffect(() => {
    const { position, direction, notations, shownCase } = playerState;
    if (!isOn || direction !== 0 || shownCase !== view) return;
    const cubeSize = getCubeSize(step.lesson);
    if (current && isStillNeeded(current, cubeSize, playerState)) return;
    // Let the cube be drawn first, as solving a big one takes a moment.
    const timeoutId = setTimeout(() => {
      const next = findHint(step, currentCase, notations.slice(0, position));
      if (next) setHint({ ...next, view });
    }, 20);
    return () => clearTimeout(timeoutId);
  }, [isOn, view, step, currentCase, playerState, current]);

  const { position, direction, notations } = playerState;
  const movesMade = notations.slice(0, position);

  const showNextMove = () => {
    if (direction !== 0) return;
    setTimeout(() => {
      const shown = current ?? findHint(step, currentCase, movesMade);
      if (!shown) return;
      setHint({ ...addNextMove(shown, step, currentCase, movesMade), view });
    }, 20);
  };

  if (!isOn || !current) return { hint: null, showNextMove };
  const { nextMove } = current;
  const isShown =
    direction === 0 && nextMove?.movesMade === movesMade.join(" ");
  return {
    hint: { ...current, nextMove: isShown ? nextMove : null },
    showNextMove,
  };
};
