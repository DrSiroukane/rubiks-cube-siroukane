// What the lessons of the pyramid say has to be true for what they show.
import { describe, expect, it } from "vitest";
import { STEPS, makeCase } from "../lessons/lessons.js";
import {
  countStages,
  locateStickers,
  viewStickers,
} from "../lessons/stages.js";
import { makeCube } from "./pyramidMoves.js";
import {
  LOWER_CENTRES,
  LOWER_EDGES,
  PYRAMID_STAGES,
  TOP_EDGES,
} from "./pyramidStages.js";

const getStep = (key) => STEPS.find((step) => step.key === key);

// After the first groups of moves of a step.
const makeStepPyramid = (key, numGroups = 0) => {
  const step = getStep(key);
  const moves = (step.moves ?? []).slice(0, numGroups).join(" ");
  return makeCube(`${makeCase(step).setup} ${moves}`);
};

const locate = (pyramid, name) => locateStickers(pyramid)[name];

const isRight = (pyramid, name) =>
  Object.entries(locate(pyramid, name)).every(
    ([letter, face]) => letter === face
  );

const isInPlace = (pyramid, name) =>
  Object.values(locate(pyramid, name)).sort().join("") ===
  [...name].sort().join("");

const count = (pyramid) => countStages(pyramid, PYRAMID_STAGES);

const getMatches = (key, numGroups, names, test) =>
  names.filter((name) => test(makeStepPyramid(key, numGroups), name)).length;

describe("what the lessons of the pyramid say", () => {
  it("three: the third turn solves it", () => {
    expect(
      [0, 1, 2, 3].map((n) => count(makeStepPyramid("pyraMoves/three", n)))
    ).toEqual([4, expect.any(Number), expect.any(Number), 4]);
    expect(count(makeStepPyramid("pyraMoves/three", 1))).toBeLessThan(4);
    expect(count(makeStepPyramid("pyraMoves/three", 2))).toBeLessThan(4);
  });

  it("whole: y brings blue to the front, and yellow stays below", () => {
    const view = viewStickers(makeStepPyramid("pyraMoves/whole", 1));
    expect(view.DR).toEqual({ D: "D", R: "F" });
  });

  it("centres: each turn brings one yellow to the bottom", () => {
    const names = Object.keys(locateStickers(makeCube(""))).filter((name) =>
      LOWER_CENTRES.includes(name)
    );
    expect(names).toHaveLength(3);
    expect(
      [0, 1, 2, 3].map((n) =>
        getMatches(
          "pyraTips/centres",
          n,
          names,
          (pyramid, name) => locate(pyramid, name).D === "D"
        )
      )
    ).toEqual([0, 1, 2, 3]);
  });

  it("find: the edge is on the left, green in front and yellow left", () => {
    const pyramid = makeStepPyramid("pyraBottom/find");
    expect(locate(pyramid, "DF")).toEqual({ F: "F", D: "L" });
  });

  it.each([
    ["fromLeft", "L"],
    ["fromRight", "R"],
  ])("%s: green faces you, and three moves put it in", (id, side) => {
    const key = `pyraBottom/${id}`;
    expect(locate(makeStepPyramid(key), "DF")).toEqual({ F: "F", D: side });
    expect(isRight(makeStepPyramid(key, 3), "DF")).toBe(true);
    expect(getMatches(key, 3, LOWER_EDGES, isRight)).toBe(3);
  });

  it("turnFirst: yellow faces you until the top turns", () => {
    const key = "pyraBottom/turnFirst";
    expect(locate(makeStepPyramid(key), "DF").D).toBe("F");
    expect(locate(makeStepPyramid(key, 1), "DF")).toEqual({ F: "F", D: "R" });
    expect(isRight(makeStepPyramid(key, 2), "DF")).toBe(true);
  });

  it("stuck: the edge is flipped in its place, and comes out", () => {
    const key = "pyraBottom/stuck";
    expect(locate(makeStepPyramid(key), "DF")).toEqual({ F: "D", D: "F" });
    expect(Object.values(locate(makeStepPyramid(key, 1), "DF"))).not.toContain(
      "D"
    );
    expect(locate(makeStepPyramid(key, 2), "DF")).toEqual({ F: "F", D: "R" });
    expect(isRight(makeStepPyramid(key, 3), "DF")).toBe(true);
  });

  it("match: the top centre matches after the turn, with all the edges", () => {
    expect(isRight(makeStepPyramid("pyraPlaces/match"), "LRF")).toBe(false);
    expect(isRight(makeStepPyramid("pyraPlaces/match", 1), "LRF")).toBe(true);
  });

  it("once and twice: when the edges get to their final places", () => {
    const inPlace = (key, n) => getMatches(key, n, TOP_EDGES, isInPlace);
    expect(inPlace("pyraPlaces/once", 0)).toBe(0);
    expect(inPlace("pyraPlaces/once", 3)).toBe(3);
    expect([0, 1, 2].map((n) => inPlace("pyraPlaces/twice", n))).toEqual([
      0, 0, 3,
    ]);
  });

  it("moves: the flipped edges are left and right, and then all is right", () => {
    const key = "pyraFlip/moves";
    const pyramid = makeStepPyramid(key);
    expect(TOP_EDGES.filter((name) => isRight(pyramid, name))).toEqual(["LR"]);
    expect(TOP_EDGES.every((name) => isInPlace(pyramid, name))).toBe(true);
    expect(count(makeStepPyramid(key, 2))).toBe(4);
  });

  it("holding: y brings the finished edge from the front to the back", () => {
    // The sides that it is on now.
    const findFinished = (n) => {
      const pyramid = makeStepPyramid("pyraFlip/holding", n);
      const finished = TOP_EDGES.filter((name) => isRight(pyramid, name));
      expect(finished).toHaveLength(1);
      return Object.values(viewStickers(pyramid)[finished[0]]).sort().join("");
    };
    expect(findFinished(0)).toContain("F");
    expect(findFinished(1)).toBe("LR");
    expect(count(makeStepPyramid("pyraFlip/holding", 3))).toBe(4);
  });

  it("all or none of the last edges are in place, and 0 or 2 are flipped", () => {
    for (let number = 0; number < 40; number++) {
      const places = makeCube(makeCase(getStep("pyraPlaces/mixed")).setup);
      if (isRight(places, "LRF")) {
        const inPlace = TOP_EDGES.filter((name) => isInPlace(places, name));
        expect([0, 3]).toContain(inPlace.length);
      }
      const flips = makeCube(makeCase(getStep("pyraFlip/mixed")).setup);
      expect(TOP_EDGES.filter((name) => !isRight(flips, name))).toHaveLength(2);
    }
  });
});
