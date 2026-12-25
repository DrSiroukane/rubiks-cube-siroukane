// The lessons about solving two letters of corners at once: 3-style.
import { M2_REPAIR } from "./algorithms.js";
import {
  getAllPairs,
  getPair,
  getPairGroups,
  getPairMoves,
} from "./blindPairs.js";
import {
  getLetterMoves,
  solveBlindPairs,
  solveBlindWholePairs,
} from "./blindSolver.js";
import { CENTRES_AND_CORNERS } from "./stages.js";

// One turn of these sides takes the start to the place of each of these letters.
export const NEAR_LETTERS = { U: "BCD", L: "ISU", B: "HNW" };

const swapLetters = ([one, other]) => other + one;

const isNear = (pair, sides) => {
  const { before, turn } = getPair(pair);
  return (
    !before &&
    sides.includes(turn[0]) &&
    NEAR_LETTERS[turn[0]].includes(pair[0])
  );
};

// The first letter is near, and the second one is fetched.
export const findNearPairs = (sides) =>
  getAllPairs().filter((pair) => isNear(pair, sides));

const TOP_PAIRS = findNearPairs("U");
const SIDE_PAIRS = findNearPairs("LB");

// One turn makes one of the pairs above out of these. It does not move the start corner.
export const TURNED_PAIRS = getAllPairs().filter((pair) => {
  const { before, turn, fetch } = getPair(pair);
  return (
    /^[RFD]['2]?$/.test(before) &&
    TOP_PAIRS.some((near) => {
      const other = getPair(near);
      return other.turn === turn && other.fetch === fetch;
    })
  );
});

const makePractice = (id, pairs) => ({
  id,
  goal: "blindOdd",
  letters: "all",
  cases: pairs.map((pair) => getPairMoves(pair)),
});

const both = (pairs) => [...pairs, ...pairs.map(swapLetters)];

const watchPair = (id, pair) => ({
  id,
  letters: `A${pair}`,
  moves: getPairGroups(pair),
});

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
        watchPair("watch", "CG"),
        {
          ...makePractice("first", ["CG", "CP", "CS"]),
          showCaseMoves: true,
        },
      ],
    },
    {
      id: "blindPairTop",
      steps: [
        watchPair("right", "CS"),
        watchPair("front", "CK"),
        makePractice("corner", ["CG", "CP", "CS", "CH", "CK", "CT"]),
        watchPair("others", "BO"),
        watchPair("home", "CL"),
        makePractice("practice", TOP_PAIRS),
      ],
    },
    {
      id: "blindPairBack",
      steps: [
        watchPair("turned", "GC"),
        makePractice("practice", TOP_PAIRS.map(swapLetters)),
        makePractice("both", both(TOP_PAIRS)),
      ],
    },
    {
      id: "blindPairSides",
      steps: [
        { id: "nine", letters: "ABCDISUHNW", tour: "around" },
        watchPair("left", "IJ"),
        watchPair("back", "ND"),
        makePractice("practice", both(SIDE_PAIRS)),
      ],
    },
    {
      id: "blindPairPrepare",
      steps: [
        watchPair("between", "GK"),
        watchPair("before", "FV"),
        makePractice("practice", TURNED_PAIRS),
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
