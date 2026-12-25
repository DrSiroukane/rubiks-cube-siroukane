import { describe, expect, it } from "vitest";
import { invertAlgorithm, isMiniSolved, makeCube } from "../logic/moves3x3.js";
import { CORNER_SWAP, M2_REPAIR } from "./algorithms.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import {
  BLIND_WAYS,
  getLetterGroups,
  getLetterMoves,
  getMovesOfLetters,
  isOdd,
  solveBlindM2,
  solveBlindWholeM2,
} from "./blindSolver.js";
import { STEPS, isExtra, makeCase } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { m2, corners } = LETTER_SETS;
const { turns, ownMoves, partners } = BLIND_WAYS.m2;
const USED = ALL_LETTERS.filter((letter) => !m2.isOfStart(letter));

const FACE_MOVES = [..."URLFBD"].flatMap((face) => [
  face,
  `${face}'`,
  `${face}2`,
]);
const OTHER_MOVES = ["M", "M2", "l", "d'", "y", "x'", "z2"];

const mix = (moves) =>
  Array.from(
    { length: 22 },
    () => moves[Math.floor(Math.random() * moves.length)]
  ).join(" ");

const read = (algorithm) => m2.readLetters(makeCube(algorithm));
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);

describe("the letters of M2", () => {
  it("are those of the edges, but begin at another edge", () => {
    expect(m2.LETTERS).toEqual(LETTER_SETS.edges.LETTERS);
    expect(m2.START_LETTER).toBe("U");
    expect(ALL_LETTERS.filter(m2.isOfStart).join("")).toBe("KU");
    // White and green, as the lesson says.
    expect(m2.LETTERS.U).toEqual({ face: "D", place: m2.LETTERS.K.place });
    expect(m2.LETTERS.K.face).toBe("F");
  });

  it("all have moves, and only the middle layer has its own", () => {
    const known = [...Object.keys(turns), ...Object.keys(ownMoves)];
    expect(known.sort()).toEqual(USED);
    expect(Object.keys(partners).sort()).toEqual(Object.keys(ownMoves));
    for (const [letter, other] of Object.entries(partners)) {
      expect(partners[other]).toBe(letter);
    }
  });

  it.each(USED)("solve one edge each, first or second: %s", (letter) => {
    // A letter of another piece, before it and after it.
    const other = m2.getPieceLetters(letter).includes("J") ? "L" : "J";
    for (const letters of [
      [letter, other],
      [other, letter],
    ]) {
      const moves = getMovesOfLetters(letters, "m2");
      const expected = letters.reduce(m2.swapWith, read(""));
      expect(read(moves)).toEqual(expected);
      // The corners never move, and the centres are back after two letters.
      expect(isMiniSolved(makeCube(moves))).toBe(true);
      expect(corners.isAllRight(corners.readLetters(makeCube(moves)))).toBe(
        true
      );
      const setup = mix(FACE_MOVES);
      expect(read(`${setup} ${moves}`)).toEqual(
        letters.reduce(m2.swapWith, read(setup))
      );
    }
  });

  it("trade their moves in the middle layer only", () => {
    for (const letter of USED) {
      expect(getLetterMoves(letter, "m2", 1)).toBe(
        getLetterMoves(partners[letter] ?? letter, "m2", 0)
      );
      expect(getLetterMoves(letter, "m2", 2)).toBe(
        getLetterMoves(letter, "m2")
      );
    }
    expect(getLetterMoves("S", "m2")).toBe(
      invertAlgorithm(getLetterMoves("I", "m2"))
    );
  });

  it("follow the rules that the lessons give", () => {
    expect([turns.J, turns.T, turns.V]).toEqual([
      "U R U'",
      "U R' U'",
      "U R2 U'",
    ]);
    expect([turns.L, turns.R, turns.X]).toEqual([
      "U' L' U",
      "U' L U",
      "U' L2 U",
    ]);
    expect([turns.M, turns.O, turns.P]).toEqual([
      "B' R B",
      "B' R' B",
      "B' R2 B",
    ]);
    expect([turns.E, turns.G, turns.F]).toEqual([
      "B L' B'",
      "B L B'",
      "B L2 B'",
    ]);
    expect(turns.A).toBe("");
    expect(M2_REPAIR.split(" ")).toHaveLength(7);
    const swap = BLIND_WAYS.edges.swap.split(" ");
    expect(swap).toHaveLength(14);
  });
});

