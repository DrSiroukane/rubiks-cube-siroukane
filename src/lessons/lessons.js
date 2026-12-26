import * as moves3x3 from "../logic/moves3x3.js";
import {
  ADD_CORNER_PIECE,
  CORNER_CYCLE,
  CORNER_SWAP,
  CORNER_TWIST,
  DAISY,
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_LOWER_LEFT,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  LAST_EDGES,
  LAST_PIECES,
  MIDDLE_LEFT,
  MIDDLE_RIGHT,
  MINI_ENDS,
  MINI_TOP,
  PAIR_EDGES,
  PAIR_INSERTS,
  REPEATED,
  SINGLE_LAST_EDGES,
  STUCK_PAIRS,
  SWAP_DIAGONAL_CORNERS,
  SWAP_EDGES,
  SWAP_RIGHT_CORNERS,
  TURN_EDGE_OVER,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_EDGE,
  YELLOW_FACE,
  M2_REPAIR,
  ODD_REPAIR,
} from "./algorithms.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import { USED_LETTERS, makeBlindCase } from "./blindCases.js";
import {
  getLetterGroups,
  getLetterMoves,
  solveBlind,
  getMovesOfLetters,
  solveBlindEdges,
  solveBlindM2,
  solveBlindWhole,
  solveBlindWholeM2,
} from "./blindSolver.js";
import { BLIND_EDGE_CENTRE_LESSONS } from "./blindEdgeCentreLessons.js";
import { BLIND_EDGE_PAIR_LESSONS } from "./blindEdgePairLessons.js";
import { BLIND_BIG_LESSONS } from "./blindBigLessons.js";
import { BLIND_CENTRE_LESSONS } from "./blindCentreLessons.js";
import { BLIND_HALF_LESSONS } from "./blindHalfLessons.js";
import { BLIND_HUGE_LESSONS } from "./blindHugeLessons.js";
import { BLIND_PAIR_LESSONS } from "./blindPairLessons.js";
import { big, getBigCube, huge } from "./bigCube.js";
import { solveBig } from "./bigSolver.js";
import { solveYau } from "./yauSolver.js";
import { solveHuge } from "./hugeSolver.js";
import { solveHugeYau } from "./hugeYauSolver.js";
import {
  makeCornersSolver,
  makeFullSolver,
  makeSmoothSolver,
  makeWinterSolver,
  solveFast,
  solveFully,
  solveSmoothly,
  solveWithCorners,
  solveWithLastPair,
} from "./fastSolver.js";
import { solveMini, solveMiniFast } from "./miniSolver.js";
import { turnStickers } from "./stickerMoves.js";
import { CORNER_PACKS, TOP_CORNERS } from "./topCorners.js";
import { TOP_PACKS, WHOLE_TOP } from "./wholeTop.js";
import { WINTER_PACKS, WINTER_TOP } from "./winterTop.js";
import { PYRAMID_LESSONS, PYRAMID_LEVEL } from "../pyramid/pyramidLessons.js";
import * as pyramidMoves from "../pyramid/pyramidMoves.js";
import { solvePyramid } from "../pyramid/pyramidSolver.js";
import {
  ALL_STICKERS,
  CENTRES,
  CENTRES_AND_CORNERS,
  CENTRES_AND_EDGES,
  MIDDLE_EDGES,
  STAGES,
  WHITE_CORNERS,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  getStage,
  getStagesOf,
  isReachedInView,
  isStageReached,
  viewStickers,
} from "./stages.js";

// The words are in en.js, under the same ids.
//
// A step has one of:
// - moves: groups of moves to watch. They end with a solved cube, or with the
//   cube made by "end".
// - cases: algorithms to practise. The cube starts as each of them would solve it.
// - mixedStage: a stage to practise from a random cube with the earlier ones done.
//   isMemory hides their moves, and shows places that fill in instead.
// - questions: ids of what to ask about the cube, which are in questions.js.
// - task: what to do with the letters of a blindfolded solve. "write" follows them on
//   the cube, "blind" does the same but the cube is covered before they are written, and
//   "remember" only has letters. count is how many of them there are.
// - none of these: a cube to look at, made by "setup".
//
// isDemo plays the moves over and over until the user takes over.
//
// views has the face to look at for each group of moves. Without it, the app finds
// a good side itself. While there is nothing to play, the camera moves gently. If
// tour is "around" it goes all the way around the cube, and if it is "aside" it
// looks at both sides and the back, but always comes back to the front.
//
// On the last layer the camera goes once around the cube before the moves, to show the
// back too. lookRound has the groups of moves before which it does that. Without it,
// that is only the first one.
//
// showPauses tells the user how long they stopped between two moves.
//
// letterKind: whether the letters of a lesson are those of the "corners" or of the "edges"
// of a 3x3, or "both". With "m2" and "bothM2", the edges begin at another place. "halves"
// are the half edges of a 4x4, "centres" its centres, and "big" is all of it. "edgeCentres" are the
// centre pieces of a 5x5 next to an edge, "middleEdges" are the middle of its edges, and "huge" is all of a 5x5. The lessons
// about a 2x2 do not have it. places: the letters of the pieces of a 4x4 that light up while
// their moves are watched. letters: which letters are on their stickers, or "all" of them. hasCover: the learner
// covers the cube before the first turn. hasSwap: one key makes the whole algorithm.
//
// shown lists the stickers that keep their colour. Practice ends at the goal.

export const SOLVED = "solved";

const { invertAlgorithm } = moves3x3;

const TWO_TWISTS = `${CORNER_TWIST} ${CORNER_TWIST}`;
const FOUR_TWISTS = `${TWO_TWISTS} ${TWO_TWISTS}`;

const repeat = (algorithm, count) => Array(count).fill(algorithm);

const BELOW = "below";

// Most lessons are named after the stage that they teach.
const makeStageLesson = (id, steps, level = 1, stageId = id, goal = {}) => {
  const { shown, isBelow, sidesMatter } = getStage(stageId);
  return {
    id,
    level,
    steps: [
      {
        id: "goal",
        shown,
        view: isBelow ? BELOW : undefined,
        tour: sidesMatter ? "aside" : undefined,
        ...goal,
      },
      ...steps.map((step) => ({ shown, goal: stageId, ...step })),
      { id: "mixed", shown, goal: stageId, mixedStage: stageId },
    ],
  };
};

// The packs of Level 3, in order.
export const PACKS = {
  finishedSide: ["jRight", "jLeft", "f"],
  onlyCorners: ["aBack", "aRight", "e"],
  countPairs: ["rRight", "rLeft", "v", "y"],
  firstGs: ["gFront", "gRightBack", "nRight"],
  lastGs: ["gBack", "gRightFront", "nLeft"],
};

// The help in a pack only uses the algorithms up to there.
const getKnownNames = (packs, packId) => {
  const packIds = Object.keys(packs);
  return packIds
    .slice(0, packIds.indexOf(packId) + 1)
    .flatMap((id) => packs[id]);
};

const makePackSteps = (steps, algorithms, stageId) =>
  [
    ...steps,
    {
      id: "practice",
      cases: algorithms.flatMap((algorithm) => [
        algorithm,
        `U ${algorithm} U`,
        `y ${algorithm} U'`,
      ]),
    },
    { id: "mixed", mixedStage: stageId },
  ].map((step) => ({
    shown: getStage(stageId).shown,
    goal: stageId,
    ...step,
  }));

const makePackLesson = (id, steps) => ({
  id,
  level: 3,
  solve: makeSmoothSolver(getKnownNames(PACKS, id)),
  steps: makePackSteps(
    steps,
    PACKS[id].map((name) => LAST_PIECES[name]),
    "lastPieces"
  ),
});

export const TOP_PACK_NAMES = Object.fromEntries(
  Object.entries(TOP_PACKS).map(([id, pack]) => [id, Object.keys(pack)])
);

const makeTopLesson = ([id, pack]) => ({
  id,
  level: 4,
  solve: makeFullSolver(getKnownNames(TOP_PACK_NAMES, id)),
  steps: makePackSteps(
    Object.entries(pack).map(([name, moves]) => ({ id: name, moves })),
    Object.keys(pack).map((name) => WHOLE_TOP[name]),
    "wholeTop"
  ),
});

export const CORNER_PACK_NAMES = Object.fromEntries(
  Object.entries(CORNER_PACKS).map(([id, pack]) => [id, Object.keys(pack)])
);

const makeCornersLesson = ([id, pack]) => ({
  id,
  level: 10,
  solve: makeCornersSolver(getKnownNames(CORNER_PACK_NAMES, id)),
  steps: makePackSteps(
    Object.entries(pack).map(([name, moves]) => ({ id: name, moves })),
    Object.keys(pack).map((name) => TOP_CORNERS[name]),
    "topCorners"
  ),
});

export const WINTER_PACK_NAMES = Object.fromEntries(
  Object.entries(WINTER_PACKS).map(([id, pack]) => [id, Object.keys(pack)])
);

const makeWinterLesson = ([id, pack]) => ({
  id,
  level: 12,
  solve: makeWinterSolver(getKnownNames(WINTER_PACK_NAMES, id)),
  steps: makePackSteps(
    Object.entries(pack).map(([name, moves]) => ({ id: name, moves })),
    Object.keys(pack).map((name) => WINTER_TOP[name]),
    "winterTop"
  ),
});

