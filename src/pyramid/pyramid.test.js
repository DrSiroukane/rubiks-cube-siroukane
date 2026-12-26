import { describe, expect, it } from "vitest";
import {
  countStages,
  getPieceName,
  getStickerFaces,
  viewStickers,
} from "../lessons/stages.js";
import {
  invertAlgorithm,
  isMove,
  isSolvedHoweverHeld,
  makeCube,
  nameAfterColours,
  parseAlgorithm,
  turnPyramid,
} from "./pyramidMoves.js";
import { solvePyramid } from "./pyramidSolver.js";
import {
  ALL_PYRAMID_STICKERS,
  CYCLE,
  FLIP,
  LOWER_EDGES,
  PYRAMID_STAGES,
  TOP_EDGES,
} from "./pyramidStages.js";

const NOTATIONS = [..."ULRBulrby"].flatMap((letter) => [letter, `${letter}'`]);

const SOLVED = viewStickers(makeCube(""));

const view = (algorithm) => viewStickers(makeCube(algorithm));

const isSolved = (pyramid) =>
  countStages(pyramid, PYRAMID_STAGES) === PYRAMID_STAGES.length;

// Always the same ones, so that a mistake does not come and go.
const makeRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const makeScramble = (random, length = 20) =>
  Array.from(
    { length },
    () => NOTATIONS[Math.floor(random() * NOTATIONS.length)]
  ).join(" ");

// The names of the pieces that are somewhere else, or not turned right.
const findChanged = (algorithm) => {
  const turned = view(algorithm);
  return Object.keys(SOLVED)
    .filter(
      (name) => JSON.stringify(turned[name]) !== JSON.stringify(SOLVED[name])
    )
    .sort();
};

describe("a pyramid", () => {
  it("has 4 tips, 4 centres and 6 edges", () => {
    const names = makeCube("").map(getPieceName);
    expect(names.sort()).toEqual([...ALL_PYRAMID_STICKERS].sort());
    const count = (length) =>
      names.filter((name) => name.length === length).length;
    expect([count(4), count(3), count(2)]).toEqual([4, 4, 6]);
  });

  it("starts with every sticker on its own face", () => {
    for (const piece of makeCube("")) {
      for (const [colour, face] of Object.entries(getStickerFaces(piece))) {
        expect(face).toBe(colour);
      }
    }
  });

  it("knows its moves", () => {
    expect(NOTATIONS.every(isMove)).toBe(true);
    expect(["D", "F", "x", "U2", "Uw", ""].some(isMove)).toBe(false);
    expect(() => parseAlgorithm("U D")).toThrow("Invalid move: D");
  });

  it.each([
    ["U", ["LF", "LR", "LRF", "RF", "tLRF"]],
    ["L", ["DF", "DL", "DLF", "LF", "tDLF"]],
    ["R", ["DF", "DR", "DRF", "RF", "tDRF"]],
    ["B", ["DL", "DLR", "DR", "LR", "tDLR"]],
    ["u", ["tLRF"]],
    ["l", ["tDLF"]],
    ["r", ["tDRF"]],
    ["b", ["tDLR"]],
  ])("%s turns the pieces of its corner", (move, names) => {
    expect(findChanged(move)).toEqual(names);
  });

  it("turns clockwise, as seen from the corner", () => {
    // From above, green goes from the front to the left.
    expect(view("U").LRF).toEqual({ F: "L", L: "R", R: "F" });
    // From the right, green goes from the front up to the right face.
    expect(view("R").DRF).toEqual({ F: "R", R: "D", D: "F" });
    expect(view("L").DLF).toEqual({ F: "D", D: "L", L: "F" });
    expect(view("B").DLR).toEqual({ D: "R", R: "L", L: "D" });
  });

  it.each(NOTATIONS)("three times %s changes nothing", (move) => {
    expect(view(`${move} ${move} ${move}`)).toEqual(SOLVED);
    expect(view(`${move} ${move}`)).toEqual(view(invertAlgorithm(move)));
  });

  it("holds the whole pyramid in another way with y", () => {
    const turned = view("y");
    expect(turned.LRF.F).toBe("L");
    expect(turned.DF).toEqual({ D: "D", F: "L" });
    expect(nameAfterColours(turned)).toEqual(SOLVED);
    expect(isSolved(makeCube("y"))).toBe(true);
    expect(isSolved(makeCube("y U"))).toBe(false);
    expect(isSolvedHoweverHeld(makeCube("y"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("y b"))).toBe(false);
  });

  it("makes the same moves on a view", () => {
    const random = makeRandom(7);
    for (let i = 0; i < 40; i++) {
      const scramble = makeScramble(random);
      expect(turnPyramid(SOLVED, scramble)).toEqual(view(scramble));
    }
  });
});

describe("the algorithms", () => {
  it("moves three edges round, without flipping them", () => {
    expect(findChanged(CYCLE)).toEqual([...TOP_EDGES].sort());
    expect(findChanged(`${CYCLE} ${CYCLE} ${CYCLE}`)).toEqual([]);
    const turned = view(CYCLE);
    for (const name of TOP_EDGES) {
      expect(Object.values(turned[name]).sort().join("")).not.toBe(
        [...name].sort().join("")
      );
    }
  });

  it("does the same from every side", () => {
    const places = [CYCLE, `y ${CYCLE} y'`, `y' ${CYCLE} y`].map(view);
    expect(places[1]).toEqual(places[0]);
    expect(places[2]).toEqual(places[0]);
  });

  it("flips the two edges in front", () => {
    expect(findChanged(FLIP)).toEqual(["LF", "RF"]);
    expect(view(FLIP).LF).toEqual({ L: "F", F: "L" });
    expect(view(FLIP).RF).toEqual({ R: "F", F: "R" });
  });
});

describe("the solution for beginners", () => {
  const random = makeRandom(11);
  const scrambles = Array.from({ length: 300 }, () => makeScramble(random));

  it("solves every pyramid", () => {
    for (const scramble of scrambles) {
      const parts = solvePyramid(makeCube(scramble));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isSolved(makeCube(`${scramble} ${moves}`))).toBe(true);
    }
  });

  it("stops after the stage that it is asked for", () => {
    for (const scramble of scrambles.slice(0, 60)) {
      PYRAMID_STAGES.forEach(({ id }, index) => {
        const parts = solvePyramid(makeCube(scramble), id);
        const moves = parts.map((part) => part.moves).join(" ");
        const pyramid = makeCube(`${scramble} ${moves}`);
        expect(countStages(pyramid, PYRAMID_STAGES)).toBeGreaterThan(index);
      });
    }
  });

  it("turns each tip and each centre at most once", () => {
    for (const scramble of scrambles) {
      const parts = solvePyramid(makeCube(scramble), "pyraTips");
      expect(parts.length).toBeLessThanOrEqual(7);
      for (const { moves } of parts) expect(moves).toMatch(/^[ULRBulrb]'?$/);
    }
  });

  it("is short enough for a beginner", () => {
    const lengths = scrambles.map(
      (scramble) =>
        solvePyramid(makeCube(scramble))
          .map(({ moves }) => moves)
          .join(" ")
          .split(" ").length
    );
    const sum = lengths.reduce((total, length) => total + length, 0);
    expect(sum / lengths.length).toBeLessThan(36);
    expect(Math.max(...lengths)).toBeLessThan(60);
  });

  it("only puts edges below that belong there", () => {
    for (const scramble of scrambles) {
      for (const { note } of solvePyramid(makeCube(scramble))) {
        if (note.piece) expect(LOWER_EDGES).toContain(note.piece);
      }
    }
  });
});
