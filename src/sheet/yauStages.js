// The stages of the faster way for a 4x4 and a 5x5. The first centres are those of the
// beginner methods, so they are not here again.
import {
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_SIDE_PIECE,
  ADD_CORNER_PIECE,
  JOIN_LOWER,
  JOIN_LOWER_LEFT,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  PAIR_EDGES,
  SINGLE_LAST_EDGES,
  SINGLE_YELLOW_CROSS,
  SWAP_EDGES,
  TURN_EDGE_OVER,
} from "../lessons/algorithms.js";
import { CENTRES, getStage } from "../lessons/stages.js";
import { invertAlgorithm } from "../logic/moves3x3.js";
import { fromEdgeStep } from "./otherStages.js";
import { fromStep, makeGoal, makeStages } from "./sheetStages.js";

// White is on the left. The place of the fourth white edge is on top, and still empty.
const THREE_EDGES = ["DF", "DR", "DB"];
const makeLeftGoal = (centres) => ({
  setup: "z",
  shown: [...centres, ...THREE_EDGES],
  isLeft: true,
});

const fromLeftStep = (key, moves) => ({
  ...fromStep(key),
  moves,
  isLeft: true,
});

// The last white edge gets joined, and then goes down in front.
const makeJoin = (moves, down) => ({
  setup: invertAlgorithm(`${moves} ${down}`),
  shown: getStage("yauCross").shown,
  moves,
});

const YELLOW_CROSS = getStage("yellowCross").shown;

export const YAU_STAGES = makeStages(
  {
    yauThree: {
      goal: makeLeftGoal(["U", "D"]),
      cases: {
        pair: fromLeftStep("yauThree/pair", "r F'"),
        turnFirst: fromLeftStep("yauThree/turnFirst", "U' r2 F"),
        order: fromLeftStep("yauThree/order", "r' L F' L'"),
      },
    },
    yauSides: {
      goal: makeLeftGoal(CENTRES),
      cases: {
        gap: fromLeftStep("yauSides/gap", "r U2 r'"),
        bring: fromLeftStep("yauSides/bring", "x L U x' L'"),
      },
    },
    yauCross: {
      goal: makeGoal("yauCross", true),
      cases: {
        right: makeJoin(JOIN_UPPER, "U' F2"),
        left: makeJoin(JOIN_UPPER_LEFT, "U F2"),
      },
    },
    yauEdges: {
      goal: makeGoal("yauEdges"),
      cases: {
        join: { ...fromEdgeStep("yauEdges/join", ["UL"]), moves: JOIN_UPPER },
        left: {
          ...fromEdgeStep("yauEdges/left", ["UR"]),
          moves: JOIN_UPPER_LEFT,
        },
        choose: {
          ...fromEdgeStep("yauEdges/choose", ["FL", "FR", "UL"]),
          moves: `U ${JOIN_UPPER}`,
        },
        lastTwo: {
          ...fromEdgeStep("yauEdges/lastTwo", ["FL", "FR"]),
          moves: PAIR_EDGES,
        },
      },
    },
    yauRest: {
      goal: makeGoal("yauRest"),
      cases: {
        single: {
          ...fromStep("yauRest/single"),
          shown: YELLOW_CROSS,
          moves: SINGLE_YELLOW_CROSS,
        },
        flipped: {
          ...fromStep("bigFlip/moves"),
          shown: YELLOW_CROSS,
          moves: FLIP_EDGE,
          name: "longMoves",
        },
        swapped: { ...fromStep("bigSwap/moves"), moves: SWAP_EDGES },
      },
    },
  },
  4
);

export const HUGE_YAU_STAGES = makeStages(
  {
    hugeYauThree: {
      goal: makeLeftGoal(["U", "D"]),
      cases: {
        middle: fromLeftStep("hugeYauThree/middle", "M' r F'"),
        turnFirst: fromLeftStep("hugeYauThree/turnFirst", "U' M2 r2 F"),
      },
    },
    hugeYauSides: {
      goal: makeLeftGoal(CENTRES),
      cases: {
        corner: fromLeftStep("hugeYauSides/corner", ADD_CORNER_PIECE.back),
        side: fromLeftStep("hugeYauSides/side", INSERT_SIDE_PIECE),
      },
    },
    hugeYauCross: {
      goal: makeGoal("hugeYauCross", true),
      cases: {
        upper: makeJoin(JOIN_UPPER, "U' F2"),
        lower: makeJoin(JOIN_LOWER, "F2"),
        upperLeft: makeJoin(JOIN_UPPER_LEFT, "U F2"),
        lowerLeft: makeJoin(JOIN_LOWER_LEFT, "F2"),
      },
    },
    hugeYauEdges: {
      goal: makeGoal("hugeYauEdges"),
      cases: {
        choose: {
          ...fromEdgeStep("hugeYauEdges/choose", ["FL", "FR", "UL"]),
          moves: `U ${JOIN_UPPER}`,
        },
        over: {
          ...fromEdgeStep("hugeEdges/over", ["UL"]),
          moves: TURN_EDGE_OVER,
        },
      },
    },
    hugeYauLast: {
      goal: makeGoal("hugeYauLast"),
      cases: {
        exchange: {
          ...fromEdgeStep("hugeLast/exchange", ["FR", "FL"]),
          moves: PAIR_EDGES,
        },
        flip: {
          ...fromStep("hugeLast/flip"),
          moves: FLIP_OUTER_PARTS,
          name: "longMoves",
        },
        swapped: fromEdgeStep("hugeYauLast/swapped", ["FR", "FL"]),
      },
    },
    hugeYauRest: {
      goal: makeGoal("hugeYauRest"),
      // Only sides turn, so these are the same as on a 3x3.
      figureId: "lastEdges",
      cases: Object.fromEntries(
        Object.entries(SINGLE_LAST_EDGES).map(([id, moves]) => [
          id,
          { setup: invertAlgorithm(moves), moves },
        ])
      ),
    },
  },
  5
);
