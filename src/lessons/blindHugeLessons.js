// A whole 5x5 blindfolded. Everything but the edge centres is known from a 4x4 and from M2.
import { BIG_CORNER_REPAIR, M2_REPAIR } from "./algorithms.js";
import {
  solveBlindCentres,
  solveBlindHalves,
  solveBlindHugeWhole,
  solveBlindMiddleEdges,
} from "./blindBigSolver.js";
import {
  BLIND_WAYS,
  getLetterGroups,
  getMovesOfLetters,
} from "./blindSolver.js";
import { CENTRES_AND_CORNERS, CENTRES_AND_EDGES } from "./stages.js";

const GOAL = "blindHugeWhole";

// Two letters of a kind that is known, and then an exercise with other ones.
const makeKnownSteps = (kind, letters, words) => [
  { id: "same", tour: "around" },
  {
    id: "watch",
    letters,
    places: letters,
    moves: [...letters].flatMap((letter, index) =>
      getLetterGroups(letter, kind, index)
    ),
  },
  {
    id: "practice",
    goal: BLIND_WAYS[kind].stage,
    letters: "all",
    cases: words.map((word) => getMovesOfLetters([...word], kind)),
  },
];

const watchLetter = (letter, kind, index = 0) =>
  getLetterGroups(letter, kind, index).join(" ");

const mixed = { goal: GOAL, mixedStage: GOAL };

const countEach = (centres, halves, edges, corners) => ({
  centres,
  edgeCentres: centres,
  halves,
  edges,
  corners,
});

export const BLIND_HUGE_LESSONS = [
  {
    id: "blindHugeCentres",
    letterKind: "centres",
    solve: solveBlindCentres,
    steps: makeKnownSteps("centres", "EO", [
      "EJ",
      "GL",
      "MR",
      "JO",
      "NG",
      "TE",
    ]),
    shown: CENTRES_AND_CORNERS,
  },
  {
    id: "blindHugeHalves",
    letterKind: "halves",
    solve: solveBlindHalves,
    steps: makeKnownSteps("halves", "JR", ["JT", "LE", "TB", "VG", "MX", "DO"]),
    shown: CENTRES_AND_EDGES,
  },
  {
    id: "blindHugeMiddle",
    letterKind: "middleEdges",
    solve: solveBlindMiddleEdges,
    steps: makeKnownSteps("middleEdges", "BL", [
      "BL",
      "DJ",
      "HR",
      "NT",
      "EB",
      "VD",
    ]),
    shown: CENTRES_AND_EDGES,
  },
  {
    id: "blindHugePlan",
    steps: [
      { id: "order", tour: "around" },
      { id: "odd", tour: "around" },
      {
        id: "watch",
        moves: [
          watchLetter("E", "centres"),
          "U2",
          watchLetter("G", "edgeCentres"),
          "U2",
          watchLetter("J", "halves"),
          watchLetter("T", "halves", 1),
          watchLetter("B", "middleEdges"),
          M2_REPAIR,
          watchLetter("M", "corners"),
          BIG_CORNER_REPAIR,
        ],
      },
      { id: "walks", tour: "around" },
      { id: "practice", ...mixed, count: countEach(1, 1, 1, 1), hasSwap: true },
    ],
  },
  {
    id: "blindHugeWhole",
    steps: [
      { id: "short", task: "blind", count: countEach(4, 4, 4, 2) },
      { id: "odd", task: "blind", count: countEach(5, 5, 3, 3) },
      { id: "full", task: "blind" },
      {
        id: "turns",
        ...mixed,
        count: countEach(2, 2, 2, 2),
        hasSwap: true,
        hasCover: true,
      },
      { id: "real", tour: "around" },
      { id: "next", tour: "around" },
    ],
  },
].map(({ shown, ...lesson }) => ({
  letterKind: "huge",
  solve: solveBlindHugeWhole,
  ...lesson,
  level: 25,
  steps: lesson.steps.map((step) => (shown ? { shown, ...step } : step)),
}));
