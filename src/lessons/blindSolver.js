// Solves the corners or the edges like somebody with a blindfold: one letter after the
// other, always with the same algorithm (by Stefan Pochmann).
import { CORNER_SWAP, SWAP_RIGHT_CORNERS } from "./algorithms.js";
import { LETTER_SETS } from "./blindLetters.js";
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

// letters: what the learner wrote. Without them, it finds them itself.
const makeSolver = (kind) => (cube, _lastStage, letters) => {
  const { stage, turns } = BLIND_WAYS[kind];
  const { readLettersInView, findLetters, isOfStart, isNewLoop, swapWith } =
    LETTER_SETS[kind];
  const view = viewStickers(cube);
  const hold = findHold(view);
  let state = readLettersInView(turnStickers(view, hold));
  const parts = (letters ?? findLetters(state))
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
  return hold && parts.length > 0
    ? [
        {
          stage,
          note: { id: "holdForLetters", pieces: ["U", "F"] },
          moves: hold,
        },
        ...parts,
      ]
    : parts;
};

export const solveBlind = makeSolver("corners");
export const solveBlindEdges = makeSolver("edges");