// The levels of each puzzle, which are also in en.js. Blindfolded, each size of cube is
// a puzzle of its own.
export const PUZZLE_LEVELS = {
  2: [5, 6],
  3: [0, 1, 2, 3, 4, 10, 12],
  4: [7, 9],
  5: [8, 11],
  [pyramidMoves.PYRAMID]: [PYRAMID_LEVEL],
  blind2: [13, 14],
  blind3: [15, 16, 17, 18, 19, 20],
  blind4: [21, 22, 23],
  blind5: [24, 25],
};

// Nobody has to do these, so a cube is finished without them.
const EXTRA_LEVELS = [10, 12, 18, 19, 20];

export const isExtra = ({ level }) => EXTRA_LEVELS.includes(level);

const BLIND_SIZES = { blind2: 2, blind3: 3, blind4: 4, blind5: 5 };

export const BLIND_PUZZLES = Object.keys(BLIND_SIZES);

export const BLIND_LEVELS = BLIND_PUZZLES.flatMap(
  (puzzle) => PUZZLE_LEVELS[puzzle]
);

// In the order in which the lessons follow each other. Most are the size of a cube.
export const PUZZLES = [3, 2, pyramidMoves.PYRAMID, 4, 5, ...BLIND_PUZZLES];

export const LEVELS = PUZZLES.flatMap((puzzle) => PUZZLE_LEVELS[puzzle]);

export const getPuzzle = ({ level }) =>
  PUZZLES.find((puzzle) => PUZZLE_LEVELS[puzzle].includes(level));

export const getSizeOfPuzzle = (puzzle) => BLIND_SIZES[puzzle] ?? puzzle;

export const getCubeSize = (lesson) => getSizeOfPuzzle(getPuzzle(lesson));

// Turned over, to mix up the bottom.
const BELOW_DIAGONAL = `x2 ${SWAP_DIAGONAL_CORNERS} x2`;

const TWISTED_CASES = [
  `${TWO_TWISTS} U ${FOUR_TWISTS} U'`,
  `${FOUR_TWISTS} U ${TWO_TWISTS} U'`,
  `${TWO_TWISTS} U2 ${FOUR_TWISTS} U2`,
  `y ${TWO_TWISTS} U ${TWO_TWISTS} U ${TWO_TWISTS} U2`,
];

// Two corners are in their places, but twisted.
const TWISTED = { setup: invertAlgorithm(TWISTED_CASES[0]) };

// How the cube looks after the first of them.
const HALF_TWISTED = { setup: invertAlgorithm(`U ${FOUR_TWISTS} U'`) };

