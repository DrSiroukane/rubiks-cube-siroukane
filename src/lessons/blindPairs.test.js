import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { CORNER_SWAP } from "./algorithms.js";
import { splitAlgorithm } from "./algorithmParts.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import { NEAR_LETTERS, TOP_PAIRS, TURNED_PAIRS } from "./blindPairLessons.js";
import {
  getAllPairs,
  getPair,
  getPairGroups,
  getPairMoves,
  hasPair,
} from "./blindPairs.js";
import {
  makePairCase,
  solveBlindPairs,
  solveBlindWholePairs,
} from "./blindSolver.js";
import { explanations, lessons } from "./en.js";
import { STEPS, isExtra, makeCase, solveFrom } from "./lessons.js";
import { findPairsNear } from "./pairSteps.js";
import { isStageReached } from "./stages.js";

const { corners, edges } = LETTER_SETS;
const PAIRS = getAllPairs();
const SOLVED = corners.readLetters(makeCube(""));

const FACE_MOVES = [..."URLFBD"].flatMap((face) => [
  face,
  `${face}'`,
  `${face}2`,
]);

const mix = (length) =>
  Array.from(
    { length },
    () => FACE_MOVES[Math.floor(Math.random() * FACE_MOVES.length)]
  ).join(" ");

const read = (algorithm) => corners.readLetters(makeCube(algorithm));
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);
const isSolved = (algorithm) => isStageReached("blindOdd", makeCube(algorithm));

describe("pairs of corner letters", () => {
  it("are all there, both ways round", () => {
    const used = ALL_LETTERS.filter((letter) => !corners.isOfStart(letter));
    const expected = used.flatMap((one) =>
      used
        .filter((other) => !corners.getPieceLetters(one).includes(other))
        .map((other) => one + other)
    );
    expect([...PAIRS].sort()).toEqual(expected.sort());
    expect(PAIRS).toHaveLength(378);
    expect(hasPair("CJ")).toBe(false);
  });

  it("solve their two letters, and move nothing else", () => {
    let numMoves = 0;
    for (const pair of PAIRS) {
      const moves = getPairMoves(pair);
      const cube = makeCube(moves);
      expect(corners.readLetters(cube), pair).toEqual(
        [...pair].reduce(corners.swapWith, SOLVED)
      );
      expect(edges.isAllRight(edges.readLetters(cube)), pair).toBe(true);
      numMoves += moves.split(" ").length;
    }
    // About 9, as the lesson says.
    expect(Math.round(numMoves / PAIRS.length)).toBe(9);
  });

  it("have a turn and a fetch, and the same ones the other way round", () => {
    for (const pair of PAIRS) {
      const { before, parts, turn, fetch } = getPair(pair);
      expect(turn).toMatch(/^\S+$/);
      const [there, , back] = fetch.split(" ");
      expect(fetch.split(" ")).toHaveLength(3);
      expect(back).toBe(invertAlgorithm(there));
      const other = getPair(pair[1] + pair[0]);
      expect(other).toMatchObject({ before, turn, fetch });
      expect(other.parts).toEqual([...parts].reverse());
      // Turns of the same side would be one turn, and the parts would not be seen.
      const lastFace = before.split(" ").at(-1)[0];
      for (const part of parts) expect(part[0]).not.toBe(lastFace);
    }
  });
});

describe("the moves of a pair", () => {
  it("are shown in the parts that belong together", () => {
    for (const pair of PAIRS) {
      const shown = splitAlgorithm(getPairMoves(pair)).map(
        ({ notations, times }) => [notations.join(" "), times]
      );
      const { before, parts } = getPair(pair);
      const groups = getPairGroups(pair);
      const single = [before, before && invertAlgorithm(before)].map((moves) =>
        moves.split(" ").filter(Boolean)
      );
      expect(shown, pair).toEqual(
        [
          ...single[0],
          ...parts,
          ...groups.slice(before ? 3 : 2, before ? 5 : 4),
          ...single[1],
        ].map((moves) => [moves, 1])
      );
    }
  });
});

