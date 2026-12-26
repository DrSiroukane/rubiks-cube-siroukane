// The sheets for solving blindfolded: a table with the turns for every letter. They are
// those of the lessons, so that a sheet cannot say something else.
import {
  BIG_CORNER_REPAIR,
  BIG_HALF_REPAIR,
  M2_REPAIR,
  ODD_REPAIR,
} from "../lessons/algorithms.js";
import { USED_LETTERS } from "../lessons/blindCases.js";
import {
  LETTER_SETS,
  getKindsOfWhole,
  isWhole,
} from "../lessons/blindLetters.js";
import { getAllPairs, getPair, getPairGroups } from "../lessons/blindPairs.js";
import { BLIND_WAYS } from "../lessons/blindSolver.js";
import { invertAlgorithm } from "../logic/moves3x3.js";

// levels: whose learners get this sheet first.
// pages: which kinds of pieces are on each page, in the order in which they are solved.
// plan: the words of what to do from the beginning to the end.
// hasStillCorner: one corner shows how to hold the cube, so it is always right.
// repairs: what comes after an odd number of letters.
// pairsOf: here two letters of these pieces are solved at once (3-style). The first page
// explains it, and the other one has all the pairs. Corners and edges are apart, as most
// people learn one of them at a time.
const SHEETS = {
  blindMini: {
    puzzle: "blind2",
    level: 14,
    levels: [13, 14],
    letterKind: "mini",
    hasStillCorner: true,
    pages: [["corners"]],
    plan: ["holdCorner", "follow", "loop", "remember", "solveMini"],
    repairs: {},
  },
  blindWhole: {
    puzzle: "blind3",
    level: 17,
    levels: [15, 16, 17],
    name: "Old Pochmann",
    letterKind: "both",
    pages: [["edges", "corners"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveWhole"],
    repairs: { edges: ODD_REPAIR },
  },
  blindM2: {
    puzzle: "blind3",
    level: 18,
    levels: [18],
    letterKind: "bothM2",
    pages: [["edges", "corners"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveWhole"],
    repairs: { edges: M2_REPAIR },
  },
  blindCornerPairs: {
    puzzle: "blind3",
    level: 19,
    name: "3-style",
    letterKind: "bothM2",
    pairsOf: "corners",
    pages: [[], ["corners"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveCornerPairs"],
    repairs: {},
  },
  blindEdgePairs: {
    puzzle: "blind3",
    level: 20,
    name: "3-style",
    letterKind: "bothM2",
    pairsOf: "edges",
    pages: [[], ["edges"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveEdgePairs"],
    repairs: { edges: M2_REPAIR },
  },
  blindBig: {
    puzzle: "blind4",
    level: 23,
    levels: [21, 22, 23],
    letterKind: "big",
    hasStillCorner: true,
    pages: [["centres"], ["halves", "corners"]],
    plan: ["holdCorner", "follow", "loop", "remember", "solveBig", "count"],
    repairs: { halves: BIG_HALF_REPAIR, corners: BIG_CORNER_REPAIR },
  },
  blindHuge: {
    puzzle: "blind5",
    level: 25,
    levels: [24, 25],
    letterKind: "huge",
    pages: [["centres"], ["edgeCentres", "halves"], ["edges", "corners"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveHuge", "count"],
    repairs: {
      halves: BIG_HALF_REPAIR,
      edges: M2_REPAIR,
      corners: BIG_CORNER_REPAIR,
    },
  },
};

// Short moves need less room, so more of them are next to each other.
const countColumns = (letters) => {
  const longest = Math.max(...letters.map(({ moves }) => moves.length));
  if (longest > 17) return 3;
  return longest > 11 ? 4 : 5;
};

// Each pair of letters that trade their moves, once.
const getTrades = (partners = {}) =>
  Object.entries(partners).filter(([one, other]) => one < other);

const getKind = (name, letterKind) =>
  isWhole(letterKind) ? getKindsOfWhole(letterKind)[name] : name;

// letters: one pair, the same the other way round, and one that has to be prepared. The
// first one is that of a lesson, so its words are there. shown: its three pieces.
const EXAMPLES = {
  corners: {
    letters: ["CG", "GC", "FV"],
    lessonId: "blindPairMeet",
    shown: ["UBL", "UFR", "DFL"],
    // The places G and U are on hidden sides.
    open: { L: 1 },
  },
  edges: {
    letters: ["AJ", "JA", "HJ"],
    lessonId: "blindEdgePairMeet",
    shown: ["DF", "UB", "FR"],
    open: { D: 1 },
  },
};

const makeExamples = (name, letterKind) => {
  const { letters: all, ...picture } = EXAMPLES[name];
  const kind = getKind(name, letterKind);
  const examples = all.map((letters) => {
    const { before, parts } = getPair(letters, kind);
    return { letters, before, parts, groups: getPairGroups(letters, kind) };
  });
  // How the cube looks after each part of the first one.
  const setups = examples[0].groups.map((_, index, groups) =>
    invertAlgorithm(groups.slice(index + 1).join(" "))
  );
  return { examples, pictures: { ...picture, setups } };
};

// Each algorithm once, under the letter that comes first in the alphabet. The other way
// round it is the same, with its parts exchanged.
const makePairs = (kind) =>
  getAllPairs(kind)
    .filter(([one, other]) => one < other)
    .sort()
    .map((letters) => {
      const { before, parts } = getPair(letters, kind);
      return { letters, before, parts };
    });

const makePairSection = (name, { letterKind, repairs }) => {
  const kind = getKind(name, letterKind);
  return {
    name,
    kind,
    start: LETTER_SETS[kind].START_LETTER,
    repair: repairs[name],
    pairs: makePairs(kind),
  };
};

const makeSection = (name, { letterKind, hasStillCorner, repairs }) => {
  const kind = getKind(name, letterKind);
  const { turns, swap, ownMoves = {}, partners, last } = BLIND_WAYS[kind];
  const isUsed = (letter) =>
    !(kind === "corners" && hasStillCorner) ||
    USED_LETTERS.mini.includes(letter);
  const letters = Object.keys(turns)
    .filter(isUsed)
    .map((letter) => ({ letter, moves: turns[letter] }));
  return {
    name,
    kind,
    start: LETTER_SETS[kind].START_LETTER,
    spot: letters.find(({ moves }) => moves === "").letter,
    swap,
    repair: repairs[name] ?? last,
    letters,
    numColumns: countColumns(letters),
    // In parts, as in the lessons.
    own: Object.entries(ownMoves).map(([letter, parts]) => ({ letter, parts })),
    trades: getTrades(partners),
  };
};

export const LETTER_SHEETS = Object.entries(SHEETS).map(([id, one]) => ({
  id,
  ...one,
  ...(one.pairsOf && makeExamples(one.pairsOf, one.letterKind)),
  pages: one.pages.map((names, index) => ({
    id: index,
    sections: names.map((name) =>
      one.pairsOf ? makePairSection(name, one) : makeSection(name, one)
    ),
  })),
}));

// The letters of the moves that somebody may not know from a 3x3. "2R" stands for all the
// inner layers.
export const findRareLetters = ({ pages }) => {
  const used = pages
    .flatMap(({ sections }) => sections)
    .flatMap(
      ({ swap = "", repair = "", letters = [], own = [], pairs = [] }) => [
        ...[swap, repair],
        ...pairs.flatMap(({ before, parts }) => [before, ...parts]),
        ...letters.map(({ moves }) => moves),
        ...own.flatMap(({ parts }) => parts),
      ]
    )
    .join(" ")
    .split(" ")
    .map((move) => (/^2[A-Z]/.test(move) ? "2R" : move.replace(/['2]/g, "")));
  return ["l", "d", "2R", "M", "E"].filter((letter) => used.includes(letter));
};
