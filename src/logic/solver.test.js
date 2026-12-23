import { describe, expect, it } from "vitest";
import { getSolvedCube, makeMoves } from "./index.js";
import { generateFaceTurnScramble, isSolved } from "./notation.js";
import { makeCube } from "./moves3x3.js";
import { makeRandomScramble, solve3x3, solveCube } from "./solver.js";

describe("solve3x3", () => {
  it("solves a scrambled 3x3 cube", async () => {
    const scramble = generateFaceTurnScramble(15);
    const scrambled = makeMoves(scramble, getSolvedCube(3));
    expect(isSolved(scrambled)).toBe(false);

    const solution = await solve3x3(scramble);
    const solved = makeMoves(solution, scrambled);
    expect(isSolved(solved)).toBe(true);
  }, 15_000);
});

describe("makeRandomScramble", () => {
  it("mixes the cube with face turns, and none that could be left out", async () => {
    const scrambles = new Set();
    for (let i = 0; i < 30; i++) {
      const scramble = await makeRandomScramble();
      const moves = scramble.split(" ");
      scrambles.add(scramble);
      expect(moves.length).toBeGreaterThan(10);
      expect(moves.length).toBeLessThanOrEqual(22);
      moves.forEach((move, index) => {
        expect(move).toMatch(/^[UDLRFB][2']?$/);
        expect(move[0]).not.toBe(moves[index - 1]?.[0]);
      });
    }
    expect(scrambles.size).toBe(30);
  }, 30_000);

  it("can be solved", async () => {
    const scrambled = makeCube(await makeRandomScramble());
    expect(isSolved(scrambled)).toBe(false);
    expect(isSolved(makeMoves(await solveCube(scrambled), scrambled))).toBe(
      true
    );
  }, 30_000);
});
