// Solves a 4x4 with a blindfold: one letter after the other, like M2. First the centres,
// then the half edges, and at last the corners. Each of them can also be alone.
import {
  BIG_CORNER_REPAIR,
  BIG_HALF_REPAIR,
  CORNER_SWAP,
} from "./algorithms.js";
import { big } from "./bigCube.js";
import {
  BLIND_WAYS,
  getMovesOfLetters,
  isOdd,
  solveKind,
} from "./blindSolver.js";
import { join } from "./solverTools.js";

const { PLACES, invertAlgorithm, readColours, turnColours } = big;

const SOLVED = PLACES.map(({ face }) => face).join("");

// The places of each kind of piece, by how many stickers it has.
const getPlaces = (numStickers) =>
  PLACES.filter(({ piece }) => piece.length === numStickers);
const CENTRES = getPlaces(1);
const HALVES = getPlaces(2);
const CORNERS = getPlaces(3);

const areSame = (places, colours, wanted) =>
  places.every(({ index }) => colours[index] === wanted[index]);

const getMoves = (parts) => join(...parts.map(({ moves }) => moves));

const turnBy = (colours, parts) =>
  parts.length > 0 ? turnColours(colours, getMoves(parts)) : colours;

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
      current = turnColours(current, moves[made]);
    }
  }
  return rest;
};

// solve(colours, startColours, letters) gives the parts from a place between two letters,
// which isBetweenLetters(colours, startColours) knows.
//
// letters: what the learner wrote. startCube and movesMade: how the learner got here. A
// learner can also have chosen another letter than the solver. After a wrong turn, the
// letters do not fit any more, so the way back comes first.
const makeSolver =
  (stage, solve, isBetweenLetters) =>
  (cube, _lastStage, letters, startCube, movesMade = []) => {
    const colours = readColours(cube);
    if (letters || !startCube) return solve(colours, colours, letters);
    const startColours = readColours(startCube);
    const parts = solve(startColours, startColours);
    for (let numRight = movesMade.length; numRight >= 0; numRight--) {
      const back = invertAlgorithm(movesMade.slice(numRight).join(" "));
      const before = turnColours(colours, back);
      const rest = findRest(before, startColours, parts);
      const other =
        !rest && isBetweenLetters(before, startColours)
          ? solve(before, startColours)
          : null;
      if (!back && (rest ?? other)) return rest ?? other;
      const onOtherWay = other && findRest(colours, before, other);
      if (onOtherWay) return onOtherWay;
      if ((rest ?? other)?.length > 0) {
        const note = { id: "goBack" };
        return [{ stage, note, moves: back }, ...(rest ?? other)];
      }
    }
    return solve(colours, colours);
  };

// Between two letters, everything else is like at the start. After an odd number of them,
// it is like after one swap.
const makeKind = (kind, others) => {
  const { stage, swap, last } = BLIND_WAYS[kind];
  const isSwapped = (colours, startColours) =>
    areSame(others, colours, turnColours(startColours, swap));
  const isBetweenLetters = (colours, startColours) =>
    areSame(others, colours, startColours) || isSwapped(colours, startColours);

  // Without a last turn, isOddAtEnd says whether something is still to do.
  const solve = (colours, startColours, letters) => {
    const numBefore = isSwapped(colours, startColours) ? 1 : 0;
    const parts = solveKind(kind, { colours }, letters, numBefore);
    const isOddAtEnd = isOdd(parts) !== (numBefore === 1);
    if (isOddAtEnd && last) {
      const note = { id: "lastTurn", pieces: ["U"] };
      parts.push({ stage, note, moves: last });
    }
    return { parts, isOddAtEnd };
  };
  return { stage, isBetweenLetters, solve };
};

const makeKindSolver = ({ stage, solve, isBetweenLetters }) =>
  makeSolver(
    stage,
    // Everything else is solved here.
    (colours, _startColours, letters) => solve(colours, SOLVED, letters).parts,
    (colours) => isBetweenLetters(colours, SOLVED)
  );

const centres = makeKind("centres", [...HALVES, ...CORNERS]);
const halves = makeKind("halves", [...CENTRES, ...CORNERS]);

export const solveBlindCentres = makeKindSolver(centres);
export const solveBlindHalves = makeKindSolver(halves);

const WHOLE_STAGE = "blindBigWhole";

// Two whole edges are exchanged after an odd number of letters for the corners.
const EXCHANGED = turnColours(SOLVED, CORNER_SWAP);

const areEdgesExchanged = (colours) => areSame(HALVES, colours, EXCHANGED);

const HALF_REPAIR = {
  stage: WHOLE_STAGE,
  // The two that it exchanges.
  note: { id: "halfRepair", kind: "halves", letter: "A" },
  moves: BIG_HALF_REPAIR,
};

const CORNER_REPAIR = {
  stage: WHOLE_STAGE,
  note: { id: "cornerRepair", pieces: ["UB", "UL"] },
  moves: BIG_CORNER_REPAIR,
};

// While the corners move, all the rest is done, or two edges are exchanged.
const isAtCorners = (colours, startColours) =>
  !areSame(CORNERS, colours, startColours) &&
  areSame(CENTRES, colours, SOLVED) &&
  (areSame(HALVES, colours, SOLVED) || areEdgesExchanged(colours));

const isAtHalves = (colours, startColours) =>
  areSame(CORNERS, colours, startColours) &&
  (areSame(CENTRES, colours, SOLVED) ||
    areSame(CENTRES, colours, turnColours(SOLVED, BLIND_WAYS.halves.swap)));

const solveCorners = (colours, letters) => {
  const parts = solveKind("corners", { colours }, letters, 0);
  return isOdd(parts) !== areEdgesExchanged(colours)
    ? [...parts, CORNER_REPAIR]
    : parts;
};

const solveWhole = (colours, startColours, letters) => {
  if (!letters && isAtCorners(colours, startColours)) {
    return solveCorners(colours);
  }
  const first = centres.isBetweenLetters(colours, startColours)
    ? centres.solve(colours, startColours, letters?.centres).parts
    : [];
  const afterCentres = turnBy(colours, first);
  // The centres are right now, and the corners still like at the start.
  const others = PLACES.map(({ piece, index, face }) =>
    piece.length === 1 ? face : startColours[index]
  ).join("");
  const { parts, isOddAtEnd } = halves.solve(
    afterCentres,
    others,
    letters?.halves
  );
  if (isOddAtEnd) parts.push(HALF_REPAIR);
  const afterHalves = turnBy(afterCentres, parts);
  return [...first, ...parts, ...solveCorners(afterHalves, letters?.corners)];
};

export const solveBlindBigWhole = makeSolver(
  WHOLE_STAGE,
  solveWhole,
  (colours, startColours) =>
    centres.isBetweenLetters(colours, startColours) ||
    isAtHalves(colours, startColours) ||
    isAtCorners(colours, startColours)
);

// All the moves for { centres, halves, corners }.
export const getMovesOfWholeBig = (letters) =>
  join(
    getMovesOfLetters(letters.centres, "centres"),
    getMovesOfLetters(letters.halves, "halves"),
    isOdd(letters.halves) && BIG_HALF_REPAIR,
    getMovesOfLetters(letters.corners, "corners"),
    isOdd(letters.corners) && BIG_CORNER_REPAIR
  );
