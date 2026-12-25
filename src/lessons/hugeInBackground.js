// The computer solver of the 5x5 needs some seconds on a phone, and even more the first
// time. So it runs beside the app, which can still move. Old browsers cannot do that, and
// then it runs like any other code.

let worker = null;
let nextId = 0;

const canUseWorker = () => typeof Worker !== "undefined";

const askWorker = (colours) =>
  new Promise((resolve, reject) => {
    worker ??= new Worker(new URL("./hugeWorker.js", import.meta.url), {
      type: "module",
    });
    const id = nextId++;
    const listening = new AbortController();
    const { signal } = listening;
    const finish = (settle, value) => {
      listening.abort();
      settle(value);
    };
    worker.addEventListener(
      "message",
      ({ data }) => {
        if (data.id !== id) return;
        if (data.error) finish(reject, new Error(data.error));
        else finish(resolve, data.moves);
      },
      { signal }
    );
    // Such as a browser that has no modules there.
    worker.addEventListener(
      "error",
      () => {
        worker = null;
        finish(reject, new Error("Cannot solve in the background"));
      },
      { signal }
    );
    worker.postMessage({ id, colours });
  });

// The first solution takes much longer than the others. So this makes everything ready
// while the user still turns the cube or types in its colours.
export const prepareHugeInBackground = () => {
  if (worker || !canUseWorker()) return;
  askWorker(null).catch((error) =>
    console.warn("Cannot get ready to solve a 5x5:", error)
  );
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