const MINI_LESSONS = [
  {
    id: "miniMeet",
    level: 5,
    steps: [
      { id: "onlyCorners", tour: "around" },
      { id: "halves", focus: [], isDemo: true, moves: ["R", "L'"] },
    ],
  },
  makeStageLesson(
    "miniLayer",
    [
      { id: "neighbour", setup: invertAlgorithm(REPEATED) },
      { id: "once", moves: ["R", "U", "R'", "U'"] },
      { id: "threeTimes", moves: repeat(REPEATED, 3) },
      { id: "fiveTimes", moves: repeat(REPEATED, 5) },
      {
        id: "practice",
        cases: [
          REPEATED,
          `U ${REPEATED}`,
          repeat(REPEATED, 3).join(" "),
          `U' ${repeat(REPEATED, 3).join(" ")}`,
          repeat(REPEATED, 5).join(" "),
        ],
      },
    ],
    5
  ),
  makeStageLesson(
    "miniPlaces",
    [
      { id: "one", moves: ["U", CORNER_CYCLE] },
      {
        id: "none",
        lookRound: [0, 1],
        moves: [CORNER_CYCLE, "y'", CORNER_CYCLE],
      },
      {
        id: "practice",
        cases: [
          CORNER_CYCLE,
          `U ${CORNER_CYCLE}`,
          `U2 ${CORNER_CYCLE}`,
          `U' ${CORNER_CYCLE}`,
          `y U2 ${CORNER_CYCLE}`,
          `U ${CORNER_CYCLE} ${CORNER_CYCLE}`,
        ],
      },
    ],
    5,
    "miniPlaces",
    TWISTED
  ),
  makeStageLesson(
    "miniTwist",
    [
      { id: "warning", ...HALF_TWISTED },
      { id: "two", moves: [TWO_TWISTS, "U", FOUR_TWISTS, "U'"] },
      { id: "practice", cases: TWISTED_CASES },
    ],
    5,
    "miniTwist",
    TWISTED
  ),
  {
    id: "miniSolve",
    level: 5,
    steps: [
      {
        id: "full",
        goal: "miniTwist",
        mixedStage: "miniLayer",
        showStages: true,
      },
    ],
  },
  makeStageLesson(
    "miniFace",
    [
      {
        id: "sides",
        shown: ALL_STICKERS,
        view: BELOW,
        setup: BELOW_DIAGONAL,
      },
      { id: "together", moves: ["R2"] },
      { id: "front", moves: ["R'"] },
      { id: "last", moves: ["R", "U", "R'"] },
      { id: "stuck", moves: ["R U R'", "U'", "R U R'"] },
      {
        id: "practice",
        cases: [
          "R2",
          "U' R2",
          "R'",
          "U R'",
          "R U R'",
          "F' U' F",
          "U2 R U R'",
          "R U2 R' U' R U R'",
          "R U R' U' R U R'",
          "R' U R'",
          "R2 U R U R'",
        ],
      },
    ],
    6
  ),
  makeStageLesson(
    "miniTop",
    [
      { id: "sune", moves: ["R U R' U", "R U2 R'"] },
      { id: "antisune", moves: ["R U2 R' U'", "R U' R'"] },
      { id: "headlights", moves: ["F", REPEATED, "F'"] },
      { id: "oneSide", moves: ["F", REPEATED, REPEATED, "F'"] },
      { id: "tShape", moves: [REPEATED, "R' F R F'"] },
      { id: "bowTie", moves: ["F'", REPEATED, "R' F R"] },
      { id: "twoSides", moves: ["R2 U2", "R", "U2 R2"] },
      {
        id: "practice",
        cases: Object.values(MINI_TOP).flatMap((algorithm, index) => [
          algorithm,
          `${["U", "U'", "U2"][index % 3]} ${algorithm}`,
        ]),
      },
    ],
    6
  ),
  makeStageLesson(
    "miniEnds",
    [
      {
        id: "look",
        tour: "aside",
        setup: invertAlgorithm(MINI_ENDS.pairAbove),
      },
      { id: "noPairs", moves: ["R2", "F2", "R2"] },
      { id: "pairAbove", moves: ["R U' R", "F2", "R' U R'"] },
      { id: "twoPairs", moves: ["R2 U' B2", "U2", "R2 U' R2"] },
      {
        id: "onePair",
        moves: ["R U R' U'", "R' F R2", "U' R' U'", "R U R' F'"],
      },
      {
        id: "noPair",
        moves: ["F R U' R' U'", "R U R' F'", REPEATED, "R' F R F'"],
      },
      {
        id: "practice",
        cases: Object.values(MINI_ENDS).flatMap((algorithm) => [
          algorithm,
          `y ${algorithm} U`,
          `x2 ${algorithm} U'`,
        ]),
      },
    ],
    6
  ),
  {
    id: "miniSolveFaster",
    level: 6,
    steps: [
      {
        id: "full",
        goal: "miniEnds",
        mixedStage: "miniFace",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

// White on top, or on the left.
const WHITE_UP = "x2";
const WHITE_LEFT = "z";

const BIG_LESSONS = [
  {
    id: "bigMeet",
    level: 7,
    steps: [
      { id: "pieces", tour: "around" },
      { id: "wide", focus: [], isDemo: true, moves: ["r", "r'", "u", "u'"] },
      { id: "plan", shown: getStage("bigEdges").shown },
    ],
  },
  makeStageLesson(
    "bigFirst",
    [
      { id: "lift", shown: ["D"], end: WHITE_UP, moves: ["r"] },
      { id: "turnFirst", shown: ["D"], end: WHITE_UP, moves: ["F'", "r"] },
      { id: "opposite", moves: ["r", "U2", "r'"] },
      { id: "single", moves: ["r", "U", "r'"] },
      {
        id: "practice",
        cases: [
          "r U2 r'",
          "r U r'",
          "F r U2 r'",
          "U' r U2 r'",
          "F' U r U' r'",
          "y r U2 r'",
          "r U r' U r U' r'",
        ],
      },
    ],
    7,
    "bigFirst",
    { tour: "around" }
  ),
  makeStageLesson(
    "bigSides",
    [
      { id: "order", tour: "around" },
      { id: "hold", end: WHITE_LEFT, moves: ["z", "r U2 r'"] },
      { id: "single", end: WHITE_LEFT, moves: ["r U r'"] },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "z r U2 r'",
          "z r U r'",
          "z x r U' r'",
          "z F r U2 r'",
          "z U r U r' F",
          "z r U2 r' x r U r'",
        ],
      },
    ],
    7
  ),
  makeStageLesson(
    "bigEdges",
    [
      { id: "halves", tour: "aside", setup: big.invertAlgorithm(PAIR_EDGES) },
      { id: "pair", moves: ["u'", "R U R'", "F R' F' R", "u"] },
      { id: "over", moves: [TURN_EDGE_OVER, PAIR_EDGES] },
      {
        id: "practice",
        cases: [
          PAIR_EDGES,
          `y ${PAIR_EDGES}`,
          `R ${PAIR_EDGES}`,
          `U' L' ${PAIR_EDGES}`,
          `F2 ${PAIR_EDGES}`,
          `${TURN_EDGE_OVER} ${PAIR_EDGES}`,
          `${PAIR_EDGES} U R' ${PAIR_EDGES}`,
        ],
      },
    ],
    7
  ),
  makeStageLesson("bigRest", [], 7),
  {
    id: "bigFlip",
    level: 7,
    steps: [
      { id: "look", setup: big.invertAlgorithm(FLIP_EDGE) },
      {
        id: "moves",
        goal: "bigRest",
        focus: getStage("yellowCross").shown,
        moves: ["r U2 x", "r U2 r U2 r'", "U2 l U2 r'", "U2 r U2 r'", "U2 r'"],
      },
      {
        id: "practice",
        goal: "bigRest",
        focus: getStage("yellowCross").shown,
        cases: ["", "U ", "U' ", "U2 ", "y "].map(
          (turn) => `${turn}${FLIP_EDGE}`
        ),
      },
    ],
  },
  {
    id: "bigSwap",
    level: 7,
    steps: [
      { id: "look", setup: big.invertAlgorithm(SWAP_EDGES) },
      {
        id: "moves",
        goal: "bigRest",
        moves: ["r2", "F2 U2", "r2 R2", "U2 F2", "r2"],
      },
      {
        id: "practice",
        goal: "bigRest",
        cases: ["", "U ", "U' ", "y "].map((turn) => `${turn}${SWAP_EDGES}`),
      },
    ],
  },
  {
    id: "bigSolve",
    level: 7,
    steps: [
      { id: "full", goal: "bigRest", mixedStage: "bigFirst", showStages: true },
    ],
  },
];

const YAU_LESSONS = [
  {
    id: "yauMeet",
    level: 9,
    steps: [
      { id: "idea", shown: getStage("yauThree").shown },
      { id: "plan", shown: getStage("yauEdges").shown },
    ],
  },
  makeStageLesson(
    "yauThree",
    [
      { id: "pair", end: WHITE_LEFT, moves: ["r", "F'"] },
      // U' also brings a finished edge back, but the green one is what counts.
      {
        id: "turnFirst",
        focus: ["DF"],
        end: WHITE_LEFT,
        moves: ["U'", "r2", "F"],
      },
      { id: "order", end: WHITE_LEFT, moves: ["r'", "L", "F'", "L'"] },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "r F' r B",
          "r2 F r' U",
          "U r F' r' B'",
          "r' L F' L' r2 B'",
          "F' r2 D' r F'",
          "r B' U r' F",
        ],
      },
    ],
    9
  ),
  makeStageLesson(
    "yauSides",
    [
      { id: "gap", end: WHITE_LEFT, moves: ["r U2 r'"] },
      { id: "bring", end: WHITE_LEFT, moves: ["x L", "U", "x' L'", "r U2 r'"] },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "r U2 r'",
          "r U r'",
          "U r' U' r",
          "x L r U2 r'",
          "x L U x' L' r U2 r'",
          "r U2 r' x' L' r U r'",
        ],
      },
    ],
    9
  ),
  makeStageLesson(
    "yauCross",
    [
      { id: "join", moves: ["u'", "R U R'", "u", "U' F2"] },
      {
        id: "practice",
        cases: [
          `${JOIN_UPPER} U' F2`,
          `${JOIN_UPPER_LEFT} U F2`,
          `U ${JOIN_UPPER} U' F2`,
          `R U' R' ${JOIN_UPPER} U' F2`,
          `y ${JOIN_UPPER} U' F2`,
          `F' ${JOIN_UPPER_LEFT} U F2`,
        ],
      },
    ],
    9
  ),
  makeStageLesson(
    "yauEdges",
    [
      { id: "join", moves: ["u'", "R U R'", "u"] },
      { id: "left", moves: ["u", "L' U' L", "u'"] },
      { id: "choose", moves: ["U", JOIN_UPPER] },
      { id: "lastTwo", moves: [PAIR_EDGES] },
      {
        id: "practice",
        cases: [
          JOIN_UPPER,
          JOIN_UPPER_LEFT,
          `y ${JOIN_UPPER}`,
          `U' ${JOIN_UPPER}`,
          `U R' U R ${JOIN_UPPER}`,
          `${JOIN_UPPER} U y ${JOIN_UPPER_LEFT}`,
          `U ${PAIR_EDGES}`,
        ],
      },
    ],
    9
  ),
  makeStageLesson(
    "yauRest",
    [
      {
        id: "single",
        focus: getStage("yellowCross").shown,
        moves: ["F", "U R U' R'", "F'"],
      },
      { id: "wrong" },
    ],
    9
  ),
  {
    id: "yauSolve",
    level: 9,
    steps: [
      {
        id: "full",
        goal: "yauRest",
        mixedStage: "bigFirst",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const HUGE_LESSONS = [
  {
    id: "hugeMeet",
    level: 8,
    steps: [
      { id: "pieces", tour: "around" },
      {
        id: "moves",
        focus: [],
        isDemo: true,
        moves: ["r", "r'", "l'", "l", "M'", "M"],
      },
      { id: "plan", shown: getStage("hugeEdges").shown },
    ],
  },
  makeStageLesson(
    "hugeFirst",
    [
      { id: "three", moves: ["r", "U2", "r'"] },
      { id: "two", moves: ["r", "U", "r'"] },
      { id: "corner", moves: ["r U l'", "U' r'", "U l"] },
      { id: "side", moves: ["r U M'", "U' r'", "U M"] },
      {
        id: "practice",
        cases: [
          "r U2 r'",
          "r U r'",
          INSERT_CORNER_PIECE,
          INSERT_SIDE_PIECE,
          `F ${INSERT_CORNER_PIECE}`,
          `U' ${INSERT_SIDE_PIECE}`,
          `y ${INSERT_SIDE_PIECE}`,
          `F' U r U2 r' ${INSERT_CORNER_PIECE}`,
        ],
      },
    ],
    8,
    "hugeFirst",
    { tour: "around" }
  ),
  makeStageLesson(
    "hugeSides",
    [
      { id: "hold", end: WHITE_LEFT, moves: ["z", "r U2 r'"] },
      {
        id: "lastTwo",
        end: WHITE_LEFT,
        moves: [INSERT_CORNER_PIECE, INSERT_SIDE_PIECE],
      },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "z r U2 r'",
          "z x r U r'",
          `z ${INSERT_CORNER_PIECE}`,
          `z ${INSERT_SIDE_PIECE}`,
          `z F' ${INSERT_SIDE_PIECE}`,
          `z U2 ${INSERT_CORNER_PIECE}`,
          `z F r U' r' F' ${INSERT_CORNER_PIECE}`,
        ],
      },
    ],
    8
  ),
  makeStageLesson(
    "hugeEdges",
    [
      { id: "upper", moves: ["u'", "R U R'", "u"] },
      { id: "lower", moves: ["d", "R U R'", "d'"] },
      { id: "over", moves: [TURN_EDGE_OVER, JOIN_UPPER] },
      {
        id: "practice",
        // Each of them takes two or three joins to get to nine edges.
        cases: [
          [JOIN_UPPER, "F2 U2", JOIN_LOWER, "L U'", JOIN_UPPER],
          [JOIN_LOWER, "y U'", JOIN_UPPER, "D' F", JOIN_LOWER],
          [JOIN_UPPER, "D L2", JOIN_UPPER, "y R", JOIN_LOWER],
          [JOIN_LOWER, "L' U2", JOIN_LOWER, "y' D2 F'", JOIN_UPPER],
          [JOIN_UPPER, "y2 U", JOIN_LOWER, "F2 D", JOIN_LOWER],
        ].map((parts) => parts.join(" ")),
      },
    ],
    8
  ),
  makeStageLesson(
    "hugeLast",
    [
      { id: "exchange", moves: ["u'", "R U R'", "F R' F' R", "u"] },
      { id: "look", setup: huge.invertAlgorithm(FLIP_OUTER_PARTS) },
      {
        id: "flip",
        moves: [
          "r U2 x",
          "r U2 r U2 r' M",
          "U2 l U2 r'",
          "U2 r U2 r'",
          "U2 r'",
        ],
      },
      {
        id: "practice",
        cases: [
          PAIR_EDGES,
          `y ${PAIR_EDGES}`,
          `F2 ${PAIR_EDGES}`,
          `${TURN_EDGE_OVER} ${PAIR_EDGES}`,
          FLIP_OUTER_PARTS,
          `U ${FLIP_OUTER_PARTS}`,
          `F' ${FLIP_OUTER_PARTS}`,
        ],
      },
    ],
    8
  ),
  makeStageLesson("hugeRest", [], 8),
  {
    id: "hugeSolve",
    level: 8,
    steps: [
      {
        id: "full",
        goal: "hugeRest",
        mixedStage: "hugeFirst",
        showStages: true,
      },
    ],
  },
];

const HUGE_YAU_LESSONS = [
  {
    id: "hugeYauMeet",
    level: 11,
    steps: [
      { id: "idea", shown: getStage("hugeYauThree").shown },
      { id: "plan", shown: getStage("hugeYauEdges").shown },
    ],
  },
  makeStageLesson(
    "hugeYauThree",
    [
      { id: "middle", end: WHITE_LEFT, moves: ["M'", "r", "F'"] },
      // U' also brings a finished edge back, but the green one is what counts.
      {
        id: "turnFirst",
        focus: ["DF"],
        end: WHITE_LEFT,
        moves: ["U'", "M2 r2", "F"],
      },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "M' r F' r M' B",
          "r2 M2 F r' M U",
          "U r M' F' r' B'",
          "M' r' L F' L' r2 B'",
          "F' M2 r2 D' r F'",
          "r M2 B' U M r' F",
        ],
      },
    ],
    11
  ),
  makeStageLesson(
    "hugeYauSides",
    [
      { id: "corner", end: WHITE_LEFT, moves: ["r U r'", "U r U2 r'"] },
      { id: "side", end: WHITE_LEFT, moves: ["r U M'", "U' r'", "U M"] },
      {
        id: "practice",
        end: WHITE_LEFT,
        cases: [
          "r U2 r'",
          "r U r'",
          ADD_CORNER_PIECE.back,
          ADD_CORNER_PIECE.front,
          INSERT_SIDE_PIECE,
          `U' ${ADD_CORNER_PIECE.back}`,
          `x L ${INSERT_SIDE_PIECE}`,
          `x L U x' L' ${INSERT_SIDE_PIECE}`,
        ],
      },
    ],
    11
  ),
  makeStageLesson(
    "hugeYauCross",
    [
      { id: "left", moves: ["d'", "L' U' L", "d", "F2"] },
      {
        id: "practice",
        cases: [
          `${JOIN_UPPER} U' F2`,
          `${JOIN_LOWER} F2`,
          `${JOIN_UPPER_LEFT} U F2`,
          `${JOIN_LOWER_LEFT} F2`,
          `U ${JOIN_LOWER} F2`,
          `y ${JOIN_UPPER} U' F2`,
          `R U' R' ${JOIN_LOWER_LEFT} F2`,
        ],
      },
    ],
    11
  ),
  makeStageLesson(
    "hugeYauEdges",
    [
      { id: "left", moves: ["u", "L' U' L", "u'"] },
      { id: "choose", moves: ["U", JOIN_UPPER] },
      {
        id: "practice",
        cases: [
          JOIN_UPPER,
          JOIN_LOWER,
          JOIN_UPPER_LEFT,
          JOIN_LOWER_LEFT,
          `y ${JOIN_LOWER}`,
          `U' ${JOIN_UPPER}`,
          `U R' U R ${JOIN_LOWER}`,
          `${JOIN_UPPER} U y ${JOIN_LOWER_LEFT}`,
        ],
      },
    ],
    11
  ),
  makeStageLesson(
    "hugeYauLast",
    [
      {
        id: "swapped",
        moves: [
          "R U R'",
          "r U2 x r U2 r U2 r' M",
          "U2 l U2 r' U2 r U2 r' U2 r'",
          "R U' R'",
          PAIR_EDGES,
        ],
      },
      {
        id: "practice",
        cases: [
          PAIR_EDGES,
          `y ${PAIR_EDGES}`,
          `R U R' U' ${PAIR_EDGES}`,
          `${TURN_EDGE_OVER} ${PAIR_EDGES}`,
          FLIP_OUTER_PARTS,
          `U ${FLIP_OUTER_PARTS}`,
          `R U R' ${FLIP_OUTER_PARTS} R U' R' ${PAIR_EDGES}`,
        ],
      },
    ],
    11
  ),
  makeStageLesson(
    "hugeYauRest",
    [
      { id: "lastEdges", moves: ["R U'", "R U R U R", "U' R' U' R2"] },
      { id: "others" },
      {
        id: "practice",
        cases: Object.values(SINGLE_LAST_EDGES).flatMap((algorithm) => [
          algorithm,
          `y ${algorithm}`,
        ]),
      },
    ],
    11
  ),
  {
    id: "hugeYauSolve",
    level: 11,
    steps: [
      {
        id: "full",
        goal: "hugeYauRest",
        mixedStage: "hugeFirst",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const BLIND_LESSONS = [
  {
    id: "blindMeet",
    level: 13,
    steps: [
      { id: "idea", tour: "around", setup: "R U' F2 R' U F'" },
      {
        id: "watch",
        letters: "all",
        moves: ["C", "O"].map((letter) => getLetterMoves(letter)),
      },
      { id: "plan" },
    ],
  },
  {
    id: "blindNames",
    level: 13,
    steps: [
      {
        id: "hold",
        shown: ["DBL"],
        view: BELOW,
        tour: "around",
        setup: "R U' F2 R' U F'",
      },
      { id: "top", letters: "ABCD" },
      { id: "sides", letters: "EFGHIJKLMNOP", tour: "aside" },
      { id: "others", letters: "QRSTUVWX", view: BELOW, tour: "around" },
      { id: "corner", letters: "AERCMJ", tour: "aside" },
      {
        id: "quiz",
        questions: [
          "letterOnTop",
          "letterInFront",
          "letterRight",
          "letterLeft",
          "letterBack",
          "letterBelow",
        ],
      },
    ],
  },
  {
    id: "blindFollow",
    level: 13,
    solve: solveBlind,
    steps: [
      {
        // It starts solved, like the next one of these.
        id: "home",
        letters: "all",
        isDemo: true,
        end: "R U'",
        moves: ["R", "U'"],
      },
      { id: "quiz", questions: ["belongs", "belongs", "belongs"] },
      {
        id: "chain",
        letters: "all",
        setup: invertAlgorithm(getMovesOfLetters(["M", "I", "T"])),
      },
      { id: "guided", task: "write", count: 3, isGuided: true },
      { id: "colours", task: "write", count: 4 },
    ],
  },
  {
    id: "blindSwap",
    level: 14,
    solve: solveBlind,
    steps: [
      { id: "goal", letters: "AP", setup: invertAlgorithm(CORNER_SWAP) },
      {
        id: "moves",
        letters: "AP",
        moves: ["R U' R' U'", "R U R' F'", REPEATED, "R' F R"],
      },
      {
        id: "memory",
        goal: "blindCorners",
        isMemory: true,
        cases: [CORNER_SWAP],
      },
    ],
  },
  {
    id: "blindCorners",
    level: 14,
    solve: solveBlind,
    steps: [
      { id: "one", letters: "AMP", moves: getLetterGroups("M") },
      { id: "two", letters: "ADP", moves: getLetterGroups("D") },
      {
        id: "rule",
        letters: "AP",
        isDemo: true,
        end: "R F D",
        moves: ["R", "F", "D"],
      },
      {
        id: "practice",
        goal: "blindCorners",
        letters: "all",
        hasSwap: true,
        cases: USED_LETTERS.mini.map((letter) => getLetterMoves(letter)),
      },
    ],
  },
  {
    id: "blindLoops",
    level: 14,
    solve: solveBlind,
    steps: [
      {
        id: "early",
        letters: "all",
        setup: invertAlgorithm(getMovesOfLetters(["C", "O", "C"])),
      },
      {
        id: "again",
        letters: "all",
        moves: ["C", "O", "C"].map((letter) => getLetterMoves(letter)),
      },
      {
        id: "twisted",
        letters: "all",
        setup: invertAlgorithm(getMovesOfLetters(["C", "J"])),
      },
      { id: "write", task: "write", minLoops: 2 },
    ],
  },
  {
    id: "blindMemory",
    level: 14,
    solve: solveBlind,
    steps: [
      { id: "words" },
      { id: "four", task: "remember", count: 4 },
      { id: "eight", task: "remember", count: 8 },
    ],
  },
  {
    id: "blindSolve",
    level: 14,
    solve: solveBlind,
    steps: [
      { id: "short", task: "blind", count: 4 },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindCorners",
        mixedStage: "blindCorners",
        count: 4,
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", shown: ["DBL"], view: BELOW, setup: "R U' F2 R' U F'" },
      { id: "next" },
    ],
  },
];

// One or two turns are enough for these.
const EASY_EDGES = [..."DLRXFHJNPTUVW"];

const makeEdgeGroups = (letter) => getLetterGroups(letter, "edges");

const makeEdgeCases = (letters) =>
  letters.map((letter) => getLetterMoves(letter, "edges"));

// The corners stay grey, as the swap also moves two of them.
const BLIND_EDGE_LESSONS = [
  {
    id: "blindEdgeNames",
    steps: [
      { id: "hold", tour: "around" },
      { id: "sides", letters: "all", tour: "around" },
      { id: "two", letters: "CIBM" },
      {
        id: "quiz",
        questions: [
          "edgeOnTop",
          "edgeInFront",
          "edgeRight",
          "edgeLeft",
          "edgeBack",
          "edgeBelow",
        ],
      },
    ],
  },
  {
    id: "blindEdgeFollow",
    steps: [
      {
        id: "chain",
        letters: "all",
        setup: invertAlgorithm(getMovesOfLetters(["J", "C", "O"], "edges")),
      },
      { id: "quiz", questions: ["edgeBelongs", "edgeBelongs", "edgeBelongs"] },
      { id: "guided", task: "write", count: 3, isGuided: true },
      { id: "colours", task: "write", count: 5 },
      {
        id: "flipped",
        letters: "all",
        setup: invertAlgorithm(getMovesOfLetters(["C", "I"], "edges")),
      },
      { id: "write", task: "write", minLoops: 2 },
    ],
  },
  {
    id: "blindEdgeSwap",
    steps: [
      {
        id: "goal",
        shown: ALL_STICKERS,
        letters: "BD",
        setup: invertAlgorithm(SWAP_RIGHT_CORNERS),
      },
      {
        id: "moves",
        shown: ALL_STICKERS,
        letters: "BD",
        moves: ["R U R' U'", "R' F R2", "U' R' U'", "R U R' F'"],
      },
      {
        id: "memory",
        goal: "blindEdges",
        isMemory: true,
        cases: [SWAP_RIGHT_CORNERS],
      },
    ],
  },
  {
    id: "blindEdges",
    steps: [
      { id: "left", letters: "BDL", moves: makeEdgeGroups("L") },
      { id: "lower", letters: "BDJ", moves: makeEdgeGroups("J") },
      { id: "bottom", letters: "BDV", moves: makeEdgeGroups("V") },
      {
        id: "easy",
        goal: "blindEdges",
        letters: "all",
        hasSwap: true,
        cases: makeEdgeCases(EASY_EDGES),
      },
      { id: "far", letters: "BDI", moves: makeEdgeGroups("I") },
      { id: "change", letters: "BDE", moves: makeEdgeGroups("E") },
      {
        id: "rule",
        letters: "BD",
        focus: [],
        isDemo: true,
        end: "L l D d",
        moves: ["L", "l", "D", "d"],
      },
      {
        id: "practice",
        goal: "blindEdges",
        letters: "all",
        hasSwap: true,
        cases: makeEdgeCases(USED_LETTERS.edges),
      },
    ],
  },
  {
    id: "blindEdgeSolve",
    steps: [
      { id: "twelve", task: "remember", count: 12 },
      { id: "short", task: "blind", count: 6 },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindEdges",
        mixedStage: "blindEdges",
        count: 4,
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around" },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 15,
  letterKind: "edges",
  solve: solveBlindEdges,
  steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_EDGES, ...step })),
}));

