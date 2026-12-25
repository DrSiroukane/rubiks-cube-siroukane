// Solves a 4x4 or a 5x5 with a blindfold: one letter after the other, like M2, and one kind
// of piece after the other. Each kind can also be alone.
import { BIG_CORNER_REPAIR, BIG_HALF_REPAIR, M2_REPAIR } from "./algorithms.js";
import { big, getCubeOfColours } from "./bigCube.js";
import { getKindsOfWhole } from "./blindLetters.js";
import {
  BLIND_WAYS,
  getMovesOfLetters,
  isOdd,
  solveKind,
} from "./blindSolver.js";
import { join } from "./solverTools.js";
import { viewStickers } from "./stages.js";

const { invertAlgorithm } = big;

const LAST_TURN = { note: { id: "lastTurn", pieces: ["U"] }, moves: "U2" };

// What comes after an odd number of letters. lesson: where it is taught.
const REPAIRS = {
  centres: LAST_TURN,
  edgeCentres: LAST_TURN,
  halves: {
    lesson: "blindBigRepairs",
    // The two that it exchanges.
    note: { id: "halfRepair", kind: "halves", letter: "A" },
    moves: BIG_HALF_REPAIR,
  },
  middleEdges: {
    lesson: "blindBigRepairs",
    note: { id: "turnedMiddle", kind: "middleEdges", letter: "A" },
    moves: M2_REPAIR,
  },
  corners: {
    lesson: "blindBigRepairs",
    note: { id: "cornerRepair", pieces: ["UB", "UL"] },
    moves: BIG_CORNER_REPAIR,
  },
};

const makeRepair = (kind) => ({
  stage: BLIND_WAYS[kind].stage,
  ...REPAIRS[kind],
});

const getMoves = (parts) => join(...parts.map(({ moves }) => moves));

const turnBy = (colours, moves) =>
  moves ? getCubeOfColours(colours).turnColours(colours, moves) : colours;

// A learner makes half a turn in two steps, and can stop between them.
const splitHalfTurn = (move) =>
  move.endsWith("2") ? [move.slice(0, -1), move.slice(0, -1)] : [move];

const joinHalfTurns = (moves) =>
  moves
    .reduce(
      (joined, move) =>
        joined.at(-1) === move && !move.endsWith("'")
          ? [...joined.slice(0, -1), `${move}2`]
          : [...joined, move],
      []
    )
    .join(" ");

// What is left of the way from the start, if the learner is still on it. The last turn of
// one letter and the first of the next can undo each other. Then the cube looks the same
// twice, and the learner is at the later place.
const findRest = (colours, startColours, parts) => {
  let current = startColours;
  let rest = null;
  for (const [index, part] of parts.entries()) {
    const moves = part.moves.split(" ").flatMap(splitHalfTurn);
    for (let made = 0; made < moves.length; made++) {
      if (colours === current) {
        const now = { ...part, moves: joinHalfTurns(moves.slice(made)) };
        rest = [now, ...parts.slice(index + 1)];
      }
      current = turnBy(current, moves[made]);
    }
  }
  // At the end, nothing is left.
  return colours === current ? [] : rest;
};

// One kind after the other. kinds: { name: kind, ... }, where letters have the same names.
// isSwapped: whether the first kind is in the middle of a word.
const solveKinds = (kinds, colours, letters, isSwapped = false) => {
  let current = colours;
  return Object.entries(kinds).flatMap(([name, kind], index) => {
    const numBefore = index === 0 && isSwapped ? 1 : 0;
    const view = { colours: current };
    const parts = solveKind(kind, view, letters?.[name], numBefore);
    const needsRepair = isOdd(parts) !== (numBefore === 1);
    const all = needsRepair ? [...parts, makeRepair(kind)] : parts;
    current = turnBy(current, getMoves(all));
    return all;
  });
};

const dropFirst = (kinds, count) =>
  Object.fromEntries(Object.entries(kinds).slice(count));