describe("solving with M2", () => {
  it("works from any mix", () => {
    for (let i = 0; i < 60; i++) {
      const setup = mix([...FACE_MOVES, ...OTHER_MOVES]);
      const cube = makeCube(setup);
      expect(
        isStageReached(
          "blindEdges",
          makeCube(`${setup} ${getMoves(solveBlindM2(cube))}`)
        ),
        setup
      ).toBe(true);
      const parts = solveBlindWholeM2(cube);
      const solved = makeCube(`${setup} ${getMoves(parts)}`);
      expect(isStageReached("blindOdd", solved), setup).toBe(true);
      const count = parts.filter(
        ({ note }) => note.letter && note.kind === "m2"
      ).length;
      expect(parts.some(({ stage }) => stage === "blindOdd")).toBe(
        count % 2 === 1
      );
    }
  });

  it.each(["blindFastSolve/full", "blindFastWhole/turns"])(
    "goes on in the same way after each part: %s",
    (key) => {
      const step = findStep(key);
      for (let i = 0; i < 5; i++) {
        const { setup } = makeCase(step);
        const start = makeCube(setup);
        const solve = (made) =>
          step.lesson.solve(makeCube(made), undefined, undefined, start);
        const parts = solve(setup);
        const goal = key.includes("Whole") ? "blindOdd" : "blindEdges";
        parts.forEach((part, index) => {
          const made = `${setup} ${getMoves(parts.slice(0, index))}`;
          expect(solve(made)[0].moves).toBe(part.moves);
          // Also if the learner stops in the middle of a letter.
          const half = `${made} ${part.moves.split(" ").slice(0, 2).join(" ")}`;
          const end = makeCube(`${half} ${getMoves(solve(half))}`);
          expect(isStageReached(goal, end), half).toBe(true);
        });
      }
    }
  );

  it("needs a repair that only leaves what the corners put back", () => {
    const state = read(`${getLetterMoves("J", "m2")} ${M2_REPAIR}`);
    const expected = m2.swapWith(read(CORNER_SWAP), "J");
    expect(state).toEqual(expected);
  });
});

describe("the exercises with M2", () => {
  const steps = STEPS.filter(({ lesson }) => lesson.level === 18);

  it("are an extra level", () => {
    expect(steps.length).toBeGreaterThan(20);
    expect(steps.every(({ lesson }) => isExtra(lesson))).toBe(true);
  });

  it("have cubes that their letters solve", () => {
    const tasks = steps.filter(({ task, count }) => task || count);
    expect(tasks).toHaveLength(8);
    for (const step of tasks) {
      for (let i = 0; i < 15; i++) {
        const { setup, letters } = makeCase(step);
        const cube = makeCube(setup);
        const ofEdges = letters.edges ?? letters;
        const check = m2.checkLetters(m2.readLetters(cube), ofEdges);
        expect(check.isDone, step.key).toBe(true);
        expect(ofEdges.length).toBeLessThanOrEqual(12);
        if (!letters.edges) {
          expect(isOdd(ofEdges), step.key).toBe(false);
          continue;
        }
        const state = corners.readLetters(cube);
        expect(corners.checkLetters(state, letters.corners).isDone).toBe(true);
        expect(isOdd(letters.corners)).toBe(isOdd(ofEdges));
      }
    }
  });

  it("begin with the letters that the lessons name", () => {
    const LETTERS = {
      "blindFastSides/right": "JA",
      "blindFastSides/left": "LA",
      "blindFastSides/back": "MA",
      "blindFastSides/front": "BA",
      "blindFastSides/below": "HA",
      "blindFastMiddle/two": "CA",
      "blindFastMiddle/long": "IA",
      "blindFastMiddle/trade": "AC",
      "blindFastMiddle/flipped": "QJ",
    };
    for (const [key, letters] of Object.entries(LETTERS)) {
      const step = findStep(key);
      const state = read(makeCase(step).setup);
      expect(m2.findLetters(state).join(""), key).toBe(letters);
      expect(step.moves.join(" ")).toBe(getMovesOfLetters([...letters], "m2"));
    }
    expect(getLetterGroups("A", "m2")).toEqual(["M2"]);
  });

  it("have two letters each when single moves are practised", () => {
    for (const { cases, key, isMemory } of steps) {
      if (!cases || isMemory) continue;
      for (const algorithm of cases) {
        const state = read(invertAlgorithm(algorithm));
        const letters = m2.findLetters(state);
        expect(letters, `${key} ${algorithm}`).toHaveLength(2);
        expect(getMovesOfLetters(letters, "m2")).toBe(algorithm);
      }
    }
  });
});
