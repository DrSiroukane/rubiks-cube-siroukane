// The half edges of a 4x4 blindfolded. It is like M2, with the right inner layer.
import {
  BLIND_WAYS,
  getLetterGroups,
  getMovesOfLetters,
} from "./blindSolver.js";
import { big } from "./bigCube.js";
import { solveBlindHalves } from "./blindBigSolver.js";
import { CENTRES_AND_EDGES } from "./stages.js";

const KIND = "halves";
const GOAL = BLIND_WAYS[KIND].stage;
const START = "U";

// Every exercise has an even number of letters, so one of them comes together with A,
// which is only one move.
const makePairs = (letters) =>
  letters.map((letter) => getMovesOfLetters([letter, "A"], KIND));

const makePairsAfterA = (letters) =>
  letters.map((letter) => getMovesOfLetters(["A", letter], KIND));

// The places of these letters light up.
const watch = (id, letters) => ({
  id,
  letters: START + letters,
  places: START + letters,
  moves: [...letters].flatMap((letter, index) =>
    getLetterGroups(letter, KIND, index)
  ),
});

const practise = (id, cases) => ({ id, goal: GOAL, letters: "all", cases });

const KNOWN_LETTERS = [..."JTVLRXMOPEGF"];
const NEW_LETTERS = [..."BDHN"];
const LEFT_LETTERS = [..."QCKW"];
const RIGHT_LETTERS = [..."IS"];

export const BLIND_HALF_LESSONS = [
  {
    id: "blindHalfMeet",
    steps: [
      { id: "plan", tour: "around" },
      { id: "one", letters: "all", tour: "around" },
      {
        id: "two",
        letters: "AQ",
        shown: ["UB", "U", "B"],
        tour: "around",
      },
      {
        id: "quiz",
        questions: [
          "halfOnTop",
          "halfInFront",
          "halfRight",
          "halfLeft",
          "halfBack",
          "halfBelow",
        ],
      },
    ],
  },
  {
    id: "blindHalfFollow",
    steps: [
      {
        id: "chain",
        letters: "all",
        setup: big.invertAlgorithm(
          getMovesOfLetters(["J", "T", "C", "M"], KIND)
        ),
      },
      { id: "quiz", questions: ["halfBelongs", "halfBelongs", "halfBelongs"] },
      { id: "guided", task: "write", count: 4, isGuided: true },
      { id: "write", task: "write", count: 8, minLoops: 2 },
    ],
  },
  {
    id: "blindHalfSwap",
    steps: [
      {
        id: "layer",
        isDemo: true,
        focus: [],
        moves: ["2R", "2R'", "2L", "2L'"],
      },
      {
        id: "move",
        letters: "UA",
        places: "UA",
        moves: ["2R2"],
        end: "2R2",
      },
      watch("same", "JL"),
      practise("easy", makePairs(KNOWN_LETTERS)),
      watch("top", "BA"),
      watch("back", "HA"),
      practise(
        "practice",
        makePairs([...KNOWN_LETTERS, ...NEW_LETTERS, ...NEW_LETTERS])
      ),
    ],
  },
  {
    id: "blindHalfInner",
    steps: [
      { id: "eight", letters: "UAISQCKW", tour: "around" },
      watch("swapSpot", "QA"),
      // In small parts, as the moves of Q are in the middle.
      {
        ...watch("left", "CA"),
        moves: ["2L'", "U B' R U' B", "2R2", "B' U R' B U'", "2L", "2R2"],
      },
      practise("leftPractice", makePairs(LEFT_LETTERS)),
      watch("right", "IA"),
      watch("trade", "AI"),
      practise("practice", [
        ...makePairs([...LEFT_LETTERS, ...RIGHT_LETTERS]),
        ...makePairsAfterA([...RIGHT_LETTERS, ...RIGHT_LETTERS, "C"]),
      ]),
    ],
  },
  {
    id: "blindHalfSolve",
    steps: [
      { id: "short", task: "blind", count: 8 },
      { id: "walk" },
      { id: "many", task: "remember", count: 20 },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: GOAL,
        mixedStage: GOAL,
        count: 4,
        hasCover: true,
      },
      { id: "real", tour: "around" },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 21,
  letterKind: KIND,
  solve: solveBlindHalves,
  steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_EDGES, ...step })),
}));
