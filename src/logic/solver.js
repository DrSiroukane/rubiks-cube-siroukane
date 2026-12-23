import { exportSolverFacelets } from "./moves3x3.js";
import { formatSingmaster, parseSingmaster } from "./notation.js";

let rubikSolver = null;
let initialized = false;

const loadRubikSolver = async () => {
  if (!rubikSolver) {
    rubikSolver = await import("rubik-solver");
  }
  return rubikSolver;
};

export const initializeSolver = async () => {
  if (initialized) {
    return;
  }
  const { initSolver } = await loadRubikSolver();
  initSolver();
  initialized = true;
};

const solveState = async (makeCubeState) => {
  await initializeSolver();
  const { Cube, solve } = await loadRubikSolver();
  const cubeState = makeCubeState(Cube);
  const solution = solve(cubeState);
  if (!solution) {
    throw new Error("Solver returned no solution");
  }
  return parseSingmaster(solution);
};

export const solve3x3 = (scrambleMoves) =>
  solveState((Cube) => new Cube().move(formatSingmaster(scrambleMoves)));

// Like at a competition: every position of the cube is equally likely. It solves
// a random position, and gives the way back.
export const makeRandomScramble = async () => {
  await initializeSolver();
  const { Cube, solve } = await loadRubikSolver();
  return Cube.inverse(solve(Cube.random()));
};

// The stickers in the order of exportSolverFacelets.
export const solveFacelets = (facelets) =>
  solveState((Cube) => Cube.fromString(facelets));

// Solves a cube without knowing how it was scrambled.
export const solveCube = (cube) => solveFacelets(exportSolverFacelets(cube));
