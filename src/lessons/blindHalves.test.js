import { describe, expect, it } from "vitest";
import { big } from "./bigCube.js";
import { solveBlindHalves } from "./blindBigSolver.js";
import {
  ALL_LETTERS,
  LETTER_SETS,
  describePart,
  findLettersOfPiece,
} from "./blindLetters.js";
import {
  BLIND_WAYS,
  getLetterMoves,
  getMovesOfLetters,
  isOdd,
} from "./blindSolver.js";
import { STEPS, getPuzzle, isExtra, makeCase, solveFrom } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { halves } = LETTER_SETS;
const { turns, ownMoves, partners } = BLIND_WAYS.halves;
const { PLACES, invertAlgorithm, makeCube, readColours, turnColours } = big;
const USED = ALL_LETTERS.filter((letter) => letter !== "U");
const SOLVED = readColours(makeCube(""));

const isHalf = (piece) => describePart(piece)?.kind === "halves";
const read = (algorithm) => halves.readLetters(makeCube(algorithm));
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);
const steps = STEPS.filter(({ lesson }) => lesson.level === 21);

const pickRest = (colours) =>
  PLACES.filter(({ piece }) => piece.length !== 2)
    .map(({ index }) => colours[index])
    .join("");

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

describe("the letters of the half edges", () => {
  it("are 24, one for each of them", () => {
    const pieces = makeCube("").filter(isHalf);
    expect(pieces).toHaveLength(24);
    const letters = pieces.map((piece) => {
      const { at, own, side } = describePart(piece);
      expect(at).toBe(own);
      expect(findLettersOfPiece("halves", piece)).toEqual({ [side]: at });
      expect(halves.LETTERS[at].face).toBe(side);
      return at;
    });
    expect(letters.sort()).toEqual(ALL_LETTERS);
    expect(halves.isAllRight(read(""))).toBe(true);
  });

  it("are on the second half, as the lessons say", () => {
    const findPlace = (letter) =>
      makeCube("").find(
        (piece) => isHalf(piece) && describePart(piece).at === letter
      );
    // On top at the back: A on the right, and Q on the left.
    expect(findPlace("A").x).toBeGreaterThan(0);
    expect(findPlace("Q").x).toBeLessThan(0);
    // Both inner layers, as in "Eight places are left".
    for (const letter of "UAIS") expect(findPlace(letter).x).toBe(1);
    for (const letter of "QCKW") expect(findPlace(letter).x).toBe(-1);
    // Going round the front: on the right below, and on the left on top.
    expect(findPlace("J").y).toBeLessThan(0);
    expect(findPlace("L").y).toBeGreaterThan(0);
  });

  it("stay on the side of their place, wherever a half edge goes", () => {
    const cube = makeCube("R 2U F' 2R2 D 2L B2 2F U'");
    const state = halves.readLetters(cube);
    const seen = cube.filter(isHalf).map(describePart);
    expect(seen).toHaveLength(24);
    for (const { at, own } of seen) expect(state[at]).toBe(own);
    expect(Object.values(state).sort()).toEqual(ALL_LETTERS);
  });
});

describe("the moves of the half edges", () => {
  it("are there for every letter", () => {
    const known = [...Object.keys(turns), ...Object.keys(ownMoves)];
    expect(known.sort()).toEqual(USED);
  });

  it.each(USED)("exchange only the start with one other: %s", (letter) => {
    const colours = turnColours(SOLVED, getLetterMoves(letter, "halves"));
    // The rest is like after the swap alone.
    expect(pickRest(colours)).toBe(pickRest(turnColours(SOLVED, "2R2")));
    const other = letter === "J" ? "L" : "J";
    for (const letters of [
      [letter, other],
      [other, letter],
    ]) {
      const moves = getMovesOfLetters(letters, "halves");
      expect(read(moves)).toEqual(letters.reduce(halves.swapWith, read("")));
      expect(pickRest(turnColours(SOLVED, moves))).toBe(pickRest(SOLVED));
    }
  });

  it("are those of M2 where the lessons say so", () => {
    for (const letter of "JTVLRXMOPEGFQ") {
      expect(turns[letter]).toBe(BLIND_WAYS.m2.turns[letter]);
    }
    for (const letter of "CKW") expect(turns[letter]).toContain(turns.Q);
    const asM2 = ownMoves.I.join(" ")
      .replaceAll("2R'", "M")
      .replace("2R2", "M2");
    expect(asM2.replace("2R", "M'")).toBe(BLIND_WAYS.m2.ownMoves.I.join(" "));
    expect(getLetterMoves("S", "halves")).toBe(
      invertAlgorithm(getLetterMoves("I", "halves"))
    );
    expect(partners).toEqual({ I: "S", S: "I" });
  });
});

