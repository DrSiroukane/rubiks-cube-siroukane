import { describe, expect, it } from "vitest";
import {
  BIG_YELLOW_FACE,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  PAIR_EDGES,
  SINGLE_YELLOW_CROSS,
  WIDE_YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import { big } from "./bigCube.js";
import { solveBig } from "./bigSolver.js";
import { STEPS, makeCase } from "./lessons.js";
import {
  YAU_STAGES,
  countStages,
  isStageReached,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { bigWhiteEdges } from "./whiteEdges.js";
import { solveYau } from "./yauSolver.js";
import { makeCube as makeThree } from "../logic/moves3x3.js";

const { CENTRES, EDGES, countPairs, isSolvedHoweverHeld, makeCube } = big;
const { places, readColours, turnColours } = big;
const { splitWhiteEdges } = bigWhiteEdges;

const SOLVED = readColours(makeCube(""));

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 45 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const joinMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const countMoves = (parts) => joinMoves(parts).split(" ").length;

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

// The colours when the first groups of moves of a step have been made.
const readStep = (lessonId, stepId, numGroups = 0) => {
  const step = getStep(lessonId, stepId);
  return turnColours(
    SOLVED,
    `${makeCase(step).setup} ${step.moves.slice(0, numGroups).join(" ")}`
  );
};

// The two halves of an edge, from the left, from below or from the back.
const getHalves = (colours, name) =>
  Object.entries(EDGES)
    .find(([other]) => sortLetters(other) === sortLetters(name))[1]
    .map((half) => sortLetters(half.map((index) => colours[index]).join("")));

describe("faster 4x4 stages", () => {
  it("start solved, however the cube is held", () => {
    for (const setup of ["", "x", "y2 z'", "z", "z2 y"]) {
      expect(countStages(makeCube(setup), YAU_STAGES)).toBe(6);
    }
  });

  it.each([
    ["r", 0],
    ["R F", 1],
    ["z r U r'", 2],
    ["F", 3],
    ["D", 3],
    [JOIN_UPPER, 4],
    ["R U R' U'", 5],
  ])("%s undoes everything from stage %i on", (setup, numDone) => {
    expect(countStages(makeCube(setup), YAU_STAGES)).toBe(numDone);
  });

  it("want the white edges in the right order", () => {
    // Two white edges that change places are complete, but do not fit.
    const setup = "F2 B2 U2 F2 B2";
    const { placed, others } = splitWhiteEdges(turnColours(SOLVED, setup));
    expect(others.every(({ isPaired }) => isPaired)).toBe(true);
    expect(placed).toHaveLength(2);
    expect(isStageReached("yauThree", makeCube(setup))).toBe(false);
    // Turning the white side does not matter until the centres are done.
    expect(splitWhiteEdges(turnColours(SOLVED, "D")).placed).toHaveLength(4);
    expect(isStageReached("yauThree", makeCube("D"))).toBe(true);
    expect(isStageReached("yauCross", makeCube("D"))).toBe(false);
  });
});

describe("faster 4x4 solver", () => {
  it("needs far fewer turns than the first way", () => {
    let total = 0;
    let slowTotal = 0;
    for (let i = 0; i < 20; i++) {
      const cube = makeCube(makeScramble());
      total += countMoves(solveYau(cube));
      slowTotal += countMoves(solveBig(cube));
    }
    expect(total / 20).toBeLessThan(230);
    expect(total).toBeLessThan(0.75 * slowTotal);
  }, 60_000);

  it("meets everything that has its own words", () => {
    const seen = new Set();
    const expected = [
      ...["WhiteLeft", "Pair", "Place", "Centre", "PairLast", "PlaceLast"],
      ...["Join", "LastTwo", "Angle", "Dot", "TShape", "BowTie", "Swap"],
    ].map((name) => `yau${name}`);
    for (let i = 0; i < 300 && !expected.every((id) => seen.has(id)); i++) {
      const cube = makeCube(makeScramble());
      const parts = solveYau(cube);
      for (const { note, moves } of parts) {
        seen.add(note.id);
        if (note.id === "yauJoin") {
          expect(moves).toContain(note.isLeft ? JOIN_UPPER_LEFT : JOIN_UPPER);
        }
        if (note.id === "yauLastTwo") {
          expect(note.pieces).toHaveLength(2);
          expect(moves).toContain(PAIR_EDGES);
        }
      }
    }
    expect([...seen]).toEqual(expect.arrayContaining(expected));
  }, 60_000);

  it("keeps the three white edges while it builds the centres", () => {
    for (let i = 0; i < 10; i++) {
      const scramble = makeScramble();
      let colours = turnColours(SOLVED, scramble);
      for (const { stage, moves } of solveYau(makeCube(scramble))) {
        colours = turnColours(colours, moves);
        if (stage === "yauSides") {
          const { placed } = splitWhiteEdges(colours);
          expect(placed.length).toBeGreaterThanOrEqual(3);
        }
      }
    }
  }, 30_000);

  it("finishes a solved cube that is held differently", () => {
    expect(solveYau(makeCube("x y"))).toEqual([]);
    expect(
      isSolvedHoweverHeld(makeCube(`D ${joinMoves(solveYau(makeCube("D")))}`))
    ).toBe(true);
  });
});

describe("random cubes of the faster 4x4 lessons", () => {
  const getMean = (lessonId, count) => {
    const step = getStep(lessonId, "mixed");
    const counts = Array.from({ length: 20 }, () =>
      count(turnColours(SOLVED, makeCase(step).setup))
    );
    return counts.reduce((sum, one) => sum + one) / counts.length;
  };

  it("are mixed well", () => {
    expect(
      getMean("yauThree", (colours) => splitWhiteEdges(colours).placed.length)
    ).toBeLessThan(1);
    expect(
      getMean("yauSides", (colours) =>
        Math.max(
          ..."LRFB".split("").map((c) => big.countCentres(colours, "F", c))
        )
      )
    ).toBeLessThan(3);
    // The four white ones are there already.
    expect(getMean("yauEdges", countPairs)).toBeLessThan(6);
  });
});

describe("what the faster 4x4 lessons say", () => {
  it.each([
    [WIDE_YELLOW_CROSS, `U2 ${SINGLE_YELLOW_CROSS} U2`],
    [YELLOW_FACE.tShape, BIG_YELLOW_FACE.tShape],
    [YELLOW_FACE.bowTie, BIG_YELLOW_FACE.bowTie],
  ])("%s does the same without wide turns", (before, after) => {
    expect(after).not.toMatch(/[a-z]/);
    expect(viewStickers(makeThree(after))).toEqual(
      viewStickers(makeThree(before))
    );
  });

  it("yauThree: where the halves are", () => {
    const pair = readStep("yauThree", "pair");
    expect(getHalves(pair, "UF")[0]).toBe("DF");
    expect(getHalves(pair, "DF")[1]).toBe("DF");
    expect(getHalves(readStep("yauThree", "pair", 1), "UF")).toEqual([
      "DF",
      "DF",
    ]);
    const first = readStep("yauThree", "turnFirst");
    expect(getHalves(first, "UR")).toContain("DF");
    expect(getHalves(first, "DF")[0]).toBe("DF");
    expect(getHalves(readStep("yauThree", "turnFirst", 1), "UB")[1]).toBe("DF");
  });

  it("yauThree/order: which colour is where", () => {
    const end = turnColours(SOLVED, "z");
    const getSide = (face) => getHalves(end, `L${face}`)[0].replace("D", "");
    expect([..."FUBD"].map(getSide)).toEqual(["F", "L", "B", "R"]);
    const start = readStep("yauThree", "order", 1);
    expect(getHalves(start, "UF")).toEqual(["DL", "DL"]);
    const turned = readStep("yauThree", "order", 2);
    expect(splitWhiteEdges(turned).placed).toHaveLength(3);
    expect(getHalves(turned, "LF").join()).not.toContain("D");
  });

  it("yauSides: the gap is on top on the left", () => {
    for (const [stepId, numGroups] of [
      ["gap", 0],
      ["bring", 0],
      ["bring", 1],
      ["bring", 2],
      ["bring", 3],
    ]) {
      const colours = readStep("yauSides", stepId, numGroups);
      expect(getHalves(colours, "UL").join()).not.toContain("D");
      for (const face of "FDB") {
        expect(getHalves(colours, `L${face}`).join()).toMatch(/D.,D./);
      }
    }
  });

  it("yauSides/bring: the red pieces in front have to be turned", () => {
    const getRed = (numGroups) =>
      CENTRES.F.filter(
        (index) => readStep("yauSides", "bring", numGroups)[index] === "L"
      ).map((index) => places[index].position);
    const before = getRed(0);
    expect(before).toHaveLength(2);
    expect(before[0][1]).toBe(before[1][1]);
    expect(getRed(3).every(([x]) => x > 0)).toBe(true);
  });

  it("yauCross/join: one half is up and the other down", () => {
    const start = readStep("yauCross", "join");
    expect(getHalves(start, "FL")[1]).toBe("DF");
    expect(getHalves(start, "FR")[0]).toBe("DF");
    expect(getHalves(readStep("yauCross", "join", 1), "FR")).toEqual([
      "DF",
      "DF",
    ]);
    expect(getStep("yauCross", "join").moves.slice(0, 3).join(" ")).toBe(
      JOIN_UPPER
    );
  });

  it("yauEdges: where the halves are", () => {
    const start = readStep("yauEdges", "join");
    expect(getHalves(start, "FL")[1]).toBe("UL");
    expect(getHalves(start, "FR")[0]).toBe("UL");
    const left = readStep("yauEdges", "left");
    expect(getHalves(left, "FR")[1]).toBe("UR");
    expect(getHalves(left, "FL")[0]).toBe("UR");
    const choose = readStep("yauEdges", "choose");
    expect(getHalves(choose, "FL")[0]).toBe("LF");
    expect(getHalves(choose, "FR")[1]).toBe("RF");
    expect(getHalves(choose, "UB").sort()).toEqual(["LF", "RF"]);
    expect(countPairs(choose)).toBe(9);
    expect(countPairs(readStep("yauEdges", "choose", 2))).toBe(12);
    expect(countPairs(turnColours(SOLVED, PAIR_EDGES))).toBe(10);
  });
});
