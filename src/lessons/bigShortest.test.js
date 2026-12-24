import { describe, expect, it } from "vitest";
import { big } from "./bigCube.js";
import { solveBigShortest } from "./bigShortest.js";

const { isSolvedHoweverHeld, makeCube, readColours } = big;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = (length) =>
  Array.from(
    { length },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const solve = async (scramble) => {
  const moves = await solveBigShortest(readColours(makeCube(scramble)));
  expect(isSolvedHoweverHeld(makeCube(`${scramble} ${moves}`))).toBe(true);
  return moves.split(" ").filter(Boolean);
};

describe("the computer's way to solve a 4x4", () => {
  it("is much shorter than the ways of the lessons", async () => {
    for (let i = 0; i < 12; i++) {
      const moves = await solve(makeScramble(50));
      expect(moves.length).toBeLessThan(90);
      // No other layers, so that nobody has to hold the cube in another way.
      for (const move of moves) expect(move).toMatch(/^[UDLRFBruf][2']?$/);
      // Never the same face twice.
      moves.slice(1).forEach((move, index) => {
        expect(move[0]).not.toBe(moves[index][0]);
      });
    }
  }, 60_000);

  it("also works for a cube with few turns, however it is held", async () => {
    const scrambles = ["R", "r", "u' F", "x R U' r2", "l2 z", "f2 R2 b' U"];
    for (const scramble of scrambles) await solve(scramble);
    for (let i = 0; i < 10; i++) await solve(makeScramble(1 + i));
  }, 60_000);

  // Both can only happen on a 4x4.
  it("knows a flipped edge and two swapped ones", async () => {
    await solve("r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'");
    await solve("r2 F2 U2 r2 R2 U2 F2 r2");
  }, 60_000);
});
