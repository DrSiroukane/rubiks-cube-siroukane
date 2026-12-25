// The lessons about solving two letters of edges at once: 3-style for the edges.
import { makeCube } from "../logic/moves3x3.js";
import { M2_REPAIR } from "./algorithms.js";
import { LETTER_SETS } from "./blindLetters.js";
import { getPair, getPairMoves } from "./blindPairs.js";
import {
  getLetterMoves,
  solveBlindAllPairs,
  solveBlindEdgePairs,
} from "./blindSolver.js";
import {
  bothWays,
  findPairsNear,
  findTurnedPairs,
  makePairPractice,
  makePairWatch,
} from "./pairSteps.js";
import { CENTRES_AND_EDGES } from "./stages.js";

const KIND = "m2";

// One turn of these layers takes the start to the place of each of these letters.
export const NEAR_EDGES = { M: "AIS", F: "CFP", D: "VWX" };

const { START_LETTER, getPieceLetters, readLetters } = LETTER_SETS[KIND];
const MIDDLE_LETTERS = [..."UACS"].map(getPieceLetters).join("");

// If both of them are in the middle layer, the moves look different.
export const MIDDLE_PAIRS = findPairsNear({ M: NEAR_EDGES.M }, KIND).filter(
  ([, other]) => !MIDDLE_LETTERS.includes(other)
);

const SOLVED = readLetters(makeCube(""));

// Whether the fetch really brings the second letter to the first one, or to the start.
const isFetched = (pair) => {
  const { fetch, isTurnFirst } = getPair(pair, KIND);
  const place = isTurnFirst ? pair[0] : START_LETTER;
  return readLetters(makeCube(fetch))[place] === SOLVED[pair[1]];
};

// Here the middle layer is in the fetch.
export const OUTER_PAIRS = findPairsNear(
  { F: NEAR_EDGES.F, D: NEAR_EDGES.D },
  KIND
).filter(isFetched);

export const TURNED_EDGE_PAIRS = findTurnedPairs(
  [...MIDDLE_PAIRS, ...OUTER_PAIRS],
  "URL",
  KIND
);

const startWith = (pairs, letters) =>
  pairs.filter(([first]) => letters.includes(first));

const watch = (id, pair) => makePairWatch(id, pair, KIND);
const practise = (id, pairs) => makePairPractice(id, pairs, KIND);

const FIRST_A = startWith(MIDDLE_PAIRS, "A");

export const BLIND_EDGE_PAIR_LESSONS = [
  ...[
    {
      id: "blindEdgePairMeet",
      steps: [
        { id: "why", tour: "around" },
        watch("watch", "AJ"),
        {
          ...practise("first", ["AJ", "AT", "AV"]),
          showCaseMoves: true,
        },
        practise("practice", FIRST_A),
        watch("turned", "JA"),
        practise("both", bothWays(FIRST_A)),
      ],
    },
    {
      id: "blindEdgePairMiddle",
      steps: [
        { id: "three", letters: "UAIS", tour: "around" },
        watch("front", "IN"),
        { id: "frontRule", letters: "all", tour: "around" },
        practise("frontPractice", startWith(MIDDLE_PAIRS, "I")),
        watch("back", "SN"),
        { id: "backRule", letters: "all", tour: "around" },
        practise("backPractice", startWith(MIDDLE_PAIRS, "S")),
        practise("both", bothWays(MIDDLE_PAIRS)),
      ],
    },
    {
      id: "blindEdgePairOuter",
      steps: [
        { id: "six", letters: "UCFPVWX", tour: "around" },
        watch("front", "CG"),
        watch("home", "FB"),
        practise("frontPractice", startWith(OUTER_PAIRS, NEAR_EDGES.F)),
        watch("below", "XM"),
        practise("belowPractice", startWith(OUTER_PAIRS, NEAR_EDGES.D)),
        practise("both", bothWays(OUTER_PAIRS)),
      ],
    },
    {
      id: "blindEdgePairPrepare",
      steps: [
        watch("between", "MO"),
        watch("before", "EJ"),
        practise("practice", TURNED_EDGE_PAIRS),
        { id: "find", task: "find" },
      ],
    },
    {
      id: "blindEdgePairSolve",
      steps: [
        {
          id: "same",
          letters: "UAJP",
          moves: [getLetterMoves("J", KIND), getLetterMoves("P", KIND, 1)],
        },
        { id: "short", task: "blind", count: 4 },
        { id: "full", task: "blind" },
        {
          id: "turns",
          goal: "blindEdges",
          mixedStage: "blindEdges",
          count: 4,
          hasCover: true,
        },
      ],
    },
  ].map((lesson) => ({
    ...lesson,
    letterKind: KIND,
    solve: solveBlindEdgePairs,
    steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_EDGES, ...step })),
  })),
  {
    id: "blindEdgePairWhole",
    letterKind: "bothM2",
    solve: solveBlindAllPairs,
    steps: [
      {
        id: "watch",
        moves: [
          getPairMoves("AJ", KIND),
          getLetterMoves("T", KIND),
          M2_REPAIR,
          getPairMoves("CG"),
          getLetterMoves("M"),
        ],
      },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: [
          { edges: 4, corners: 2 },
          { edges: 3, corners: 3 },
        ],
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      { id: "daily" },
      { id: "next" },
    ],
  },
].map((lesson) => ({ ...lesson, level: 20 }));
