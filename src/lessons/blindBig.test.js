import { describe, expect, it } from "vitest";
import {
  BIG_CORNER_REPAIR,
  BIG_HALF_REPAIR,
  CORNER_SWAP,
} from "./algorithms.js";
import { big } from "./bigCube.js";
import { getMovesOfWholeBig, solveBlindBigWhole } from "./blindBigSolver.js";
import { LETTER_SETS } from "./blindLetters.js";
import { getLetterMoves, isOdd } from "./blindSolver.js";
import { STEPS, getPuzzle, isExtra, makeCase, solveFrom } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { PLACES, invertAlgorithm, makeCube, readColours, turnColours } = big;
const SOLVED = readColours(makeCube(""));
const GOAL = "blindBigWhole";
const KINDS = ["centres", "halves", "corners"];

const findStep = (key) => STEPS.find((step) => step.key === key);
const steps = STEPS.filter(({ lesson }) => lesson.level === 23);
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const findWrong = (colours) =>
  PLACES.filter(({ index, face }) => colours[index] !== face);

const solve = (setup, made = []) =>
  solveBlindBigWhole(
    makeCube(`${setup} ${made.join(" ")}`),
    undefined,
    undefined,
    makeCube(setup),
    made
  );

const isSolvedBy = (setup, moves) =>
  turnColours(turnColours(SOLVED, setup), moves) === SOLVED;

describe("the repairs of a whole 4x4", () => {
  it("only two half edges are left after the inner layer is turned back", () => {
    const [first, ...others] = BIG_HALF_REPAIR.split(" ");
    expect(first).toBe("2R2");
    const { readLettersInView, SOLVED: OWN } = LETTER_SETS.halves;
    const colours = turnColours(SOLVED, others.join(" "));
    expect(readLettersInView({ colours })).toEqual({ ...OWN, A: "U", U: "A" });
    expect(findWrong(colours)).toHaveLength(4);
  });

  it("exchanges the two edges that the swap of the corners exchanges", () => {
    const colours = turnColours(SOLVED, BIG_CORNER_REPAIR);
    const wrong = findWrong(colours).filter(({ piece }) => piece.length !== 2);
    expect(wrong).toHaveLength(0);
    const swapped = turnColours(SOLVED, CORNER_SWAP);
    for (const { index, piece } of PLACES) {
      if (piece.length === 2) expect(colours[index]).toBe(swapped[index]);
    }
  });
});

