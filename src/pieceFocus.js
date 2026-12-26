// Which pieces light up on the cube: those of the part that is being watched, or
// those that a hint is about. The others that matter keep a soft colour, and the rest is
// grey or dim. Arrows show the next turn while watching, and for a hint if the user asks
// for it. The cube is seen from the side where most happens.
import { useEffect, useState, useSyncExternalStore } from "react";
import { useThreeAppActions } from "./context";
import {
  areInPlace,
  findGroupFocus,
  findPartFocus,
  findPartsAt,
  findShown,
  getDrawnPieces,
} from "./lessons/focus";
import { findNextMove } from "./lessons/nextMove";
import {
  BLIND_LEVELS,
  getCubeSize,
  getMovesOfSize,
  solveFrom,
} from "./lessons/lessons";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { getStage, getStagesOf } from "./lessons/stages";
import { findBestSide, findTurnedSide } from "./lessons/viewSide";
import { GO_BACK, SLIP } from "./own/checks";
import { PYRAMID } from "./pyramid/pyramidMoves";
import { getWatching, subscribeToWatching } from "./watching";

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

// Everything about a part: the pieces that light up, those that keep a soft colour,
// and the side to look from. The cubes are before and after it.
const describePart = ({ ids, shown, moves, cubes }) => {
  const [cube, endCube] = cubes;
  return {
    ids,
    shownIds: findShown(cube, shown),
    side: findBestSide({ moves, ids, cube, endCube }),
  };
};

const findFocusOfGroups = (cubeSize, cube, groups, step) => {
  const cubes = [cube];
  groups.forEach((group) =>
    cubes.push(makeMoves(cubeSize, cubes.at(-1), group))
  );
  const drawn = cubes.map((each) => getDrawnPieces(cubeSize, each));
  const findFocus = () => {
    if (!canFocus(step)) return groups.map(() => []);
    if (step.places) {
      const { letterKind } = step.lesson;
      const ids = findPartsAt(drawn[0], letterKind, step.places);
      return Array(groups.length).fill(ids);
    }
    return findGroupFocus(groups, drawn, step.focus ?? step.shown);
  };
  const focus = findFocus();

  // Groups about the same pieces are one algorithm, so they are seen from one side.
  return focus.map((ids) => {
    const start = focus.indexOf(ids);
    const end = focus.lastIndexOf(ids) + 1;
    const part = describePart({
      ids,
      shown: step.shown,
      moves: groups.slice(start, end).join(" "),
      cubes: [drawn[start], drawn[end]],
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
        cubes,
      })
    );
  }
  return focusByPart.get(part);
};

// Lessons about the cube itself have nothing to solve.
export const canFocus = ({ lesson, focus }) =>
  lesson.level > 0 && focus?.length !== 0;

const isWayBack = (playerState) => {
  const { solutionParts } = playerState;
  const groups = solutionParts.map(({ moves }) => moves);
  const { note } = solutionParts[getGroupIndex(groups, playerState)];
  return [SLIP, GO_BACK].includes(note.id);
};

const findWatchedFocus = (cubeSize, playerState, step) => {
  const { hasSolution, solutionParts, position, total, direction } =
    playerState;
  // At the end everything can be seen again.
  if (!hasSolution || (position === total && direction === 0)) return null;
  if (solutionParts.length > 0) {
    const focus = findFocusOfPart(cubeSize, playerState);
    // On the way back after a slip, no pieces are more important than others.
    return isWayBack(playerState) ? { ...focus, ids: [], shownIds: [] } : focus;
  }
  return step ? findFocusOfStep(cubeSize, playerState, step) : null;
};

// These lessons are about the pieces themselves, and say which ones are grey.
const LEVELS_ABOUT_PIECES = [0, ...BLIND_LEVELS];
const isAboutPieces = (step) =>
  LEVELS_ABOUT_PIECES.includes(step?.lesson.level);

// The side to look from when the user makes the moves, or null to leave it.
const findSideOfUser = (playerState, startSide) => {
  const { hasSolution, notations, position, direction } = playerState;
  if (position === 0 && direction === 0) return startSide;
  if (hasSolution) return null;
  return findTurnedSide(notations.slice(0, position + Math.max(0, direction)));
};