// What is different when a 3x3 has both kinds of pieces.
const BLIND_SURPRISES = [
  {
    id: "blindBigCorners",
    level: 16,
    letterKind: "corners",
    solve: solveBlind,
    steps: [
      { id: "same", letters: "all", tour: "around" },
      { id: "far", letters: "AXP", moves: getLetterGroups("X") },
      {
        id: "practice",
        goal: "blindCorners",
        letters: "all",
        hasSwap: true,
        cases: ["H", "S", "X"].map((letter) => getLetterMoves(letter)),
      },
      { id: "write", task: "write" },
      {
        id: "edges",
        shown: ALL_STICKERS,
        letters: "AP",
        setup: invertAlgorithm(CORNER_SWAP),
      },
    ].map((step) => ({ shown: CENTRES_AND_CORNERS, ...step })),
  },
  {
    id: "blindOdd",
    level: 16,
    letterKind: "both",
    solve: solveBlindWhole,
    steps: [
      { id: "why", setup: invertAlgorithm(ODD_REPAIR) },
      {
        id: "moves",
        moves: ["U'", "L U2 L' U2", "L F'", "L' U' L U", "L F L2", "U2"],
      },
      {
        id: "memory",
        goal: "blindOdd",
        isMemory: true,
        cases: [ODD_REPAIR],
      },
      {
        id: "watch",
        moves: [
          getLetterMoves("L", "edges"),
          ODD_REPAIR,
          getLetterMoves("M", "corners"),
        ],
      },
      {
        id: "practice",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: { edges: 1, corners: 1 },
        hasSwap: true,
      },
    ],
  },
];

