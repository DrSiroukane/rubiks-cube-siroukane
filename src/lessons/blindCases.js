// Cubes for the exercises with letters. On a 2x2, the corner below at the back left is
// always right, as that is how a learner holds a real one.
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import { BLIND_WAYS, getLetterMoves } from "./blindSolver.js";
import { getStage } from "./stages.js";

const STILL_CORNER = "HXS";

export const USED_LETTERS = Object.fromEntries(
  Object.entries(LETTER_SETS).map(([kind, { isOfStart }]) => [
    kind,
    ALL_LETTERS.filter(
      (letter) =>
        !isOfStart(letter) &&
        !(kind === "corners" && STILL_CORNER.includes(letter))
    ),
  ])
);

const MIXED_LENGTH = 20;
// With more, there is too much to remember.
const MAX_LETTERS = { corners: 8, edges: 12 };

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Every corner only once, so that following them never ends too early.
const pickLetters = (kind, count) => {
  const letters = [];
  while (letters.length < count) {
    const used = letters
      .map((letter) => LETTER_SETS[kind].getPieceLetters(letter))
      .join("");
    letters.push(
      pickRandom(USED_LETTERS[kind].filter((letter) => !used.includes(letter)))
    );
  }
  return letters;
};

// For a game without a cube, where the same letter only never comes twice in a row.
const pickAnyLetters = (kind, count) =>
  Array.from({ length: count }).reduce(
    (letters) => [
      ...letters,
      pickRandom(
        USED_LETTERS[kind].filter((letter) => letter !== letters.at(-1))
      ),
    ],
    []
  );

const countLoops = (kind, state, letters) => {
  const { isNewLoop, swapWith } = LETTER_SETS[kind];
  let current = state;
  let count = 1;
  letters.forEach((letter, index) => {
    if (index > 0 && isNewLoop(current)) count++;
    current = swapWith(current, letter);
  });
  return count;
};

const mix = (kind) => {
  const { mixers } = getStage(BLIND_WAYS[kind].stage);
  return Array.from({ length: MIXED_LENGTH }, () => pickRandom(mixers)).join(
    " "
  );
};

// count: how many letters it takes, all in one loop. Without it the cube is mixed in
// any way, and minLoops is how often a new loop has to begin.
export const makeBlindCase = ({ task, count, minLoops = 1, lesson }) => {
  const { letterKind: kind = "corners" } = lesson;
  if (task === "remember") {
    return { setup: "", solution: "", letters: pickAnyLetters(kind, count) };
  }
  if (count) {
    const letters = pickLetters(kind, count);
    const moves = letters.map((letter) => getLetterMoves(letter, kind));
    const setup = invertAlgorithm(moves.join(" "));
    return { setup, solution: "", letters };
  }
  const { readLetters, findLetters } = LETTER_SETS[kind];
  for (;;) {
    const setup = mix(kind);
    const state = readLetters(makeCube(setup));
    const letters = findLetters(state);
    if (
      letters.length > 0 &&
      letters.length <= MAX_LETTERS[kind] &&
      countLoops(kind, state, letters) >= minLoops
    ) {
      return { setup, solution: "", letters };
    }
  }
};