describe("what the lessons say about the pairs", () => {
  const getPart = (pair) => getPair(pair).fetch;

  it("nine letters are one turn from A", () => {
    const TURNS = {
      ...{ B: "U", C: "U2", D: "U'" },
      ...{ I: "L", U: "L2", S: "L'" },
      ...{ H: "B", W: "B2", N: "B'" },
    };
    expect(Object.values(NEAR_LETTERS).join("")).toHaveLength(9);
    for (const [letter, turn] of Object.entries(TURNS)) {
      expect(read(turn)[letter]).toBe("A");
      expect(NEAR_LETTERS[turn[0]]).toContain(letter);
    }
    expect(read("D").K).toBe("G");
  });

  it("the second letter tells what to fetch", () => {
    const FETCHES = {
      ...{ CG: "R' D R", CP: "R' D' R", CS: "R' D2 R" },
      ...{ CK: "F D F'", CT: "F D' F'", CH: "F D2 F'" },
      ...{ BO: "R D R'", IJ: "U' R' U", ND: "R' F R", GK: "R U2 R'" },
    };
    for (const [pair, fetch] of Object.entries(FETCHES)) {
      expect(getPair(pair)).toMatchObject({ fetch, isTurnFirst: true });
    }
    // To B and D, from one of two sides.
    for (const letter of "OHLKTG") {
      expect(["R", "B'"]).toContain(getPart(`B${letter}`).split(" ")[0]);
    }
    for (const letter of "GPTSLO") {
      expect(["L", "F'"]).toContain(getPart(`D${letter}`).split(" ")[0]);
    }
  });

  it("some are fetched to A, and then the fetch comes first", () => {
    const fetchFirst = TOP_PAIRS.filter((pair) => !getPair(pair).isTurnFirst);
    expect(fetchFirst.sort()).toEqual(["BP", "BS", "CL", "CO", "DH", "DK"]);
    expect(TOP_PAIRS).toHaveLength(24);
    expect(lessons.blindPairTop.steps.practice.title).toContain("24");
    const turns = { B: "U'", C: "U2", D: "U" };
    for (const pair of fetchFirst) {
      expect(getPair(pair).turn).toBe(turns[pair[0]]);
    }
  });

  it("the turn and the middle of the fetch are on opposite sides", () => {
    const opposite = { U: "D", L: "R", B: "F" };
    for (const [side, other] of Object.entries(opposite)) {
      const pairs = findPairsNear({ [side]: NEAR_LETTERS[side] });
      expect(pairs.length).toBeGreaterThan(20);
      for (const pair of pairs) {
        const [, middle] = getPart(pair).split(" ");
        expect(middle[0], pair).toBe(other);
      }
    }
  });

  it("a turn before can make a pair with the top", () => {
    expect(getPairGroups("FV")).toEqual([
      ...["F", "U2", "R' D R"],
      ...["U2", "R' D' R", "F'"],
    ]);
    expect(TURNED_PAIRS.length).toBeGreaterThan(15);
    for (const pair of TURNED_PAIRS) {
      const { before } = getPair(pair);
      const state = read(before);
      expect(state.A).toBe("A");
      const moved = [...pair].map((letter) =>
        ALL_LETTERS.find((place) => state[place] === letter)
      );
      expect(
        moved.some((letter) => "BCD".includes(letter)),
        pair
      ).toBe(true);
    }
  });
});