// What the cube is like where the letters of each kind begin.
const findBeginnings = (kinds, startColours) => {
  let current = startColours;
  return Object.entries(kinds).map((entry) => {
    const beginning = current;
    const parts = solveKinds(Object.fromEntries([entry]), current);
    current = turnBy(current, getMoves(parts));
    return beginning;
  });
};

// While the letters of one kind are solved, all the others are like where it began. After
// an odd number of them, they are like after one swap.
const findKindNow = (kinds, colours, beginnings) => {
  const { PLACES } = getCubeOfColours(colours);
  // The last one first, as the end of a kind is also where the next one begins.
  for (const [index, kind] of [...Object.values(kinds).entries()].reverse()) {
    const others = PLACES.filter((place) => place.kind !== kind);
    for (const isSwapped of [false, true]) {
      const swap = isSwapped ? BLIND_WAYS[kind].swap : "";
      const expected = turnBy(beginnings[index], swap);
      if (
        others.every((place) => colours[place.index] === expected[place.index])
      ) {
        return { index, isSwapped };
      }
    }
  }
  return null;
};

// letters: what the learner wrote. startCube and movesMade: how the learner got here. A
// learner can also have chosen another letter than the solver. After a wrong turn, the
// letters do not fit any more, so the way back comes first.
const makeSolver =
  (kinds) =>
  (cube, _lastStage, letters, startCube, movesMade = []) => {
    const { colours } = viewStickers(cube);
    if (letters || !startCube) return solveKinds(kinds, colours, letters);

    const startColours = viewStickers(startCube).colours;
    const parts = solveKinds(kinds, startColours);
    const beginnings = findBeginnings(kinds, startColours);
    const solveFrom = (place) => {
      const now = findKindNow(kinds, place, beginnings);
      return (
        now &&
        solveKinds(dropFirst(kinds, now.index), place, null, now.isSwapped)
      );
    };
    for (let numRight = movesMade.length; numRight >= 0; numRight--) {
      const back = invertAlgorithm(movesMade.slice(numRight).join(" "));
      const before = turnBy(colours, back);
      const rest = findRest(before, startColours, parts);
      const other = rest ? null : solveFrom(before);
      if (!back && (rest ?? other)) return rest ?? other;
      const onOtherWay = other && findRest(colours, before, other);
      if (onOtherWay) return onOtherWay;
      if ((rest ?? other)?.length > 0) {
        const [{ stage }] = rest ?? other;
        const note = { id: "goBack" };
        return [{ stage, note, moves: back }, ...(rest ?? other)];
      }
    }
    return solveKinds(kinds, colours);
  };

const makeAloneSolver = (kind) => makeSolver({ [kind]: kind });

export const solveBlindCentres = makeAloneSolver("centres");
export const solveBlindEdgeCentres = makeAloneSolver("edgeCentres");
export const solveBlindHalves = makeAloneSolver("halves");
export const solveBlindMiddleEdges = makeAloneSolver("middleEdges");
export const solveBlindBigWhole = makeSolver(getKindsOfWhole("big"));

const solveHugeWhole = makeSolver(getKindsOfWhole("huge"));

// Here the centre pieces next to a corner are not all the centres.
export const solveBlindHugeWhole = (...args) =>
  solveHugeWhole(...args).map((part) =>
    part.stage === BLIND_WAYS.centres.stage
      ? { ...part, stage: "blindHugeCentres" }
      : part
  );

// All the moves for the letters of a whole cube, which have the names of their kinds.
export const getMovesOfWholeBig = (letters, letterKind = "big") =>
  join(
    ...Object.entries(getKindsOfWhole(letterKind)).flatMap(([name, kind]) => [
      getMovesOfLetters(letters[name], kind),
      // The last turn of the centres belongs to their letters.
      isOdd(letters[name]) && !BLIND_WAYS[kind].last && REPAIRS[kind].moves,
    ])
  );
