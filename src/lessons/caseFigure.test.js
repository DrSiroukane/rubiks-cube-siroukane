import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import {
  CORNER_CYCLE,
  LAST_EDGES,
  LAST_PIECES,
  MINI_TOP,
  SWAP_DIAGONAL_CORNERS,
  SWAP_RIGHT_CORNERS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import { findFigure, hasFigure } from "./caseFigure.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import { WHOLE_TOP } from "./wholeTop.js";

const TURNS = ["", "U", "U2", "U'"];

const findCase = (stageId, algorithm, turn = "") =>
  findFigure(makeCube(`${invertAlgorithm(algorithm)} ${turn}`), stageId);

// How many pieces have to move.
const countMoved = ({ arrows }) =>
  arrows.reduce((sum, { isDouble }) => sum + (isDouble ? 2 : 1), 0);

const getBars = ({ stickers }) =>
  stickers
    .filter(({ face, letter }) => face !== "U" && letter === "U")
    .map(({ face, column, row }) => `${face}${column}${row}`)
    .sort();

describe("the picture of the top", () => {
  it("shows the yellow stickers on the sides", () => {
    // The front row has yellow at both ends, and it faces the front.
    const figure = findCase("yellowFace", YELLOW_FACE.headlights);
    expect(getBars(figure)).toEqual(["F02", "F22"]);
    expect(figure.arrows).toEqual([]);
    expect(figure.isFinished).toBe(false);
    // It turns with the top: from the front to the left.
    expect(
      getBars(findCase("yellowFace", YELLOW_FACE.headlights, "U"))
    ).toEqual(["L00", "L02"]);
  });

  it("has one yellow sticker for each piece of the top", () => {
    for (const algorithm of Object.values(WHOLE_TOP)) {
      const { stickers } = findCase("wholeTop", algorithm);
      expect(stickers.filter(({ letter }) => letter === "U")).toHaveLength(9);
    }
  });

  it("leaves out the corners while only the edges matter", () => {
    const { stickers } = findCase("yellowCross", YELLOW_CROSS);
    const known = stickers.filter(({ letter }) => letter);
    expect(known).toHaveLength(5);
    expect(known.every(({ column, row }) => column === 1 || row === 1)).toBe(
      true
    );
  });

  it.each([
    ["aRight", 3],
    ["aBack", 3],
    ["e", 4],
    ["f", 4],
    ["jRight", 4],
    ["jLeft", 4],
    ["nLeft", 4],
    ["nRight", 4],
    ["rLeft", 4],
    ["rRight", 4],
    ["v", 4],
    ["y", 4],
    ["gFront", 6],
    ["gBack", 6],
    ["gRightFront", 6],
    ["gRightBack", 6],
  ])("moves as few pieces of %s as cubers say", (name, numMoved) => {
    for (const turn of TURNS) {
      const figure = findCase("lastPieces", LAST_PIECES[name], turn);
      expect(countMoved(figure)).toBe(numMoved);
    }
  });

  // Cubers know a G by its pair: it stays still, and three corners and three edges move
  // around it. With two corners and four edges, nobody would know it again.
  it.each([
    ["gFront", [2, 2], [1, 2]],
    ["gRightBack", [2, 0], [2, 1]],
    ["gBack", [2, 0], [1, 0]],
    ["gRightFront", [2, 2], [2, 1]],
  ])("keeps the pair of %s still", (name, ...pair) => {
    const { arrows } = findCase("lastPieces", LAST_PIECES[name]);
    expect(arrows.map(({ isDouble }) => isDouble)).toEqual(
      Array(6).fill(false)
    );
    const isCorner = ({ from }) => from.column !== 1 && from.row !== 1;
    expect(arrows.filter(isCorner)).toHaveLength(3);
    const starts = arrows.map(({ from }) => [from.column, from.row]);
    for (const place of pair) expect(starts).not.toContainEqual(place);
  });

  it("draws Ga like other pages do", () => {
    const { arrows } = findCase("lastPieces", LAST_PIECES.gFront);
    const written = arrows.map(
      ({ from, to }) => `${from.column}${from.row}>${to.column}${to.row}`
    );
    expect(written.sort()).toEqual(
      ["00>20", "20>02", "02>00", "21>10", "10>01", "01>21"].sort()
    );
  });

  it("draws the last edges and the last corners", () => {
    const count = (stageId, algorithm) =>
      findCase(stageId, algorithm).arrows.map(({ isDouble }) => isDouble);
    expect(count("lastEdges", LAST_EDGES.frontToRight)).toEqual(
      Array(3).fill(false)
    );
    expect(count("lastEdges", LAST_EDGES.opposite)).toEqual([true, true]);
    expect(count("lastEdges", LAST_EDGES.neighbours)).toEqual([true, true]);
    expect(count("lastCorners", SWAP_RIGHT_CORNERS)).toEqual([true]);
    expect(count("lastCorners", SWAP_DIAGONAL_CORNERS)).toEqual([true]);
    expect(count("placeCorners", CORNER_CYCLE)).toEqual(Array(3).fill(false));
  });

  it("points from a piece to where the algorithm takes it", () => {
    const { arrows } = findCase("lastCorners", SWAP_RIGHT_CORNERS);
    expect([arrows[0].from, arrows[0].to].map(({ column }) => column)).toEqual([
      2, 2,
    ]);
    // The edge in front goes to the right.
    const [front] = findCase(
      "lastEdges",
      LAST_EDGES.frontToRight
    ).arrows.filter(({ from }) => from.row === 2);
    expect(front.to).toEqual({ column: 2, row: 1 });
  });

  it("works for the 2x2", () => {
    const { size, stickers } = findCase("miniTop", MINI_TOP.sune);
    expect(size).toBe(2);
    expect(stickers.filter(({ face }) => face === "U")).toHaveLength(4);
    expect(stickers.filter(({ letter }) => letter === "U")).toHaveLength(4);
  });

  it("does not turn the top of a 2x2 to find the corners in their places", () => {
    const moves = "U R U' L' U R' U' L";
    const find = (turn) => findCase("miniPlaces", moves + turn);
    // Only the one in front on the right is right, so the others change places.
    const { arrows } = find("");
    expect(arrows).toHaveLength(3);
    const isAtFrontRight = ({ column, row }) => column === 1 && row === 1;
    expect(
      arrows.some(({ from, to }) => isAtFrontRight(from) || isAtFrontRight(to))
    ).toBe(false);
    expect(findFigure(makeCube("U"), "miniPlaces").arrows).toHaveLength(4);
    expect(findFigure(makeCube(""), "miniPlaces").isFinished).toBe(true);
  });

  it("needs the layers below", () => {
    expect(findFigure(makeCube("R U"), "yellowFace")).toBeNull();
    expect(findFigure(makeCube("x"), "yellowFace")).toBeNull();
    // The whole cube can be turned.
    expect(findFigure(makeCube("y"), "yellowFace").isFinished).toBe(true);
    expect(hasFigure("cross")).toBe(false);
  });

  it("is finished after each stage of a solve", () => {
    const scramble = "R U2 F' L D B2 R' U F2 L' D2 B U' R2 F D' L2 U B' R";
    for (const stageId of [
      "yellowCross",
      "yellowEdges",
      "placeCorners",
      "twistCorners",
    ]) {
      const parts = solveLikeBeginner(makeCube(scramble), stageId);
      const moves = parts.map((part) => part.moves).join(" ");
      expect(findFigure(makeCube(`${scramble} ${moves}`), stageId)).toEqual(
        expect.objectContaining({ isFinished: true, arrows: [] })
      );
    }
  });
});
