// What the app asks from rubik-solver. The first question takes some seconds on a phone,
// as it makes big tables. See solver.js.
import { Cube, initSolver, solve } from "rubik-solver";

let initialized = false;

const solveState = (cubeState) => {
  const solution = solve(cubeState);
  if (!solution) {
    throw new Error("Solver returned no solution");
  }
  return solution;
};

const ANSWERS = {
  initialize: () => null,
  solveMoves: (moves) => solveState(new Cube().move(moves)),
  solveFacelets: (facelets) => solveState(Cube.fromString(facelets)),
  // Like at a competition: every position of the cube is equally likely. It solves
  // a random position, and gives the way back.
  makeScramble: () => Cube.inverse(solve(Cube.random())),
};

export const askRubik = ({ name, value }) => {
  if (!initialized) {
    initSolver();
    initialized = true;
  }
  return ANSWERS[name](value);
};