// view: what the screen is about, if it shows cases.
// step: only for a lesson, as a solution says itself what its parts are about.
// hint: when the user turns the cube.
// startSide: where to look from before the first move of the user.
// isPlain: nothing stands out, as the user compares all the colours.
// isSolving: a whole cube, which looks like a real one, so nothing on it is grey.
// isTimed: the cube is only seen from another side if the user wants that.
export const usePieceFocus = ({
  cubeSize,
  playerState,
  view,
  step,
  hint,
  startSide = "right",
  isPlain = false,
  isSolving = false,
  isTimed = false,
}) => {
  const threeAppActions = useThreeAppActions();
  const { light, hasDimColours } = useSyncExternalStore(
    subscribeToWatching,
    getWatching
  );
  const isLit = (kind) => !isPlain && ["all", kind].includes(light);
  const { shownCase } = playerState;
  // Until the new cube is shown, the player is still about the previous one.
  const watched =
    shownCase === view ? findWatchedFocus(cubeSize, playerState, step) : null;
  const focus = hint ?? (isLit("pieces") ? watched : null);
  const key = focus?.ids.join();
  const shownKey = focus?.shownIds.join();
  const usualSide =
    (hint ?? watched)?.side ??
    (shownCase === view && !isTimed
      ? findSideOfUser(playerState, startSide)
      : null);
  const side = isPlain ? startSide : usualSide;

  const areArrowsOn = isLit("arrows");
  useEffect(
    () => threeAppActions.setArrowsEnabled(areArrowsOn),
    [threeAppActions, areArrowsOn]
  );

  const isDim = isSolving || (hasDimColours && !isAboutPieces(step));
  useEffect(
    () => threeAppActions.setDimColours(isDim),
    [threeAppActions, isDim]
  );

  useEffect(() => {
    const [ids, shownIds] = [key, shownKey].map((each) =>
      each ? each.split(",").map(Number) : []
    );
    threeAppActions.setFocus(ids.length > 0 ? { ids, shownIds } : null);
  }, [threeAppActions, key, shownKey, shownCase]);

  const isUsersTurn = !watched;
  useEffect(() => {
    if (side) threeAppActions.setSide(side, { isUsersTurn });
  }, [threeAppActions, side, shownCase, isUsersTurn]);

  const hintKey = hint?.ids.join();
  const hintSide = hint?.side ?? "right";
  useEffect(() => {
    if (!hintKey) return;
    threeAppActions.keepInSight(hintKey.split(",").map(Number), hintSide);
  }, [threeAppActions, hintKey, hintSide]);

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
  for (const part of parts) {
    const endCube = makeMoves(cubeSize, cube, part.moves);
    const [before, after] = [cube, endCube].map((each) =>
      getDrawnPieces(cubeSize, each)
    );
    moves = `${moves} ${part.moves}`.trim();
    // Holding the cube in another way does not solve anything yet.
    if (/[^xyz'2 ]/.test(part.moves)) {
      return {
        ...describePart({
          ids: findPartFocus(part, before, after),
          shown: getStage(part.stage).shown,
          moves: part.moves,
          cubes: [before, after],
        }),
        stage: part.stage,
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

const isBefore = (stageId, otherId) => {
  const ids = getStagesOf([stageId, otherId])?.map(({ id }) => id) ?? [];
  return ids.indexOf(stageId) < ids.indexOf(otherId);
};

// In the middle of an algorithm, or after a wrong turn, the cube looks as if the
// earlier stages were lost. Do not start again from there, but help with the stage
// that the user is in, from the last moment when that could be seen.
const MAX_MOVES_BACK = 14;
const MAX_SIZE_BACK = 3;

const findPartOfStage = (step, currentCase, movesMade, stageId) => {
  const now = findNextPart(step, currentCase, movesMade);
  if (!now || !stageId || !isBefore(now.stage, stageId)) return now;
  if (getCubeSize(step.lesson) > MAX_SIZE_BACK) return now;
  const first = Math.max(0, movesMade.length - MAX_MOVES_BACK);
  for (let length = movesMade.length - 1; length >= first; length--) {
    const part = findNextPart(step, currentCase, movesMade.slice(0, length));
    if (part && !isBefore(part.stage, stageId)) return part;
  }
  return now;
};

// stageId: the stage of the last hint, if there was one.
const findHint = (step, currentCase, movesMade, stageId = step.mixedStage) => {
  if (!step.mixedStage) {
    const cubeSize = getCubeSize(step.lesson);
    const cube = getMovesOfSize(cubeSize).makeCube(currentCase.setup);
    const groups = [currentCase.solution];
    const [focus] = findFocusOfGroups(cubeSize, cube, groups, step);
    if (focus.ids.length <= MAX_PIECES || step.isMemory) {
      return { ...focus, plan: { start: 0, moves: currentCase.solution } };
    }
  }
  return findPartOfStage(step, currentCase, movesMade, stageId);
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
  const findPlan = () => {
    newPart = findNextPart(step, currentCase, movesMade);
    return newPart?.plan;
  };
  const around = getCubeSize(step.lesson) === PYRAMID ? 3 : 4;
  const next = findNextMove(hint.plan, movesMade, findPlan, around);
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
  // The view in which the user asked for the next move.
  const [askedView, setAskedView] = useState(null);
  const current = hint?.view === view ? hint : null;

  useEffect(() => {
    const { position, direction, notations, shownCase } = playerState;
    if (!isOn || direction !== 0 || shownCase !== view) return;
    const cubeSize = getCubeSize(step.lesson);
    if (current && isStillNeeded(current, cubeSize, playerState)) return;
    // Let the cube be drawn first, as solving a big one takes a moment.
    const timeoutId = setTimeout(() => {
      const next = findHint(
        step,
        currentCase,
        notations.slice(0, position),
        current?.stage
      );
      if (!next) return;
      // The pieces can be right before the algorithm ends. Until then they stay lit,
      // as the last moves still have to be made.
      const hasPieces = next.ids.length > 0 || !current;
      if (hasPieces && isStillNeeded(next, cubeSize, playerState)) {
        setHint({ ...next, view });
      }
    }, 20);
    return () => clearTimeout(timeoutId);
  }, [isOn, view, step, currentCase, playerState, current]);

  // Asked while the cube still turns: the next move comes when it stands still.
  useEffect(() => {
    const { position, direction, notations, shownCase } = playerState;
    if (!isOn || askedView !== view) return;
    if (direction !== 0 || shownCase !== view) return;
    const movesMade = notations.slice(0, position);
    const timeoutId = setTimeout(() => {
      setAskedView(null);
      const shown = current ?? findHint(step, currentCase, movesMade);
      if (!shown) return;
      setHint({ ...addNextMove(shown, step, currentCase, movesMade), view });
    }, 20);
    return () => clearTimeout(timeoutId);
  }, [isOn, askedView, view, step, currentCase, playerState, current]);

  const { position, direction, notations } = playerState;
  const movesMade = notations.slice(0, position);

  const showNextMove = () => setAskedView(view);

  if (!isOn || !current) return { hint: null, showNextMove };
  const { nextMove } = current;
  const isShown =
    direction === 0 && nextMove?.movesMade === movesMade.join(" ");
  return {
    hint: { ...current, nextMove: isShown ? nextMove : null },
    showNextMove,
  };
};
