import { Cube, initSolver } from "rubik-solver";
import { beforeAll, describe, expect, it } from "vitest";
import { makeMoves } from "./index.js";
import {
  exportSolverFacelets,
  formatMove,
  getOppositeMove,
  isSolvedHoweverHeld,
  makeCube,
  parseAlgorithm,
  parseMove,
  splitHalfTurn,
} from "./moves3x3.js";
import { exportFacelets, isSolved } from "./notation.js";
import { solveCube } from "./solver.js";

const NAMES = [..."UDLRFBMESudlrfbxyz"];
const TOKENS = NAMES.flatMap((name) => [name, `${name}2`, `${name}'`]);

// rubik-solver has its own implementation of every move.
const getReferenceFacelets = (algorithm) =>
  new Cube().move(algorithm).asString();

// Undo the renaming, to compare how the cube is held too.
const getFacelets = (cube) => {
  const facelets = exportFacelets(cube);
  return (
    facelets.slice(6, 9) +
    facelets.slice(3, 6) +
    facelets.slice(0, 3) +
    facelets.slice(9)
  );
};

const makeRandomAlgorithm = (length) =>
  Array.from(
    { length },
    () => TOKENS[Math.floor(Math.random() * TOKENS.length)]
  ).join(" ");

// The library only has its moves after this.
beforeAll(initSolver, 30_000);

describe("parseMove", () => {
  it.each(TOKENS)("turns %s the standard way", (token) => {
    // Start from a scrambled cube, so that no two moves look the same.
    const algorithm = `R U2 F' L D B2 ${token}`;
    expect(getFacelets(makeCube(algorithm))).toBe(
      getReferenceFacelets(algorithm)
    );
  });

  it.each(TOKENS)("can format and undo %s", (token) => {
    const move = parseMove(token);
    expect(formatMove(move)).toBe(token);
    const undone = makeMoves([move, getOppositeMove(move)], makeCube(""));
    expect(isSolved(undone)).toBe(true);
  });

  it("accepts the other ways to write a move", () => {
    expect(formatMove(parseMove("Rw'"))).toBe("r'");
    expect(formatMove(parseMove("U2'"))).toBe("U2");
  });

  it.each(["", "Q", "R3", "Mw", "xw", "R''"])("rejects '%s'", (token) => {
    expect(() => parseMove(token)).toThrow("Invalid move");
  });
});

describe("splitHalfTurn", () => {
  const split = (halfTurn, quarterTurn) =>
    splitHalfTurn(parseMove(halfTurn), parseMove(quarterTurn))?.map(formatMove);

  it("splits a half turn in the direction of the quarter turn", () => {
    expect(split("F2", "F")).toEqual(["F", "F"]);
    expect(split("F2", "F'")).toEqual(["F'", "F'"]);
    expect(split("x2", "x'")).toEqual(["x'", "x'"]);
  });

  it("does not split anything else", () => {
    expect(split("F2", "R")).toBeUndefined();
    expect(split("F2", "f")).toBeUndefined();
    expect(split("F2", "F2")).toBeUndefined();
    expect(split("F", "F")).toBeUndefined();
  });
});

describe("isSolvedHoweverHeld", () => {
  it("ignores rotations", () => {
    expect(isSolvedHoweverHeld(makeCube("x y'"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("r L' x'"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("x R"))).toBe(false);
  });
});

describe("solveCube", () => {
  it("solves cubes that are not held the standard way round", async () => {
    for (let i = 0; i < 5; i++) {
      const cube = makeCube(`${makeRandomAlgorithm(30)} R U x y'`);
      expect(exportSolverFacelets(cube)[4]).toBe("U");
      const solution = await solveCube(cube);
      expect(isSolvedHoweverHeld(makeMoves(solution, cube))).toBe(true);
    }
  }, 30_000);

  it("only uses face turns", async () => {
    const solution = await solveCube(makeCube("M U x"));
    const faceTurns = parseAlgorithm("U D L R F B U' D' L' R' F' B'");
    const halfTurns = parseAlgorithm("U2 D2 L2 R2 F2 B2");
    for (const move of solution) {
      expect([...faceTurns, ...halfTurns]).toContain(move);
    }
  }, 30_000);
});
