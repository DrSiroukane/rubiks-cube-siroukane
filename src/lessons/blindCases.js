// Cubes for the exercises with letters.
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { M2_REPAIR, ODD_REPAIR } from "./algorithms.js";
import { big } from "./bigCube.js";
import {
  ALL_LETTERS,
  LETTER_SETS,
  getFirstKind,
  isWhole,
} from "./blindLetters.js";
import { BLIND_WAYS, getMovesOfLetters, isOdd } from "./blindSolver.js";
import { getStage } from "./stages.js";

const findUsedLetters = (kind, unused = "") =>
  ALL_LETTERS.filter(
    (letter) => !LETTER_SETS[kind].isOfStart(letter) && !unused.includes(letter)
  );

// On a 2x2, the corner below at the back left is always right, as that is how a learner
// holds a real one. A 3x3 has its centres for that.
const STILL_CORNER = "HXS";

export const USED_LETTERS = {
  mini: findUsedLetters("corners", STILL_CORNER),
  corners: findUsedLetters("corners"),
  edges: findUsedLetters("edges"),
  m2: findUsedLetters("m2"),
  halves: findUsedLetters("halves"),
  centres: findUsedLetters("centres"),
};

const MIXED_LENGTH = 20;
// With more, there is too much to remember.
const MAX_LETTERS = { corners: 8, edges: 12, m2: 12, halves: 22, centres: 20 };

const REPAIRS = { edges: ODD_REPAIR, m2: M2_REPAIR };

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

// Every piece only once, so that following them never ends too early.
const pickLetters = (kind, count, used = USED_LETTERS[kind]) => {
  const { getPieceLetters } = LETTER_SETS[kind];
  const letters = [];
  while (letters.length < count) {
    const taken = letters.map(getPieceLetters).join("");
    letters.push(pickRandom(used.filter((letter) => !taken.includes(letter))));
  }
  return letters;
};

// For a game without a cube, where the same letter only never comes twice in a row.
const pickAnyLetters = (used, count) =>
  Array.from({ length: count }).reduce(
    (letters) => [
      ...letters,
      pickRandom(used.filter((letter) => letter !== letters.at(-1))),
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

const mix = (stage) =>
  Array.from({ length: MIXED_LENGTH }, () =>
    pickRandom(getStage(stage).mixers)
  ).join(" ");

const isGoodLength = (kind, { length }) =>
  length > 0 && length <= MAX_LETTERS[kind];

// Both kinds of pieces, and so also both kinds of letters: { edges, corners }.
const makeWholeCase = (edgeKind, count) => {
  if (count) {
    const counts = pickRandom([count].flat());
    const edges = pickLetters(edgeKind, counts.edges);
    const corners = pickLetters("corners", counts.corners);
    const moves = [
      getMovesOfLetters(edges, edgeKind),
      ...(isOdd(edges) ? [REPAIRS[edgeKind]] : []),
      getMovesOfLetters(corners, "corners"),
    ];
    const setup = invertAlgorithm(moves.join(" "));
    return { setup, solution: "", letters: { edges, corners } };
  }
  for (;;) {
    const setup = mix("blindOdd");
    const cube = makeCube(setup);
    const [edges, corners] = [edgeKind, "corners"].map((kind) => {
      const { readLetters, findLetters } = LETTER_SETS[kind];
      return findLetters(readLetters(cube));
    });
    if (isGoodLength(edgeKind, edges) && isGoodLength("corners", corners)) {
      return { setup, solution: "", letters: { edges, corners } };
    }
  }
};

const shuffle = (list) => {
  const rest = [...list];
  return list.map(
    () => rest.splice(Math.floor(Math.random() * rest.length), 1)[0]
  );
};

// The half edges or the centres of a 4x4. All the other pieces are solved.
const makePartsCase = (kind, count, minLoops) => {
  const { SOLVED, START_LETTER, findLetters, isNewLoop } = LETTER_SETS[kind];
  // Without a last turn, something is still wrong after an odd number of letters.
  const canBeOdd = "last" in BLIND_WAYS[kind];
  for (;;) {
    // Every loop after the first one has its first letter twice.
    const moved = count
      ? [START_LETTER, ...pickLetters(kind, count + 1 - minLoops)]
      : ALL_LETTERS;
    const own = shuffle(moved.map((letter) => SOLVED[letter]));
    const state = { ...SOLVED };
    moved.forEach((letter, index) => (state[letter] = own[index]));
    const letters = findLetters(state);
    const isWanted = count
      ? letters.length === count &&
        !isNewLoop(state) &&
        countLoops(kind, state, letters) === minLoops
      : isGoodLength(kind, letters) && (canBeOdd || !isOdd(letters));
    if (isWanted) {
      const moves = getMovesOfLetters(letters, kind);
      return { setup: big.invertAlgorithm(moves), solution: "", letters };
    }
  }
};

// count: how many letters it takes, all in one loop. Without it the cube is mixed in
// any way, and minLoops is how often a new loop has to begin. For a whole cube, count is
// one or more of { edges, corners }.
export const makeBlindCase = ({ task, count, minLoops = 1, lesson }) => {
  const { letterKind = "mini" } = lesson;
  const kind = letterKind === "mini" ? "corners" : getFirstKind(letterKind);
  const used = USED_LETTERS[letterKind] ?? USED_LETTERS[kind];
  if (task === "remember") {
    return { setup: "", solution: "", letters: pickAnyLetters(used, count) };
  }
  // Solved until the learner wants to see the moves for two letters.
  if (task === "find") return { setup: "", solution: "" };
  if (isWhole(letterKind)) return makeWholeCase(kind, count);
  if (["halves", "centres"].includes(kind)) {
    return makePartsCase(kind, count, minLoops);
  }
  if (count) {
    const letters = pickLetters(kind, count, used);
    const setup = invertAlgorithm(getMovesOfLetters(letters, kind));
    return { setup, solution: "", letters };
  }
  const { readLetters, findLetters } = LETTER_SETS[kind];
  // The turns for a 2x2 leave its still corner alone.
  const stage = letterKind === "mini" ? BLIND_WAYS[kind].stage : "blindEdges";
  for (;;) {
    const setup = mix(stage);
    const state = readLetters(makeCube(setup));
    const letters = findLetters(state);
    // With M2, an odd number leaves the middle layer turned over.
    if (
      isGoodLength(kind, letters) &&
      !(kind === "m2" && isOdd(letters)) &&
      countLoops(kind, state, letters) >= minLoops
    ) {
      return { setup, solution: "", letters };
    }
  }
};
