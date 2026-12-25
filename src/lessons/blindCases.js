// Cubes for the exercises with letters.
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { M2_REPAIR, ODD_REPAIR } from "./algorithms.js";
import { big, huge } from "./bigCube.js";
import { getMovesOfWholeBig } from "./blindBigSolver.js";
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
  edgeCentres: findUsedLetters("edgeCentres"),
};

const MIXED_LENGTH = 20;
// With more, there is too much to remember.
const MAX_LETTERS = {
  corners: 8,
  edges: 12,
  m2: 12,
  halves: 22,
  centres: 20,
  edgeCentres: 20,
};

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

// Letters for the half edges or the centres of a big cube.
const pickLettersOfParts = (kind, count, { minLoops = 1, canBeOdd = true }) => {
  const { SOLVED, START_LETTER, findLetters, isNewLoop } = LETTER_SETS[kind];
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
    if (isWanted) return letters;
  }
};

// All the other pieces are solved. Only a 5x5 has centre pieces next to the edges.
const makePartsCase = (kind, count, minLoops) => {
  const { invertAlgorithm: invert } = kind === "edgeCentres" ? huge : big;
  // Without a last turn, something is still wrong after an odd number of letters.
  const canBeOdd = "last" in BLIND_WAYS[kind];
  const letters = pickLettersOfParts(kind, count, { minLoops, canBeOdd });
  const moves = getMovesOfLetters(letters, kind);
  return { setup: invert(moves), solution: "", letters };
};

// On a 4x4 they are like those of a 2x2, where one corner shows how to hold the cube.
const pickMixedCorners = () => {
  const { readLetters, findLetters } = LETTER_SETS.corners;
  for (;;) {
    const letters = findLetters(readLetters(makeCube(mix("blindCorners"))));
    if (isGoodLength("corners", letters)) return letters;
  }
};

const makeWholeBigCase = (count) => {
  const letters = {
    centres: pickLettersOfParts("centres", count?.centres, {}),
    halves: pickLettersOfParts("halves", count?.halves, {}),
    corners: count
      ? pickLetters("corners", count.corners, USED_LETTERS.mini)
      : pickMixedCorners(),
  };
  const setup = big.invertAlgorithm(getMovesOfWholeBig(letters));
  return { setup, solution: "", letters };
};

// The corners and the middle of the edges are like a 3x3.
const makeWholeHugeCase = (count) => {
  const letters = {
    centres: pickLettersOfParts("centres", count?.centres, {}),
    edgeCentres: pickLettersOfParts("edgeCentres", count?.edgeCentres, {}),
    halves: pickLettersOfParts("halves", count?.halves, {}),
    ...makeWholeCase("m2", count).letters,
  };
  const setup = huge.invertAlgorithm(getMovesOfWholeBig(letters, "huge"));
  return { setup, solution: "", letters };
};

// count: how many letters it takes, all in one loop. Without it the cube is mixed in
// any way, and minLoops is how often a new loop has to begin. For a whole 3x3, count is
// one or more of { edges, corners }, for a 4x4 it is { centres, halves, corners }, and for a
// 5x5 it also has edgeCentres and edges.
export const makeBlindCase = ({ task, count, minLoops = 1, lesson }) => {
  const { letterKind = "mini" } = lesson;
  const kind = letterKind === "mini" ? "corners" : getFirstKind(letterKind);
  const used = USED_LETTERS[letterKind] ?? USED_LETTERS[kind];
  if (task === "remember") {
    return { setup: "", solution: "", letters: pickAnyLetters(used, count) };
  }
  // Solved until the learner wants to see the moves for two letters.
  if (task === "find") return { setup: "", solution: "" };
  if (letterKind === "big") return makeWholeBigCase(count);
  if (letterKind === "huge") return makeWholeHugeCase(count);
  if (isWhole(letterKind)) return makeWholeCase(kind, count);
  if (["halves", "centres", "edgeCentres"].includes(kind)) {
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
