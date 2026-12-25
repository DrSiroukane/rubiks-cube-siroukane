import { describe, expect, it } from "vitest";
import { huge } from "./bigCube.js";
import { solveHugeInBackground } from "./hugeInBackground.js";
import { solveHugeShortest } from "./hugeShortest.js";

const { isSolvedHoweverHeld, makeCube, readColours } = huge;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = (length) =>
  Array.from(
    { length },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const solve = async (scramble, solver = solveHugeShortest) => {
  const moves = await solver(readColours(makeCube(scramble)));
  expect(isSolvedHoweverHeld(makeCube(`${scramble} ${moves}`))).toBe(true);
  return moves.split(" ").filter(Boolean);
};

describe("the computer's way to solve a 5x5", () => {
  it("is much shorter than the ways of the lessons", async () => {
    const lengths = [];
    for (let i = 0; i < 6; i++) {
      const moves = await solve(makeScramble(60));
      lengths.push(moves.length);
      // Nobody has to hold the cube in another way.
      for (const move of moves) expect(move).toMatch(/^[UDLRFBudlrfb][2']?$/);
      // Never the same layers twice.
      moves.slice(1).forEach((move, index) => {
        expect(move[0]).not.toBe(moves[index][0]);
      });
    }
    // About 85, and 340 the fast way of the lessons.
    lengths.sort((one, other) => one - other);
    expect(lengths[2]).toBeLessThan(110);
  }, 120_000);

  it("also works for a cube with few turns, however it is held", async () => {
    const scrambles = [
      "",
      "R",
      "r",
      "u' F",
      "x R U' r2",
      "l2 z",
      "M U",
      "3r b",
    ];
    for (const scramble of scrambles) await solve(scramble);
    for (let i = 0; i < 6; i++) await solve(makeScramble(1 + i));
  }, 120_000);

  it("works without a worker too", async () => {
    await solve("r U f' L2 b", solveHugeInBackground);
  }, 60_000);
});
