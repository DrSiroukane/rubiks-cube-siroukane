// Solves the corners like somebody with a blindfold: one letter after the other, always
// with the same algorithm (by Stefan Pochmann).
import { CORNER_SWAP } from "./algorithms.js";
import {
  START_CORNER,
  findLetters,
  isNewLoop,
  readLetters,
  swapWith,
} from "./blindLetters.js";

// The stage that all the parts belong to.
export const BLIND_CORNERS = "blindCorners";

// Brings the place of each letter to the one that the algorithm swaps with the start.
// These turns never move the start corner.
export const LETTER_TURNS = {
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
export const getLetterGroups = (letter) => {
  const turns = LETTER_TURNS[letter];
  return [turns, CORNER_SWAP, undo(turns)].filter(Boolean);
};

export const getLetterMoves = (letter) => getLetterGroups(letter).join(" ");

const isLetterOfAnother = (letter) => !START_CORNER.includes(letter);

// letters: what the learner wrote. Without them, it finds them itself.
export const solveBlind = (cube, _lastStage, letters) => {
  let state = readLetters(cube);
  return (letters ?? findLetters(state))
    .filter(isLetterOfAnother)
    .map((letter) => {
      const note = {
        id: "blindLetter",
        letter,
        moves: LETTER_TURNS[letter],
        move: undo(LETTER_TURNS[letter]),
        // The start corner is already there, so this one was free to choose.
        isFirst: isNewLoop(state),
      };
      state = swapWith(state, letter);
      return { stage: BLIND_CORNERS, note, moves: getLetterMoves(letter) };
    });
};
