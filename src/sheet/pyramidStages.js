// The stages of the beginner method for a pyramid, as on the sheet of the 3x3.
import { PUT_FROM_LEFT, PUT_FROM_RIGHT } from "../pyramid/pyramidInserts.js";
import { PYRAMID, invertAlgorithm } from "../pyramid/pyramidMoves.js";
import {
  CYCLE,
  FLIP,
  PYRAMID_STAGES,
  TOP_CENTRE,
} from "../pyramid/pyramidStages.js";
import { makeStages } from "./sheetStages.js";

// Before the last edges, it does not matter how the top is turned.
const TOP = [TOP_CENTRE, `t${TOP_CENTRE}`];

const getShown = (stageId) => {
  const { shown } = PYRAMID_STAGES.find(({ id }) => id === stageId);
  return stageId === "pyraBottom"
    ? shown.filter((name) => !TOP.includes(name))
    : shown;
};

// The pyramid before these moves.
const before = (moves) => ({ setup: invertAlgorithm(moves), moves });

const addShown = (id, { goal, cases, ...stage }) => ({
  ...stage,
  goal: { setup: "", ...goal, shown: getShown(id) },
  cases: Object.fromEntries(
    Object.entries(cases).map(([caseId, one]) => [
      caseId,
      { ...one, shown: getShown(id) },
    ])
  ),
});

// hasWays: with arrows to the final places, and ticks on what is right already.
const STAGES = {
  pyraTips: {
    goal: { isBelow: true },
    cases: {
      tip: before("r"),
      front: before("R'"),
      right: before("R"),
    },
  },
  pyraBottom: {
    goal: { isBelow: true },
    cases: {
      left: before(PUT_FROM_LEFT),
      right: before(PUT_FROM_RIGHT),
    },
  },
  pyraPlaces: {
    // Some edges may still be flipped.
    goal: { setup: invertAlgorithm(FLIP) },
    moves: CYCLE,
    cases: {
      once: { setup: invertAlgorithm(CYCLE), times: 1, hasWays: true },
      twice: {
        setup: invertAlgorithm(`${CYCLE} ${CYCLE}`),
        times: 2,
        hasWays: true,
      },
    },
  },
  pyraFlip: {
    goal: {},
    moves: FLIP,
    cases: { two: { setup: invertAlgorithm(FLIP), hasWays: true } },
  },
};

export const PYRAMID_SHEET_STAGES = makeStages(
  Object.fromEntries(
    Object.entries(STAGES).map(([id, stage]) => [id, addShown(id, stage)])
  ),
  PYRAMID
);
