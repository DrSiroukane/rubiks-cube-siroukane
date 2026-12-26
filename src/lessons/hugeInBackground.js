// The computer solver of the 5x5 needs some seconds on a phone, and even more the first
// time. So it runs beside the app.
import { canUseWorker, makeAskWorker } from "../logic/askWorker.js";

const askWorker = makeAskWorker(
  () =>
    new Worker(new URL("./hugeWorker.js", import.meta.url), { type: "module" })
);

let isPrepared = false;

// The first solution takes much longer than the others. So this makes everything ready
// while the user still turns the cube or types in its colours.
export const prepareHugeInBackground = () => {
  if (isPrepared || !canUseWorker()) return;
  isPrepared = true;
  askWorker(null).catch((error) => {
    isPrepared = false;
    console.warn("Cannot get ready to solve a 5x5:", error);
  });
};

// colours: as readColours gives them. Returns the moves.
export const solveHugeInBackground = async (colours) => {
  if (canUseWorker()) {
    try {
      return await askWorker(colours);
    } catch (error) {
      console.warn("Solving without a worker:", error);
    }
  }
  const { solveHugeShortest } = await import("./hugeShortest.js");
  return solveHugeShortest(colours);
};
