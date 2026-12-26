// Runs the computer solver of the 5x5 beside the app. See hugeInBackground.js.
import { answerQuestions } from "../logic/askWorker.js";
import { prepareHugeShortest, solveHugeShortest } from "./hugeShortest.js";

// Without colours, it only gets ready.
answerQuestions((colours) =>
  colours ? solveHugeShortest(colours) : prepareHugeShortest()
);
