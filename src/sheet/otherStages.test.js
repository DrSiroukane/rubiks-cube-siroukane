import { describe, expect, it } from "vitest";
import { big, huge } from "../lessons/bigCube";
import { findFigure } from "../lessons/caseFigure";
import { getMovesOfSize } from "../lessons/lessons";
import {
  getStage,
  isStageReached,
  sortLetters,
  viewStickers,
} from "../lessons/stages";
import { FAST_STAGES } from "./fastStages";
import { BIG_STAGES, HUGE_STAGES, MINI_STAGES } from "./otherStages";
import { HUGE_YAU_STAGES, YAU_STAGES } from "./yauStages";

const STAGES = [
  ...MINI_STAGES,
  ...BIG_STAGES,
  ...HUGE_STAGES,
  ...YAU_STAGES,
  ...HUGE_YAU_STAGES,
];

const getSetup = (stageId, caseId) => {
  const { cases } = STAGES.find(({ id }) => id === stageId);
  return cases.find(({ id }) => id === caseId).setup;
};

// All the moves that the sheet has for a case, as often as it says.
const getAll = (stageId, caseId) => {
  const stage = STAGES.find(({ id }) => id === stageId);
  const {
    setup,
    moves = stage.moves,
    times = 1,
  } = stage.cases.find(({ id }) => id === caseId);
  return [setup, ...Array(times).fill(moves)].join(" ").replace(/[()]/g, "");
};

const readTop = (cube, moves) => {
  const colours = cube.readColours(cube.makeCube(moves));
  return new Set(cube.CENTRES.U.map((index) => colours[index])).size;
};

describe("the sheets of the other sizes", () => {
  it("show the end of each stage", () => {
    // The two cases that a 3x3 never has are no stages of their own in the lessons.
    const stages = STAGES.filter(({ id }) => getStage(id));
    expect(stages).toHaveLength(STAGES.length - 2);
    for (const { id, size, goal } of stages) {
      const cube = getMovesOfSize(size).makeCube(goal.setup);
      expect([id, isStageReached(id, cube)]).toEqual([id, true]);
    }
  });
});

describe("the first two layers of Level 2", () => {
  it("are done after the moves of each case", () => {
    const { makeCube } = getMovesOfSize(3);
    for (const { id, goal, cases } of FAST_STAGES) {
      const stageId = id === "shortCross" ? "cross" : "pairs";
      expect(isStageReached(stageId, makeCube(goal.setup))).toBe(true);
      for (const { id: caseId, setup, moves } of cases) {
        const key = `${id}/${caseId}`;
        const isDone = (all) => isStageReached(stageId, makeCube(all));
        expect([key, isDone(setup)]).toEqual([key, false]);
        expect([key, isDone(`${setup} ${moves}`)]).toEqual([key, true]);
      }
    }
  });
});

describe("the sheet of the 2x2", () => {
  const { makeCube } = getMovesOfSize(2);
  const findPiece = (moves, name) =>
    viewStickers(makeCube(moves))[sortLetters(name)];

  it("brings the white corner to its place", () => {
    const findCorner = (moves) => findPiece(moves, "DFR");
    for (const id of ["right", "top", "front"]) {
      const solved = { D: "D", F: "F", R: "R" };
      expect(findCorner(getSetup("miniLayer", id))).not.toEqual(solved);
      expect(findCorner(getAll("miniLayer", id))).toEqual(solved);
    }
  });

  it("has one correct corner in front on the right, and then all four", () => {
    const find = (moves) => findFigure(makeCube(moves), "miniPlaces");
    expect(find(getSetup("miniPlaces", "cycle")).arrows).toHaveLength(3);
    expect(find(getAll("miniPlaces", "cycle")).isFinished).toBe(true);
  });

  it("twists the corner in front on the right", () => {
    for (const id of ["right", "front"]) {
      const find = (moves) => findPiece(moves, "UFR").U;
      expect(find(getSetup("miniTwist", id))).not.toBe("U");
      expect(find(getAll("miniTwist", id))).toBe("U");
    }
  });
});

describe("the sheets of the 4x4 and the 5x5", () => {
  it("complete the centre on top", () => {
    const CASES = [
      [big, "bigFirst", ["two", "one"]],
      [big, "bigSides", ["two", "one"]],
      [huge, "hugeFirst", ["three", "corner", "side"]],
      [huge, "hugeSides", ["hold"]],
    ];
    for (const [cube, stageId, ids] of CASES) {
      for (const id of ids) {
        const key = `${stageId}/${id}`;
        expect([key, readTop(cube, getSetup(stageId, id))]).toEqual([key, 2]);
        expect([key, readTop(cube, getAll(stageId, id))]).toEqual([key, 1]);
      }
    }
  });

  it("solve the cube with the moves for what a 3x3 never has", () => {
    const CASES = [
      [big, "bigFlip", "edge"],
      [big, "bigSwap", "edges"],
      [huge, "hugeLast", "flip"],
    ];
    for (const [cube, stageId, id] of CASES) {
      const isSolved = (moves) =>
        cube.isSolvedHoweverHeld(cube.makeCube(moves));
      expect([stageId, isSolved(getSetup(stageId, id))]).toEqual([
        stageId,
        false,
      ]);
      expect([stageId, isSolved(getAll(stageId, id))]).toEqual([stageId, true]);
    }
  });

  it("join the parts of an edge", () => {
    const count = (cube, moves) =>
      cube.countPairs(cube.readColours(cube.makeCube(moves)));
    expect(count(big, getAll("bigEdges", "pair"))).toBeGreaterThan(
      count(big, getSetup("bigEdges", "pair"))
    );
  });
});

describe("the sheets of the faster way for a 4x4 and a 5x5", () => {
  // The other moves of a stage follow after these.
  const NEXT = {
    "yauSides/bring": "r U2 r'",
    "yauCross/right": "U' F2",
    "yauCross/left": "U F2",
    "hugeYauCross/upper": "U' F2",
    "hugeYauCross/lower": "F2",
    "hugeYauCross/upperLeft": "U F2",
    "hugeYauCross/lowerLeft": "F2",
  };
  // Those only prepare the next join, or have no moves.
  const NOT_ALONE = ["hugeYauEdges/over", "hugeYauLast/swapped"];

  it("solve what each picture shows", () => {
    for (const { id: stageId, size, cases } of [
      ...YAU_STAGES,
      ...HUGE_YAU_STAGES,
    ]) {
      const cube = getMovesOfSize(size);
      const isSolved = (moves) =>
        cube.isSolvedHoweverHeld(cube.makeCube(moves));
      for (const { id } of cases) {
        const key = `${stageId}/${id}`;
        if (NOT_ALONE.includes(key)) {
          continue;
        }
        const all = `${getAll(stageId, id)} ${NEXT[key] ?? ""}`;
        expect([key, isSolved(getSetup(stageId, id))]).toEqual([key, false]);
        expect([key, isSolved(all)]).toEqual([key, true]);
      }
    }
  });

  it("can join the parts after the edge is turned over", () => {
    const count = (moves) =>
      huge.countPairs(huge.readColours(huge.makeCube(moves)));
    const { cases } = HUGE_YAU_STAGES.find(({ id }) => id === "hugeYauCross");
    const countBest = (moves) =>
      Math.max(...cases.map((one) => count(`${moves} ${one.moves}`)));
    const before = countBest(getSetup("hugeYauEdges", "over"));
    expect(countBest(getAll("hugeYauEdges", "over"))).toBeGreaterThan(before);
  });
});
