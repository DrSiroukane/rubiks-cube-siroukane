// What would save the most time now, as the timer and the lessons know it.
import { LESSONS, getNextStep, isLessonDone } from "../lessons/lessons.js";
import { PYRAMID } from "../pyramid/pyramidMoves.js";
import { PYRAMID_LEVEL } from "../pyramid/pyramidLessons.js";
import { getAverage } from "./timerStats.js";

export const SOLVES_NEEDED = 5;

// From the slowest. Someone this fast knows the levels before these, no matter
// where they learned them.
const ADVICE = {
  2: [
    { id: "knowTheMoves", from: 30_000, levels: [5, 6] },
    { id: "bothLayers", from: 0, levels: [6, 5] },
  ],
  3: [
    { id: "knowTheMoves", from: 120_000, levels: [1, 2] },
    { id: "fewerMoves", from: 45_000, levels: [2, 3, 4] },
    { id: "moreAlgorithms", from: 0, levels: [3, 4, 2, 10, 12] },
  ],
  4: [
    { id: "bigStages", from: 180_000, levels: [7, 9] },
    { id: "whiteEdgesFirst", from: 0, levels: [9, 7] },
  ],
  5: [
    { id: "bigStages", from: 360_000, levels: [8, 11] },
    { id: "whiteEdgesFirst", from: 0, levels: [11, 8] },
  ],
  [PYRAMID]: [
    { id: "knowTheMoves", from: 30_000, levels: [PYRAMID_LEVEL] },
    // There is no level after the first one yet.
    { id: "lookAhead", from: 0, levels: [] },
  ],
};

// Gives nothing until there are enough solves. The step is missing when all the
// lessons are done.
export const getAdvice = (solves, doneSteps, cubeSize) => {
  const average = getAverage(solves, SOLVES_NEEDED);
  if (average === null) return null;
  const { id, levels } = ADVICE[cubeSize].find(({ from }) => average >= from);
  const lesson = levels
    .flatMap((level) => LESSONS.filter((lesson) => lesson.level === level))
    .find((lesson) => !isLessonDone(lesson, doneSteps));
  return { id, average, step: lesson && getNextStep(lesson, doneSteps) };
};
