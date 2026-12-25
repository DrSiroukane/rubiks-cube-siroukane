// Runs the computer solver of the 5x5 beside the app. See hugeInBackground.js.
import { prepareHugeShortest, solveHugeShortest } from "./hugeShortest.js";

// Without colours, it only gets ready.
self.addEventListener("message", async ({ data: { id, colours } }) => {
  try {
    const moves = colours
      ? await solveHugeShortest(colours)
      : await prepareHugeShortest();
    self.postMessage({ id, moves });
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
});
