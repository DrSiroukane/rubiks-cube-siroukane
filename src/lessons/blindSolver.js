// Solves the corners or the edges like somebody with a blindfold: one letter after the
// other, always with the same algorithm (by Stefan Pochmann).
import { makeCube } from "../logic/moves3x3.js";
import { CORNER_SWAP, ODD_REPAIR, SWAP_RIGHT_CORNERS } from "./algorithms.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import { HOLDS, findTurns, join } from "./solverTools.js";
import { viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

// All the parts of a solution belong to one stage. turns: what brings the place of each
// letter to the one that the algorithm swaps with the start. They never move the start.
export const BLIND_WAYS = {
  corners: {
    stage: "blindCorners",
    swap: CORNER_SWAP,
    turns: {
      B: "R D'",
      C: "F",
      D: "F R'",
      F: "F2",
      G: "D2 R",
      H: "D2",
      I: "F' D",
      J: "F2 D",
      K: "D R",
      L: "D",
      M: "R'",
      N: "R2",
      O: "R",
      P: "",
      Q: "R' F",
      S: "D' R",
      T: "D'",
      U: "F'",
      V: "D' F'",
      W: "D2 F'",
      X: "D F'",
    },
  },
  // The algorithm of Level 2 also swaps two corners on the right side. These turns do
  // not move them either, so it swaps them back with the next letter.
  edges: {
    stage: "blindEdges",
    swap: SWAP_RIGHT_CORNERS,
    turns: {
      A: "l2 D' L2",
      C: "l2 D L2",
      D: "",
      E: "L' d L'",
      F: "d' L",
      G: "L' d' L",
      H: "d L'",
      I: "l D' L2",
      J: "d2 L",
      K: "l D L2",
      L: "L'",
      N: "d L",
      O: "D' l D L2",
      P: "d' L'",
      Q: "l' D L2",
      R: "L",
      S: "l' D' L2",
      T: "d2 L'",
      U: "D' L2",
      V: "D2 L2",
      W: "D L2",
      X: "L2",
    },
  },
};

const undo = (turns) =>
  turns
    .split(" ")
    .filter(Boolean)
    .reverse()
    .map((turn) =>
      turn.endsWith("2") ? turn : turn.endsWith("'") ? turn[0] : `${turn}'`
    )
    .join(" ");

// The turns before the swap, the swap, and the turns back.
export const getLetterGroups = (letter, kind = "corners") => {
  const { turns, swap } = BLIND_WAYS[kind];
  return [turns[letter], swap, undo(turns[letter])].filter(Boolean);
};

export const getLetterMoves = (letter, kind) =>
  getLetterGroups(letter, kind).join(" ");

const ALL_HOLDS = ["", "x", "x'", "x2", "z", "z'"].flatMap((first) =>
  HOLDS.map((hold) => join(first, hold))
);

// The letters need yellow on top and green in front. The learner may have turned the
// whole cube, and turning two layers moves the centres. A 2x2 has none.
const findHold = (view) =>
  view.U
    ? findTurns(view, ALL_HOLDS, (held) => held.U.U === "U" && held.F.F === "F")
    : "";

const getMoves = (parts) => join(...parts.map(({ moves }) => moves));

// letters: what the learner wrote. Without them, it finds them itself.
const solveKind = (kind, view, letters) => {
  const { stage, turns } = BLIND_WAYS[kind];
  const { readLettersInView, findLetters, isOfStart, isNewLoop, swapWith } =
    LETTER_SETS[kind];
  let state = readLettersInView(view);
  return (letters ?? findLetters(state))
    .filter((letter) => !isOfStart(letter))
    .map((letter) => {
      const note = {
        id: "blindLetter",
        kind,
        letter,
        moves: turns[letter],
        move: undo(turns[letter]),
        // The start piece is already there, so this one was free to choose.
        isFirst: isNewLoop(state),
      };
      state = swapWith(state, letter);
      return { stage, note, moves: getLetterMoves(letter, kind) };
    });
};

export const isOdd = (letters) => letters.length % 2 === 1;

// After an odd number of letters for the edges. The corners have an odd number too.
const makeRepair = (count) => ({
  stage: "blindOdd",
  note: { id: "oddLetters", count, pieces: ["UFR", "URB", "UB", "UL"] },
  moves: ODD_REPAIR,
});

// After the repair, two edges are exchanged until all the corners are done. So they do
// not need any letters.
const areEdgesRepaired = (view) => {
  const { readLetters, readLettersInView } = LETTER_SETS.edges;
  const expected = readLetters(makeCube(CORNER_SWAP));
  const state = readLettersInView(view);
  return ALL_LETTERS.every((letter) => state[letter] === expected[letter]);
};

const areSame = (view, other) =>
  Object.entries(view).every(([name, stickers]) =>
    Object.entries(stickers).every(
      ([letter, face]) => other[name][letter] === face
    )
  );

// When the edges are done, nothing on the cube says that they had an odd number. But the
// learner remembers the corners as they were at the start, so the repair comes first.
const findMissingRepair = (view, startView) => {
  if (!startView) return [];
  const parts = solveKind("edges", startView);
  const isNext =
    isOdd(parts) && areSame(view, turnStickers(startView, getMoves(parts)));
  return isNext ? [makeRepair(parts.length)] : [];
};

// First the edges, and then the corners.
const solveWhole = (view, letters, startView) => {
  const edgeParts =
    !letters && areEdgesRepaired(view)
      ? []
      : solveKind("edges", view, letters?.edges);
  if (isOdd(edgeParts)) edgeParts.push(makeRepair(edgeParts.length));
  if (edgeParts.length === 0) {
    edgeParts.push(...findMissingRepair(view, startView));
  }
  const next = turnStickers(view, getMoves(edgeParts));
  return [...edgeParts, ...solveKind("corners", next, letters?.corners)];
};

// startCube: what the learner has remembered, if some turns are made already.
const makeSolver = (solve) => (cube, _lastStage, letters, startCube) => {
  const view = viewStickers(cube);
  const hold = findHold(view);
  const parts = solve(
    turnStickers(view, hold),
    letters,
    startCube && viewStickers(startCube)
  );
  if (!hold || parts.length === 0) return parts;
  const note = { id: "holdForLetters", pieces: ["U", "F"] };
  return [{ stage: parts[0].stage, note, moves: hold }, ...parts];
};

export const solveBlind = makeSolver((view, letters) =>
  solveKind("corners", view, letters)
);
export const solveBlindEdges = makeSolver((view, letters) =>
  solveKind("edges", view, letters)
);
// Here the letters are { edges, corners }.
export const solveBlindWhole = makeSolver(solveWhole);
