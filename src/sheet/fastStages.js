// The first two layers of Level 2, for the page before those of the last layer.
import { PAIR_INSERTS, STUCK_PAIRS } from "../lessons/algorithms.js";
import { fromStep, makeGoal, makeStages } from "./sheetStages.js";

export const FAST_STAGES = makeStages(
  {
    shortCross: {
      goal: makeGoal("cross", true),
      cases: {
        middle: { ...fromStep("shortCross/middle"), moves: "R' L" },
        flippedTop: {
          ...fromStep("shortCross/flippedTop"),
          moves: "U' R' F R",
        },
        flippedBottom: {
          ...fromStep("shortCross/flippedBottom"),
          moves: "F' D R' D'",
        },
      },
    },
    pairs: {
      goal: makeGoal("pairs"),
      cases: Object.fromEntries(
        Object.entries(PAIR_INSERTS).map(([id, moves]) => [
          id,
          { ...fromStep(`pairs/${id}`), moves },
        ])
      ),
    },
    freePairs: {
      goal: makeGoal("pairs"),
      cases: {
        whiteUp: {
          ...fromStep("pairs/whiteUp"),
          moves: `R U2 R' U' ${PAIR_INSERTS.apartBack}`,
        },
        ...Object.fromEntries(
          Object.entries(STUCK_PAIRS).map(([id, moves]) => [
            id,
            { ...fromStep(`freePairs/${id}`), moves },
          ])
        ),
      },
    },
  },
  3
);
