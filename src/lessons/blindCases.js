// Cubes for the exercises with letters. The corner below at the back left is always
// right, as that is how a learner holds a real 2x2.
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import {
  ALL_LETTERS,
  findLetters,
  getCornerLetters,
  isNewLoop,
  isOfStartCorner,
  readLetters,
  swapWith,
} from "./blindLetters.js";
import { BLIND_CORNERS, getLetterMoves } from "./blindSolver.js";
import { getStage } from "./stages.js";

const STILL_CORNER = "HXS";

export const USED_LETTERS = ALL_LETTERS.filter(
  (letter) => !isOfStartCorner(letter) && !STILL_CORNER.includes(letter)
);

const MIXED_LENGTH = 20;
// With more, there is too much to remember.
const MAX_LETTERS = 8;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Every corner only once, so that following them never ends too early.
const pickLetters = (count) => {
  const letters = [];
  while (letters.length < count) {
    const used = letters.flatMap((letter) => [...getCornerLetters(letter)]);
    letters.push(
      pickRandom(USED_LETTERS.filter((letter) => !used.includes(letter)))
    );
  }
  return letters;
};

// For a game without a cube, where the same letter only never comes twice in a row.
const pickAnyLetters = (count) =>
  Array.from({ length: count }).reduce(
    (letters) => [
      ...letters,
      pickRandom(USED_LETTERS.filter((letter) => letter !== letters.at(-1))),
    ],
    []
  );

const countLoops = (state, letters) => {
  let current = state;
  let count = 1;
  letters.forEach((letter, index) => {
    if (index > 0 && isNewLoop(current)) count++;
    current = swapWith(current, letter);
  });
  return count;
};

const { mixers } = getStage(BLIND_CORNERS);

const mix = () =>
  Array.from({ length: MIXED_LENGTH }, () => pickRandom(mixers)).join(" ");

// count: how many letters it takes, all in one loop. Without it the cube is mixed in
// any way, and minLoops is how often a new loop has to begin.
export const makeBlindCase = ({ task, count, minLoops = 1 }) => {
  if (task === "remember") {
    return { setup: "", solution: "", letters: pickAnyLetters(count) };
  }
  if (count) {
    const letters = pickLetters(count);
    const setup = invertAlgorithm(letters.map(getLetterMoves).join(" "));
    return { setup, solution: "", letters };
  }
  for (;;) {
    const setup = mix();
    const state = readLetters(makeCube(setup));
    const letters = findLetters(state);
    if (
      letters.length > 0 &&
      letters.length <= MAX_LETTERS &&
      countLoops(state, letters) >= minLoops
    ) {
      return { setup, solution: "", letters };
    }
  }
};
