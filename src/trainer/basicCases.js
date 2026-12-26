// The algorithms of the beginner method, for the daily review. Each comes from the step
// that asks for it from memory, and has no clock.
import { getMemoryTask } from "../lessons/memory.js";
import { STEPS } from "../lessons/lessons.js";
import { invertAlgorithm } from "../logic/moves3x3.js";

const BASIC_LEVEL = 1;

// The faster lessons that take their place.
const REPLACED_BY = {
  corners: "pairs",
  middle: "pairs",
  yellowCross: "fastYellowCross",
  yellowEdges: "yellowFace",
  placeCorners: "lastCorners",
  twistCorners: "yellowFace",
};

const makeId = (algorithm) => `basics/${getMemoryTask(algorithm).id}`;

// The words have the names of the algorithms under this.
export const getBasicName = (id) => id.split("/")[1];

export const BASIC_CASES = STEPS.filter(
  ({ lesson, isMemory }) => lesson.level === BASIC_LEVEL && isMemory
).flatMap((step) =>
  step.cases.map((algorithm) => ({
    id: makeId(algorithm),
    stageId: step.goal,
    cubeSize: 3,
    step,
    algorithm,
  }))
);

const isPractised = (lessonId, doneSteps) =>
  doneSteps.includes(`${lessonId}/practice`);

// From the exercise of its lesson until there is something better.
export const isBasicNeeded = ({ step }, doneSteps) =>
  isPractised(step.lesson.id, doneSteps) &&
  !isPractised(REPLACED_BY[step.lesson.id], doneSteps);

export const makeBasicCube = ({ step, algorithm }) => ({
  setup: `${step.end ?? ""} ${invertAlgorithm(algorithm)}`.trim(),
  parts: [],
  solution: algorithm,
});

// The id of the case that an exercise of a lesson asked for, if it is one of these.
export const findBasicId = (step, algorithm) =>
  BASIC_CASES.find(
    (basicCase) => basicCase.step === step && basicCase.algorithm === algorithm
  )?.id;
