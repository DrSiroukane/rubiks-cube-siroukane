import { describe, expect, it } from "vitest";
import {
  formatMove,
  invertAlgorithm,
  makeCube,
  parseAlgorithm,
} from "../logic/moves3x3.js";
import { lessons as lessonTexts } from "./en.js";
import {
  LESSONS,
  STEPS,
  isGoalReached,
  isPractice,
  makeCase,
} from "./lessons.js";
import { getGroupIndex, getGroupRange } from "./moveGroups.js";
import {
  STAGES,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  locateStickers,
} from "./stages.js";

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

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
      expect(title).toBeTruthy();
      expect(text.length).toBeGreaterThan(0);
      expect(notes?.length).toBe(step.moves?.length);
      for (const words of [...text, ...(notes ?? [])]) {
        const parts = words.split("`");
        expect(parts.length % 2).toBe(1);
        for (const moves of parts.filter((_, index) => index % 2 === 1)) {
          if (moves === "'" || moves === "2") continue;
          expect(() => parseAlgorithm(moves)).not.toThrow();
        }
      }
    }
  );
});

describe("steps", () => {
  const stepsToWatch = STEPS.filter(({ moves }) => moves);
  const stepsWithCases = STEPS.filter(({ cases }) => cases);
  const mixedSteps = STEPS.filter(({ mixedStage }) => mixedStage);

  it.each(stepsToWatch.map((step) => [getName(step), step]))(
    "%s starts unfinished and ends finished",
    (_name, step) => {
      const { setup, solution } = makeCase(step);
      const end = makeCube(`${setup} ${solution}`);
      if (step.end) {
        expect(locateStickers(end)).toEqual(locateStickers(makeCube(step.end)));
      } else {
        expect(countStages(end)).toBe(STAGES.length);
      }
      if (step.goal && !step.end) {
        const index = STAGES.findIndex(({ id }) => id === step.goal);
        expect(countStages(makeCube(setup))).toBe(index);
      }
    }
  );

  it.each(stepsWithCases.map((step) => [getName(step), step]))(
    "%s has cases that need every earlier stage and reach the goal",
    (_name, step) => {
      for (const algorithm of step.cases) {
        const setup = invertAlgorithm(algorithm);
        const start = makeCube(setup);
        expect(isGoalReached(step.goal, start)).toBe(false);
        expect(
          isGoalReached(step.goal, makeCube(`${setup} ${algorithm}`))
        ).toBe(true);
        const index = STAGES.findIndex(({ id }) => id === step.goal);
        if (index >= 0) expect(countStages(start)).toBe(index);
      }
    }
  );

  it.each(mixedSteps.map((step) => [getName(step), step]))(
    "%s starts with exactly the earlier stages done",
    (_name, step) => {
      const index = STAGES.findIndex(({ id }) => id === step.mixedStage);
      for (let i = 0; i < 10; i++) {
        expect(countStages(makeCube(makeCase(step).setup))).toBe(index);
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
    expect(LESSONS.at(-1).id).toBe("solve");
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

  it("cross/lower: orange, blue, green and red go down in turn", () => {
    const step = getStep("cross", "lower");
    for (const name of WHITE_EDGES) {
      expect(locate(makeStepCube(step), name).D).toBe("U");
    }
    ["DR", "DB", "DF", "DL"].forEach((name, index) => {
      expect(isSolvedPiece(makeStepCube(step, index), name)).toBe(false);
      expect(isSolvedPiece(makeStepCube(step, index + 1), name)).toBe(true);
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
