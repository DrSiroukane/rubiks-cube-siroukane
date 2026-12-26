// All the cheat sheets. Those of the beginner methods have stages with instructions. The
// others are lists of cases, with the pictures and the moves of the trainer.
import { PYRAMID_LEVEL } from "../pyramid/pyramidLessons.js";
import { PYRAMID } from "../pyramid/pyramidMoves.js";
import { TRAINER_GROUPS } from "../trainer/trainerCases.js";
import { FAST_STAGES } from "./fastStages.js";
import { LETTER_SHEETS } from "./letterSheets.js";
import { BIG_STAGES, HUGE_STAGES, MINI_STAGES } from "./otherStages.js";
import { PYRAMID_SHEET_STAGES } from "./pyramidStages.js";
import { SHEET_PAGES } from "./sheetStages.js";
import { HUGE_YAU_STAGES, YAU_STAGES } from "./yauStages.js";

// The lessons on each page, so that no page ends in the middle of one. before: a page with
// instructions that comes first.
const LISTS = [
  {
    id: "lastLayer",
    puzzle: 3,
    level: 2,
    before: { id: "fastLayers", stages: FAST_STAGES },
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

// Those with instructions. letters: the ones that are new to somebody who knows a 3x3.
// Without them, all letters are explained with pictures. isDense: smaller pictures, for
// many cases on a page.
const METHODS = [
  { id: "beginner", puzzle: 3, level: 1, pages: SHEET_PAGES },
  {
    id: "miniBeginner",
    puzzle: 2,
    level: 5,
    pages: [{ id: "miniWhole", stages: MINI_STAGES }],
  },
  {
    id: "pyraBeginner",
    puzzle: PYRAMID,
    level: PYRAMID_LEVEL,
    pages: [{ id: "pyraWhole", stages: PYRAMID_SHEET_STAGES }],
  },
  {
    id: "big",
    puzzle: 4,
    level: 7,
    letters: ["r", "l", "u", "x"],
    pages: [
      { id: "bigParts", stages: BIG_STAGES.slice(0, 3) },
      { id: "bigEnd", stages: BIG_STAGES.slice(3) },
    ],
  },
  {
    id: "huge",
    puzzle: 5,
    level: 8,
    letters: ["r", "l", "u", "d", "M", "x"],
    pages: [
      { id: "hugeParts", stages: HUGE_STAGES.slice(0, 2) },
      { id: "hugeEnd", stages: HUGE_STAGES.slice(2) },
    ],
  },
  {
    id: "yau",
    puzzle: 4,
    level: 9,
    letters: ["r", "l", "u", "x"],
    pages: [
      { id: "yauParts", stages: YAU_STAGES.slice(0, 3) },
      { id: "yauEnd", stages: YAU_STAGES.slice(3) },
    ],
  },
  {
    id: "hugeYau",
    puzzle: 5,
    level: 11,
    isDense: true,
    letters: ["r", "l", "u", "d", "M", "x"],
    pages: [
      { id: "hugeYauParts", stages: HUGE_YAU_STAGES.slice(0, 3) },
      { id: "hugeYauEnd", stages: HUGE_YAU_STAGES.slice(3) },
    ],
  },
];

export const SHEETS = [
  ...METHODS,
  ...LETTER_SHEETS,
  ...LISTS.map(({ before, pages, without, ...list }) => ({
    ...list,
    isList: true,
    pages: [
      ...(before ? [before] : []),
      ...pages.map((lessonIds, index) => ({
        id: index,
        groups: lessonIds.map((lessonId) => findGroup(lessonId, without)),
      })),
    ],
  })),
];

export const SHEET_PUZZLES = [...new Set(SHEETS.map(({ puzzle }) => puzzle))];

export const getSheetsOf = (puzzle) =>
  SHEETS.filter((sheet) => sheet.puzzle === puzzle).sort(
    (one, other) => one.level - other.level
  );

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

export const findOtherLetters = ({ letters, pages }) => {
  if (letters) return letters;
  const used = pages
    .flatMap(({ groups = [] }) => groups)
    .flatMap(({ cases }) => cases)
    .map(({ algorithm }) => algorithm)
    .join(" ");
  return OTHER_LETTERS.filter((letter) => used.includes(letter));
};
