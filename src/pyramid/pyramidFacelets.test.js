import { describe, expect, it } from "vitest";
import { viewStickers } from "../lessons/stages.js";
import {
  PYRAMID_COLOURS,
  PYRAMID_SIDES,
  findPyramidProblem,
  findPyramidSetup,
  getPlaceOnSide,
  getPyramidSpots,
  getSideOfSpot,
  hasSwappedColours,
  makeEmptyPyramid,
  putPyramidTogether,
  readPyramidStickers,
} from "./pyramidFacelets.js";
import { makeCube, makeScramble } from "./pyramidMoves.js";

// Always the same ones, so that a mistake does not come and go.
const makeRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const random = makeRandom(5);
const HOLDS = ["", "y", "y'"];
const SETUPS = Array.from({ length: 150 }, (_, index) =>
  `${HOLDS[index % 3]} ${makeScramble(random)
    .map(({ id }) => id)
    .join(" ")}`.trim()
);

const read = (setup, isSwapped) =>
  readPyramidStickers(makeCube(setup), isSwapped);

const readSide = (stickers, side) =>
  getPyramidSpots(side)
    .map((spot) => stickers[spot])
    .join("");

const swap = (stickers, one, other) =>
  stickers.map((colour, spot) => {
    if (spot === one) return stickers[other];
    return spot === other ? stickers[one] : colour;
  });

// Turned to the left once, as if the left corner was held on top.
const turnOneSide = (stickers, side) => {
  const base = PYRAMID_SIDES.indexOf(side) * 9;
  const from = [4, 6, 5, 1, 8, 7, 3, 2, 0];
  return stickers.map((colour, spot) =>
    getSideOfSpot(spot) === side ? stickers[base + from[spot - base]] : colour
  );
};

describe("the colours of a real pyramid", () => {
  it("has one colour on each side when it is solved", () => {
    const solved = read("");
    expect(PYRAMID_SIDES.map((side) => readSide(solved, side))).toEqual(
      ["F", "B", "L", "U"].map((colour) => colour.repeat(9))
    );
    expect(findPyramidProblem(solved)).toBeNull();
  });

  it("reads each side as somebody sees it who turns the pyramid", () => {
    // The top corner once: the blue of the right side comes to the front.
    expect(readSide(read("U"), "F")).toBe("BBBBFFFFF");
    expect(readSide(read("U"), "R")).toBe("LLLLBBBBB");
    expect(readSide(read("U"), "D")).toBe("U".repeat(9));
    // Only the left tip. On the bottom it is above, on the left.
    expect(readSide(read("l"), "F")).toBe("FFFFLFFFF");
    expect(readSide(read("l"), "L")).toBe("LLLLLLLLU");
    expect(readSide(read("l"), "D")).toBe("FUUUUUUUU");
    // Only the tip at the back.
    expect(readSide(read("b"), "R")[8]).not.toBe("B");
    expect(readSide(read("b"), "L")[4]).not.toBe("L");
    expect(readSide(read("b"), "D")[8]).not.toBe("U");
    // The whole pyramid turned to the left shows the next side.
    for (const setup of SETUPS.slice(0, 20)) {
      const turned = `${setup} y`;
      expect(readSide(read(turned), "F")).toBe(readSide(read(setup), "R"));
      expect(readSide(read(`${turned} y`), "F")).toBe(
        readSide(read(setup), "L")
      );
    }
  });

  it("finds the moves that lead to it", () => {
    for (const setup of SETUPS) {
      const stickers = read(setup);
      expect(findPyramidProblem(stickers)).toBeNull();
      expect(hasSwappedColours(stickers)).toBe(false);
      expect(viewStickers(makeCube(findPyramidSetup(stickers)))).toEqual(
        viewStickers(makeCube(setup))
      );
    }
    expect(findPyramidSetup(read(""))).toBe("");
  });

  it("also works with red and blue the other way round", () => {
    for (const setup of SETUPS.slice(0, 60)) {
      const stickers = read(setup, true);
      expect(findPyramidProblem(stickers)).toBeNull();
      expect(hasSwappedColours(stickers)).toBe(true);
      const found = makeCube(findPyramidSetup(stickers));
      expect(readPyramidStickers(found, true)).toEqual(stickers);
    }
  });

  it("puts yellow below if another side was there", () => {
    // Held with the bottom in front: every other side comes to another place too.
    for (const setup of SETUPS.slice(0, 60)) {
      const stickers = read(setup);
      const tipped = makeEmptyPyramid();
      // Around the left corner: F goes to D, D to L and L to F. R stays and turns.
      const corners = { F: "ULR", R: "URB", L: "UBL", D: "BLR" };
      const next = { U: "R", R: "B", B: "U", L: "L" };
      const to = { F: "D", D: "L", L: "F", R: "R" };
      const names = (side) =>
        [[0], [0, 1], [0], [0, 2], [1], [1], [1, 2], [2], [2]].map(
          (indexes, place) =>
            [
              [0, 4, 8].includes(place),
              ...indexes.map((index) => corners[side][index]).sort(),
            ].join("")
        );
      const turnName = (name) =>
        name.replace(/^(true|false)(.*)$/, (_, isTip, list) =>
          [isTip, ...[...list].map((corner) => next[corner]).sort()].join("")
        );
      stickers.forEach((colour, spot) => {
        const side = getSideOfSpot(spot);
        const name = turnName(names(side)[getPlaceOnSide(spot)]);
        const place = names(to[side]).indexOf(name);
        tipped[PYRAMID_SIDES.indexOf(to[side]) * 9 + place] = colour;
      });
      expect(findPyramidProblem(tipped)).toBeNull();
      const found = viewStickers(makeCube(findPyramidSetup(tipped)));
      // The top centre is the one without yellow, and nothing else has changed.
      expect(Object.values(found.LRF).sort()).toEqual(["F", "L", "R"]);
      const sameHeld = HOLDS.map((hold) =>
        JSON.stringify(viewStickers(makeCube(`${setup} ${hold}`)))
      );
      expect(sameHeld).toContain(JSON.stringify(found));
    }
  });
});

