import { describe, expect, it } from "vitest";
import { viewStickers } from "../lessons/stages";
import { getSideOfSpot } from "../pyramid/pyramidFacelets";
import { makeCube, nameAfterColours } from "../pyramid/pyramidMoves";
import { ALL_PYRAMID_STICKERS, PYRAMID_STAGES } from "../pyramid/pyramidStages";
import { drawPyramid } from "./drawPyramid";
import { PYRAMID_SHEET_STAGES } from "./pyramidStages";

const isReached = (stageId, moves) =>
  PYRAMID_STAGES.find(({ id }) => id === stageId).isReached(
    nameAfterColours(viewStickers(makeCube(moves)))
  );

const CASES = PYRAMID_SHEET_STAGES.flatMap(({ id, moves, cases }) =>
  cases.map((one) => ({
    moves,
    times: 1,
    ...one,
    stageId: id,
    name: `${id}/${one.id}`,
  }))
);

describe("the sheet of the pyramid", () => {
  it("has the stages of the lessons, with how they end", () => {
    expect(PYRAMID_SHEET_STAGES.map(({ id }) => id)).toEqual(
      PYRAMID_STAGES.map(({ id }) => id)
    );
    for (const { id, goal } of PYRAMID_SHEET_STAGES) {
      expect([id, isReached(id, goal.setup)]).toEqual([id, true]);
    }
  });

  it("solves what each picture shows, with the moves below it", () => {
    for (const { name, stageId, setup, moves, times } of CASES) {
      const all = [setup, ...Array(times).fill(moves)].join(" ");
      expect([name, isReached(stageId, setup)]).toEqual([name, false]);
      expect([name, isReached(stageId, all)]).toEqual([name, true]);
    }
  });

  it("does not need the moves twice when once is enough", () => {
    const { setup, moves } = CASES.find(({ id }) => id === "twice");
    expect(isReached("pyraPlaces", `${setup} ${moves}`)).toBe(false);
  });
});

describe("the drawn pyramid", () => {
  const draw = (id, options) => {
    const { setup, shown } = CASES.find((one) => one.id === id);
    return drawPyramid(setup, shown, options);
  };
  const getSides = (view) =>
    drawPyramid("", ALL_PYRAMID_STICKERS, { view }).sides.map(({ key }) => key);

  it("shows all sides but the bottom from above", () => {
    expect(getSides("above")).toEqual(["F", "R", "L"]);
    expect(getSides("below")).toEqual(["F", "D"]);
    expect(getSides("front")).toEqual(["F", "R"]);
    const { stickers } = drawPyramid("", ALL_PYRAMID_STICKERS);
    expect(stickers).toHaveLength(27);
    expect(stickers.filter(({ letter }) => letter === "F")).toHaveLength(9);
  });

  it("shows yellow where the words say it is", () => {
    const findYellow = (id) =>
      draw(id)
        .stickers.filter(({ letter }) => letter === "U")
        .map(({ key }) => getSideOfSpot(key));
    expect(findYellow("front")).toEqual(["F", "F"]);
    expect(findYellow("tip")).toEqual(["R"]);
    // Of a corner, as the first case with this name is one.
    expect(findYellow("right")).toEqual(["R", "R"]);
    expect(findYellow("left")).toEqual(["L"]);
  });

  it("has arrows for edges that move, and a tick on a finished one", () => {
    const once = draw("once", { hasWays: true });
    const twice = draw("twice", { hasWays: true });
    expect(once.ticks).toHaveLength(0);
    expect(once.arrows).toHaveLength(3);
    const getWays = ({ arrows }) => arrows.map(({ from, to }) => [from, to]);
    // The other way round.
    for (const [from, to] of getWays(twice)) {
      expect(getWays(once)).toContainEqual([to, from]);
    }

    const { arrows, ticks } = draw("two", { hasWays: true });
    expect(arrows).toHaveLength(0);
    expect(ticks).toHaveLength(1);
    // At the back is above the middle.
    expect(ticks[0].at[0]).toBeCloseTo(0);
    expect(ticks[0].at[1]).toBeLessThan(0);
  });
});
