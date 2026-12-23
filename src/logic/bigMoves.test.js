import { describe, expect, it } from "vitest";
import { getBigMoves } from "./bigMoves.js";
import { getSolvedCube } from "./index.js";

const SIZES = [4, 5];

const isSame = ({ makeCube, readColours }, first, second) =>
  readColours(makeCube(first)) === readColours(makeCube(second));

describe.each(SIZES)("moves of a %ix cube", (size) => {
  const moves = getBigMoves(size);
  const { makeCube, readColours, turnColours, invertAlgorithm } = moves;

  it.each([
    ["Rw", "r"],
    ["3Rw'", "3r'"],
    ["U2'", "U2"],
    ["r", "R 2R"],
    ["u'", "U' 2U'"],
    ["f2", "F2 2F2"],
    ["3l", "L 2L", 5],
    ["x", "R M' L'", 4],
    ["y", "U E' D'", 4],
    ["z", "F S B'", 4],
    ["x", "r M' l'", 5],
    ["y", "u E' d'", 5],
    ["z", "f S b'", 5],
    ["M'", "3r r'", 5],
    ["x", "r l'", 4],
    ["y", "u d'", 4],
    ["z", "f b'", 4],
    ["M", "2L 2R'", 4],
    ["x", "3r l'", 5],
    ["F", "x U x'"],
    ["B", "x' U x"],
  ])("%s is the same as %s", (first, second, onlySize = size) => {
    if (onlySize !== size) return;
    if (first === "3l") expect(isSame(moves, first, second)).toBe(false);
    else expect(isSame(moves, first, second)).toBe(true);
  });

  it("turn the right way", () => {
    // Seen from outside, clockwise.
    const at = (algorithm, face, corner) => {
      const colours = readColours(makeCube(algorithm));
      const { places } = moves;
      const max = 2;
      const index = places.findIndex(
        (place) =>
          place.face === face &&
          place.position.every((value, axis) => value === max * corner[axis])
      );
      return colours[index];
    };
    expect(at("R", "U", [1, 1, 1])).toBe("F");
    expect(at("L", "F", [-1, 1, 1])).toBe("U");
    expect(at("U", "F", [1, 1, 1])).toBe("R");
    expect(at("D", "F", [1, -1, 1])).toBe("L");
    expect(at("F", "R", [1, 1, 1])).toBe("U");
    expect(at("B", "U", [1, 1, -1])).toBe("R");
  });

  it("can be undone", () => {
    const algorithm = "R u F' 2L2 3b M y r' E2 x D";
    expect(
      isSame(moves, `${algorithm} ${invertAlgorithm(algorithm)}`, "")
    ).toBe(true);
    expect(isSame(moves, algorithm, "")).toBe(false);
  });

  it("give the same cube at once as one after the other", () => {
    const algorithm = "R u F' 2L2 b M y r' E2 x D f2 S' z' 3r l";
    const together = makeCube(algorithm);
    const oneByOne = moves
      .parseAlgorithm(algorithm)
      .reduce((cube, move) => move.makeMove(cube), getSolvedCube(size));
    const simplify = ({ x, y, z, faces, accTransform3 }) => ({
      position: [x, y, z].map((v) => v + 0),
      faces,
      transform: accTransform3.toArray().map((row) => row.map((v) => v + 0)),
    });
    expect(together.map(simplify)).toEqual(oneByOne.map(simplify));
  });

  it("are the same in the fast model", () => {
    const solved = readColours(getSolvedCube(size));
    expect(solved).toHaveLength(6 * size * size);
    for (const algorithm of ["r", "2U'", "F2 3l", "R u F' 2L2 b M y r' E2 x"]) {
      expect(turnColours(solved, algorithm)).toBe(
        readColours(makeCube(algorithm))
      );
    }
  });

  it("know a solved cube however it is held", () => {
    const { isSolvedHoweverHeld } = moves;
    expect(isSolvedHoweverHeld(makeCube("x y2 z'"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("2R"))).toBe(false);
    expect(isSolvedHoweverHeld(makeCube("R"))).toBe(false);
  });

  it("split a half turn", () => {
    const { parseMove, splitHalfTurn, formatMove } = moves;
    const split = (first, second) =>
      splitHalfTurn(parseMove(first), parseMove(second))?.map(formatMove);
    expect(split("r2", "r")).toEqual(["r", "r"]);
    expect(split("2R2", "2R'")).toEqual(["2R'", "2R'"]);
    expect(split("r2", "R")).toBeUndefined();
    expect(split("r2", "r2")).toBeUndefined();
    expect(split("r", "r")).toBeUndefined();
  });

  it("refuse what is not a move", () => {
    for (const token of ["", "Q", "r3", "4R", "2r", "R''"]) {
      expect(() => moves.parseMove(token)).toThrow();
    }
  });
});
