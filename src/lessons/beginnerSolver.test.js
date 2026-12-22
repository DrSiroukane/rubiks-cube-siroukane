import { describe, expect, it } from "vitest";
import { makeCube, parseAlgorithm } from "../logic/moves3x3.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import { explanations } from "./en.js";
import { STEPS, makeCase, solveFrom } from "./lessons.js";
import {
  MIDDLE_EDGES,
  STAGES,
  WHITE_CORNERS,
  YELLOW_EDGES,
  countStages,
  sortLetters,
  viewStickers,
} from "./stages.js";

const NUM_CUBES = 20;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  [
    ...Array.from(
      { length: 25 },
      () => pickRandom([..."UDLRFB"]) + pickRandom(["", "2", "'"])
    ),
    // Hold it in any way.
    pickRandom(["x", "x'", "x2", "z", "z'", "y"]),
    pickRandom(["y", "y'", "y2"]),
  ].join(" ");

// Whatever an explanation says must be true just before the moves.
const CHECKS = {
  lift: (view, { piece }) => {
    expect(Object.values(view[piece])).not.toContain("U");
    expect(Object.values(view[piece])).not.toContain("D");
  },
  liftTwice: (view, { piece }) => expect(view[piece].D).toBe("D"),
  flip: (view, { piece }) => expect("LRFB").toContain(view[piece].D),
  lower: (view, { piece }) => expect(view[piece].D).toBe("U"),
  insertCorner: (view, { piece, count }) => {
    expect(sortLetters(Object.values(view[piece]))).toBe("URF");
    expect(view[piece].D).toBe({ 1: "R", 3: "U", 5: "F" }[count]);
  },
  takeOutCorner: (view) => {
    for (const name of WHITE_CORNERS.map(sortLetters)) {
      expect(Object.values(view[name])).not.toContain("U");
    }
  },
  edgeRight: (view, { piece }) => checkEdge(view, piece, "R"),
  edgeLeft: (view, { piece }) => checkEdge(view, piece, "L"),
  takeOutEdge: (view) => {
    for (const name of MIDDLE_EDGES.map(sortLetters)) {
      expect(Object.values(view[name])).not.toContain("U");
    }
  },
  dot: (view) => {
    for (const name of YELLOW_EDGES) expect(view[name].U).not.toBe("U");
  },
};

const checkEdge = (view, piece, side) => {
  const [front, top] = [...piece].sort(
    (a, b) => (view[piece][a] === "U") - (view[piece][b] === "U")
  );
  expect(view[piece][front]).toBe("F");
  expect(view[front][front]).toBe("F");
  expect(view[top][top]).toBe(side);
};

describe("solveLikeBeginner", () => {
  it("solves any cube, stage by stage, for the reasons that it gives", () => {
    for (let i = 0; i < NUM_CUBES; i++) {
      let algorithm = makeScramble();
      let stageIndex = 0;
      for (const { stage, note, moves } of solveLikeBeginner(
        makeCube(algorithm)
      )) {
        const index = STAGES.findIndex(({ id }) => id === stage);
        const cube = makeCube(algorithm);
        expect(index).toBeGreaterThanOrEqual(stageIndex);
        if (index > stageIndex) {
          expect(countStages(cube)).toBeGreaterThanOrEqual(index);
        }
        stageIndex = index;
        CHECKS[note.id]?.(viewStickers(cube), note);

        const explanation = explanations[note.id](note);
        expect(explanation).not.toContain("undefined");
        const parts = explanation.split("`");
        parts
          .filter((_, part) => part % 2 === 1)
          .forEach((text) => expect(() => parseAlgorithm(text)).not.toThrow());
        algorithm += ` ${moves}`;
      }
      expect(countStages(makeCube(algorithm))).toBe(STAGES.length);
    }
  }, 60_000);

  it("has nothing to do for a solved cube", () => {
    expect(solveLikeBeginner(makeCube(""))).toEqual([]);
    expect(solveLikeBeginner(makeCube("x y"))).toEqual([]);
  });

  it("stops after the last stage wanted", () => {
    const scramble = makeScramble();
    const parts = solveLikeBeginner(makeCube(scramble), "corners");
    expect(parts.at(-1).stage).toBe("corners");
    const moves = parts.map((part) => part.moves).join(" ");
    expect(countStages(makeCube(`${scramble} ${moves}`))).toBeGreaterThan(1);
  });

  it("knows a true shortcut for five rounds", () => {
    const five = Array(5).fill("R U R' U'").join(" ");
    expect(viewStickers(makeCube(five))).toEqual(
      viewStickers(makeCube("U R U' R'"))
    );
  });
});

describe("solveFrom", () => {
  it.each(
    STEPS.filter(({ mixedStage }) => mixedStage).map((step) => [
      step.lesson.id,
      step,
    ])
  )(
    "finishes the practice of %s from where the user is",
    (_id, step) => {
      const start = makeCase(step);
      const { setup, solution, parts } = solveFrom(step, start, [
        "R",
        "y",
        "U",
      ]);
      expect(setup).toBe(`${start.setup} R y U`);
      expect(parts.length).toBeGreaterThan(0);
      const index = STAGES.findIndex(({ id }) => id === step.goal);
      const numWanted = index < 0 ? STAGES.length : index + 1;
      expect(
        countStages(makeCube(`${setup} ${solution}`))
      ).toBeGreaterThanOrEqual(numWanted);
    },
    30_000
  );
});
