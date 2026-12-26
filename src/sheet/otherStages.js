// The stages of the beginner methods for the other sizes of cubes, as on the sheet of
// the 3x3. The cubes are those of the lessons too.
import {
  CORNER_CYCLE,
  CORNER_TWIST,
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_UPPER,
  PAIR_EDGES,
  REPEATED,
  SWAP_EDGES,
  TURN_EDGE_OVER,
} from "../lessons/algorithms.js";
import { getStage } from "../lessons/stages.js";
import { invertAlgorithm } from "../logic/moves3x3.js";
import { fromStep, makeGoal, makeStages, makeTwisted } from "./sheetStages.js";

const CENTRES = ["U", "D", "L", "R", "F", "B"];

// Of the edges only the one whose parts have to come together, or two that exchange them.
const fromEdgeStep = (key, edges) => ({
  ...fromStep(key),
  shown: [...CENTRES, ...edges],
});

const THREE_AT_ONCE = "r U2 r'";
const TWO_AT_ONCE = "r U r'";

export const MINI_STAGES = makeStages(
  {
    miniLayer: {
      goal: makeGoal("miniLayer", true),
      moves: REPEATED,
      name: "rightHand",
      cases: {
        right: { ...fromStep("miniLayer/once"), times: 1 },
        top: { ...fromStep("miniLayer/threeTimes"), times: 3 },
        front: { ...fromStep("miniLayer/fiveTimes"), times: 5 },
      },
    },
    miniPlaces: {
      goal: makeTwisted("miniTwist", 2, 4),
      moves: CORNER_CYCLE,
      name: "niklas",
      cases: {
        cycle: { setup: invertAlgorithm(CORNER_CYCLE), times: 1 },
      },
    },
    miniTwist: {
      goal: makeGoal("miniTwist"),
      moves: CORNER_TWIST,
      name: "lift",
      hasCubes: true,
      cases: {
        right: { ...makeTwisted("miniTwist", 2, 4), times: 2 },
        front: { ...makeTwisted("miniTwist", 4, 2), times: 4 },
      },
    },
  },
  2
);

export const BIG_STAGES = makeStages(
  {
    bigFirst: {
      goal: makeGoal("bigFirst"),
      cases: {
        lift: { ...fromStep("bigFirst/lift"), moves: "r" },
        two: { ...fromStep("bigFirst/opposite"), moves: THREE_AT_ONCE },
        one: { ...fromStep("bigFirst/single"), moves: TWO_AT_ONCE },
      },
    },
    bigSides: {
      goal: makeGoal("bigSides"),
      cases: {
        // The step begins with the turn that brings white to the left.
        two: { ...fromStep("bigSides/hold", "z"), moves: THREE_AT_ONCE },
        one: { ...fromStep("bigSides/single"), moves: TWO_AT_ONCE },
      },
    },
    bigEdges: {
      goal: makeGoal("bigEdges"),
      moves: PAIR_EDGES,
      cases: {
        pair: fromEdgeStep("bigEdges/pair", ["FR"]),
        over: {
          ...fromEdgeStep("bigEdges/over", ["FR"]),
          moves: TURN_EDGE_OVER,
        },
      },
    },
    bigRest: { goal: makeGoal("bigRest"), cases: {} },
    bigFlip: {
      goal: makeGoal("bigRest"),
      moves: FLIP_EDGE,
      cases: {
        // At the yellow cross, the sides of the top do not matter yet.
        edge: {
          ...fromStep("bigFlip/moves"),
          shown: getStage("yellowCross").shown,
        },
      },
    },
    bigSwap: {
      goal: makeGoal("bigRest"),
      moves: SWAP_EDGES,
      cases: { edges: fromStep("bigSwap/moves") },
    },
  },
  4
);

export const HUGE_STAGES = makeStages(
  {
    hugeFirst: {
      goal: makeGoal("hugeFirst"),
      cases: {
        three: { ...fromStep("hugeFirst/three"), moves: THREE_AT_ONCE },
        two: { ...fromStep("hugeFirst/two"), moves: TWO_AT_ONCE },
        corner: { ...fromStep("hugeFirst/corner"), moves: INSERT_CORNER_PIECE },
        side: { ...fromStep("hugeFirst/side"), moves: INSERT_SIDE_PIECE },
      },
    },
    hugeSides: {
      goal: makeGoal("hugeSides"),
      cases: {
        hold: { ...fromStep("hugeSides/hold", "z"), moves: THREE_AT_ONCE },
        last: fromStep("hugeSides/lastTwo"),
      },
    },
    hugeEdges: {
      goal: makeGoal("hugeLast"),
      cases: {
        upper: {
          ...fromEdgeStep("hugeEdges/upper", ["UL"]),
          moves: JOIN_UPPER,
        },
        lower: {
          ...fromEdgeStep("hugeEdges/lower", ["UF"]),
          moves: JOIN_LOWER,
        },
        over: {
          ...fromEdgeStep("hugeEdges/over", ["UL"]),
          moves: TURN_EDGE_OVER,
        },
      },
    },
    hugeLast: {
      goal: makeGoal("hugeLast"),
      cases: {
        exchange: {
          ...fromEdgeStep("hugeLast/exchange", ["FR", "FL"]),
          moves: PAIR_EDGES,
        },
        flip: { ...fromStep("hugeLast/flip"), moves: FLIP_OUTER_PARTS },
      },
    },
    hugeRest: { goal: makeGoal("hugeRest"), cases: {} },
  },
  5
);
