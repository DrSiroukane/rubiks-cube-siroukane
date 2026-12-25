import { describe, expect, it } from "vitest";
import { getBigMoves } from "../logic/bigMoves";
import { makeCube } from "../logic/moves3x3";
import { isOtherSide, nameColours, readSide, wasShown } from "./cameraColours";
import {
  getFace,
  getSpots,
  isCentre,
  readStickers,
  readStickersHeldNormally,
} from "./facelets";

// A real cube in white light.
const PAINT = {
  U: [255, 213, 0],
  D: [250, 250, 250],
  F: [0, 155, 72],
  B: [0, 70, 173],
  R: [255, 88, 0],
  L: [183, 18, 52],
};

const toLinear = (value) => (value / 255) ** 2.2;
const toScreen = (value) => 255 * Math.min(1, value) ** (1 / 2.2);

// light: how much red, green and blue it has. Some sides are in the shade.
const SHADES = { U: 1, F: 0.8, R: 0.55, B: 0.9, L: 0.5, D: 0.65 };

const look = (stickers, light, cubeSize = 3) =>
  Object.fromEntries(
    stickers.flatMap((letter, spot) =>
      letter
        ? [
            [
              spot,
              PAINT[letter].map((value, part) => {
                // The plastic also reflects the room a little.
                const seen = (toLinear(value) + 0.02) * light[part];
                return toScreen(seen * SHADES[getFace(spot, cubeSize)]);
              }),
            ],
          ]
        : []
    )
  );

const LIGHTS = {
  day: [1, 1, 1],
  "a lamp": [1, 0.7, 0.35],
  "a cloudy sky": [0.75, 0.9, 1],
};

const SCRAMBLE = "R U2 F' L D B2 R' U F2 L' D2 B U' R2 F D' L2 U B' R";

const check = (algorithm, cubeSize, light) => {
  const stickers = readStickers(makeCube(algorithm), cubeSize);
  const names = nameColours(look(stickers, light), cubeSize);
  expect(stickers.map((_, spot) => names[spot] ?? null)).toEqual(
    stickers.map((letter) => letter ?? null)
  );
};

describe("nameColours", () => {
  it.each(Object.entries(LIGHTS))("knows a 3x3 in %s", (_name, light) => {
    check(SCRAMBLE, 3, light);
    check("", 3, light);
  });

  it.each(Object.entries(LIGHTS))("knows a 2x2 in %s", (_name, light) => {
    check(SCRAMBLE, 2, light);
  });

  it.each(Object.entries(LIGHTS))("knows a 5x5 in %s", (_name, light) => {
    const cube = getBigMoves(5).makeCube(
      "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D"
    );
    const stickers = readStickersHeldNormally(cube, 5);
    const seen = look(stickers, light, 5);
    const names = nameColours(seen, 5);
    expect(stickers.map((_, spot) => names[spot])).toEqual(stickers);
    // The middle of the first side is known too.
    const front = getSpots(5, "F");
    const first = nameColours(
      Object.fromEntries(front.map((spot) => [spot, seen[spot]])),
      5
    );
    expect(first[front[12]]).toBe("F");
  });

  it("already names the first side", () => {
    const stickers = readStickers(makeCube(SCRAMBLE), 3);
    const front = getSpots(3, "F");
    const seen = look(stickers, LIGHTS.day);
    const names = nameColours(
      Object.fromEntries(front.map((spot) => [spot, seen[spot]])),
      3
    );
    expect(front.map((spot) => names[spot])).toEqual(
      front.map((spot) => stickers[spot])
    );
  });

  it("knows yellow and white in the shadow of the phone", () => {
    // As a phone saw them on a real 2x2. The yellow was taken for orange.
    const spots = getSpots(2, "F");
    const seen = [
      [133, 109, 105],
      [204, 29, 55],
      [130, 99, 24],
      [7, 193, 115],
    ];
    const names = nameColours(
      Object.fromEntries(spots.map((spot, index) => [spot, seen[index]])),
      2
    );
    expect(spots.map((spot) => names[spot])).toEqual(["D", "L", "U", "F"]);
  });

  it("knows the light green and the light blue of a newer cube", () => {
    // As a phone saw them on a real 4x4. The green was taken for yellow, and some of
    // the blue for white.
    const spots = getSpots(4, "L");
    const seen = [
      [84, 170, 23],
      [180, 51, 62],
      [59, 151, 188],
      [62, 149, 188],
      [212, 105, 8],
      [193, 203, 25],
      [208, 226, 95],
      [185, 209, 46],
      [126, 50, 4],
      [157, 157, 134],
      [55, 144, 183],
      [220, 112, 40],
      [113, 41, 4],
      [108, 32, 36],
      [170, 185, 172],
      [81, 164, 33],
    ];
    const names = nameColours(
      Object.fromEntries(spots.map((spot, index) => [spot, seen[index]])),
      4
    );
    expect(spots.map((spot) => names[spot]).join("")).toBe("FLBBRUUURDBRRLDF");
  });

  it("knows the centres, even with a logo on them", () => {
    const stickers = readStickers(makeCube(SCRAMBLE), 3);
    const seen = look(stickers, LIGHTS.day);
    const white = getSpots(3, "D").find(isCentre);
    seen[white] = [30, 60, 160];
    const names = nameColours(seen, 3);
    expect(stickers.map((_, spot) => names[spot])).toEqual(stickers);
  });
});

