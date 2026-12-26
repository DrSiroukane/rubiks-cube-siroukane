import { describe, expect, it } from "vitest";
import {
  formatMove,
  invertAlgorithm,
  isMiniSolved,
  makeCube,
  parseAlgorithm,
} from "../logic/moves3x3.js";
import {
  LAST_PIECES,
  STUCK_PAIRS,
  SWAP_DIAGONAL_CORNERS,
  SWAP_RIGHT_CORNERS,
} from "./algorithms.js";
import { lessons as lessonTexts } from "./en.js";
import {
  LESSONS,
  SOLVED,
  STEPS,
  findNextLesson,
  getCubeSize,
  getPuzzle,
  isGoalReached,
  getMovesOfSize,
  isPractice,
  makeCase,
} from "./lessons.js";
import { PYRAMID } from "../pyramid/pyramidMoves.js";
import { getGroupIndex, getGroupRange } from "./moveGroups.js";
import {
  STAGES,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  getStagesOf,
  locateStickers,
  viewStickers,
} from "./stages.js";

const isBig = ({ lesson }) => getCubeSize(lesson) > 3;

const isPyramid = ({ lesson }) => getCubeSize(lesson) === PYRAMID;

const getMoves = ({ lesson }) => getMovesOfSize(getCubeSize(lesson));

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

// Checks that every stage before this one is done, but not this one.
const expectNextStage = (cube, stageId) => {
  const stages = getStagesOf([stageId]);
  const index = stages.findIndex(({ id }) => id === stageId);
  expect(countStages(cube, stages)).toBe(index);
};

const getName = ({ id, lesson }) => `${lesson.id}/${id}`;

// The cube when the first groups of moves of a step have been made.
const makeStepCube = (step, numGroups = 0) => {
  const { setup } = makeCase(step);
  return makeCube(
    `${setup} ${(step.moves ?? []).slice(0, numGroups).join(" ")}`
  );
};

const locate = (cube, name) => {
  const locations = locateStickers(cube);
  const key = Object.keys(locations).find(
    (other) => [...other].sort().join("") === [...name].sort().join("")
  );
  return locations[key];
};

const isSolvedPiece = (cube, name) =>
  Object.entries(locate(cube, name)).every(([letter, face]) => letter === face);

const getSolvedPieces = (cube, names) =>
  names.filter((name) => isSolvedPiece(cube, name));

// The places on top where an edge shows yellow.
const getYellowPlaces = (cube) =>
  YELLOW_EDGES.map((name) => locate(cube, name))
    .filter(({ U }) => U === "U")
    .map((faces) => Object.values(faces).find((face) => face !== "U"))
    .sort()
    .join("");

// Where yellow faces on each corner on top, like { RF: "U" }.
const getYellowOnCorners = (cube) =>
  Object.fromEntries(
    YELLOW_CORNERS.map((name) => locate(cube, name)).map((faces) => {
      const sides = Object.values(faces).filter((face) => face !== "U");
      const isRight = sides.includes("R");
      const isFront = sides.includes("F");
      return [`${isRight ? "R" : "L"}${isFront ? "F" : "B"}`, faces.U];
    })
  );

// The sides where both corners on top have the same colour.
const getMatchingSides = (cube) => {
  const corners = YELLOW_CORNERS.map((name) => locate(cube, name));
  return [..."FRBL"].filter((side) => {
    const colours = corners.flatMap((faces) =>
      Object.keys(faces).filter((letter) => faces[letter] === side)
    );
    return colours.length === 2 && colours[0] === colours[1];
  });
};

