import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import {
  ALL_STICKERS,
  CENTRES,
  MIDDLE_EDGES,
  STAGES,
  WHITE_CORNERS,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  getStage,
  isStageReached,
} from "./stages.js";

// The words are in en.js, under the same ids.
//
// A step has one of:
// - moves: groups of moves to watch. They end with a solved cube, or with the
//   cube made by "end".
// - cases: algorithms to practise. The cube starts as each of them would solve it.
// - mixedStage: a stage to practise from a random cube with the earlier ones done.
// - none of these: a cube to look at, made by "setup".
//
// shown lists the stickers that keep their colour. Practice ends at the goal.

export const SOLVED = "solved";

const REPEATED = "R U R' U'";
const MIDDLE_RIGHT = "U R U' R' U' F' U F";
const MIDDLE_LEFT = "U' L' U L U F U' F'";
const YELLOW_CROSS = "F R U R' U' F'";
const YELLOW_EDGE = "R U R' U R U2 R'";
const CORNER_CYCLE = "U R U' L' U R' U' L";
const TWO_TWISTS = "R' D' R D R' D' R D";
const FOUR_TWISTS = `${TWO_TWISTS} ${TWO_TWISTS}`;

const repeat = (algorithm, count) => Array(count).fill(algorithm);

const DAISY = "F2 R2 B2 L2";
const BELOW = "below";

const makeStageLesson = (id, steps) => {
  const { shown } = getStage(id);
  return {
    id,
    level: 1,
    steps: [
      { id: "goal", shown },
      ...steps.map((step) => ({ shown, goal: id, ...step })),
      { id: "mixed", shown, goal: id, mixedStage: id },
    ],
  };
};

export const LESSONS = [
  {
    id: "meet",
    level: 0,
    steps: [
      { id: "faces" },
      { id: "centres", shown: CENTRES, moves: ["R", "U", "F'", "L2"] },
      {
        id: "edges",
        shown: [...WHITE_EDGES, ...MIDDLE_EDGES, ...YELLOW_EDGES],
      },
      { id: "corners", shown: [...WHITE_CORNERS, ...YELLOW_CORNERS] },
      {
        id: "layers",
        shown: getStage("corners").shown,
        view: BELOW,
        moves: ["D'"],
      },
    ],
  },
  {
    id: "moves",
    level: 0,
    steps: [
      { id: "letters", moves: ["R", "L", "U", "D", "F", "B"] },
      { id: "amounts", moves: ["R", "R'", "R2", "U", "U'", "U2"] },
      { id: "holding", moves: ["y", "y'", "x", "x'"] },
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
    { id: "lift", shown: [...CENTRES, "DR"], end: DAISY, moves: ["R"] },
    { id: "flip", shown: [...CENTRES, "DR"], end: DAISY, moves: ["F", "R"] },
    {
      id: "lower",
      moves: ["U' R2", "U B2", "U F2", "U' L2"],
    },
    { id: "practice", cases: ["U F2", "R2 U' F2", "U' R2 U2 F2", "U2 L2 B2"] },
  ]),
  makeStageLesson("corners", [
    { id: "find", setup: invertAlgorithm(REPEATED) },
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
  ]),
  makeStageLesson("middle", [
    { id: "find", setup: invertAlgorithm(MIDDLE_RIGHT) },
    { id: "right", moves: ["U R U' R'", "U' F' U F"] },
    { id: "left", moves: ["U' L' U L", "U F U' F'"] },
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
  ]),
  makeStageLesson("yellowEdges", [
    { id: "neighbours", moves: [YELLOW_EDGE, "U"] },
    {
      id: "opposite",
      moves: [YELLOW_EDGE, "U2", "y", YELLOW_EDGE, "U"],
    },
    {
      id: "practice",
      cases: [
        `${YELLOW_EDGE} U`,
        `U ${YELLOW_EDGE} U`,
        `y ${YELLOW_EDGE} U`,
        `${YELLOW_EDGE} U2 y ${YELLOW_EDGE} U`,
      ],
    },
  ]),
  makeStageLesson("placeCorners", [
    { id: "cycle", moves: [CORNER_CYCLE] },
    { id: "twice", moves: repeat(CORNER_CYCLE, 2) },
    {
      id: "practice",
      cases: [
        CORNER_CYCLE,
        `y ${CORNER_CYCLE}`,
        `y' ${CORNER_CYCLE}`,
        `${CORNER_CYCLE} ${CORNER_CYCLE}`,
      ],
    },
  ]),
  makeStageLesson("twistCorners", [
    { id: "warning" },
    { id: "two", moves: [TWO_TWISTS, "U", FOUR_TWISTS, "U'"] },
    {
      id: "three",
      moves: [TWO_TWISTS, "U", TWO_TWISTS, "U", TWO_TWISTS, "U2"],
    },
    {
      id: "practice",
      cases: [
        `${TWO_TWISTS} U ${FOUR_TWISTS} U'`,
        `${FOUR_TWISTS} U ${TWO_TWISTS} U'`,
        `${TWO_TWISTS} U2 ${FOUR_TWISTS} U2`,
        `y ${TWO_TWISTS} U ${TWO_TWISTS} U ${TWO_TWISTS} U2`,
      ],
    },
  ]),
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

export const isLessonDone = (lesson, doneSteps) =>
  lesson.steps.every(({ id }) => doneSteps.includes(`${lesson.id}/${id}`));

export const isPractice = ({ cases, mixedStage }) =>
  Boolean(cases || mixedStage);

export const isGoalReached = (goal, cube) =>
  goal === SOLVED
    ? countStages(cube) === STAGES.length
    : isStageReached(goal, cube);

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const MIXED_LENGTH = 25;

// Up to here the earlier stages are done, but not this one.
const makeMixedSetup = (stageId, isAccepted) => {
  const { mixers } = getStage(stageId);
  let setup;
  do {
    setup = Array.from({ length: MIXED_LENGTH }, () => pickRandom(mixers)).join(
      " "
    );
  } while (!isAccepted(setup));
  return setup;
};

// A case that starts where the user is now, with a solution up to the goal.
export const solveFrom = ({ goal }, { setup }, movesMade) => {
  const currentSetup = [setup, ...movesMade].join(" ");
  const lastStage = goal === SOLVED ? undefined : goal;
  const parts = solveLikeBeginner(makeCube(currentSetup), lastStage);
  return {
    setup: currentSetup,
    solution: parts.map(({ moves }) => moves).join(" "),
    parts,
  };
};

// The cube to start a step with, and the moves that finish it if there are any.
export const makeCase = (step, previousCase) => {
  const { moves, cases, mixedStage, setup = "", end = "" } = step;
  if (cases) {
    const solution = pickRandom(
      cases.filter((algorithm) => algorithm !== previousCase?.solution)
    );
    return { setup: invertAlgorithm(solution), solution };
  }
  if (mixedStage) {
    const isUnfinished = (algorithm) =>
      !isStageReached(mixedStage, makeCube(algorithm));
    return { setup: makeMixedSetup(mixedStage, isUnfinished), solution: "" };
  }
  if (moves) {
    const solution = moves.join(" ");
    return { setup: `${end} ${invertAlgorithm(solution)}`, solution };
  }
  return { setup, solution: "" };
};
