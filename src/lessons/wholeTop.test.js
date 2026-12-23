import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { YELLOW_FACE } from "./algorithms.js";
import { topCases, topLessons } from "./enWholeTop.js";
import { LESSONS, TOP_PACK_NAMES } from "./lessons.js";
import {
  getStage,
  isReachedInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { TOP_PACKS, WHOLE_TOP } from "./wholeTop.js";

// What each text says about the cube, seen from above with the back first.
// "U" is yellow on top, another letter is the face where yellow is, and "." is
// a corner that is not yellow on top, without saying where its yellow is.
const HOLDS = {
  tLeft: "LBU/UUU/LFU",
  tFrontBack: "BBU/UUU/FFU",
  pRight: "LBU/LUU/LUU",
  pLeft: "UBR/UUR/UUR",
  longLine: "LBB/UUU/LFF",
  smallLeft: "LUB/UUR/LFF",
  smallRight: "BUR/LUU/FFR",
  wideSune: ".U./UUR/UFF",
  wideAntisune: ".UU/LUU/FF.",
  wideTwoSides: "LUR/LUU/LFR",
  wideSuneBack: "UB./UUR/FU.",
  wideAntisuneBack: ".B./LUU/LUU",
  wideTwoSidesBack: "LBR/LUU/LUR",
  dotDouble: "LBB/LUR/LFF",
  dotRight: ".BU/LUR/.FR",
  dotFront: ".B./LUR/LFU",
  lightningDouble: ".BU/LUU/FU.",
  fishFront: "UB./LUU/FUU",
  fishSune: ".BU/UUR/.UF",
  wideFishSune: ".UU/UUR/.FF",
  fishTwoTs: ".U./UUR/FFU",
  fishBack: "UU./UUR/FFU",
  lightningRight: "UB./UUU/LFU",
  lightningLeft: ".BU/UUU/UFR",
  pBackRight: "BUU/LUU/FFU",
  pBackLeft: "UUB/UUR/UFF",
  wRight: ".UU/UUR/UFR",
  wLeft: "UU./LUU/LFU",
  cRight: "UUR/LUR/UUR",
  cBack: "LBR/UUU/UFU",
  knightWide: "LBU/UUU/.F.",
  knightWideBack: ".B./UUU/LFU",
  knightLeft: ".B./UUU/UFF",
  knightRight: ".B./UUU/FFU",
  edgesOpposite: "UBU/UUU/UFU",
  edgesNear: "UUU/UUR/UFU",
  noEdges: "UBU/LUR/UFU",
  lineEnds: "LBR/UUU/LFR",
  lineBetween: "LUR/LUR/LUR",
  lineRight: "BUR/LUR/FUR",
  bigBack: "LUB/LUU/LFF",
  bigFront: "LBB/LUU/LUF",
  suneCross: "BUB/UUR/UFU",
  suneBackCross: "UBU/UUR/FUF",
  awkwardFront: "LUR/UUR/UFU",
  awkwardRight: "BUU/UUR/FFU",
  dotTwoSunes: "UBU/LUR/FFF",
  dotDiagonal: "UB./LUR/LFU",
  dotSides: "LBR/LUR/LFR",
  dotMiddle: "UBU/LUR/LFR",
};

const PLACES = ["ULB", "UB", "URB", "UL", "U", "UR", "ULF", "UF", "URF"].map(
  sortLetters
);

const SOLVED_VIEW = viewStickers(makeCube(""));

const getTop = (view) =>
  PLACES.map((place) => {
    const piece = Object.values(view).find(
      (faces) => sortLetters(Object.values(faces)) === place
    );
    return piece.U;
  }).join("");

const makeView = (algorithm) =>
  turnStickers(SOLVED_VIEW, invertAlgorithm(algorithm));

// Every way in which the top can look, with the name of its case.
const allTops = new Map(
  Object.entries({ ...YELLOW_FACE, ...WHOLE_TOP }).flatMap(([name, moves]) =>
    ["", "U", "U'", "U2"].map((turn) => [
      getTop(turnStickers(makeView(moves), turn)),
      name,
    ])
  )
);

const matches = (hold, top) =>
  [...hold.replaceAll("/", "")].every((letter, index) =>
    letter === "." ? top[index] !== "U" : top[index] === letter
  );

describe("the cases of Level 4", () => {
  it("are all the cases that there are", () => {
    expect(Object.keys(WHOLE_TOP)).toHaveLength(50);
    expect(Object.keys(topCases)).toEqual(
      expect.arrayContaining(Object.keys(WHOLE_TOP))
    );
    expect(Object.keys(topCases)).toHaveLength(50);
    // Corners can be twisted in 27 ways and edges flipped in 8. One of them is
    // the finished top.
    expect(allTops.size).toBe(27 * 8 - 1);
  });

  it.each(Object.entries(WHOLE_TOP))(
    "%s keeps the lower layers and looks like its text says",
    (name, moves) => {
      const view = makeView(moves);
      expect(isReachedInView(getStage("pairs"), view)).toBe(true);
      expect(matches(HOLDS[name], getTop(view))).toBe(true);
      // No other case fits the words, and this one only when held like this.
      const fitting = [...allTops].filter(([top]) => matches(HOLDS[name], top));
      expect(fitting).toEqual([[getTop(view), name]]);
    }
  );

  it("have texts that count the known cases right", () => {
    let numKnown = Object.keys(YELLOW_FACE).length;
    for (const [id, names] of Object.entries(TOP_PACK_NAMES)) {
      numKnown += names.length;
      expect(topLessons[id].steps.mixed.text[0]).toMatch(
        new RegExp(`know (all )?${numKnown} `)
      );
    }
    expect(numKnown).toBe(57);
  });

  it("only get help from algorithms that were already taught", () => {
    const known = new Set();
    for (const [id, names] of Object.entries(TOP_PACK_NAMES)) {
      names.forEach((name) => known.add(name));
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      for (const name of Object.keys(WHOLE_TOP)) {
        const parts = solve(
          makeCube(`${invertAlgorithm(WHOLE_TOP[name])} U`),
          "wholeTop"
        );
        if (known.has(name)) {
          expect(parts.map(({ note }) => note)).toEqual([
            { id: "wholeTop", name },
          ]);
        } else {
          expect(parts.map(({ note }) => note.id)).not.toContain("wholeTop");
        }
      }
    }
  }, 60_000);
});

describe("what the texts of Level 4 say", () => {
  const turnOtherWay = (moves) =>
    moves.replace(/([A-Za-z])(['2]?)/g, (_, face, suffix) =>
      suffix === "2" ? `${face}2` : face + (suffix ? "" : "'")
    );
  const mirror = (moves) =>
    turnOtherWay(moves).replace(
      /[RLrl]/g,
      (face) => ({ R: "L", L: "R", r: "l", l: "r" })[face]
    );
  const reverse = (moves) => turnOtherWay(moves).split(" ").reverse().join(" ");
  const {
    wideSune,
    wideAntisune,
    wideTwoSides,
    knightWide,
    bigBack,
    lightningRight,
    lightningLeft,
  } = WHOLE_TOP;

  it.each([
    ["wideSuneBack", turnOtherWay(wideSune)],
    ["wideAntisuneBack", turnOtherWay(wideAntisune)],
    ["wideTwoSidesBack", turnOtherWay(wideTwoSides)],
    ["knightWideBack", turnOtherWay(knightWide)],
    ["bigFront", turnOtherWay(bigBack)],
    ["pLeft", mirror(WHOLE_TOP.pRight)],
    ["smallRight", mirror(WHOLE_TOP.smallLeft)],
    ["wLeft", mirror(WHOLE_TOP.wRight)],
    ["lightningLeft", mirror(lightningRight)],
    ["pBackRight", reverse(lightningRight)],
    ["pBackLeft", reverse(lightningLeft)],
    ["wideSune", YELLOW_FACE.sune.replace(/^R/, "r").replace(/R'$/, "r'")],
    [
      "wideAntisune",
      YELLOW_FACE.antisune.replace(/^R/, "r").replace(/R'$/, "r'"),
    ],
    [
      "wideTwoSides",
      YELLOW_FACE.twoSides.replace(/^R/, "r").replace(/R'$/, "r'"),
    ],
    [
      "wideFishSune",
      WHOLE_TOP.fishSune.replace(/^R/, "r").replace(/R'$/, "r'"),
    ],
    ["suneBackCross", `${turnOtherWay(YELLOW_FACE.sune)} F R U R' U' F'`],
  ])("%s is made from another algorithm", (name, moves) => {
    expect(WHOLE_TOP[name]).toBe(moves);
  });

  it.each([
    ["fishTwoTs", ["tFrontBack", "tLeft"]],
    ["dotTwoSunes", ["wideSune", "wideSuneBack"]],
  ])("%s is two others, one after the other", (name, names) => {
    const both = names.map((other) => WHOLE_TOP[other]).join(" ");
    expect(turnStickers(SOLVED_VIEW, WHOLE_TOP[name])).toEqual(
      turnStickers(SOLVED_VIEW, both)
    );
  });

  it("puts R' F R F' in the middle of others", () => {
    const corner = "R' F R F'";
    for (const [name, moves] of [
      ["fishFront", `R U2 R' ${corner} R U2 R'`],
      ["fishSune", `R U R' U ${corner} R U2 R'`],
      ["dotSides", `R U2 R' ${corner} U2 ${corner}`],
      ["dotDiagonal", `R U R' U ${corner} U2 ${corner}`],
      ["cRight", `R' U' ${corner} U R`],
    ]) {
      expect(turnStickers(SOLVED_VIEW, WHOLE_TOP[name])).toEqual(
        turnStickers(SOLVED_VIEW, moves)
      );
    }
  });

  it("has a pack for each lesson", () => {
    expect(Object.keys(topLessons)).toEqual([
      "wholeTop",
      ...Object.keys(TOP_PACKS),
      "solveFully",
    ]);
  });
});
