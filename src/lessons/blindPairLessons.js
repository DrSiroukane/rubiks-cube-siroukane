// The lessons about solving two letters of corners at once: 3-style.
import { M2_REPAIR } from "./algorithms.js";
import { getPairMoves } from "./blindPairs.js";
import {
  getLetterMoves,
  solveBlindPairs,
  solveBlindWholePairs,
} from "./blindSolver.js";
import {
  bothWays,
  findPairsNear,
  findTurnedPairs,
  makePairPractice,
  makePairWatch,
  swapLetters,
} from "./pairSteps.js";
import { CENTRES_AND_CORNERS } from "./stages.js";

// One turn of these sides takes the start to the place of each of these letters.
export const NEAR_LETTERS = { U: "BCD", L: "ISU", B: "HNW" };

const { U, ...LEFT_AND_BACK } = NEAR_LETTERS;
export const TOP_PAIRS = findPairsNear({ U });
const SIDE_PAIRS = findPairsNear(LEFT_AND_BACK);

// One turn makes one of the pairs above out of these.
export const TURNED_PAIRS = findTurnedPairs(TOP_PAIRS, "RFD");

export const BLIND_PAIR_LESSONS = [
  ...[
    {
      id: "blindPairMeet",
      steps: [
        { id: "why", tour: "around" },
        {
          id: "cycle",
          letters: "ACG",
          tour: "around",
          setup: getPairMoves("GC"),
        },
        makePairWatch("watch", "CG"),
        {
          ...makePairPractice("first", ["CG", "CP", "CS"]),
          showCaseMoves: true,
        },
      ],
    },
    {
      id: "blindPairTop",
      steps: [
        makePairWatch("right", "CS"),
        makePairWatch("front", "CK"),
        makePairPractice("corner", ["CG", "CP", "CS", "CH", "CK", "CT"]),
        makePairWatch("others", "BO"),
        makePairWatch("home", "CL"),
        makePairPractice("practice", TOP_PAIRS),
      ],
    },
    {
      id: "blindPairBack",
      steps: [
        makePairWatch("turned", "GC"),
        makePairPractice("practice", TOP_PAIRS.map(swapLetters)),
        makePairPractice("both", bothWays(TOP_PAIRS)),
      ],
    },
    {
      id: "blindPairSides",
      steps: [
        { id: "nine", letters: "ABCDISUHNW", tour: "around" },
        makePairWatch("left", "IJ"),
        makePairWatch("back", "ND"),
        makePairPractice("practice", bothWays(SIDE_PAIRS)),
      ],
    },
    {
      id: "blindPairPrepare",
      steps: [
        makePairWatch("between", "GK"),
        makePairWatch("before", "FV"),
        makePairPractice("practice", TURNED_PAIRS),
        { id: "find", task: "find" },
      ],
    },
    {
      id: "blindPairSolve",
      steps: [
        {
          id: "alone",
          letters: "ACGMP",
          moves: [getPairMoves("CG"), getLetterMoves("M")],
        },
        {
          id: "same",
          letters: "ACJP",
          moves: [getLetterMoves("C"), getLetterMoves("J")],
        },
        ...[
          { id: "short", task: "blind", count: 4 },
          { id: "full", task: "blind" },
          {
            id: "turns",
            goal: "blindCorners",
            mixedStage: "blindCorners",
            count: 4,
            hasCover: true,
          },
        ].map((step) => ({ shown: CENTRES_AND_CORNERS, ...step })),
      ],
    },
  ].map((lesson) => ({
    ...lesson,
    letterKind: "corners",
    solve: solveBlindPairs,
  })),
  {
    id: "blindPairWhole",
    letterKind: "bothM2",
    solve: solveBlindWholePairs,
    steps: [
      {
        id: "watch",
        moves: [
          getLetterMoves("J", "m2"),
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
          { edges: 2, corners: 2 },
          { edges: 1, corners: 3 },
        ],
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      { id: "daily" },
      { id: "next" },
    ],
  },
].map((lesson) => ({ ...lesson, level: 19 }));