const BLIND_WHOLE_LESSONS = [
  {
    id: "blindPlan",
    steps: [
      { id: "order", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      {
        id: "watch",
        moves: [
          getLetterMoves("L", "edges"),
          getLetterMoves("V", "edges"),
          getLetterMoves("M", "corners"),
          getLetterMoves("O", "corners"),
        ],
      },
      { id: "stories" },
      { id: "sixteen", task: "remember", count: 16 },
    ],
  },
  {
    id: "blindWhole",
    steps: [
      { id: "short", task: "blind", count: { edges: 4, corners: 2 } },
      { id: "odd", task: "blind", count: { edges: 5, corners: 3 } },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: [
          { edges: 2, corners: 2 },
          { edges: 3, corners: 1 },
        ],
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      { id: "next" },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 17,
  letterKind: "both",
  solve: solveBlindWhole,
}));

// With M2, every exercise has an even number of letters for the edges. So one letter
// comes together with A, which is only one move.
const makeM2Pairs = (letters) =>
  letters.map((letter) => getMovesOfLetters([letter, "A"], "m2"));

const makeM2Groups = (letter, numBefore) =>
  getLetterGroups(letter, "m2", numBefore);

// These need three turns at most, and always in the same way.
const SIDE_LETTERS = [..."JTVLRXMOPEGF"];
const MIDDLE_LETTERS = [..."CIWS"];

const BLIND_M2_LESSONS = [
  ...[
    {
      id: "blindFastMeet",
      steps: [
        { id: "why", tour: "around" },
        {
          id: "move",
          shown: ALL_STICKERS,
          letters: "UA",
          focus: ["DF", "UB"],
          moves: ["M2"],
          end: "M2",
        },
        { id: "guided", task: "write", count: 4, isGuided: true },
        { id: "write", task: "write" },
      ],
    },
    {
      id: "blindFastSides",
      steps: [
        {
          id: "right",
          letters: "UAJ",
          moves: [...makeM2Groups("J"), "M2"],
        },
        { id: "left", letters: "UAL", moves: [...makeM2Groups("L"), "M2"] },
        { id: "back", letters: "UAM", moves: [...makeM2Groups("M"), "M2"] },
        {
          id: "easy",
          goal: "blindEdges",
          letters: "all",
          cases: makeM2Pairs(SIDE_LETTERS),
        },
        { id: "front", letters: "UAB", moves: [...makeM2Groups("B"), "M2"] },
        { id: "below", letters: "UAH", moves: [...makeM2Groups("H"), "M2"] },
        {
          id: "practice",
          goal: "blindEdges",
          letters: "all",
          cases: makeM2Pairs([...SIDE_LETTERS, ..."BDHN", ..."BDHN"]),
        },
      ],
    },
    {
      id: "blindFastMiddle",
      steps: [
        { id: "two", letters: "UAC", moves: [...makeM2Groups("C"), "M2"] },
        { id: "long", letters: "UAI", moves: [...makeM2Groups("I"), "M2"] },
        {
          id: "trade",
          letters: "UAC",
          moves: ["M2", ...makeM2Groups("C", 1)],
        },
        {
          id: "flipped",
          letters: "UAQ",
          moves: [...makeM2Groups("Q"), ...makeM2Groups("J", 1)],
        },
        {
          id: "practice",
          goal: "blindEdges",
          letters: "all",
          cases: [
            ...makeM2Pairs(MIDDLE_LETTERS),
            ...MIDDLE_LETTERS.map((letter) =>
              getMovesOfLetters(["A", letter], "m2")
            ),
            getMovesOfLetters(["Q", "J"], "m2"),
          ],
        },
      ],
    },
    {
      id: "blindFastSolve",
      steps: [
        { id: "short", task: "blind", count: 6 },
        { id: "full", task: "blind" },
        {
          id: "turns",
          goal: "blindEdges",
          mixedStage: "blindEdges",
          count: 4,
          hasCover: true,
        },
        { id: "real", tour: "around" },
      ],
    },
  ].map((lesson) => ({
    ...lesson,
    letterKind: "m2",
    solve: solveBlindM2,
    steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_EDGES, ...step })),
  })),
  {
    id: "blindFastWhole",
    letterKind: "bothM2",
    solve: solveBlindWholeM2,
    steps: [
      {
        id: "watch",
        moves: [
          getLetterMoves("J", "m2"),
          M2_REPAIR,
          getLetterMoves("M", "corners"),
        ],
      },
      { id: "memory", goal: "blindOdd", isMemory: true, cases: [M2_REPAIR] },
      {
        id: "practice",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: { edges: 1, corners: 1 },
        hasSwap: true,
      },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: [
          { edges: 2, corners: 2 },
          { edges: 3, corners: 1 },
        ],
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      { id: "next" },
    ],
  },
].map((lesson) => ({ ...lesson, level: 18 }));

