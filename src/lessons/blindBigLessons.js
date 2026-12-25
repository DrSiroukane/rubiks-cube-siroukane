// A whole 4x4 blindfolded: the centres, the half edges and the corners, one after the other.
import { BIG_CORNER_REPAIR, BIG_HALF_REPAIR } from "./algorithms.js";
import { solveBlindBigWhole } from "./blindBigSolver.js";
import { getLetterGroups } from "./blindSolver.js";

const GOAL = "blindBigWhole";

const HALF_REPAIR_GROUPS = [
  "2R2",
  "D' L' F",
  "2L' U2 2L' U2",
  "F2 2L' F2",
  "2R U2 2R' U2",
  "2L2",
  "F' L D",
];

const CORNER_REPAIR_GROUPS = [
  "B U' B'",
  "2R2 U2 2R2",
  "U2 2U2",
  "2R2 2U2",
  "B U B'",
];

const WATCHED = { centres: ["E"], halves: ["J", "T"], corners: ["M", "O"] };

const watchLetters = (kind) =>
  WATCHED[kind].map((letter, index) =>
    getLetterGroups(letter, kind, index).join(" ")
  );

const mixed = { goal: GOAL, mixedStage: GOAL };

export const BLIND_BIG_LESSONS = [
  {
    id: "blindBigRepairs",
    steps: [
      { id: "why", tour: "around" },
      { id: "halves", moves: HALF_REPAIR_GROUPS },
      {
        id: "halvesMemory",
        goal: GOAL,
        isMemory: true,
        cases: [BIG_HALF_REPAIR],
      },
      { id: "corners", moves: CORNER_REPAIR_GROUPS },
      {
        id: "cornersMemory",
        goal: GOAL,
        isMemory: true,
        cases: [BIG_CORNER_REPAIR],
      },
    ],
  },
  {
    id: "blindBigPlan",
    steps: [
      { id: "order", tour: "around" },
      {
        id: "watch",
        moves: [
          ...watchLetters("centres"),
          "U2",
          ...watchLetters("halves"),
          ...watchLetters("corners"),
        ],
      },
      { id: "walks", tour: "around" },
      {
        id: "practice",
        ...mixed,
        count: { centres: 1, halves: 1, corners: 1 },
        hasSwap: true,
      },
    ],
  },
  {
    id: "blindBigWhole",
    steps: [
      {
        id: "short",
        task: "blind",
        count: { centres: 4, halves: 4, corners: 2 },
      },
      {
        id: "odd",
        task: "blind",
        count: { centres: 5, halves: 5, corners: 3 },
      },
      { id: "full", task: "blind" },
      {
        id: "turns",
        ...mixed,
        count: { centres: 2, halves: 2, corners: 2 },
        hasSwap: true,
        hasCover: true,
      },
      { id: "real", tour: "around" },
      { id: "next", tour: "around" },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 23,
  letterKind: "big",
  solve: solveBlindBigWhole,
}));