describe("solving the half edges", () => {
  const step = findStep("blindHalfSolve/full");

  it("works from any case of the exercises", () => {
    for (let i = 0; i < 10; i++) {
      const currentCase = makeCase(step);
      const { parts } = solveFrom(
        { ...step, goal: "blindHalfSolve" },
        currentCase,
        []
      );
      const cube = makeCube(`${currentCase.setup} ${getMoves(parts)}`);
      expect(isStageReached("blindHalfSolve", cube)).toBe(true);
      expect(readColours(cube)).toBe(SOLVED);
    }
  });

  it("goes on in the same way after each part, and in the middle of one", () => {
    const { setup } = makeCase(findStep("blindHalfSolve/turns"));
    const start = makeCube(setup);
    const solve = (made) =>
      solveBlindHalves(
        makeCube(`${setup} ${made.join(" ")}`),
        undefined,
        undefined,
        start,
        made
      );
    const moves = getMoves(solve([])).split(" ");
    for (let made = 0; made <= moves.length; made++) {
      const before = moves.slice(0, made);
      const rest = getMoves(solve(before));
      // It can be shorter, as the end of a letter and the start of the next one can undo
      // each other.
      const end = `${setup} ${before.join(" ")} ${rest}`.trim();
      expect(turnColours(SOLVED, end), end).toBe(SOLVED);
      expect(rest.split(" ").length, end).toBeLessThanOrEqual(
        Math.max(1, moves.length - made)
      );
    }
    // Half of a half turn.
    const index = moves.indexOf("2R2");
    const half = [...moves.slice(0, index), "2R"];
    const end = `${setup} ${half.join(" ")} ${getMoves(solve(half))}`;
    expect(getMoves(solve(half))).toMatch(/^2R /);
    expect(turnColours(SOLVED, end), end).toBe(SOLVED);
  });

  it("goes back first after a wrong turn", () => {
    const { setup } = makeCase(findStep("blindHalfSolve/turns"));
    const start = makeCube(setup);
    const moves = getMoves(solveBlindHalves(start)).split(" ");
    for (let i = 0; i < 10; i++) {
      const right = moves.slice(0, Math.floor(Math.random() * moves.length));
      const wrong = [pickRandom(["D2", "2U", "F", "L'"]), "2F'"];
      const made = [...right, ...wrong];
      const cube = makeCube(`${setup} ${made.join(" ")}`);
      const parts = solveBlindHalves(cube, undefined, undefined, start, made);
      expect(parts[0].note.id).toBe("goBack");
      expect(readColours(cube)).not.toBe(SOLVED);
      expect(turnColours(readColours(cube), getMoves(parts))).toBe(SOLVED);
    }
  });
});

describe("the exercises with half edges", () => {
  it("are a section of their own, with a part that counts", () => {
    expect(steps.length).toBeGreaterThan(25);
    for (const { lesson } of steps) {
      expect(getPuzzle(lesson)).toBe("blind4");
      expect(isExtra(lesson)).toBe(false);
    }
  });

  it("have cubes that their letters solve", () => {
    const tasks = steps.filter(({ task, count }) => task || count);
    expect(tasks).toHaveLength(6);
    for (const step of tasks) {
      for (let i = 0; i < 10; i++) {
        const { setup, letters } = makeCase(step);
        if (step.count) expect(letters).toHaveLength(step.count);
        if (step.task === "remember") continue;
        if (step.count) expect(halves.isNewLoop(read(setup))).toBe(false);
        const check = halves.checkLetters(read(setup), letters);
        expect(check.isDone, step.key).toBe(true);
        expect(isOdd(letters)).toBe(false);
        expect(letters.length).toBeLessThanOrEqual(22);
      }
    }
  });

  it("begin with the letters that the lessons name", () => {
    const LETTERS = {
      "blindHalfFollow/chain": "JTCM",
      "blindHalfSwap/same": "JL",
      "blindHalfSwap/top": "BA",
      "blindHalfSwap/back": "HA",
      "blindHalfInner/swapSpot": "QA",
      "blindHalfInner/left": "CA",
      "blindHalfInner/right": "IA",
      "blindHalfInner/trade": "AI",
    };
    for (const [key, letters] of Object.entries(LETTERS)) {
      const step = findStep(key);
      const state = read(makeCase(step).setup);
      expect(halves.findLetters(state).join(""), key).toBe(letters);
      if (!step.moves) continue;
      const moves = getMovesOfLetters([...letters], "halves");
      expect(step.moves.join(" ")).toBe(moves);
    }
  });

  it("have two letters each when single moves are practised", () => {
    for (const { cases, key } of steps) {
      for (const algorithm of cases ?? []) {
        const letters = halves.findLetters(read(invertAlgorithm(algorithm)));
        expect(letters, `${key} ${algorithm}`).toHaveLength(2);
        expect(getMovesOfLetters(letters, "halves")).toBe(algorithm);
      }
    }
  });
});
