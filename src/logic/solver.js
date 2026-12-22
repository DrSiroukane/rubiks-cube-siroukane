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
  const { Cube, initSolver, solve } = await loadRubikSolver();
  if (!initialized) {
    initSolver();
    initialized = true;
  }
  const cubeState = makeCubeState(Cube);
  const solution = solve(cubeState);
  if (!solution) {
    throw new Error("Solver returned no solution");
  }
  return parseSingmaster(solution);
};

export const solve3x3 = (scrambleMoves) =>
  solveState((Cube) => new Cube().move(formatSingmaster(scrambleMoves)));

// Solves a cube without knowing how it was scrambled.
export const solveCube = (cube) =>
  solveState((Cube) => Cube.fromString(exportSolverFacelets(cube)));
