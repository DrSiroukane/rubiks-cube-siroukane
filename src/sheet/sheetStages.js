// What the cheat sheet of the beginner method shows. The cubes are those of the lessons,
// so that the sheet cannot say something else. The words are under the same ids.
import {
  CORNER_CYCLE,
  CORNER_TWIST,
  MIDDLE_LEFT,
  MIDDLE_RIGHT,
  REPEATED,
  YELLOW_CROSS,
  YELLOW_EDGE,
} from "../lessons/algorithms.js";
import { hasFigure } from "../lessons/caseFigure.js";
import { STEPS, makeCase } from "../lessons/lessons.js";
import { getStage } from "../lessons/stages.js";
import { invertAlgorithm } from "../logic/moves3x3.js";
import { OPEN_SIDES } from "./openSides.js";

// turn: how the whole cube is turned first, if the moves of the step begin with that.
export const fromStep = (key, turn = "") => {
  const step = STEPS.find((one) => one.key === key);
  return { setup: `${makeCase(step).setup} ${turn}`.trim(), shown: step.shown };
};

const twist = (count) => Array(count).fill(CORNER_TWIST).join(" ");

export const makeTwisted = (stageId, first, second) => ({
  setup: invertAlgorithm(`${twist(first)} U ${twist(second)} U'`),
  shown: getStage(stageId).shown,
});

// White is below, so the cube is turned over to see it.
export const makeGoal = (id, isBelow) => ({
  setup: isBelow ? "z2" : "",
  shown: getStage(id).shown,
  isBelow,
});

// goal: how the cube looks at the end of the stage. moves: of the whole stage, or of a
// case. name: of the moves. times: how often they are made. The figure is a cube, or for
// some of the last layer its top from above.
const SHEET = {
  cross: {
    goal: makeGoal("cross", true),
    cases: {
      up: { ...fromStep("cross/daisy") },
      down: {
        setup: invertAlgorithm("F2"),
        shown: getStage("cross").shown,
        moves: "F2",
      },
    },
  },
  corners: {
    goal: makeGoal("corners", true),
    moves: REPEATED,
    name: "rightHand",
    cases: {
      right: { ...fromStep("corners/once"), times: 1 },
      top: { ...fromStep("corners/threeTimes"), times: 3 },
      front: { ...fromStep("corners/fiveTimes"), times: 5 },
    },
  },
  middle: {
    goal: makeGoal("middle"),
    cases: {
      right: {
        ...fromStep("middle/right"),
        moves: MIDDLE_RIGHT,
        name: "edgeRight",
      },
      left: {
        ...fromStep("middle/left"),
        moves: MIDDLE_LEFT,
        name: "edgeLeft",
        isLeft: true,
      },
    },
  },
  yellowCross: {
    goal: makeGoal("yellowCross"),
    moves: YELLOW_CROSS,
    name: "sandwich",
    cases: {
      line: { ...fromStep("yellowCross/line"), times: 1 },
      angle: { ...fromStep("yellowCross/angle"), times: 2 },
      dot: { ...fromStep("yellowCross/dot") },
    },
  },
  yellowEdges: {
    goal: makeGoal("yellowEdges"),
    moves: YELLOW_EDGE,
    name: "sune",
    cases: {
      neighbours: { ...fromStep("yellowEdges/neighbours"), times: 1 },
      opposite: { ...fromStep("yellowEdges/opposite") },
    },
  },
  placeCorners: {
    // Some corners may still be twisted.
    goal: makeTwisted("twistCorners", 2, 4),
    moves: CORNER_CYCLE,
    name: "niklas",
    cases: { cycle: { ...fromStep("placeCorners/cycle"), times: 1 } },
  },
  twistCorners: {
    goal: makeGoal("twistCorners"),
    moves: CORNER_TWIST,
    name: "lift",
    hasCubes: true,
    cases: {
      right: { ...makeTwisted("twistCorners", 2, 4), times: 2 },
      front: { ...makeTwisted("twistCorners", 4, 2), times: 4 },
    },
  },
};

// The first page ends where a part of the method ends, so that no stage is ever cut.
const PAGES = {
  firstLayers: ["cross", "corners", "middle"],
  lastLayer: ["yellowCross", "yellowEdges", "placeCorners", "twistCorners"],
};

// size: how many layers the cube has. figureId: the stage whose flat picture is used.
export const makeStages = (stages, size) =>
  Object.entries(stages).map(
    ([id, { goal, moves, name, hasCubes, figureId = id, cases }]) => ({
      id,
      size,
      goal,
      moves,
      name,
      figureId,
      isFlat: hasFigure(figureId) && !hasCubes,
      cases: Object.entries(cases).map(([caseId, one]) => ({
        id: caseId,
        open: OPEN_SIDES[`${id}/${caseId}`],
        ...one,
      })),
    })
  );

export const SHEET_STAGES = makeStages(SHEET, 3);

export const SHEET_PAGES = Object.entries(PAGES).map(([id, stageIds]) => ({
  id,
  stages: SHEET_STAGES.filter((stage) => stageIds.includes(stage.id)),
}));

// The places of the pieces that are already correct, where the others have arrows. All
// the arrows are between edges, or all between corners.
export const findKept = ({ size, stickers, arrows }) => {
  if (arrows.length === 0) return [];
  // A 2x2 has only corners.
  const isEdge = ({ column, row }) => size === 3 && (column + row) % 2 === 1;
  const isAt = (one, other) =>
    one.column === other.column && one.row === other.row;
  return stickers
    .filter(
      (sticker) =>
        sticker.face === "U" &&
        sticker.name !== "U" &&
        isEdge(sticker) === isEdge(arrows[0].from) &&
        !arrows.some(({ from, to }) => isAt(from, sticker) || isAt(to, sticker))
    )
    .map(({ column, row }) => ({ column, row }));
};
