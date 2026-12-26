// The questions about a 3x3 that the app asks its computer solver. See solver.js.
import {
  makeTwoPhaseScramble,
  prepareTwoPhase,
  solveTwoPhase,
} from "./twoPhase.js";

const ANSWERS = {
  initialize: prepareTwoPhase,
  solveFacelets: solveTwoPhase,
  makeScramble: makeTwoPhaseScramble,
};

export const askRubik = ({ name, value }) => ANSWERS[name](value);
