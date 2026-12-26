// Runs slow code beside the app, which can still move. Old browsers cannot do that, and
// inside of a worker it would be of no use.
export const canUseWorker = () =>
  typeof Worker !== "undefined" && typeof document !== "undefined";

// Such as a browser that has no modules in a worker. The question may still have an answer.
export class NoWorkerError extends Error {}

// makeWorker: must have the new Worker(new URL(…)) in it, or the build does not find it.
// Gives a function that sends a question and waits for its answer.
export const makeAskWorker = (makeWorker) => {
  let worker = null;
  let nextId = 0;

  return (question) =>
    new Promise((resolve, reject) => {
      worker ??= makeWorker();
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
          else finish(resolve, data.answer);
        },
        { signal }
      );
      worker.addEventListener(
        "error",
        () => {
          worker = null;
          finish(reject, new NoWorkerError("Cannot work in the background"));
        },
        { signal }
      );
      worker.postMessage({ id, question });
    });
};

// For the file of the worker. answer: a function that gets the question.
export const answerQuestions = (answer) =>
  self.addEventListener("message", async ({ data: { id, question } }) => {
    try {
      self.postMessage({ id, answer: await answer(question) });
    } catch (error) {
      self.postMessage({ id, error: String(error) });
    }
  });