export const LESSONS = [
  {
    id: "meet",
    level: 0,
    // The next lesson explains the letters.
    hidesLetters: true,
    steps: [
      { id: "faces", tour: "around" },
      { id: "turns", isDemo: true, moves: ["R U' F", "F' U R'"] },
      { id: "pieces", tour: "around" },
      {
        id: "centres",
        isDemo: true,
        shown: CENTRES,
        moves: ["R", "U", "F'", "L2"],
      },
      {
        id: "edges",
        tour: "around",
        shown: [...WHITE_EDGES, ...MIDDLE_EDGES, ...YELLOW_EDGES],
      },
      {
        id: "flipped",
        isDemo: true,
        shown: [...CENTRES, "FR"],
        moves: ["F'", "U'", "R'"],
      },
      {
        id: "corners",
        tour: "around",
        shown: [...WHITE_CORNERS, ...YELLOW_CORNERS],
      },
      { id: "slices", isDemo: true, moves: ["D", "D'", "U", "U'"] },
      {
        id: "layers",
        isDemo: true,
        shown: getStage("corners").shown,
        view: BELOW,
        moves: ["D'"],
      },
      {
        id: "quiz",
        questions: ["corner", "edge", "centre", "topLayer", "edgePlace"],
      },
    ],
  },
  {
    id: "moves",
    level: 0,
    steps: [
      // These start with a solved cube, on which a turn is easy to see.
      {
        id: "letters",
        isDemo: true,
        hasClock: true,
        end: "R L U D F B",
        moves: ["R", "L", "U", "D", "F", "B"],
        views: ["R", "L", "U", "D", "F", "B"],
      },
      { id: "quiz", questions: ["sideLetter", "frontLetter", "hiddenLetter"] },
      {
        id: "sides",
        isDemo: true,
        hasClock: true,
        end: "R L R L",
        moves: ["R", "L", "R", "L"],
        // From their own sides, and then from the front.
        views: ["R", "L", "right", "left"],
      },
      {
        id: "first",
        goal: SOLVED,
        showCaseMoves: true,
        cases: ["R", "U", "F", "L", "D"],
      },
      {
        id: "amounts",
        isDemo: true,
        hasClock: true,
        end: "R R' R2 U U' U2",
        moves: ["R", "R'", "R2", "U", "U'", "U2"],
        views: ["R", "R", "R", "U", "U", "U"],
      },
      {
        id: "clock",
        questions: ["clockRight", "clockLeft", "clockTop", "clockHidden"],
      },
      { id: "holding", isDemo: true, moves: ["y", "y'", "x", "x'"] },
      {
        id: "practice",
        goal: SOLVED,
        showCaseMoves: true,
        cases: ["R U", "F' U2", "L D' R", REPEATED, "L' U' L U"],
      },
    ],
  },
  makeStageLesson("cross", [
    { id: "daisy", setup: DAISY },
    {
      id: "lift",
      isDemo: true,
      shown: [...CENTRES, "DR"],
      end: DAISY,
      moves: ["R"],
    },
    {
      id: "room",
      isDemo: true,
      // The petals turn away, but it is about this edge.
      focus: ["DR"],
      end: DAISY,
      moves: ["U", "R"],
    },
    {
      id: "twice",
      isDemo: true,
      shown: [...CENTRES, "DF"],
      end: DAISY,
      moves: ["F2"],
    },
    {
      id: "flip",
      isDemo: true,
      shown: [...CENTRES, "DR"],
      end: DAISY,
      moves: ["F", "R"],
    },
    {
      id: "lower",
      // Blue is at the back, so the whole cube turns before the last one.
      end: "y",
      moves: ["U' R2", "U2 F2", "U' L2", "y R2"],
    },
    { id: "quiz", questions: ["whiteEdge", "flippedPetal", "petal"] },
    { id: "practice", cases: ["U F2", "R2 U' F2", "U' R2 U2 F2", "U2 L2 F2"] },
  ]),
  makeStageLesson("corners", [
    {
      id: "find",
      isDemo: true,
      focus: ["DFR"],
      // There all the colours of the piece can be seen.
      views: ["left"],
      end: invertAlgorithm(REPEATED),
      moves: ["U'"],
    },
    { id: "once", moves: ["R", "U", "R'", "U'"] },
    { id: "threeTimes", moves: repeat(REPEATED, 3) },
    { id: "fiveTimes", moves: repeat(REPEATED, 5) },
    { id: "stuck", moves: [REPEATED, repeat(REPEATED, 3).join(" ")] },
    { id: "quiz", questions: ["whiteCorner", "cornerPlace", "cornerPlace"] },
    {
      id: "practice",
      cases: [
        REPEATED,
        `U ${REPEATED}`,
        repeat(REPEATED, 3).join(" "),
        `U' ${repeat(REPEATED, 3).join(" ")}`,
        repeat(REPEATED, 5).join(" "),
      ],
    },
    { id: "memory", isMemory: true, cases: [REPEATED] },
  ]),
  makeStageLesson("middle", [
    {
      id: "find",
      isDemo: true,
      focus: ["FR"],
      // There all the colours of the piece can be seen.
      views: ["left"],
      end: invertAlgorithm(MIDDLE_RIGHT),
      moves: ["U'"],
    },
    { id: "right", moves: ["U R U' R'", "U' F' U F"] },
    { id: "left", moves: ["U' L' U L", "U F U' F'"] },
    { id: "stuck", moves: [MIDDLE_RIGHT, "U2", MIDDLE_RIGHT] },
    { id: "quiz", questions: ["noYellow", "middlePlace", "noYellow"] },
    {
      id: "practice",
      cases: [
        MIDDLE_RIGHT,
        MIDDLE_LEFT,
        `U ${MIDDLE_RIGHT}`,
        `U' ${MIDDLE_LEFT}`,
        `y ${MIDDLE_RIGHT}`,
      ],
    },
    { id: "memory", isMemory: true, cases: [MIDDLE_RIGHT, MIDDLE_LEFT] },
  ]),
  makeStageLesson("yellowCross", [
    { id: "line", moves: ["F", "R U R' U'", "F'"] },
    { id: "angle", moves: repeat(YELLOW_CROSS, 2) },
    { id: "dot", moves: [YELLOW_CROSS, "U2", YELLOW_CROSS, YELLOW_CROSS] },
    {
      id: "practice",
      cases: [
        YELLOW_CROSS,
        `U ${YELLOW_CROSS}`,
        `${YELLOW_CROSS} ${YELLOW_CROSS}`,
        `U' ${YELLOW_CROSS} ${YELLOW_CROSS}`,
        `${YELLOW_CROSS} U2 ${YELLOW_CROSS} ${YELLOW_CROSS}`,
      ],
    },
    { id: "memory", isMemory: true, cases: [YELLOW_CROSS] },
  ]),
  makeStageLesson("yellowEdges", [
    { id: "neighbours", moves: [YELLOW_EDGE, "U"] },
    {
      id: "opposite",
      lookRound: [0, 2],
      moves: [YELLOW_EDGE, "U2", "y", YELLOW_EDGE, "U"],
    },
    { id: "quiz", questions: ["matchingEdge", "matchingEdge"] },
    {
      id: "practice",
      cases: [
        `${YELLOW_EDGE} U`,
        `U ${YELLOW_EDGE} U`,
        `y ${YELLOW_EDGE} U`,
        `${YELLOW_EDGE} U2 y ${YELLOW_EDGE} U`,
      ],
    },
    { id: "memory", isMemory: true, cases: [YELLOW_EDGE] },
  ]),
  makeStageLesson(
    "placeCorners",
    [
      { id: "cycle", moves: [CORNER_CYCLE] },
      { id: "twice", lookRound: [0, 1], moves: repeat(CORNER_CYCLE, 2) },
      { id: "quiz", questions: ["placedCorner", "placedCorner"] },
      {
        id: "practice",
        cases: [
          CORNER_CYCLE,
          `y ${CORNER_CYCLE}`,
          `y' ${CORNER_CYCLE}`,
          `${CORNER_CYCLE} ${CORNER_CYCLE}`,
        ],
      },
      { id: "memory", isMemory: true, cases: [CORNER_CYCLE] },
    ],
    1,
    "placeCorners",
    TWISTED
  ),
  makeStageLesson(
    "twistCorners",
    [
      { id: "warning", ...HALF_TWISTED },
      { id: "two", moves: [TWO_TWISTS, "U", FOUR_TWISTS, "U'"] },
      {
        id: "three",
        moves: [TWO_TWISTS, "U", TWO_TWISTS, "U", TWO_TWISTS, "U2"],
      },
      { id: "quiz", questions: ["twistedCorner", "workingCorner"] },
      {
        id: "practice",
        cases: TWISTED_CASES,
      },
      // Only this corner is wrong, and the algorithm repairs the rest too.
      { id: "memory", isMemory: true, goal: SOLVED, cases: [TWO_TWISTS] },
    ],
    1,
    "twistCorners",
    TWISTED
  ),
  {
    id: "solve",
    level: 1,
    steps: [
      {
        id: "full",
        goal: SOLVED,
        mixedStage: "cross",
        showStages: true,
      },
    ],
  },
  makeStageLesson(
    "shortCross",
    [
      { id: "middle", moves: ["R'", "L"] },
      { id: "flippedTop", moves: ["U'", "R'", "F", "R"] },
      { id: "flippedBottom", moves: ["F'", "D", "R'", "D'"] },
      { id: "order", moves: ["R2", "D'"] },
      {
        id: "practice",
        cases: [
          "R' L",
          "D R'",
          "U F2",
          "U' R' F R",
          "F' D R' D'",
          "R2 D'",
          "B L'",
          "L2 F2 D",
        ],
      },
    ],
    2,
    "cross"
  ),
  makeStageLesson(
    "pairs",
    [
      { id: "joinedFront", moves: PAIR_INSERTS.joinedFront.split(" ") },
      { id: "joinedRight", moves: PAIR_INSERTS.joinedRight.split(" ") },
      { id: "apartBack", moves: [PAIR_INSERTS.apartBack] },
      { id: "apartLeft", moves: [PAIR_INSERTS.apartLeft] },
      { id: "whiteUp", moves: ["R U2 R'", "U'", PAIR_INSERTS.apartBack] },
      { id: "stuck", moves: ["R U R'", "U'", PAIR_INSERTS.apartBack] },
      {
        id: "practice",
        cases: [
          PAIR_INSERTS.joinedFront,
          `U ${PAIR_INSERTS.joinedFront}`,
          PAIR_INSERTS.joinedRight,
          `U' ${PAIR_INSERTS.joinedRight}`,
          PAIR_INSERTS.apartBack,
          `U2 ${PAIR_INSERTS.apartBack}`,
          `y ${PAIR_INSERTS.apartLeft}`,
          "R U2 R' U' R U R'",
          "F' U2 F U F' U' F",
          "R U R' U' R U R'",
        ],
      },
    ],
    2
  ),
  makeStageLesson(
    "fastYellowCross",
    [
      {
        id: "wide",
        goal: undefined,
        shown: ALL_STICKERS,
        focus: [],
        isDemo: true,
        moves: ["f", "f'"],
      },
      { id: "angle", moves: ["f", REPEATED, "f'"] },
      { id: "dot", moves: [YELLOW_CROSS, WIDE_YELLOW_CROSS] },
      {
        id: "practice",
        cases: [
          YELLOW_CROSS,
          `U ${YELLOW_CROSS}`,
          WIDE_YELLOW_CROSS,
          `U2 ${WIDE_YELLOW_CROSS}`,
          `U' ${WIDE_YELLOW_CROSS}`,
          `${YELLOW_CROSS} ${WIDE_YELLOW_CROSS}`,
        ],
      },
      { id: "memory", isMemory: true, cases: [WIDE_YELLOW_CROSS] },
    ],
    2
  ),
  makeStageLesson(
    "yellowFace",
    [
      { id: "sune", moves: [YELLOW_FACE.sune] },
      { id: "antisune", moves: [YELLOW_FACE.antisune] },
      { id: "headlights", moves: ["R2 D R' U2", "R D' R' U2 R'"] },
      { id: "tShape", moves: ["r U R' U'", "r' F R F'"] },
      { id: "bowTie", moves: ["F'", "r U R' U'", "r' F R"] },
      { id: "twoSides", moves: ["R U R'", "U R U' R'", "U R U2 R'"] },
      { id: "oneSide", moves: ["R U2 R2", "U' R2 U' R2", "U2 R"] },
      {
        id: "practice",
        cases: Object.values(YELLOW_FACE).flatMap((algorithm, index) => [
          algorithm,
          `${["U", "U'", "U2"][index % 3]} ${algorithm}`,
        ]),
      },
      // Level 1 already asks for Sune.
      { id: "memory", isMemory: true, cases: [YELLOW_FACE.antisune] },
    ],
    2
  ),
  makeStageLesson(
    "lastCorners",
    [
      {
        id: "same",
        moves: ["R U R' U'", "R' F R2", "U' R' U'", "R U R' F'"],
      },
      {
        id: "diagonal",
        moves: ["F R U' R' U'", "R U R' F'", REPEATED, "R' F R F'"],
      },
      {
        id: "practice",
        cases: [
          SWAP_RIGHT_CORNERS,
          `U ${SWAP_RIGHT_CORNERS}`,
          `y ${SWAP_RIGHT_CORNERS} U`,
          SWAP_DIAGONAL_CORNERS,
          `U' ${SWAP_DIAGONAL_CORNERS}`,
        ],
      },
    ],
    2
  ),
  makeStageLesson(
    "lastEdges",
    [
      {
        id: "middle",
        goal: undefined,
        focus: [],
        isDemo: true,
        moves: ["M", "M'", "M2"],
      },
      { id: "frontToRight", moves: ["M2 U M", "U2", "M' U M2"] },
      { id: "frontToLeft", moves: ["M2 U' M", "U2", "M' U' M2"] },
      { id: "opposite", moves: ["M2 U M2", "U2", "M2 U M2"] },
      { id: "neighbours", moves: ["M' U M2 U", "M2 U M' U2", "M2 U'"] },
      {
        id: "practice",
        cases: Object.values(LAST_EDGES).flatMap((algorithm) => [
          algorithm,
          `y ${algorithm}`,
        ]),
      },
    ],
    2
  ),
  {
    id: "solveFaster",
    level: 2,
    steps: [
      { id: "full", goal: SOLVED, mixedStage: "cross", showStages: true },
    ],
  },
  {
    ...makeStageLesson(
      "freePairs",
      [
        { id: "left", moves: ["L'", "U", "L"] },
        { id: "back", moves: ["R' U R", "U'", "L U' L'"] },
        { id: "cornerIn", moves: ["U R U' R'", "U' F' U F"] },
        { id: "edgeIn", moves: ["R U R' U'", "R U R' U'", "R U R'"] },
        { id: "bothIn", moves: ["R U' R'", "U F' U2 F U2", "F' U F"] },
        {
          id: "practice",
          cases: [
            "L' U L",
            "U L' U L",
            "U' L' U' L",
            "R' U R",
            "U2 R' U R",
            "R' U' R",
            "L U' L'",
            "U L U L'",
            ...Object.values(STUCK_PAIRS),
          ],
        },
      ],
      2,
      "pairs"
    ),
    solve: solveSmoothly,
  },
  {
    id: "lookAhead",
    level: 2,
    solve: solveSmoothly,
    steps: [
      { id: "pauses" },
      {
        id: "next",
        shown: getStage("pairs").shown,
        goal: "pairs",
        moves: ["R U' R'", "U'", "L' U L"],
      },
      {
        id: "mixed",
        shown: getStage("pairs").shown,
        goal: "pairs",
        mixedStage: "pairs",
        showPauses: true,
      },
      {
        id: "flow",
        shown: getStage("pairs").shown,
        goal: "pairs",
        mixedStage: "cross",
        showPauses: true,
      },
    ],
  },
  {
    id: "lastPieces",
    level: 3,
    steps: [
      { id: "goal", setup: invertAlgorithm(`${LAST_PIECES.f} U`) },
      {
        id: "known",
        goal: "lastPieces",
        moves: ["R U R' U'", "R' F R2", "U' R' U'", "R U R' F'"],
      },
      {
        id: "look",
        tour: "aside",
        setup: invertAlgorithm(`${LAST_PIECES.jLeft} U`),
      },
    ],
  },
  makePackLesson("finishedSide", [
    {
      id: "jRight",
      moves: ["R U R' F'", REPEATED, "R' F R2", "U' R'", "U'"],
    },
    {
      id: "jLeft",
      moves: ["L' U' L F", "L' U' L U", "L F' L2", "U L", "U"],
    },
    {
      id: "f",
      moves: ["R' U' F'", REPEATED, "R' F R2", "U' R' U'", "R U R'", "U R"],
    },
  ]),
  makePackLesson("onlyCorners", [
    { id: "look", tour: "aside", setup: invertAlgorithm(LAST_PIECES.aBack) },
    { id: "aBack", moves: ["R' F", "R' B2 R", "F'", "R' B2 R2"] },
    { id: "aRight", moves: ["R2 B2 R", "F", "R' B2 R", "F' R"] },
    {
      id: "e",
      moves: ["R2 U R' U' y", REPEATED, REPEATED, "R U R' y'", "R U' R2"],
    },
  ]),
  makePackLesson("countPairs", [
    {
      id: "look",
      tour: "aside",
      setup: invertAlgorithm(`${LAST_PIECES.rRight} U'`),
    },
    {
      id: "rRight",
      moves: ["R' U2 R U2", "R' F", REPEATED, "R' F' R2", "U'"],
    },
    {
      id: "rLeft",
      moves: ["L U2 L' U2", "L F'", "L' U' L U", "L F L2", "U"],
    },
    {
      id: "v",
      moves: ["R' U R' U' y", "R' F' R2", "U' R' U", "R' F R F", "U'"],
    },
    {
      id: "y",
      moves: ["F R U' R' U'", "R U R' F'", REPEATED, "R' F R F'"],
    },
  ]),
  makePackLesson("firstGs", [
    { id: "look", tour: "aside", setup: invertAlgorithm(LAST_PIECES.gFront) },
    {
      id: "gFront",
      moves: ["R2 U R' U", "R' U' R U' R2", "U' D", "R' U R", "D'"],
    },
    {
      id: "gRightBack",
      moves: ["R' U' R", "U D'", "R2 U R' U", "R U' R U' R2", "D"],
    },
    {
      id: "nRight",
      moves: ["R U R' U", LAST_PIECES.jRight, "U2", "R U' R'"],
    },
  ]),
  makePackLesson("lastGs", [
    { id: "look", tour: "aside", setup: invertAlgorithm(LAST_PIECES.gBack) },
    {
      id: "gBack",
      moves: ["R2 U' R U'", "R U R' U R2", "U D'", "R U' R'", "D"],
    },
    {
      id: "gRightFront",
      moves: ["R U R'", "U' D", "R2 U' R U'", "R' U R' U R2", "D'"],
    },
    {
      id: "nLeft",
      moves: ["L' U' L U'", LAST_PIECES.jLeft, "U2", "L' U L"],
    },
  ]),
  {
    id: "wholeTop",
    level: 4,
    steps: [
      { id: "goal", setup: invertAlgorithm(WHOLE_TOP.smallLeft) },
      { id: "shapes", setup: invertAlgorithm(WHOLE_TOP.tLeft) },
    ].map((step) => ({ shown: getStage("wholeTop").shown, ...step })),
  },
  ...Object.entries(TOP_PACKS).map(makeTopLesson),
  {
    id: "solveFully",
    level: 4,
    solve: solveFully,
    steps: [
      {
        id: "full",
        goal: SOLVED,
        mixedStage: "cross",
        showStages: true,
        showPauses: true,
      },
    ],
  },
  {
    id: "topCorners",
    level: 10,
    steps: [
      { id: "goal", setup: invertAlgorithm(TOP_CORNERS.tSame) },
      { id: "colours", setup: invertAlgorithm(TOP_CORNERS.twoMixed) },
    ].map((step) => ({ shown: getStage("topCorners").shown, ...step })),
  },
  ...Object.entries(CORNER_PACKS).map(makeCornersLesson),
  {
    id: "solveWithCorners",
    level: 10,
    solve: solveWithCorners,
    steps: [
      {
        id: "full",
        goal: SOLVED,
        mixedStage: "cross",
        showStages: true,
        showPauses: true,
      },
    ],
  },
  {
    id: "winterTop",
    level: 12,
    steps: [
      { id: "goal", setup: invertAlgorithm(WINTER_TOP.upUpLeft) },
      { id: "look", setup: invertAlgorithm(WINTER_TOP.rightRightUp) },
      { id: "plain", goal: "winterTop", moves: ["R", "U'", "R'"] },
    ].map((step) => ({ shown: getStage("winterTop").shown, ...step })),
  },
  ...Object.entries(WINTER_PACKS).map(makeWinterLesson),
  {
    id: "winterSolve",
    level: 12,
    solve: solveWithLastPair,
    steps: [
      {
        id: "full",
        goal: SOLVED,
        mixedStage: "winterTop",
        // The yellow cross may be missing too.
        mixers: getStage("wholeTop").mixers,
        showPauses: true,
      },
    ],
  },
  ...MINI_LESSONS,
  ...PYRAMID_LESSONS,
  ...BIG_LESSONS,
  ...YAU_LESSONS,
  ...HUGE_LESSONS,
  ...HUGE_YAU_LESSONS,
  ...BLIND_LESSONS,
  ...BLIND_EDGE_LESSONS,
  ...BLIND_SURPRISES,
  ...BLIND_WHOLE_LESSONS,
  ...BLIND_M2_LESSONS,
  ...BLIND_PAIR_LESSONS,
  ...BLIND_EDGE_PAIR_LESSONS,
  ...BLIND_HALF_LESSONS,
  ...BLIND_CENTRE_LESSONS,
  ...BLIND_BIG_LESSONS,
  ...BLIND_EDGE_CENTRE_LESSONS,
  ...BLIND_HUGE_LESSONS,
];

