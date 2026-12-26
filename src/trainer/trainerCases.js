// The cases of the algorithm trainer: the last layer of Levels 2 to 4 and of the
// extra levels, the faster method of the 2x2, and what only big cubes have.
import {
  ADD_CORNER_PIECE,
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  LAST_EDGES,
  LAST_PIECES,
  MINI_ENDS,
  MINI_TOP,
  PAIR_EDGES,
  SINGLE_LAST_EDGES,
  SWAP_DIAGONAL_CORNERS,
  SWAP_EDGES,
  SWAP_RIGHT_CORNERS,
  TURN_EDGE_OVER,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "../lessons/algorithms.js";
import { solveBig } from "../lessons/bigSolver.js";
import { getAllPairs, getPairMoves } from "../lessons/blindPairs.js";
import {
  solveBlindEdgePairs,
  solveBlindPairs,
} from "../lessons/blindSolver.js";
import {
  solveFast,
  solveFully,
  solveSmoothly,
  solveTopCorners,
  solveWinterTop,
} from "../lessons/fastSolver.js";
import { solveHuge } from "../lessons/hugeSolver.js";
import { solveHugeYau } from "../lessons/hugeYauSolver.js";
import {
  CORNER_PACK_NAMES,
  PACKS,
  TOP_PACK_NAMES,
  WINTER_PACK_NAMES,
  getMovesOfSize,
} from "../lessons/lessons.js";
import { solveMiniFast } from "../lessons/miniSolver.js";
import { TOP_CORNERS } from "../lessons/topCorners.js";
import { WHOLE_TOP } from "../lessons/wholeTop.js";
import { WINTER_TOP } from "../lessons/winterTop.js";
import { solveYau } from "../lessons/yauSolver.js";
import {
  HOLDS,
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  join,
} from "../lessons/solverTools.js";
import { BASIC_CASES, makeBasicCube } from "./basicCases.js";

// Each set has the id of the stage that it finishes.
const SETS = {
  fastYellowCross: {
    line: YELLOW_CROSS,
    angle: WIDE_YELLOW_CROSS,
    dot: join(YELLOW_CROSS, WIDE_YELLOW_CROSS),
  },
  yellowFace: YELLOW_FACE,
  lastCorners: { same: SWAP_RIGHT_CORNERS, diagonal: SWAP_DIAGONAL_CORNERS },
  lastEdges: LAST_EDGES,
  lastPieces: LAST_PIECES,
  wholeTop: WHOLE_TOP,
  topCorners: TOP_CORNERS,
  winterTop: WINTER_TOP,
  miniTop: MINI_TOP,
  miniEnds: MINI_ENDS,
  bigEdges: {
    pair: PAIR_EDGES,
    over: join(TURN_EDGE_OVER, PAIR_EDGES),
  },
  yauRest: {
    flip: FLIP_EDGE,
    swap: SWAP_EDGES,
    both: join(FLIP_EDGE, SWAP_EDGES),
  },
  hugeSides: { corner: INSERT_CORNER_PIECE, side: INSERT_SIDE_PIECE },
  hugeLast: {
    exchange: PAIR_EDGES,
    over: join(TURN_EDGE_OVER, PAIR_EDGES),
    flip: FLIP_OUTER_PARTS,
  },
  hugeYauSides: ADD_CORNER_PIECE,
  hugeYauRest: SINGLE_LAST_EDGES,
};

export const TRAINER_SIZES = [2, 3, 4, 5];

// How the names of the stages start, if they are not for a 3x3.
const SIZES = { mini: 2, big: 4, yau: 4, huge: 5 };

const getSize = (stageId) =>
  SIZES[Object.keys(SIZES).find((start) => stageId.startsWith(start))] ?? 3;

export const TRAINER_SETS = Object.entries(SETS).map(([stageId, cases]) => ({
  stageId,
  cubeSize: getSize(stageId),
  cases: Object.entries(cases).map(([name, algorithm]) => ({
    id: `${stageId}/${name}`,
    stageId,
    cubeSize: getSize(stageId),
    name,
    algorithm,
  })),
}));

export const TRAINER_CASES = TRAINER_SETS.flatMap(({ cases }) => cases);

// Two letters at once, for solving blindfolded. There are too many for a list, so they
// are chosen by their first letter.
export const PAIR_KINDS = ["corners", "m2"];

export const PAIR_CASES = PAIR_KINDS.flatMap((letterKind) =>
  getAllPairs(letterKind).map((letters) => ({
    id: `${letterKind}/${letters}`,
    stageId: "blindOdd",
    cubeSize: 3,
    letterKind,
    letters,
    algorithm: getPairMoves(letters, letterKind),
  }))
);

export const ALL_CASES = [...BASIC_CASES, ...TRAINER_CASES, ...PAIR_CASES];

// The sets that are split into the packs of the lessons.
const SET_PACKS = {
  lastPieces: PACKS,
  wholeTop: TOP_PACK_NAMES,
  topCorners: CORNER_PACK_NAMES,
  winterTop: WINTER_PACK_NAMES,
  yauRest: { bigFlip: ["flip"], bigSwap: ["swap", "both"] },
};

const findSteps = ([stageId, packs]) =>
  Object.fromEntries(
    Object.entries(packs).flatMap(([lessonId, names]) =>
      names.map((name) => [`${stageId}/${name}`, `${lessonId}/${name}`])
    )
  );

// The step that teaches a case, if it is not in the lesson of its stage.
const LESSON_STEPS = {
  "fastYellowCross/line": "yellowCross/line",
  ...Object.assign({}, ...Object.entries(SET_PACKS).map(findSteps)),
  "yauRest/flip": "bigFlip/moves",
  "yauRest/swap": "bigSwap/moves",
  "yauRest/both": "bigSwap/moves",
  "hugeSides/corner": "hugeSides/lastTwo",
  "hugeSides/side": "hugeSides/lastTwo",
  "hugeLast/over": "hugeLast/exchange",
  "hugeYauSides/back": "hugeYauSides/corner",
  "hugeYauSides/front": "hugeYauSides/corner",
  "hugeYauRest/frontToRight": "hugeYauRest/lastEdges",
  "hugeYauRest/frontToLeft": "hugeYauRest/others",
  "hugeYauRest/opposite": "hugeYauRest/others",
  "hugeYauRest/neighbours": "hugeYauRest/others",
};

export const getLessonStep = (id) => LESSON_STEPS[id] ?? id;

// The sets for the list to choose from. The big ones are split into the packs
// of the lessons.
export const TRAINER_GROUPS = TRAINER_SETS.flatMap(
  ({ stageId, cubeSize, cases }) => {
    const packIds = Object.keys(SET_PACKS[stageId] ?? {});
    if (packIds.length === 0) return { lessonId: stageId, cubeSize, cases };
    return packIds.map((lessonId) => ({
      lessonId,
      cubeSize,
      cases: cases.filter(({ id }) =>
        getLessonStep(id).startsWith(`${lessonId}/`)
      ),
    }));
  }
);

// Until the learner chooses, train what the lessons have shown.
export const getDefaultCases = (doneSteps, cubeSize) => {
  const sets = TRAINER_SETS.filter((set) => set.cubeSize === cubeSize);
  const getIds = ({ cases }) => cases.map(({ id }) => id);
  const seen = sets
    .flatMap(getIds)
    .filter((id) => doneSteps.includes(getLessonStep(id)));
  return seen.length > 0 ? seen : getIds(sets[0]);
};

export const isOfSize = (cubeSize) => {
  const ids = TRAINER_CASES.filter((other) => other.cubeSize === cubeSize).map(
    ({ id }) => id
  );
  return (id) => ids.includes(id);
};

const pickRandom = (list, random) => list[Math.floor(random() * list.length)];

// How often a case comes up at each level, from unknown to well known.
const WEIGHTS = [8, 5, 3, 2, 1];
export const MAX_LEVEL = WEIGHTS.length - 1;

// Hard cases come up more often, but never twice in a row.
export const pickCase = (ids, results, previousId, random = Math.random) => {
  const others = ids.filter((id) => id !== previousId);
  const candidates = others.length > 0 ? others : ids;
  const getWeight = (id) => WEIGHTS[results[id]?.level ?? 0];
  const total = candidates.reduce((sum, id) => sum + getWeight(id), 0);
  let rest = random() * total;
  const pickedId =
    candidates.find((id) => {
      rest -= getWeight(id);
      return rest < 0;
    }) ?? candidates.at(-1);
  return ALL_CASES.find(({ id }) => id === pickedId);
};

// More new ones at a time would only get mixed up.
const MAX_NEW_PAIRS = 5;
const LEARNED_LEVEL = 2;

export const isPairLearned = (result) => result?.level >= LEARNED_LEVEL;

// The pairs of these first letters that come up now: those that were trained before, and
// a few new ones as soon as others are learned.
export const findPairsToTrain = (letterKind, firstLetters, results) => {
  const ids = PAIR_CASES.filter(
    (pair) =>
      pair.letterKind === letterKind && firstLetters.includes(pair.letters[0])
  ).map(({ id }) => id);
  const started = ids.filter((id) => results[id]);
  const learning = started.filter((id) => !isPairLearned(results[id]));
  const numNew = Math.max(0, MAX_NEW_PAIRS - learning.length);
  return [...started, ...ids.filter((id) => !results[id]).slice(0, numNew)];
};

const SOLVERS = {
  lastPieces: solveSmoothly,
  wholeTop: solveFully,
  topCorners: solveTopCorners,
  winterTop: solveWinterTop,
  miniTop: solveMiniFast,
  miniEnds: solveMiniFast,
  bigEdges: solveBig,
  yauRest: solveYau,
  hugeSides: solveHuge,
  hugeLast: solveHuge,
  hugeYauSides: solveHugeYau,
  hugeYauRest: solveHugeYau,
};

const PAIR_SOLVERS = { corners: solveBlindPairs, m2: solveBlindEdgePairs };

// Everywhere else, the case is the same however the top is turned.
const TURNS = {
  // The corners must stay above their centres for the last edges.
  lastEdges: HOLDS,
  bigEdges: HOLDS,
  hugeLast: HOLDS,
  hugeYauRest: HOLDS,
  // From the other two sides, the moves would be mirrored.
  hugeSides: ["", "x'"],
  hugeYauSides: ["", "x", "x'", "x2"],
  // The letters are only right when the cube is held like this.
  blindOdd: [""],
};

// The other four centres are built with white on the left.
const WHITE_LEFT = { hugeSides: "z", hugeYauSides: "z" };

// The algorithm backwards, seen from any side.
export const getSetups = ({ algorithm, stageId, cubeSize }) => {
  const mix = getMovesOfSize(cubeSize).invertAlgorithm(algorithm);
  // Both layers count, so each of them can be the one with the pair, and the
  // top does not have to fit the bottom.
  if (stageId === "miniEnds") {
    return ["", "x2"].flatMap((flip) =>
      TOP_TURNS_AND_HOLDS.map((turns) => join(flip, mix, flip, turns))
    );
  }
  const turns = TURNS[stageId] ?? TOP_TURNS;
  return turns.map((turn) => join(WHITE_LEFT[stageId], mix, turn));
};

// Mixes the cube so that this case is left, seen from any side.
export const makeTrainerCube = (trainerCase, random = Math.random) => {
  const { stageId, cubeSize, letterKind, step } = trainerCase;
  if (step) return makeBasicCube(trainerCase);
  const setup = pickRandom(getSetups(trainerCase), random);
  const solve = PAIR_SOLVERS[letterKind] ?? SOLVERS[stageId] ?? solveFast;
  const parts = solve(getMovesOfSize(cubeSize).makeCube(setup), stageId);
  return {
    setup,
    parts,
    solution: join(...parts.map(({ moves }) => moves)),
  };
};
