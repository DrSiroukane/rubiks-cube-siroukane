// The cases of the algorithm trainer: the last layer of Level 2 and Level 3.
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import {
  LAST_EDGES,
  LAST_PIECES,
  SWAP_DIAGONAL_CORNERS,
  SWAP_RIGHT_CORNERS,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "../lessons/algorithms.js";
import { solveFast, solveFully, solveSmoothly } from "../lessons/fastSolver.js";
import { PACKS, TOP_PACK_NAMES } from "../lessons/lessons.js";
import { WHOLE_TOP } from "../lessons/wholeTop.js";
import { HOLDS, TOP_TURNS, join } from "../lessons/solverTools.js";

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
};

export const TRAINER_SETS = Object.entries(SETS).map(([stageId, cases]) => ({
  stageId,
  cases: Object.entries(cases).map(([name, algorithm]) => ({
    id: `${stageId}/${name}`,
    stageId,
    name,
    algorithm,
  })),
}));

export const TRAINER_CASES = TRAINER_SETS.flatMap(({ cases }) => cases);

const findSteps = (stageId, packs) =>
  Object.fromEntries(
    Object.entries(packs).flatMap(([lessonId, names]) =>
      names.map((name) => [`${stageId}/${name}`, `${lessonId}/${name}`])
    )
  );

// The step that teaches a case, if it is not in the lesson of its stage.
const LESSON_STEPS = {
  "fastYellowCross/line": "yellowCross/line",
  ...findSteps("lastPieces", PACKS),
  ...findSteps("wholeTop", TOP_PACK_NAMES),
};

export const getLessonStep = (id) => LESSON_STEPS[id] ?? id;

// The sets for the list to choose from. The big ones are split into the packs
// of the lessons.
export const TRAINER_GROUPS = TRAINER_SETS.flatMap(({ stageId, cases }) => {
  const packIds = Object.keys(
    { lastPieces: PACKS, wholeTop: TOP_PACK_NAMES }[stageId] ?? {}
  );
  if (packIds.length === 0) return { lessonId: stageId, cases };
  return packIds.map((lessonId) => ({
    lessonId,
    cases: cases.filter(({ id }) =>
      getLessonStep(id).startsWith(`${lessonId}/`)
    ),
  }));
});

// Until the learner chooses, train what the lessons have shown.
export const getDefaultCases = (doneSteps) => {
  const seen = TRAINER_CASES.map(({ id }) => id).filter((id) =>
    doneSteps.includes(getLessonStep(id))
  );
  return seen.length > 0 ? seen : TRAINER_SETS[0].cases.map(({ id }) => id);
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
  return TRAINER_CASES.find(({ id }) => id === pickedId);
};

const SOLVERS = { lastPieces: solveSmoothly, wholeTop: solveFully };

// Mixes the cube so that this case is left, seen from any side.
export const makeTrainerCube = (
  { algorithm, stageId },
  random = Math.random
) => {
  // The corners must stay above their centres for the last edges.
  const turns = stageId === "lastEdges" ? HOLDS : TOP_TURNS;
  const setup = join(invertAlgorithm(algorithm), pickRandom(turns, random));
  const solve = SOLVERS[stageId] ?? solveFast;
  const parts = solve(makeCube(setup), stageId);
  return {
    setup,
    parts,
    solution: join(...parts.map(({ moves }) => moves)),
  };
};
