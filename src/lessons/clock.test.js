import { describe, expect, it } from "vitest";
import { makeCube } from "../logic/moves3x3.js";
import { HOURS, getHour, getSideOfHour, hasClock } from "./clock.js";
import { viewPlaces } from "./questions.js";
import { sortLetters } from "./stages.js";

const FACES = [..."RLUDFB"];

const findEdge = (setup, name) =>
  viewPlaces(makeCube(setup)).find((piece) => piece.name === sortLetters(name));

describe("the clock on a face", () => {
  it.each(FACES.flatMap((face) => ["", "'", "2"].map((turn) => face + turn)))(
    "%s takes 12 to the number that it says",
    (move) => {
      const [face] = move;
      const start = face + getSideOfHour(face, 12);
      const end = face + getSideOfHour(face, getHour(move));
      expect(findEdge(move, start).place).toBe(sortLetters(end));
    }
  );

  it("has all four numbers on different sides, and 12 opposite 6", () => {
    const opposite = { R: "L", L: "R", U: "D", D: "U", F: "B", B: "F" };
    for (const face of FACES) {
      const sides = HOURS.map((hour) => getSideOfHour(face, hour));
      expect(new Set(sides).size).toBe(4);
      expect(getSideOfHour(face, 6)).toBe(opposite[getSideOfHour(face, 12)]);
    }
  });

  it("is only on faces", () => {
    expect(["R", "U'", "B2"].every(hasClock)).toBe(true);
    expect(["y", "M", "r", undefined].some(hasClock)).toBe(false);
  });
});
