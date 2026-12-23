// The pairs of Level 2 when nearly all of their pieces are in wrong places.
import { describe, expect, it } from "vitest";
import { solveFast } from "./fastSolver.js";
import {
  FAST_STAGES,
  MIDDLE_EDGES,
  WHITE_CORNERS,
  countStagesInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { makeCube } from "../logic/moves3x3.js";

const SOLVED = viewStickers(makeCube(""));

const countAfter = (view, parts) =>
  countStagesInView(
    parts.reduce((current, { moves }) => turnStickers(current, moves), view),
    FAST_STAGES
  );

const pickNumber = (max) => Math.floor(Math.random() * max);

const shuffle = (list) =>
  list
    .map((entry) => ({ entry, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ entry }) => entry);

// Puts the pieces in each other's places, twisted or flipped in any way.
const mixPlaces = (names) => {
  const targets = shuffle(names);
  return Object.fromEntries(
    names.map((name, index) => {
      const twist = pickNumber(name.length);
      return [
        sortLetters(name),
        Object.fromEntries(
          [...name].map((letter, side) => [
            letter,
            targets[index][(side + twist) % name.length],
          ])
        ),
      ];
    })
  );
};

describe("stuck pairs", () => {
  it("come out one after the other", () => {
    const view = turnStickers(
      SOLVED,
      "y' R U' R' y R U' R' y' R U R' y U' y2 R U' R' y2 y F' U2 F y' y R U R' y' y R U R' y' U2 y' R U' R' y y R U R' y' y2 F' U2 F y2 R U' R' y R U' R' y'"
    );
    expect(countAfter(view, solveFast(null, "pairs", { view }))).toBe(2);
  });

  it("get solved, whatever they look like", () => {
    for (let i = 0; i < 80; i++) {
      const view = {
        ...SOLVED,
        ...mixPlaces(WHITE_CORNERS),
        ...mixPlaces(MIDDLE_EDGES),
      };
      expect(
        countAfter(view, solveFast(null, "pairs", { view }))
      ).toBeGreaterThanOrEqual(2);
    }
  });
});