describe("texts", () => {
  it("has the words for every step, and no others", () => {
    const ids = STEPS.map(getName);
    const textIds = Object.entries(lessonTexts).flatMap(([id, { steps }]) =>
      Object.keys(steps).map((stepId) => `${id}/${stepId}`)
    );
    expect(textIds.sort()).toEqual(ids.sort());
  });

  it.each(STEPS.map((step) => [getName(step), step]))(
    "has valid words for %s",
    (_name, step) => {
      const { title, text, notes } = lessonTexts[step.lesson.id].steps[step.id];
      // A title is only plain text.
      expect(title).toMatch(/^[^`]+$/);
      expect(text.length).toBeGreaterThan(0);
      expect(notes?.length).toBe(step.moves?.length);
      for (const words of [...text, ...(notes ?? [])]) {
        const parts = words.split("`");
        expect(parts.length % 2).toBe(1);
        for (const moves of parts.filter((_, index) => index % 2 === 1)) {
          if (moves === "'" || moves === "2") continue;
          expect(() => getMoves(step).parseAlgorithm(moves)).not.toThrow();
        }
      }
    }
  );
});

describe("steps", () => {
  // The big cubes have their own tests.
  const steps = STEPS.filter((step) => !isBig(step));
  const stepsToWatch = steps.filter(({ moves }) => moves);
  const stepsWithCases = steps.filter(({ cases }) => cases);
  const mixedSteps = steps.filter(({ mixedStage }) => mixedStage);

  it.each(stepsToWatch.map((step) => [getName(step), step]))(
    "%s starts unfinished and ends finished",
    (_name, step) => {
      const { makeCube, isSolvedHoweverHeld } = getMoves(step);
      const { setup, solution } = makeCase(step);
      const end = makeCube(`${setup} ${solution}`);
      if (step.end) {
        expect(locateStickers(end)).toEqual(locateStickers(makeCube(step.end)));
      } else if (getCubeSize(step.lesson) === 2) {
        expect(isMiniSolved(end)).toBe(true);
      } else if (isPyramid(step)) {
        expect(isSolvedHoweverHeld(end)).toBe(true);
      } else {
        expect(countStages(end)).toBe(STAGES.length);
      }
      if (step.goal && !step.end) expectNextStage(makeCube(setup), step.goal);
    }
  );

  it.each(stepsWithCases.map((step) => [getName(step), step]))(
    "%s has cases that need every earlier stage and reach the goal",
    (_name, step) => {
      const { invertAlgorithm, makeCube } = getMoves(step);
      // The first turn of a pyramid can be of anything.
      const isFirstTurn = step.lesson.id === "pyraMoves";
      for (const algorithm of step.cases) {
        const setup = invertAlgorithm(algorithm);
        const start = makeCube(setup);
        expect(isGoalReached(step.goal, start)).toBe(false);
        expect(
          isGoalReached(step.goal, makeCube(`${setup} ${algorithm}`))
        ).toBe(true);
        if (step.goal !== SOLVED && !isFirstTurn) {
          expectNextStage(start, step.goal);
        }
      }
    }
  );

  it.each(mixedSteps.map((step) => [getName(step), step]))(
    "%s starts with exactly the earlier stages done",
    (_name, step) => {
      const { makeCube } = getMoves(step);
      for (let i = 0; i < 10; i++) {
        expectNextStage(makeCube(makeCase(step).setup), step.mixedStage);
      }
    },
    30_000
  );

  it("offers another case each time", () => {
    const step = getStep("corners", "practice");
    let current = makeCase(step);
    for (let i = 0; i < 20; i++) {
      const next = makeCase(step, current);
      expect(next.solution).not.toBe(current.solution);
      current = next;
    }
  });

  it("only practises what has a goal", () => {
    for (const step of STEPS.filter(isPractice)) expect(step.goal).toBeTruthy();
  });
});

// Whatever the lessons say about the cube must be true.
describe("what the lessons say", () => {
  it("meet/layers: the white face is done but its sides do not match", () => {
    const start = makeStepCube(getStep("meet", "layers"));
    for (const name of WHITE_EDGES) {
      expect(locate(start, name).D).toBe("D");
      expect(isSolvedPiece(start, name)).toBe(false);
    }
  });

  it("meet/turns: three turns mix the cube, and the same ones solve it", () => {
    const step = getStep("meet", "turns");
    expect(
      [0, 1, 2]
        .map((count) => makeStepCube(step, count))
        .map((cube) => countStages(cube) === STAGES.length)
    ).toEqual([true, false, true]);
  });

  it("meet/flipped: the edge is in its place the wrong way round", () => {
    const step = getStep("meet", "flipped");
    expect(locate(makeStepCube(step), "FR")).toEqual({ F: "R", R: "F" });
    expect(isSolvedPiece(makeStepCube(step, 3), "FR")).toBe(true);
  });

  it.each(["letters", "amounts"])("moves/%s: it starts solved", (id) => {
    const cube = makeStepCube(getStep("moves", id));
    expect(countStages(cube)).toBe(STAGES.length);
  });

  it("cross/room: a petal is above the edge until the top turns", () => {
    const step = getStep("cross", "room");
    const getPetals = (count) =>
      WHITE_EDGES.map((name) => locate(makeStepCube(step, count), name))
        .filter(({ D }) => D === "U")
        .map((faces) => Object.values(faces).find((face) => face !== "U"));
    expect(locate(makeStepCube(step), "DR")).toEqual({ D: "F", R: "R" });
    expect(getPetals(0)).toHaveLength(3);
    expect(getPetals(0)).toContain("R");
    expect(getPetals(1)).not.toContain("R");
    expect(getPetals(2)).toHaveLength(4);
  });

  it("cross/twice: the edge is in front at the bottom, white down", () => {
    const step = getStep("cross", "twice");
    expect(locate(makeStepCube(step), "DF")).toEqual({ D: "D", F: "F" });
    expect(locate(makeStepCube(step, 1), "DF").D).toBe("U");
  });

  it("corners/find: one turn brings the corner above its place", () => {
    const step = getStep("corners", "find");
    const getPlace = (count) =>
      Object.values(locate(makeStepCube(step, count), "DRF"))
        .sort()
        .join("");
    expect([getPlace(0), getPlace(1)]).toEqual(["FLU", "FRU"]);
  });

  it("corners/stuck: the twisted corner comes out with white on top", () => {
    const step = getStep("corners", "stuck");
    expect(Object.values(locate(makeStepCube(step), "DRF")).sort()).toEqual([
      "D",
      "F",
      "R",
    ]);
    expect(isSolvedPiece(makeStepCube(step), "DRF")).toBe(false);
    expect(locate(makeStepCube(step, 1), "DRF").D).toBe("U");
  });

  it("middle/find: green comes above green, and orange is on top", () => {
    const step = getStep("middle", "find");
    expect(locate(makeStepCube(step), "FR")).toEqual({ F: "L", R: "U" });
    expect(locate(makeStepCube(step, 1), "FR")).toEqual({ F: "F", R: "U" });
  });

  it("middle/stuck: the edge is flipped, and all those on top have yellow", () => {
    const step = getStep("middle", "stuck");
    expect(locate(makeStepCube(step), "FR")).toEqual({ F: "R", R: "F" });
    for (const name of YELLOW_EDGES) {
      expect(Object.values(locate(makeStepCube(step), name))).toContain("U");
    }
    expect(locate(makeStepCube(step, 2), "FR")).toEqual({ F: "F", R: "U" });
  });

  it.each(["placeCorners", "twistCorners"])(
    "%s/goal: every corner is in its place, and two are twisted",
    (id) => {
      const cube = makeStepCube(getStep(id, "goal"));
      expect(isGoalReached("placeCorners", cube)).toBe(true);
      expect(getSolvedPieces(cube, YELLOW_CORNERS)).toHaveLength(2);
    }
  );

  it("cross/daisy: the white edges are around the yellow centre", () => {
    const cube = makeStepCube(getStep("cross", "daisy"));
    for (const name of WHITE_EDGES) expect(locate(cube, name).D).toBe("U");
  });

  it("cross/lift: the white sticker is in front, on the right", () => {
    const step = getStep("cross", "lift");
    expect(locate(makeStepCube(step), "DR")).toEqual({ D: "F", R: "R" });
    expect(locate(makeStepCube(step, 1), "DR").D).toBe("U");
  });

  it("cross/flip: F brings the flipped edge to the middle layer", () => {
    const step = getStep("cross", "flip");
    expect(locate(makeStepCube(step), "DR")).toEqual({ D: "F", R: "U" });
    expect(locate(makeStepCube(step, 1), "DR")).toEqual({ D: "F", R: "R" });
    expect(locate(makeStepCube(step, 2), "DR").D).toBe("U");
  });

  it("cross/lower: orange, green, red and blue go down in turn", () => {
    const step = getStep("cross", "lower");
    for (const name of WHITE_EDGES) {
      expect(locate(makeStepCube(step), name).D).toBe("U");
    }
    // The whole cube turns before the last one.
    const isNextToItsCentre = (cube, name) => {
      const edge = locate(cube, name);
      const letter = name.replace("D", "");
      return edge.D === "D" && edge[letter] === locate(cube, letter)[letter];
    };
    ["DR", "DF", "DL", "DB"].forEach((name, index) => {
      expect(isNextToItsCentre(makeStepCube(step, index), name)).toBe(false);
      expect(isNextToItsCentre(makeStepCube(step, index + 1), name)).toBe(true);
    });
  });

  it("cross/practice: the missing edges are petals", () => {
    for (const algorithm of getStep("cross", "practice").cases) {
      const start = makeCube(invertAlgorithm(algorithm));
      const missing = WHITE_EDGES.filter((name) => !isSolvedPiece(start, name));
      expect(missing.length).toBeGreaterThan(0);
      for (const name of missing) expect(locate(start, name).D).toBe("U");
    }
  });

  it.each([
    ["once", { D: "R", R: "U", F: "F" }],
    ["threeTimes", { D: "U", R: "F", F: "R" }],
    ["fiveTimes", { D: "F", R: "R", F: "U" }],
  ])("corners/%s: white faces the right way", (id, expected) => {
    expect(locate(makeStepCube(getStep("corners", id)), "DRF")).toEqual(
      expected
    );
  });

  it.each([
    ["right", "RF", "R"],
    ["left", "LF", "L"],
  ])("middle/%s: the edge is above the green centre", (id, name, side) => {
    const step = getStep("middle", id);
    expect(locate(makeStepCube(step), name)).toEqual({ F: "F", [side]: "U" });
    expect(isSolvedPiece(makeStepCube(step, 1), `D${name}`)).toBe(false);
  });

  it("yellowCross: a line, an L at the back left, or only the centre", () => {
    const line = getStep("yellowCross", "line");
    expect(getYellowPlaces(makeStepCube(line))).toBe("LR");
    const angle = getStep("yellowCross", "angle");
    expect(getYellowPlaces(makeStepCube(angle))).toBe("BL");
    expect(getYellowPlaces(makeStepCube(angle, 1))).toBe("LR");
    const dot = getStep("yellowCross", "dot");
    expect(
      [0, 1, 2, 3, 4].map((count) => getYellowPlaces(makeStepCube(dot, count)))
    ).toEqual(["", "FR", "BL", "LR", "BFLR"]);
  });

  it("yellowEdges: the matching edges are where the lessons say", () => {
    const getMatching = (id, count) =>
      getSolvedPieces(
        makeStepCube(getStep("yellowEdges", id), count),
        YELLOW_EDGES
      );
    expect(getMatching("neighbours", 0)).toEqual(["UR", "UB"]);
    expect(getMatching("opposite", 0)).toEqual(["UF", "UB"]);
    expect(getMatching("opposite", 2)).toHaveLength(2);

    // The step ends held the standard way, so after "y" these two are on the
    // right and at the back.
    expect(getMatching("opposite", 3)).toEqual(["UR", "UB"]);
  });

  it("placeCorners: the corner in front on the right stays", () => {
    const step = getStep("placeCorners", "cycle");
    expect(getSolvedPieces(makeStepCube(step), YELLOW_CORNERS)).toEqual([
      "UFR",
    ]);
    const twice = getStep("placeCorners", "twice");
    expect(isGoalReached("placeCorners", makeStepCube(twice, 1))).toBe(false);
  });

  it("twistCorners: two rounds from the right, four from the front", () => {
    const step = getStep("twistCorners", "two");
    expect(locate(makeStepCube(step), "UFR").U).toBe("R");
    // The top has turned, so the next corner faces the front with yellow.
    const { moves } = step;
    expect(moves[2].split(" ")).toHaveLength(4 * 4);
    const four = makeCube(invertAlgorithm(`${moves[2]} U ${moves[0]} U'`));
    expect(locate(four, "UFR").U).toBe("F");
    expect(countStages(makeStepCube(step, 1))).toBeLessThan(6);
  });

  it.each([
    ["joinedFront", { D: "L", F: "U", R: "F" }, { F: "U", R: "F" }],
    ["joinedRight", { D: "B", F: "R", R: "U" }, { F: "R", R: "U" }],
    ["apartBack", { D: "R", F: "F", R: "U" }, { F: "U", R: "B" }],
    ["apartLeft", { D: "F", F: "U", R: "R" }, { F: "L", R: "U" }],
  ])("pairs/%s: the pieces are where it says", (id, corner, edge) => {
    const start = makeStepCube(getStep("pairs", id));
    expect(locate(start, "DRF")).toEqual(corner);
    expect(locate(start, "RF")).toEqual(edge);
  });

  it("pairs: white is on top, or the corner is twisted in its place", () => {
    const whiteUp = getStep("pairs", "whiteUp");
    expect(locate(makeStepCube(whiteUp), "DRF").D).toBe("U");
    expect("LRFB").toContain(locate(makeStepCube(whiteUp, 1), "DRF").D);
    const stuck = makeStepCube(getStep("pairs", "stuck"));
    expect(Object.values(locate(stuck, "DRF")).sort()).toEqual(["D", "F", "R"]);
    expect(isSolvedPiece(stuck, "DRF")).toBe(false);
  });

  it("fastYellowCross: an L in front and on the right, or a dot", () => {
    const angle = getStep("fastYellowCross", "angle");
    expect(getYellowPlaces(makeStepCube(angle))).toBe("FR");
    const dot = getStep("fastYellowCross", "dot");
    expect(getYellowPlaces(makeStepCube(dot))).toBe("");
    expect(getYellowPlaces(makeStepCube(dot, 1))).toBe("FR");
  });

  // Where yellow faces on each corner on top.
  const COLOURS_DOWN = [..."FRBL"];
  // The colour of the white edge at the bottom of each side, going round.
  const getOrderBelow = (cube) =>
    COLOURS_DOWN.map((side) =>
      COLOURS_DOWN.find((letter) => {
        const edge = locate(cube, `D${letter}`);
        return edge.D === "D" && edge[letter] === side;
      })
    );

  it("shortCross/middle: white is in front, next to its own sides", () => {
    const start = makeStepCube(getStep("shortCross", "middle"));
    expect(locate(start, "DR")).toEqual({ D: "F", R: "R" });
    expect(locate(start, "DL")).toEqual({ D: "F", L: "L" });
  });

  it("shortCross/flippedTop: the green edge goes through the middle", () => {
    const step = getStep("shortCross", "flippedTop");
    expect(locate(makeStepCube(step), "DF")).toEqual({ D: "F", F: "U" });
    expect(Object.values(locate(makeStepCube(step, 1), "DF"))).toContain("R");
    expect(locate(makeStepCube(step, 2), "DF")).toEqual({ D: "R", F: "F" });
    expect(isSolvedPiece(makeStepCube(step, 1), "DR")).toBe(true);
    expect(isSolvedPiece(makeStepCube(step, 2), "DR")).toBe(false);
    expect(isSolvedPiece(makeStepCube(step, 3), "DF")).toBe(true);
  });

  it("shortCross/flippedBottom: the free place comes to the edge", () => {
    const step = getStep("shortCross", "flippedBottom");
    expect(locate(makeStepCube(step), "DF")).toEqual({ D: "F", F: "D" });
    expect(locate(makeStepCube(step, 1), "DF")).toEqual({ D: "F", F: "R" });
    expect(getOrderBelow(makeStepCube(step, 2))[1]).toBeUndefined();
    expect(getOrderBelow(makeStepCube(step, 3))).toEqual([..."LFRB"]);
  });

  it("shortCross/order: three edges in order, but none matches", () => {
    const step = getStep("shortCross", "order");
    const start = makeStepCube(step);
    expect(getSolvedPieces(start, WHITE_EDGES)).toEqual([]);
    // In front, on the right, at the back and on the left.
    expect(getOrderBelow(start)).toEqual(["L", undefined, "R", "B"]);
    expect(getOrderBelow(makeStepCube(step, 1))).toEqual([..."LFRB"]);
  });

  it("freePairs/back: one pair is at the back, the other on the right", () => {
    const step = getStep("freePairs", "back");
    const start = makeStepCube(step);
    expect(locate(start, "RB")).toEqual({ R: "B", B: "U" });
    expect(locate(start, "DRB")).toEqual({ D: "L", R: "B", B: "U" });
    expect(locate(makeStepCube(step, 1), "LB")).toEqual({ L: "R", B: "U" });
    expect(locate(makeStepCube(step, 2), "LB")).toEqual({ L: "B", B: "U" });
  });

  // The pairs of the texts that have no step of their own.
  it.each([
    ["L' U L", "DLF", { D: "R", L: "F", F: "U" }, { L: "F", F: "U" }],
    ["L' U' L", "DLF", { D: "L", L: "U", F: "F" }, { L: "B", F: "U" }],
    ["R' U R", "DRB", { D: "L", R: "B", B: "U" }, { R: "B", B: "U" }],
    ["R' U' R", "DRB", { D: "R", R: "U", B: "B" }, { R: "F", B: "U" }],
    ["L U' L'", "DLB", { D: "R", L: "B", B: "U" }, { L: "B", B: "U" }],
    ["L U L'", "DLB", { D: "L", L: "U", B: "B" }, { L: "F", B: "U" }],
  ])("freePairs: %s solves the pair that it says", (moves, name, ...places) => {
    const start = makeCube(invertAlgorithm(moves));
    expect(locate(start, name)).toEqual(places[0]);
    expect(locate(start, name.slice(1))).toEqual(places[1]);
  });

  it("freePairs: a piece is already in, and the parts do what they say", () => {
    const joinedFront = { D: "R", R: "U", F: "F" };
    const cornerIn = getStep("freePairs", "cornerIn");
    expect(isSolvedPiece(makeStepCube(cornerIn), "DRF")).toBe(true);
    expect(locate(makeStepCube(cornerIn, 1), "DRF")).toEqual(joinedFront);
    expect(locate(makeStepCube(cornerIn, 1), "RF")).toEqual({ R: "U", F: "F" });

    const edgeIn = getStep("freePairs", "edgeIn");
    expect(isSolvedPiece(makeStepCube(edgeIn), "RF")).toBe(true);
    expect(locate(makeStepCube(edgeIn), "DRF").D).toBe("U");
    expect(locate(makeStepCube(edgeIn, 2), "DRF").D).toBe("R");
    expect(locate(makeStepCube(edgeIn, 2), "RF")).toEqual({ R: "B", F: "U" });

    const bothIn = getStep("freePairs", "bothIn");
    expect(isSolvedPiece(makeStepCube(bothIn), "DRF")).toBe(true);
    expect(locate(makeStepCube(bothIn), "RF")).toEqual({ R: "F", F: "R" });
    const joined = makeStepCube(getStep("pairs", "joinedRight"));
    for (const name of ["DRF", "RF"]) {
      expect(locate(makeStepCube(bothIn, 2), name)).toEqual(
        locate(joined, name)
      );
    }
  });

  it("freePairs: the steps teach the algorithms that are practised", () => {
    for (const [id, algorithm] of Object.entries(STUCK_PAIRS)) {
      expect(getStep("freePairs", id).moves.join(" ")).toBe(algorithm);
    }
  });

  it("lookAhead/next: the second pair goes from the back to the left", () => {
    const step = getStep("lookAhead", "next");
    const getPair = (count) =>
      ["DLF", "LF"].map((name) => locate(makeStepCube(step, count), name));
    expect(getPair(0)).toEqual([
      { D: "L", L: "B", F: "U" },
      { L: "B", F: "U" },
    ]);
    expect(getPair(1)[1]).toEqual({ L: "L", F: "U" });
    expect(getPair(2)[1]).toEqual({ L: "F", F: "U" });
  });

  it.each([
    ["sune", { LF: "U", RF: "F" }],
    ["antisune", { RB: "U", RF: "R" }],
    ["headlights", { LB: "U", RB: "U", LF: "F", RF: "F" }],
    ["tShape", { RF: "U", RB: "U", LF: "F", LB: "B" }],
    ["bowTie", { LF: "U", RB: "U", RF: "F", LB: "L" }],
    ["twoSides", { LF: "L", LB: "L", RF: "R", RB: "R" }],
    ["oneSide", { LF: "L", LB: "L", RF: "F", RB: "B" }],
  ])("yellowFace/%s: yellow faces where it says", (id, expected) => {
    const yellow = getYellowOnCorners(makeStepCube(getStep("yellowFace", id)));
    expect(yellow).toMatchObject(expected);
    const isNone = id === "twoSides" || id === "oneSide";
    const isOne = id === "sune" || id === "antisune";
    expect(Object.values(yellow).filter((face) => face === "U")).toHaveLength(
      isNone ? 0 : isOne ? 1 : 2
    );
  });

  it("yellowFace: only the Sune faces you when held like the Sune", () => {
    const { setup } = makeCase(getStep("yellowFace", "antisune"));
    const { LF, RF } = getYellowOnCorners(makeCube(`${setup} U2`));
    expect(LF).toBe("U");
    expect(RF).not.toBe("F");
  });

  it("lastCorners: a matching side on the left, or none", () => {
    const same = makeStepCube(getStep("lastCorners", "same"));
    expect(getMatchingSides(same)).toEqual(["L"]);
    const { setup } = makeCase(getStep("lastCorners", "diagonal"));
    expect(getMatchingSides(makeCube(setup))).toEqual([]);
    for (const turn of ["", "U", "U'", "U2"]) {
      const next = makeCube(`${setup} ${turn} ${SWAP_RIGHT_CORNERS}`);
      expect(getMatchingSides(next)).toHaveLength(1);
      const last = makeCube(`${setup} ${turn} ${SWAP_DIAGONAL_CORNERS}`);
      expect(getMatchingSides(last)).toHaveLength(4);
    }
  });

  // What the left hand does when it copies the right hand.
  const mirror = (algorithm) =>
    algorithm
      .split(" ")
      .map(([face, suffix = ""]) => {
        const mirrored = { R: "L", U: "U", F: "F" }[face];
        return `${mirrored}${{ "": "'", "'": "", 2: "2" }[suffix]}`;
      })
      .join(" ");

  // The three stickers on top of a side, from left to right.
  const getSideOnTop = (cube, side) => {
    const [left, right] = { F: "LR", R: "FB", B: "RL", L: "BF" }[side];
    const pieces = [...YELLOW_CORNERS, ...YELLOW_EDGES].map((name) =>
      locate(cube, name)
    );
    return [
      ["U", side, left],
      ["U", side],
      ["U", side, right],
    ].map((place) => {
      const piece = pieces.find(
        (faces) =>
          Object.values(faces).sort().join() === [...place].sort().join()
      );
      return Object.keys(piece).find((letter) => piece[letter] === side);
    });
  };

  it.each([
    ["lastPieces", "look", "R", "left"],
    ["finishedSide", "jRight", "L", "right"],
    ["finishedSide", "jLeft", "R", "left"],
    ["finishedSide", "f", "L", null],
  ])("%s/%s: the finished side is %s, and the pair is %s", (...row) => {
    const [lessonId, stepId, finished, pair] = row;
    const cube = makeStepCube(getStep(lessonId, stepId));
    for (const side of "FRBL") {
      const [a, b, c] = getSideOnTop(cube, side);
      expect(a === b && b === c).toBe(side === finished);
      if (side === finished) continue;
      expect(a).not.toBe(c);
      expect([a === b, b === c]).toEqual([pair === "left", pair === "right"]);
    }
  });

  // Which stickers match on each side on top.
  const getMatches = (cube) =>
    Object.fromEntries(
      [..."FRBL"].map((side) => {
        const [a, b, c] = getSideOnTop(cube, side);
        const pair = a === b ? "left" : b === c ? "right" : null;
        return [side, a === c ? "corners" : pair];
      })
    );

  it.each([
    ["look", { F: "left", R: null, B: "corners", L: "right" }],
    ["aBack", { F: "left", R: null, B: "corners", L: "right" }],
    ["aRight", { F: "left", R: "corners", B: null, L: "right" }],
    ["e", { F: null, R: null, B: null, L: null }],
  ])("onlyCorners/%s: the stickers match where it says", (id, expected) => {
    const cube = makeStepCube(getStep("onlyCorners", id));
    expect(getMatches(cube)).toEqual(expected);
    // All the edges are right, and only the corner in front on the left.
    expect(getSolvedPieces(cube, YELLOW_EDGES)).toHaveLength(4);
    expect(getSolvedPieces(cube, YELLOW_CORNERS)).toEqual(
      id === "e" ? [] : ["ULF"]
    );
  });

  it("onlyCorners/e: only one of two positions has the right corner", () => {
    const { setup } = makeCase(getStep("onlyCorners", "e"));
    const isHeldRight = (turn) => {
      const cube = makeCube(`${setup} ${turn}`);
      const edge = getSideOnTop(cube, "F")[1];
      const [, , front] = getSideOnTop(cube, "F");
      const [side] = getSideOnTop(cube, "R");
      return [front, side].includes(edge);
    };
    expect(["", "U", "U2", "U'"].map(isHeldRight)).toEqual([
      true,
      false,
      true,
      false,
    ]);
    const { e } = LAST_PIECES;
    expect(isGoalReached("lastPieces", makeCube(`${setup} U2 ${e} U2`))).toBe(
      true
    );
  });

  it("onlyCorners: the two As are each other backwards", () => {
    const { aBack, aRight } = LAST_PIECES;
    const reversed = invertAlgorithm(aBack);
    expect(parseAlgorithm(reversed).map(formatMove)).toEqual(
      parseAlgorithm(aRight).map(formatMove)
    );
    const tilted = `x ${aBack.replaceAll("F", "U").replaceAll("B", "D")} x'`;
    expect(locateStickers(makeCube(tilted))).toEqual(
      locateStickers(makeCube(aBack))
    );
  });

  it.each([
    ["look", { F: "corners", R: null, B: null, L: "right" }],
    ["rRight", { F: "corners", R: null, B: null, L: "right" }],
    ["rLeft", { F: "corners", R: "left", B: null, L: null }],
    ["v", { F: "left", R: null, B: null, L: "right" }],
    ["y", { F: "left", R: "right", B: null, L: null }],
  ])("countPairs/%s: the stickers match where it says", (id, expected) => {
    const cube = makeStepCube(getStep("countPairs", id));
    // The V ends with another side in front than it starts with.
    const view = viewStickers(cube);
    const matches = Object.fromEntries(
      Object.entries(getMatches(cube)).map(([side, match]) => [
        view[side][side],
        match,
      ])
    );
    expect(matches).toEqual(expected);
    if (id === "look") expect(getSideOnTop(cube, "F")[0]).toBe("F");
  });

  it("countPairs: the two Rs are mirrored, and d' is the same as U' y", () => {
    const { rRight, rLeft, v } = LAST_PIECES;
    expect(rLeft).toBe(mirror(rRight));
    expect(locateStickers(makeCube(v.replace("U' y", "d'")))).toEqual(
      locateStickers(makeCube(v))
    );
  });

  it.each([
    ["firstGs", "look", { F: "right", R: null, B: null, L: "corners" }],
    ["firstGs", "gFront", { F: "right", R: null, B: null, L: "corners" }],
    ["firstGs", "gRightBack", { F: null, R: "right", B: null, L: "corners" }],
    ["firstGs", "nRight", { F: "right", R: "right", B: "right", L: "right" }],
    ["lastGs", "look", { F: null, R: null, B: "left", L: "corners" }],
    ["lastGs", "gBack", { F: null, R: null, B: "left", L: "corners" }],
    ["lastGs", "gRightFront", { F: null, R: "left", B: null, L: "corners" }],
    ["lastGs", "nLeft", { F: "left", R: "left", B: "left", L: "left" }],
  ])("%s/%s: the stickers match where it says", (lessonId, id, expected) => {
    const cube = makeStepCube(getStep(lessonId, id));
    expect(getMatches(cube)).toEqual(expected);
    if (lessonId === "firstGs" && id === "look") {
      expect(getSideOnTop(cube, "L")[0]).toBe("L");
    }
  });

  it("firstGs, lastGs: the Gs are made from each other", () => {
    const { gFront, gRightBack, gBack, gRightFront } = LAST_PIECES;
    const turnOtherWay = (algorithm) =>
      algorithm.replace(/([A-Z])(['2]?)/g, (_, face, suffix) =>
        suffix === "2" ? `${face}2` : face + (suffix ? "" : "'")
      );
    expect(turnOtherWay(gFront)).toBe(gBack);
    expect(turnOtherWay(gRightBack)).toBe(gRightFront);
    const [first, ...others] = parseAlgorithm(invertAlgorithm(gFront)).map(
      formatMove
    );
    // The top and the bottom turn together, so their order does not matter.
    expect([...others, first].join(" ").replace("D' U", "U D'")).toBe(
      gRightBack
    );
  });

  it("firstGs, lastGs: the Ns have a J inside", () => {
    const { nRight, nLeft, jRight, jLeft } = LAST_PIECES;
    expect(nRight).toBe(`R U R' U ${jRight} U2 R U' R'`);
    expect(nLeft).toBe(`L' U' L U' ${jLeft} U2 L' U L`);
    expect(nLeft).toBe(mirror(nRight));
  });

  it("lastPieces: the two corners are the same if only edges are wrong", () => {
    const cube = makeStepCube(getStep("lastEdges", "frontToRight"));
    const [a, b, c] = getSideOnTop(cube, "F");
    expect(a).toBe(c);
    expect(a).not.toBe(b);
  });

  it("finishedSide: the algorithms are made from the T", () => {
    const { jRight, jLeft, f } = LAST_PIECES;
    const start = "R U R' U' R' F R2 U' R' U'";
    expect(SWAP_RIGHT_CORNERS).toBe(`${start} R U R' F'`);
    expect(`${jRight} U'`).toBe(`R U R' F' ${start}`);
    expect(f).toBe(`R' U' F' ${SWAP_RIGHT_CORNERS.slice(0, -3)} U R`);
    expect(jLeft).toBe(mirror(jRight));
  });

  it.each([
    ["frontToRight", ["R", "F", "L"], ["B"]],
    ["frontToLeft", ["L", "R", "F"], ["B"]],
    ["opposite", ["B", "R", "L"], []],
    ["neighbours", ["L", "F", "B"], []],
  ])(
    "lastEdges/%s: the edges belong where it says",
    (id, [front, left, right], finished) => {
      const start = makeStepCube(getStep("lastEdges", id));
      const getColourOn = (side) =>
        [..."FRBL"].find(
          (letter) => locate(start, `U${letter}`)[letter] === side
        );
      expect([..."FLR"].map(getColourOn)).toEqual([front, left, right]);
      expect([..."FRBL"].filter((side) => getColourOn(side) === side)).toEqual(
        finished
      );
    }
  );
});

describe("findNextLesson", () => {
  const find = (id) => LESSONS.find((lesson) => lesson.id === id);
  const findNext = (id, ...doneIds) =>
    findNextLesson(
      find(id),
      doneIds.flatMap((doneId) =>
        find(doneId).steps.map((step) => `${doneId}/${step.id}`)
      )
    )?.id;

  it("goes on with the same lesson, or with the next one", () => {
    expect(findNext("meet")).toBe("meet");
    expect(findNext("cross")).toBe("cross");
    expect(findNext("cross", "cross")).toBe("corners");
    expect(findNext("cross", "cross", "corners")).toBe("middle");
  });

  it("stays with the same cube, and comes back for what was left out", () => {
    const mini = LESSONS.filter((lesson) => getPuzzle(lesson) === 2);
    const ids = mini.map(({ id }) => id);
    expect(findNext(ids.at(-1), ...ids.slice(1))).toBe(ids[0]);
    expect(findNext(ids.at(-1), ...ids)).toBe(undefined);
  });
});

describe("getGroupIndex", () => {
  const groups = ["R U2", "F"];
  const getIndex = (notations, currentIndex) =>
    getGroupIndex(groups, { notations: notations.split(" "), currentIndex });

  it("finds the group of the current move", () => {
    expect([0, 1, 2, 3].map((index) => getIndex("R U2 F", index))).toEqual([
      0, 0, 1, 1,
    ]);
  });

  it("allows a half turn in two steps", () => {
    expect(getIndex("R U U F", 2)).toBe(0);
    expect(getIndex("R U U F", 3)).toBe(1);
  });

  it("finds where each group starts and ends", () => {
    const getRange = (index, notations) =>
      getGroupRange(groups, index, notations.split(" "));
    expect(getRange(0, "R U2 F")).toEqual({ start: 0, end: 2 });
    expect(getRange(1, "R U2 F")).toEqual({ start: 2, end: 3 });
    expect(getRange(1, "R U U F")).toEqual({ start: 3, end: 4 });
  });

  it("matches the way moves are written in the player", () => {
    expect(parseAlgorithm(groups.join(" ")).map(formatMove)).toEqual([
      "R",
      "U2",
      "F",
    ]);
  });
});
