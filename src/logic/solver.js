// The computer solver of the 3x3. Its first solution needs some seconds on a phone, so it
// runs beside the app. Otherwise a lesson could not move when it opens.
import { NoWorkerError, canUseWorker, makeAskWorker } from "./askWorker.js";
import { exportSolverFacelets } from "./moves3x3.js";
import { formatSingmaster, parseSingmaster } from "./notation.js";

const askWorker = makeAskWorker(
  () =>
    new Worker(new URL("./rubikWorker.js", import.meta.url), { type: "module" })
);

let workerFailed = false;

const ask = async (name, value) => {
  if (canUseWorker() && !workerFailed) {
    try {
      return await askWorker({ name, value });
    } catch (error) {
      if (!(error instanceof NoWorkerError)) throw error;
      workerFailed = true;
      console.warn("Solving without a worker:", error);
    }
  }
  const { askRubik } = await import("./rubik.js");
  return askRubik({ name, value });
};

let initialized = false;

export const initializeSolver = async () => {
  if (initialized) {
    return;
  }
  initialized = true;
  await ask("initialize");
};

export const solve3x3 = async (scrambleMoves) =>
  parseSingmaster(await ask("solveMoves", formatSingmaster(scrambleMoves)));

export const makeRandomScramble = () => ask("makeScramble");

// The stickers in the order of exportSolverFacelets.
export const solveFacelets = async (facelets) =>
  parseSingmaster(await ask("solveFacelets", facelets));

// Solves a cube without knowing how it was scrambled.
export const solveCube = (cube) => solveFacelets(exportSolverFacelets(cube));
