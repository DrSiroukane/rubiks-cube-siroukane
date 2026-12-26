import { describe, expect, it } from "vitest";
import { findFigure } from "../lessons/caseFigure";
import {
  getStage,
  locateStickers,
  sortLetters,
  viewStickers,
} from "../lessons/stages";
import { makeCube } from "../logic/moves3x3";
import { drawCube } from "./drawCube";
import { SHEET_PAGES, SHEET_STAGES, findKept } from "./sheetStages";

const findCase = (stageId, caseId) => {
  const stage = SHEET_STAGES.find(({ id }) => id === stageId);
  const found = stage.cases.find(({ id }) => id === caseId);
  return { ...found, moves: found.moves ?? stage.moves };
};

// The cube of a case, after the moves were made as often as the sheet says.
const solve = (stageId, caseId, after = "") => {
  const { setup, moves, times = 1 } = findCase(stageId, caseId);
  return makeCube([setup, ...Array(times).fill(moves), after].join(" "));
};

// Which face each sticker of a piece is on.
const findPiece = (cube, name) => viewStickers(cube)[sortLetters(name)];

const isSolved = (cube, name) =>
  Object.entries(findPiece(cube, name)).every(
    ([letter, face]) => letter === face
  );

const getYellows = (cube) =>
  ["UB", "UR", "UF", "UL"].filter((place) =>
    Object.values(viewStickers(cube)).some(
      (letters) =>
        letters.U === "U" &&
        Object.values(letters).length === 2 &&
        Object.values(letters).includes(place[1])
    )
  );

describe("the cheat sheet", () => {
  it("has every stage on one of its pages, in the right order", () => {
    expect(SHEET_PAGES.flatMap(({ stages }) => stages)).toEqual(SHEET_STAGES);
  });

  it("shows the end of each stage", () => {
    for (const { id, goal } of SHEET_STAGES) {
      const locations = locateStickers(makeCube(goal.setup));
      expect([id, getStage(id).isReached(locations)]).toEqual([id, true]);
    }
  });

  it("marks the pieces that are already correct", () => {
    const find = (stageId, caseId) =>
      findKept(findFigure(makeCube(findCase(stageId, caseId).setup), stageId));
    const [back, left, right, front] = [
      { column: 1, row: 0 },
      { column: 0, row: 1 },
      { column: 2, row: 1 },
      { column: 2, row: 2 },
    ];
    const neighbours = find("yellowEdges", "neighbours");
    expect(neighbours).toHaveLength(2);
    expect(neighbours).toEqual(expect.arrayContaining([back, right]));
    const opposite = find("yellowEdges", "opposite");
    expect(opposite).toHaveLength(2);
    expect(opposite).toEqual(expect.arrayContaining([left, right]));
    expect(find("placeCorners", "cycle")).toEqual([front]);
    // Without arrows there is nothing to tell apart.
    expect(find("yellowCross", "line")).toEqual([]);
  });

  it("has the moves that solve the piece of the first two layers", () => {
    expect(isSolved(solve("cross", "down"), "DF")).toBe(true);
    for (const id of ["right", "top", "front"]) {
      expect(isSolved(makeCube(findCase("corners", id).setup), "DFR")).toBe(
        false
      );
      expect(isSolved(solve("corners", id), "DFR")).toBe(true);
    }
    expect(isSolved(solve("middle", "right"), "FR")).toBe(true);
    expect(isSolved(solve("middle", "left"), "LF")).toBe(true);
  });

  it("makes the yellow cross, and first an L from only the centre", () => {
    expect(getYellows(solve("yellowCross", "line"))).toHaveLength(4);
    expect(getYellows(solve("yellowCross", "angle"))).toHaveLength(4);
    expect(getYellows(makeCube(findCase("yellowCross", "dot").setup))).toEqual(
      []
    );
    expect(getYellows(solve("yellowCross", "dot"))).toEqual(["UR", "UF"]);
  });

  it("matches the yellow edges, or two next to each other", () => {
    const count = (cube) =>
      ["UB", "UR", "UF", "UL"].filter((name) => isSolved(cube, name));
    const turns = ["", "U", "U'", "U2"];
    const matches = (caseId) =>
      turns.map((turn) => count(solve("yellowEdges", caseId, turn)));
    expect(matches("neighbours").map((all) => all.length)).toContain(4);
    const [pair] = matches("opposite").filter((all) => all.length === 2);
    expect([
      ["UB", "UR"],
      ["UR", "UF"],
      ["UF", "UL"],
      ["UB", "UL"],
    ]).toContainEqual(pair);
  });

  it("brings each yellow corner to its place", () => {
    const { stickers, arrows } = findFigure(
      solve("placeCorners", "cycle"),
      "placeCorners"
    );
    expect(stickers).not.toHaveLength(0);
    expect(arrows).toEqual([]);
  });

  it("twists the corner in front on the right", () => {
    for (const id of ["right", "front"]) {
      const { setup } = findCase("twistCorners", id);
      expect(findPiece(makeCube(setup), "UFR").U).toBe(
        id === "right" ? "R" : "F"
      );
      expect(findPiece(solve("twistCorners", id), "UFR").U).toBe("U");
    }
  });
});

describe("the drawn cube", () => {
  it("shows three sides, with the colours of those that matter", () => {
    const { sides, stickers } = drawCube("R", ["U", "UFR:U"]);
    expect(sides.map(({ key }) => key)).toEqual(["F", "U", "R"]);
    expect(stickers).toHaveLength(27);
    expect(
      stickers.filter(({ letter }) => letter).map(({ letter }) => letter)
    ).toEqual(["U"]);
  });

  it("can be seen from the left", () => {
    const { sides, stickers } = drawCube("", ["L", "R"], { isLeft: true });
    expect(sides.map(({ key }) => key)).toEqual(["F", "U", "L"]);
    const [left] = stickers.filter(({ letter }) => letter);
    expect(left.letter).toBe("L");
    expect(left.centre[0]).toBeLessThan(0);
  });

  it("opens a hidden side only for the pieces that nobody can know", () => {
    const open = (setup, shown, sides) =>
      drawCube(setup, shown, { open: sides }).pages;
    // The solved one at the back stays hidden, and so does the centre.
    const shown = ["L", "FL", "BL", "UR"];
    expect(open("", shown, "L")).toEqual([]);
    const [page, ...others] = open("F2 U2", shown, "LB");
    expect(others).toEqual([]);
    expect(page.face).toBe("L");
    // It opens at the top, right beside its piece.
    expect(page.stickers.map(({ letter }) => letter)).toEqual(["R"]);
    const { stickers } = drawCube("F2 U2", ["UR"]);
    const [top] = stickers.filter(({ letter }) => letter);
    const [{ centre }] = page.stickers;
    expect(centre[0]).toBeLessThan(top.centre[0]);
    expect(
      Math.hypot(centre[0] - top.centre[0], centre[1] - top.centre[1])
    ).toBeLessThan(1);
  });

  it("keeps all stickers inside of the picture", () => {
    for (const isLeft of [false, true]) {
      const { sides } = drawCube("", [], { isLeft });
      const values = sides.flatMap(({ points }) => points.flat());
      expect(Math.max(...values.map(Math.abs))).toBeLessThan(2.31);
    }
  });
});