// All the steps in order, so that the lessons follow each other.
export const STEPS = LESSONS.flatMap((lesson) =>
  lesson.steps.map((step, index) => ({
    ...step,
    shown: step.shown ?? ALL_STICKERS,
    lesson,
    key: `${lesson.id}/${step.id}`,
    number: index + 1,
  }))
);

export const getPuzzleSteps = (puzzle) =>
  STEPS.filter(({ lesson }) => getPuzzle(lesson) === puzzle);

// Where one inner layer of a big cube turns alone.
export const turnsInnerLayers = ({ letterKind }) =>
  ["halves", "centres", "big", "edgeCentres", "middleEdges", "huge"].includes(
    letterKind
  );

const LESSONS_WITH_MIDDLE = [
  "lastEdges",
  "solveFaster",
  ...Object.keys(PACKS),
  // From the first pack with a middle layer.
  "wholeTop",
  "solveFully",
  "solveWithCorners",
  "winterSolve",
  // With the two lower or the two left layers together.
  "blindEdges",
  "blindEdgeSolve",
  "blindOdd",
  "blindPlan",
  "blindWhole",
  // And those about M2, which are found by their letters.
  ...Object.keys(TOP_PACKS).slice(
    Object.values(TOP_PACKS).findIndex((pack) =>
      Object.values(pack).flat().join().includes("M")
    )
  ),
];