describe("mistakes with the colours", () => {
  const stickers = read(SETUPS[1]);

  it("are found one after the other", () => {
    expect(findPyramidProblem(makeEmptyPyramid()).id).toBe("empty");
    const tooMany = [...stickers];
    const spot = tooMany.findIndex((colour) => colour !== "F");
    tooMany[spot] = "F";
    expect(findPyramidProblem(tooMany)).toMatchObject({
      id: "tooMany",
      colour: "F",
      count: 10,
      needed: 9,
    });
  });

  it("are nearly always at the stickers that are marked", () => {
    let numFound = 0;
    let numPairs = 0;
    for (const setup of SETUPS.slice(0, 20)) {
      const right = read(setup);
      for (let one = 0; one < 36; one += 5) {
        for (let other = one + 1; other < 36; other += 3) {
          if (right[one] === right[other]) continue;
          numPairs++;
          const problem = findPyramidProblem(swap(right, one, other));
          // Nothing that is wrong can be solved.
          expect(problem).not.toBeNull();
          const { spots } = problem;
          if (spots.includes(one) || spots.includes(other)) numFound++;
        }
      }
    }
    expect(numFound / numPairs).toBeGreaterThan(0.95);
  });

  it("know what no turn can do", () => {
    // The front edge below has places 6 on the front and 1 on the bottom, as read.
    const front = getPyramidSpots("F")[6];
    const bottom = getPyramidSpots("D")[2];
    const solved = read("");
    expect(findPyramidProblem(swap(solved, front, bottom)).id).toBe(
      "flippedEdge"
    );
    // The same edge with the one on the right below: yellow stays below.
    const right = getPyramidSpots("R")[6];
    expect(findPyramidProblem(swap(solved, front, right)).id).toBe(
      "swappedPieces"
    );
  });

  it("are no problem when some sides were held in another way", () => {
    const counts = { fits: 0, unclear: 0 };
    for (const setup of SETUPS.slice(0, 40)) {
      const right = read(setup);
      const typed = turnOneSide(right, "D");
      if (!findPyramidProblem(typed)) continue;
      const put = putPyramidTogether(typed);
      if (put) {
        expect(put).toEqual({ stickers: right, sides: ["D"], isMoved: false });
        counts.fits++;
      } else counts.unclear++;
    }
    expect(counts.fits).toBeGreaterThan(35);
  });

  it("are no problem when the sides came in another order", () => {
    let numRight = 0;
    for (const setup of SETUPS.slice(0, 40)) {
      const right = read(setup);
      // Turned to the right instead of to the left.
      const [front, second, third, bottom] = PYRAMID_SIDES.map((_, index) =>
        right.slice(index * 9, index * 9 + 9)
      );
      const typed = [front, third, second, bottom].flat();
      const put = putPyramidTogether(typed);
      if (put) {
        expect(put.stickers).toEqual(right);
        numRight++;
      }
    }
    expect(numRight).toBeGreaterThan(30);
  });

  it("only uses the four colours", () => {
    expect([...new Set(stickers)].sort()).toEqual([...PYRAMID_COLOURS].sort());
  });
});
