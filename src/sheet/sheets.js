// All the cheat sheets. That of the beginner method has stages with instructions. The
// others are lists of cases, with the pictures and the moves of the trainer.
import { TRAINER_GROUPS } from "../trainer/trainerCases.js";
import { SHEET_PAGES } from "./sheetStages.js";

// The lessons on each page, so that no page ends in the middle of one.
const LISTS = [
  {
    id: "lastLayer",
    puzzle: 3,
    level: 2,
    pages: [["fastYellowCross", "yellowFace", "lastCorners", "lastEdges"]],
  },
  {
    id: "lastPieces",
    puzzle: 3,
    level: 3,
    pages: [
      ["lastCorners", "lastEdges", "finishedSide", "onlyCorners"],
      ["countPairs", "firstGs", "lastGs"],
    ],
    // It comes again under its own name.
    without: ["lastCorners/diagonal"],
  },
  {
    id: "wholeTop",
    puzzle: 3,
    level: 4,
    pages: [
      ["yellowFace", "fourMoves", "wideSunes"],
      ["twoCrosses", "fish", "fourForOne", "wAndC", "cornersDone"],
      ["knightMoves", "noCorners", "awkward", "lastDots"],
    ],
  },
  {
    id: "topCorners",
    puzzle: 3,
    level: 10,
    pages: [
      ["cornersTwoSides", "cornersLights", "cornersT", "cornersBowTie"],
      ["cornersOneSide", "cornersSune", "cornersAntisune"],
    ],
  },
  {
    id: "winterTop",
    puzzle: 3,
    level: 12,
    pages: [
      ["winterInserts", "winterSunes"],
      ["winterLeft", "winterHelpers"],
    ],
  },
  { id: "mini", puzzle: 2, level: 6, pages: [["miniTop", "miniEnds"]] },
];

const findGroup = (lessonId, without = []) => {
  const { cases } = TRAINER_GROUPS.find((group) => group.lessonId === lessonId);
  return { lessonId, cases: cases.filter(({ id }) => !without.includes(id)) };
};

export const SHEETS = [
  { id: "beginner", puzzle: 3, level: 1, pages: SHEET_PAGES },
  ...LISTS.map(({ pages, without, ...list }) => ({
    ...list,
    isList: true,
    pages: pages.map((lessonIds, index) => ({
      id: index,
      groups: lessonIds.map((lessonId) => findGroup(lessonId, without)),
    })),
  })),
];

export const SHEET_PUZZLES = [...new Set(SHEETS.map(({ puzzle }) => puzzle))];

export const getSheetsOf = (puzzle) =>
  SHEETS.filter((sheet) => sheet.puzzle === puzzle);

// What cubers call the cases whose names in the app only say what they look like.
const SHORT_NAMES = {
  "lastCorners/same": "T",
  "lastCorners/diagonal": "Y",
  "lastEdges/frontToRight": "Ua",
  "lastEdges/frontToLeft": "Ub",
  "lastEdges/opposite": "H",
  "lastEdges/neighbours": "Z",
};

export const getShortName = (caseId) => SHORT_NAMES[caseId];

// The letters of the moves that turn more than one layer, or the whole cube.
const OTHER_LETTERS = ["r", "l", "f", "M", "x", "y"];

export const findOtherLetters = ({ pages }) => {
  const used = pages
    .flatMap(({ groups }) => groups)
    .flatMap(({ cases }) => cases)
    .map(({ algorithm }) => algorithm)
    .join(" ");
  return OTHER_LETTERS.filter((letter) => used.includes(letter));
};
