import { expect, it } from "vitest";
import { getPuzzleSteps, makeCase } from "./lessons";
import { findLookPositions, findLookPositionsOfPractice } from "./lookRound";

const findStep = (lessonId, stepId) =>
  [...getPuzzleSteps(3), ...getPuzzleSteps(2)].find(
    ({ id, lesson }) => id === stepId && lesson.id === lessonId
  );

const lookAt = (lessonId, stepId) => {
  const step = findStep(lessonId, stepId);
  return findLookPositions(step, makeCase(step));
};

it("looks at all sides before the moves of the last layer", () => {
  expect(lookAt("yellowEdges", "neighbours")).toEqual([0]);
  expect(lookAt("miniEnds", "noPairs")).toEqual([0]);
});

it("looks again before a part that needs it", () => {
  // Before the cube is held in another way.
  expect(lookAt("yellowEdges", "opposite")).toEqual([0, 8]);
  expect(lookAt("placeCorners", "twice")).toEqual([0, 8]);
});

it("does not look when the front says enough, or nothing gets solved", () => {
  expect(lookAt("corners", "once")).toEqual([]);
  expect(lookAt("yellowCross", "line")).toEqual([]);
  expect(lookAt("lastEdges", "middle")).toEqual([]);
  expect(lookAt("yellowEdges", "goal")).toEqual([]);
});

it("looks before an exercise that starts on the last layer", () => {
  const look = (...ids) => findLookPositionsOfPractice(findStep(...ids));
  expect(look("yellowEdges", "practice")).toEqual([0]);
  expect(look("twistCorners", "mixed")).toEqual([0]);
  expect(look("miniEnds", "mixed")).toEqual([0]);
  expect(look("corners", "practice")).toEqual([]);
  // These end with the last layer.
  expect(look("solve", "full")).toEqual([]);
  expect(look("miniSolve", "full")).toEqual([]);
});

it("looks once for each such stage of a solution", () => {
  const parts = [
    { stage: "yellowCross", moves: "F R" },
    { stage: "yellowEdges", moves: "U R2" },
    { stage: "yellowEdges", moves: "U" },
    { stage: "placeCorners", moves: "y U" },
  ];
  const solution = parts.map(({ moves }) => moves).join(" ");
  const step = findStep("solve", "full");
  expect(findLookPositions(step, { solution, parts })).toEqual([2, 5]);
});
