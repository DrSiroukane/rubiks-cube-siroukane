// The ways to solve a cube of each size, and which one the user chose. Somebody who
// solves a 4x4 the faster way may still want the beginner method for a 3x3.
import { createSavedState } from "./lessons/savedState.js";
import { PYRAMID } from "./pyramid/pyramidMoves.js";

export const METHODS = {
  2: ["beginner", "fast", "computer"],
  3: ["beginner", "fast", "full", "computer"],
  4: ["beginner", "fast", "computer"],
  5: ["beginner", "fast", "computer"],
  [PYRAMID]: ["beginner"],
};

const DEFAULT = Object.fromEntries(
  Object.entries(METHODS).map(([cubeSize, [first]]) => [cubeSize, first])
);

const { get, save } = createSavedState(
  "rubiks-cube-methods",
  DEFAULT,
  (saved) =>
    Object.fromEntries(
      Object.entries(METHODS).map(([cubeSize, methods]) => [
        cubeSize,
        methods.includes(saved[cubeSize]) ? saved[cubeSize] : methods[0],
      ])
    )
);

export const getSolveMethod = (cubeSize) => get()[cubeSize];

export const chooseSolveMethod = (cubeSize, method) =>
  save({ ...get(), [cubeSize]: method });