describe("isOtherSide", () => {
  it("only doubts if the colours are far apart", () => {
    expect(isOtherSide(PAINT.B, "F")).toBe(true);
    expect(isOtherSide(PAINT.L, "B")).toBe(true);
    expect(isOtherSide(PAINT.F, "F")).toBe(false);
    // The light green of a newer cube is close to yellow.
    expect(isOtherSide([84, 170, 23], "F")).toBe(false);
    expect(isOtherSide([84, 170, 23], "B")).toBe(true);
    // In warm light nobody can be sure about these.
    expect(isOtherSide(PAINT.L, "R")).toBe(false);
    expect(isOtherSide(PAINT.U, "D")).toBe(false);
  });
});

describe("wasShown", () => {
  it("knows a side again, also turned and in another light", () => {
    const stickers = readStickers(makeCube(SCRAMBLE), 2);
    const seen = look(stickers, LIGHTS.day);
    const pick = (face, colours = seen) =>
      Object.fromEntries(
        getSpots(2, face).map((spot) => [spot, colours[spot]])
      );
    const sides = [..."FRB"].map((face) => pick(face));
    expect(wasShown(pick("L"), sides)).toBe(false);
    expect(wasShown(pick("U"), sides)).toBe(false);

    const [a, b, c, d] = Object.values(pick("R"));
    const darker = [c, a, d, b].map((rgb) =>
      rgb.map((value) => toScreen(0.5 * toLinear(value)))
    );
    expect(wasShown({ ...darker }, sides)).toBe(true);
  });
});

describe("readSide", () => {
  it("reads the middle of each sticker, without shiny spots", () => {
    const width = 30;
    const data = new Uint8ClampedArray(4 * width * width);
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < width; x++) {
        const index = 3 * Math.floor(y / 10) + Math.floor(x / 10);
        const isEdge = x % 10 < 2 || y % 10 < 2;
        const isShiny = x % 10 === 4 && y % 10 === 4;
        const value = isShiny ? 255 : isEdge ? 0 : 20 * index + 10;
        data.set([value, value, value, 255], 4 * (y * width + x));
      }
    }
    const seen = readSide({ data, width }, 3, "R");
    expect(getSpots(3, "R").map((spot) => seen[spot][0])).toEqual([
      10, 30, 50, 70, 90, 110, 130, 150, 170,
    ]);
  });

  // Light shines on the left part of every sticker, or on none.
  const readFront = (stickers, isShiny) => {
    const front = getSpots(3, "F");
    const seen = look(stickers, LIGHTS.day);
    const width = 96;
    const data = new Uint8ClampedArray(4 * width * width);
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < width; x++) {
        const spot = front[3 * Math.floor(y / 32) + Math.floor(x / 32)];
        const light = isShiny && x % 32 < 20 ? 0.9 : 0;
        const rgb = seen[spot].map((value) =>
          toScreen(toLinear(value) + light)
        );
        data.set([...rgb, 255], 4 * (y * width + x));
      }
    }
    return readSide({ data, width }, 3, "F");
  };

  it("reads beside a reflection, and leaves white as it is", () => {
    const stickers = readStickers(makeCube(SCRAMBLE), 3);
    const front = getSpots(3, "F");
    expect(front.map((spot) => stickers[spot])).toContain("D");
    const names = nameColours(readFront(stickers, true), 3);
    expect(front.map((spot) => names[spot])).toEqual(
      front.map((spot) => stickers[spot])
    );
    const without = nameColours(readFront(stickers, false), 3);
    expect(names).toEqual(without);
  });
});