// Everywhere else, turning a middle layer can only be a mistake.
export const needsMiddle = (lesson) =>
  getCubeSize(lesson) > 3 ||
  LESSONS_WITH_MIDDLE.includes(lesson.id) ||
  /m2$/i.test(lesson.letterKind);

// The turns that each stage of a big cube needs, by level. All of them would not
// fit on a phone.
const BIG_LAYERS = {
  7: ["UDLRFBrxyz", "UDLRFBrxyz", "UDLRFBuxyz", "UDLRFBrlxy"],
  9: [
    "UDLRFBrxyz",
    "UDLRFBrxyz",
    "UDLRFBrxyz",
    "UDLRFBuxyz",
    "UDLRFBuxyz",
    "UDLRFrlMxy",
  ],
  8: ["UDFBrlMxyz", "UDFBrlMxyz", "UDLRFudxyz", "URFLurlMxy", "UDLRFBxyz"],
  11: [
    "UDFBrlMxyz",
    "UDLRFBrMyz",
    "ULRFBrMxyz",
    "UDLRFBudyz",
    "UDLRFBudxy",
    "URFLurlMxy",
    "UDLRFBxyz",
  ],
};

export const getStageLayers = (level, numDone) =>
  BIG_LAYERS[level][numDone] ?? BIG_LAYERS[level].at(-1);

// The same for one stage, which has a lesson with its name.
export const getLayersOfStage = (stageId) =>
  getStageLayers(
    LESSONS.find(({ id }) => id === stageId).level,
    getStagesOf([stageId]).findIndex(({ id }) => id === stageId)
  );

export const isLessonDone = (lesson, doneSteps) =>
  lesson.steps.every(({ id }) => doneSteps.includes(`${lesson.id}/${id}`));

export const countDoneSteps = (lessons, doneSteps) =>
  STEPS.filter(
    ({ lesson, key }) => lessons.includes(lesson) && doneSteps.includes(key)
  ).length;

// The exercises that are left when the rest of the lesson is read.
export const countExercisesLeft = (lesson, doneSteps) => {
  const steps = STEPS.filter(
    (step) => step.lesson === lesson && !doneSteps.includes(step.key)
  );
  return steps.every(isExercise) ? steps.length : 0;
};

// Where to go on with a lesson, or its first step if everything is done.
export const getNextStep = (lesson, doneSteps) => {
  const steps = STEPS.filter((step) => step.lesson === lesson);
  return steps.find(({ key }) => !doneSteps.includes(key)) ?? steps[0];
};

// Where to go on after a lesson: with itself if it is not done, or else with the next
// one of the same cube. Before the last one comes what was left out.
export const findNextLesson = (lastLesson, doneSteps) => {
  const levels = PUZZLE_LEVELS[getPuzzle(lastLesson)];
  const lessons = LESSONS.filter(({ level }) => levels.includes(level));
  const index = lessons.indexOf(lastLesson);
  return [...lessons.slice(index), ...lessons.slice(0, index)].find(
    (lesson) => !isLessonDone(lesson, doneSteps)
  );
};

export const isPractice = ({ cases, mixedStage }) =>
  Boolean(cases || mixedStage);

// Reading or watching these is not enough for a tick.
export const isExercise = (step) =>
  isPractice(step) || Boolean(step.questions || step.task);

export const isGoalReached = (goal, cube) =>
  goal === SOLVED
    ? countStages(cube) === STAGES.length
    : isStageReached(goal, cube);

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const MIXED_LENGTH = 25;
const BIG_MIXED_LENGTH = 60;

// Up to here the earlier stages are done, but not this one.
const makeMixedSetup = ({ mixedStage, mixers }, length, isAccepted) => {
  const stage = getStage(mixedStage);
  let setup;
  do {
    setup = [
      ...Array.from({ length }, () => pickRandom(mixers ?? stage.mixers)),
      pickRandom(stage.mixEnds ?? [""]),
    ]
      .join(" ")
      .trim();
  } while (!isAccepted(setup));
  return setup;
};

const SOLVERS = {
  2: solveFast,
  3: solveSmoothly,
  5: solveMini,
  6: solveMiniFast,
  7: solveBig,
  8: solveHuge,
  9: solveYau,
  11: solveHugeYau,
  [PYRAMID_LEVEL]: solvePyramid,
};

export const getMovesOfSize = (size) => {
  if (size === pyramidMoves.PYRAMID) return pyramidMoves;
  return size > 3 ? getBigCube(size) : moves3x3;
};

const getMoves = (lesson) => getMovesOfSize(getCubeSize(lesson));

// A case that starts where the user is now, with a solution up to the goal.
export const solveFrom = ({ goal, lesson }, { setup }, movesMade) => {
  const currentSetup = [setup, ...movesMade].join(" ");
  const lastStage = goal === SOLVED ? undefined : goal;
  const solve = lesson.solve ?? SOLVERS[lesson.level] ?? solveLikeBeginner;
  const { makeCube } = getMoves(lesson);
  const cubes = [makeCube(currentSetup), makeCube(setup)];
  const parts = solve(cubes[0], lastStage, undefined, cubes[1], movesMade);
  return {
    setup: currentSetup,
    solution: parts.map(({ moves }) => moves).join(" "),
    parts,
  };
};

// The cube to start a step with, and the moves that finish it if there are any.
export const makeCase = (step, previousCase) => {
  const { moves, cases, mixedStage, setup = "", end = "", lesson } = step;
  const isMixedByLetters = step.count || turnsInnerLayers(lesson);
  if (step.task || (mixedStage && isMixedByLetters)) return makeBlindCase(step);
  const { invertAlgorithm, makeCube, turnColours } = getMoves(lesson);
  if (cases) {
    const others = cases.filter(
      (algorithm) => algorithm !== previousCase?.solution
    );
    // An exercise from memory can have only one.
    const solution = pickRandom(others.length > 0 ? others : cases);
    return { setup: `${end} ${invertAlgorithm(solution)}`.trim(), solution };
  }
  if (mixedStage) {
    const solved = viewStickers(makeCube(""));
    const isUnfinished = (algorithm) =>
      !isReachedInView(
        getStage(mixedStage),
        solved.colours
          ? { colours: turnColours(solved.colours, algorithm) }
          : turnStickers(solved, algorithm)
      );
    const length = solved.colours ? BIG_MIXED_LENGTH : MIXED_LENGTH;
    return {
      setup: makeMixedSetup(step, length, isUnfinished),
      solution: "",
    };
  }
  if (moves) {
    const solution = moves.join(" ");
    return { setup: `${end} ${invertAlgorithm(solution)}`, solution };
  }
  return { setup, solution: "" };
};
