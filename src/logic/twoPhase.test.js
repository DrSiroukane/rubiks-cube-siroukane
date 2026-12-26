import { Cube, initSolver, solve } from "rubik-solver";
import { beforeAll, describe, expect, it } from "vitest";
import { makeTwoPhaseScramble, solveTwoPhase } from "./twoPhase.js";

// rubik-solver has its own cube, so it can tell whether a solution is right.
beforeAll(initSolver, 60_000);

const makeCube = (algorithm) => new Cube().move(algorithm);

const solveMixed = (algorithm) => {
  const cube = makeCube(algorithm);
  const solution = solveTwoPhase(cube.asString());
  expect(cube.move(solution).isSolved()).toBe(true);
  return solution.split(" ").filter(Boolean);
};

describe("solveTwoPhase", () => {
  it("solves any mixed cube in at most 22 moves", () => {
    for (let i = 0; i < 40; i++) {
      const cube = Cube.random();
      const solution = solveTwoPhase(cube.asString());
      const moves = solution.split(" ");
      expect(moves.length).toBeLessThanOrEqual(22);
      moves.forEach((move, index) => {
        expect(move).toMatch(/^[UDLRFB][2']?$/);
        expect(move[0]).not.toBe(moves[index - 1]?.[0]);
      });
      expect(cube.move(solution).isSolved()).toBe(true);
    }
  }, 60_000);

  it("needs fewer moves than rubik-solver, taken together", () => {
    const cubes = Array.from({ length: 20 }, () => Cube.random());
    const countMoves = (solveOne) =>
      cubes.map(solveOne).join(" ").split(" ").length;
    expect(countMoves((cube) => solveTwoPhase(cube.asString()))).toBeLessThan(
      countMoves((cube) => solve(cube))
    );
  }, 60_000);

  it("undoes a few turns with as few", () => {
    expect(solveMixed("R")).toEqual(["R'"]);
    expect(solveMixed("R U")).toEqual(["U'", "R'"]);
    expect(solveMixed("U2 R2")).toEqual(["R2", "U2"]);
    expect(solveMixed("R U R' U'")).toEqual(["U", "R", "U'", "R'"]);
    expect(solveMixed("R U R' U R U2 R'")).toHaveLength(7);
  });

  it("solves the cubes that need the most moves", () => {
    // All edges flipped in their places.
    const solution = solveMixed(
      "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"
    );
    expect(solution.length).toBeLessThanOrEqual(22);
  }, 60_000);

  it("needs no moves for a solved cube", () => {
    expect(solveTwoPhase(new Cube().asString())).toBe("");
  });

  it("gives the same solution every time", () => {
    const facelets = Cube.random().asString();
    expect(solveTwoPhase(facelets)).toBe(solveTwoPhase(facelets));
  }, 30_000);

  it("says when a cube cannot be solved", () => {
    const facelets = new Cube().asString();
    const swap = (one, other) => {
      const stickers = [...facelets];
      [stickers[one], stickers[other]] = [stickers[other], stickers[one]];
      return stickers.join("");
    };
    // One edge flipped, two edges swapped, and a piece that no cube has.
    expect(() => solveTwoPhase(swap(7, 19))).toThrow("cannot be solved");
    expect(() => solveTwoPhase(swap(19, 10))).toThrow("cannot be solved");
    expect(() => solveTwoPhase(swap(7, 46))).toThrow("No such piece");
  });
});

describe("makeTwoPhaseScramble", () => {
  it("mixes the cube in another way every time", () => {
    const scrambles = Array.from({ length: 20 }, makeTwoPhaseScramble);
    const cubes = scrambles.map((scramble) => makeCube(scramble).asString());
    expect(new Set(cubes).size).toBe(20);
    expect(cubes).not.toContain(new Cube().asString());
  }, 30_000);
});
