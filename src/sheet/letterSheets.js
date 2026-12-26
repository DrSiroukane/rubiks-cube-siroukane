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
import { BLIND_WAYS } from "../lessons/blindSolver.js";

// levels: whose learners get this sheet first.
// pages: which kinds of pieces are on each page, in the order in which they are solved.
// plan: the words of what to do from the beginning to the end.
// hasStillCorner: one corner shows how to hold the cube, so it is always right.
// repairs: what comes after an odd number of letters.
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
    levels: [18, 19, 20],
    letterKind: "bothM2",
    pages: [["edges", "corners"]],
    plan: ["holdCentres", "follow", "loop", "remember", "solveWhole"],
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

const makeSection = (name, { letterKind, hasStillCorner, repairs }) => {
  const kind = isWhole(letterKind) ? getKindsOfWhole(letterKind)[name] : name;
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
  pages: one.pages.map((names, index) => ({
    id: index,
    sections: names.map((name) => makeSection(name, one)),
  })),
}));

// The letters of the moves that somebody may not know from a 3x3. "2R" stands for all the
// inner layers.
export const findRareLetters = ({ pages }) => {
  const used = pages
    .flatMap(({ sections }) => sections)
    .flatMap(({ swap, repair = "", letters, own }) => [
      ...[swap, repair],
      ...letters.map(({ moves }) => moves),
      ...own.flatMap(({ parts }) => parts),
    ])
    .join(" ")
    .split(" ")
    .map((move) => (/^2[A-Z]/.test(move) ? "2R" : move.replace(/['2]/g, "")));
  return ["l", "d", "2R", "M", "E"].filter((letter) => used.includes(letter));
};