describe("solving in pairs", () => {
  it("works from any mix, two letters at a time", () => {
    for (let i = 0; i < 40; i++) {
      const setup = mix(22);
      const cube = makeCube(setup);
      const parts = solveBlindWholePairs(cube);
      expect(isSolved(`${setup} ${getMoves(parts)}`), setup).toBe(true);
      const notes = parts.map(({ note }) => note);
      const count = notes.filter(({ reason }) => reason === "alone").length;
      const { length } = corners.findLetters(corners.readLetters(cube));
      expect(count).toBe(length % 2);
      for (const note of notes) {
        expect(explanations[note.id](note)).toBeTruthy();
      }
    }
  });

  it("goes on in the middle of a pair, and after a wrong turn", () => {
    for (let i = 0; i < 12; i++) {
      const setup = mix(22);
      const start = makeCube(setup);
      const moves = getMoves(solveBlindWholePairs(start)).split(" ");
      const numMade = Math.floor(Math.random() * moves.length);
      const made = moves.slice(0, numMade).join(" ");
      for (const now of [`${setup} ${made}`, `${setup} ${made} ${mix(1)}`]) {
        const parts = solveBlindWholePairs(
          makeCube(now),
          undefined,
          undefined,
          start
        );
        expect(isSolved(`${now} ${getMoves(parts)}`), now).toBe(true);
      }
    }
    const setup = getPairMoves("GC");
    const [rest, ...others] = solveBlindPairs(
      makeCube(`${setup} U2 R'`),
      undefined,
      undefined,
      makeCube(setup)
    );
    expect(others).toEqual([]);
    expect(rest.moves).toBe("D R U2 R' D' R");
  });

  it("only solves the corners after a wrong turn, if nothing else counts", () => {
    const step = findStep("blindPairSolve/turns");
    for (let i = 0; i < 20; i++) {
      const start = makeCase(step);
      const { setup, solution, parts } = solveFrom(step, start, ["R", "U'"]);
      expect(solution).not.toMatch(/M/);
      expect(parts.every(({ stage }) => stage === "blindCorners")).toBe(true);
      const end = makeCube(`${setup} ${solution}`);
      expect(isStageReached("blindCorners", end), setup).toBe(true);
    }
  });

  it("solves two letters of the same corner the old way", () => {
    const letters = ["C", "J", "G", "T", "M"];
    const setup = mix(20);
    const parts = solveBlindPairs(makeCube(setup), undefined, letters);
    expect(
      parts.map(({ note }) => note.reason ?? note.letters.toString())
    ).toEqual(["sameCorner", "sameCorner", "GT", "alone"]);
  });

  it("shows any two letters on a cube of their own", () => {
    for (const pair of PAIRS) {
      const { setup, solution, parts } = makePairCase(pair, "corners");
      expect(corners.findLetters(read(setup)).join("")).toBe(pair);
      expect(isSolved(`${setup} ${solution}`)).toBe(true);
      expect(getMoves(parts)).toBe(solution);
    }
  });
});

describe("the exercises with pairs", () => {
  const steps = STEPS.filter(({ lesson }) => lesson.level === 19);

  it("are an extra level", () => {
    expect(steps.length).toBeGreaterThan(25);
    expect(steps.every(({ lesson }) => isExtra(lesson))).toBe(true);
  });

  it("begin with the letters that the lessons name", () => {
    const LETTERS = {
      "blindPairMeet/cycle": "CG",
      "blindPairMeet/watch": "CG",
      "blindPairTop/right": "CS",
      "blindPairTop/front": "CK",
      "blindPairTop/others": "BO",
      "blindPairTop/home": "CL",
      "blindPairBack/turned": "GC",
      "blindPairSides/left": "IJ",
      "blindPairSides/back": "ND",
      "blindPairPrepare/between": "GK",
      "blindPairPrepare/before": "FV",
      "blindPairSolve/alone": "CGM",
      "blindPairSolve/same": "CJ",
      "blindPairWhole/watch": "CGM",
    };
    for (const [key, letters] of Object.entries(LETTERS)) {
      const { setup, solution } = makeCase(findStep(key));
      expect(corners.findLetters(read(setup)).join(""), key).toBe(letters);
      if (solution) expect(isSolved(`${setup} ${solution}`)).toBe(true);
    }
    // Two edges are exchanged until the old swap.
    const { setup } = makeCase(findStep("blindPairSolve/alone"));
    expect(edges.readLetters(makeCube(setup))).toEqual(
      edges.readLetters(makeCube(CORNER_SWAP))
    );
  });

  it("have two letters each when single pairs are practised", () => {
    const practices = steps.filter(({ cases }) => cases);
    expect(practices).toHaveLength(7);
    for (const { cases, key } of practices) {
      expect(new Set(cases).size, key).toBe(cases.length);
      for (const algorithm of cases) {
        const pair = corners.findLetters(read(invertAlgorithm(algorithm)));
        expect(getPairMoves(pair.join("")), key).toBe(algorithm);
      }
    }
  });

  it("have cubes that their letters solve in pairs", () => {
    const tasks = steps.filter(
      ({ task, count }) => count || (task && task !== "find")
    );
    expect(tasks).toHaveLength(5);
    for (const step of tasks) {
      for (let i = 0; i < 8; i++) {
        const { setup, letters } = makeCase(step);
        const cube = makeCube(setup);
        const parts = step.lesson.solve(cube, undefined, letters);
        const goal = letters.corners ? "blindOdd" : "blindCorners";
        const end = makeCube(`${setup} ${getMoves(parts)}`);
        expect(isStageReached(goal, end), step.key).toBe(true);
      }
    }
  });
});
