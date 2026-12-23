// What would save the most time now, as the timer and the lessons know it.
import { LESSONS, getNextStep, isLessonDone } from "../lessons/lessons.js";
import { getAverage } from "./timerStats.js";

export const SOLVES_NEEDED = 5;

// From the slowest. Someone this fast knows the levels before these, no matter
// where they learned them.
const ADVICE = [
  { id: "knowTheMoves", from: 120_000, levels: [1, 2] },
  { id: "fewerMoves", from: 45_000, levels: [2, 3, 4] },
  { id: "moreAlgorithms", from: 0, levels: [3, 4, 2] },
];

// Gives nothing until there are enough solves. The step is missing when all the
// lessons are done.
export const getAdvice = (solves, doneSteps) => {
  const average = getAverage(solves, SOLVES_NEEDED);
  if (average === null) return null;
  const { id, levels } = ADVICE.find(({ from }) => average >= from);
  const lesson = levels
    .flatMap((level) => LESSONS.filter((lesson) => lesson.level === level))
    .find((lesson) => !isLessonDone(lesson, doneSteps));
  return { id, average, step: lesson && getNextStep(lesson, doneSteps) };
};