describe("solving a whole 4x4", () => {
  it("reads the letters of each kind from the cube", () => {
    for (let i = 0; i < 10; i++) {
      const { setup, letters } = makeCase(findStep("blindBigWhole/full"));
      for (const kind of KINDS) {
        const { checkLetters, readLetters } = LETTER_SETS[kind];
        const state = readLetters(makeCube(setup));
        expect(checkLetters(state, letters[kind]).isDone).toBe(true);
      }
    }
  });

  it("works from any cube, with its letters and without them", () => {
    for (const key of ["blindBigWhole/full", "blindBigWhole/odd"]) {
      const step = { ...findStep(key), goal: GOAL };
      for (let i = 0; i < 6; i++) {
        const { setup, letters } = makeCase(step);
        for (const written of [letters, undefined]) {
          const parts = solveBlindBigWhole(makeCube(setup), GOAL, written);
          expect(isSolvedBy(setup, getMoves(parts))).toBe(true);
        }
        const cube = makeCube(`${setup} ${getMovesOfWholeBig(letters)}`);
        expect(isStageReached(GOAL, cube)).toBe(true);
      }
    }
  });

  it("makes a repair after an odd number of letters only", () => {
    for (let i = 0; i < 12; i++) {
      const { setup } = makeCase(findStep("blindBigWhole/full"));
      const parts = solve(setup);
      const ids = parts.map(({ note }) => note.id);
      const count = (kind) =>
        parts.filter(
          ({ note }) => note.kind === kind && note.id !== "halfRepair"
        );
      expect(ids.includes("lastTurn")).toBe(isOdd(count("centres")));
      expect(ids.includes("halfRepair")).toBe(isOdd(count("halves")));
      expect(ids.includes("cornerRepair")).toBe(isOdd(count("corners")));
    }
  });

  it("goes on from anywhere on the way", () => {
    for (const key of ["blindBigPlan/practice", "blindBigWhole/turns"]) {
      const { setup } = makeCase(findStep(key));
      const moves = getMoves(solve(setup)).split(" ");
      for (let made = 0; made <= moves.length; made += 3) {
        const before = moves.slice(0, made);
        const rest = getMoves(solve(setup, before));
        expect(isSolvedBy(setup, `${before.join(" ")} ${rest}`)).toBe(true);
        expect(rest.split(" ").length).toBeLessThanOrEqual(
          Math.max(1, moves.length - made)
        );
      }
    }
  });

  it("has nothing left to do at the end, also after a repair", () => {
    for (const key of ["blindBigPlan/practice", "blindBigWhole/turns"]) {
      for (let i = 0; i < 4; i++) {
        const { setup } = makeCase(findStep(key));
        const moves = getMoves(solve(setup)).split(" ");
        expect(solve(setup, moves), setup).toEqual([]);
        expect(getMoves(solve(setup, moves.slice(0, -1)))).toBe(moves.at(-1));
      }
    }
  });

  it("goes on after another choice, also in the middle of the next letter", () => {
    // Red is missing at E and at G.
    const letters = {
      centres: ["E", "J", "G", "S"],
      halves: ["T"],
      corners: ["M"],
    };
    const setup = invertAlgorithm(getMovesOfWholeBig(letters));
    expect(solve(setup)[0].note.letter).toBe("E");
    const other = getLetterMoves("G", "centres").split(" ");
    const parts = solve(setup, other);
    expect(parts[0].note.letter).toBe("S");
    const made = [...other, ...parts[0].moves.split(" ").slice(0, 2)];
    expect(solve(setup, made)[0].note.letter).toBe("S");
    expect(
      isSolvedBy(setup, `${made.join(" ")} ${getMoves(solve(setup, made))}`)
    ).toBe(true);
  });

  it("goes back first after a wrong turn", () => {
    const { setup } = makeCase(findStep("blindBigWhole/turns"));
    const moves = getMoves(solve(setup)).split(" ");
    for (let i = 0; i < 10; i++) {
      const right = moves.slice(0, Math.floor(Math.random() * moves.length));
      const made = [...right, pickRandom(["L", "B'", "2D"]), "2L'"];
      const parts = solve(setup, made);
      expect(parts[0].note.id).toBe("goBack");
      const all = `${made.join(" ")} ${getMoves(parts)}`;
      expect(isSolvedBy(setup, all)).toBe(true);
    }
  });
});

describe("the lessons about a whole 4x4", () => {
  it("end the section of the 4x4", () => {
    expect(steps).toHaveLength(15);
    for (const { lesson } of steps) {
      expect(getPuzzle(lesson)).toBe("blind4");
      expect(isExtra(lesson)).toBe(false);
    }
  });

  it("show the moves that they name", () => {
    const join = (key) => findStep(key).moves.join(" ");
    expect(join("blindBigRepairs/halves")).toBe(BIG_HALF_REPAIR);
    expect(join("blindBigRepairs/corners")).toBe(BIG_CORNER_REPAIR);
    expect(join("blindBigPlan/watch")).toBe(
      getMovesOfWholeBig({
        centres: ["E"],
        halves: ["J", "T"],
        corners: ["M", "O"],
      })
    );
  });

  it("have cubes with as many letters as they say", () => {
    for (const step of steps.filter(({ count }) => count)) {
      const currentCase = makeCase(step);
      for (const kind of KINDS) {
        expect(currentCase.letters[kind]).toHaveLength(step.count[kind]);
      }
      const { solution } = solveFrom({ ...step, goal: GOAL }, currentCase, []);
      expect(isSolvedBy(currentCase.setup, solution)).toBe(true);
    }
  });

  it("need about 47 letters for any cube", () => {
    const counts = Array.from({ length: 200 }, () => {
      const { letters } = makeCase(findStep("blindBigWhole/full"));
      return KINDS.map((kind) => letters[kind].length);
    });
    const [centres, halves, corners] = KINDS.map(
      (_, index) =>
        counts.reduce((sum, count) => sum + count[index], 0) / counts.length
    );
    expect(Math.abs(centres - 18)).toBeLessThan(1.5);
    expect(Math.abs(halves - 21)).toBeLessThan(1.5);
    expect(Math.abs(corners - 7.5)).toBeLessThan(1);
  });

  it("never touch the corner that shows how to hold the cube", () => {
    for (let i = 0; i < 20; i++) {
      const { letters } = makeCase(findStep("blindBigWhole/full"));
      for (const letter of "HXS") expect(letters.corners).not.toContain(letter);
    }
  });
});
