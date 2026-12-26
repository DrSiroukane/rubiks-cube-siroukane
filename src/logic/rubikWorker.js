// Runs the computer solver beside the app. See solver.js.
import { answerQuestions } from "./askWorker.js";
import { askRubik } from "./rubik.js";

answerQuestions(askRubik);
