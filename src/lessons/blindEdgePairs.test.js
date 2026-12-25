import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { splitAlgorithm } from "./algorithmParts.js";
import {
  MIDDLE_PAIRS,
  NEAR_EDGES,
  OUTER_PAIRS,
  TURNED_EDGE_PAIRS,
} from "./blindEdgePairLessons.js";
import { ALL_LETTERS, LETTER_SETS } from "./blindLetters.js";
import {
  getAllPairs,
  getPair,
  getPairGroups,
  getPairMoves,
  hasPair,
} from "./blindPairs.js";
import {
  getLetterMoves,
  getMovesOfLetters,
  makePairCase,
  solveBlindAllPairs,
  solveBlindEdgePairs,
} from "./blindSolver.js";
import { explanations, lessons } from "./en.js";
import { STEPS, isExtra, makeCase, solveFrom } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { corners, m2 } = LETTER_SETS;
const PAIRS = getAllPairs("m2");
const SOLVED = m2.readLetters(makeCube(""));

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

const read = (algorithm) => m2.readLetters(makeCube(algorithm));
// Where a sticker is after these moves.
const follow = (algorithm, letter) => {
  const state = read(algorithm);
  return ALL_LETTERS.find((place) => state[place] === letter);
};
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);
const isSolved = (algorithm) => isStageReached("blindOdd", makeCube(algorithm));
const getFetch = (pair) => getPair(pair, "m2").fetch;

describe("pairs of edge letters", () => {
  it("are all there, both ways round", () => {
    const used = ALL_LETTERS.filter((letter) => !m2.isOfStart(letter));
    const expected = used.flatMap((one) =>
      used
        .filter((other) => !m2.getPieceLetters(one).includes(other))
        .map((other) => one + other)
    );
    expect([...PAIRS].sort()).toEqual(expected.sort());
    expect(PAIRS).toHaveLength(440);
    expect(hasPair("JP", "m2")).toBe(false);
  });

  it("solve their two letters, and move nothing else", () => {
    let numMoves = 0;
    for (const pair of PAIRS) {
      const { setup, solution } = makePairCase(pair, "m2");
      const cube = makeCube(solution);
      expect(m2.readLetters(cube), pair).toEqual(
        [...pair].reduce(m2.swapWith, SOLVED)
      );
      expect(corners.isAllRight(corners.readLetters(cube)), pair).toBe(true);
      expect(m2.findLetters(read(setup)).join("")).toBe(pair);
      // The centres are back too.
      expect(isSolved(`${setup} ${solution}`)).toBe(true);
      numMoves += solution.split(" ").length;
    }
    // About 9, as the lesson says.
    expect(Math.round(numMoves / PAIRS.length)).toBe(9);
  });

  it("have a turn and a fetch, without layers that have no key", () => {
    for (const pair of PAIRS) {
      const { before, parts, turn, fetch } = getPair(pair, "m2");
      expect(getPairMoves(pair, "m2")).toMatch(/^([URFLBDM]['2]? ?)+$/);
      expect(turn).toMatch(/^\S+$/);
      const [there, , back] = fetch.split(" ");
      expect(fetch.split(" ")).toHaveLength(3);
      expect(back).toBe(invertAlgorithm(there));
      expect(getPair(pair[1] + pair[0], "m2").parts).toEqual(
        [...parts].reverse()
      );
      const lastFace = before.split(" ").at(-1)[0];
      for (const part of parts) expect(part[0]).not.toBe(lastFace);
    }
  });

  it("are shown in the parts that belong together", () => {
    for (const pair of PAIRS) {
      const groups = getPairGroups(pair, "m2");
      const shown = splitAlgorithm(getPairMoves(pair, "m2")).flatMap(
        ({ notations, times }) =>
          Array.from({ length: times }, () => notations.join(" "))
      );
      const { parts } = getPair(pair, "m2");
      expect(shown.join(" "), pair).toBe(groups.join(" "));
      for (const part of parts) expect(shown, pair).toContain(part);
    }
  });
});

describe("what the lessons say about the pairs of edges", () => {
  it("nine letters are one turn from U", () => {
    const TURNS = {
      ...{ A: "M2", I: "M'", S: "M" },
      ...{ F: "F", C: "F2", P: "F'" },
      ...{ V: "D", W: "D2", X: "D'" },
    };
    expect(Object.values(NEAR_EDGES).join("")).toHaveLength(9);
    for (const [letter, turn] of Object.entries(TURNS)) {
      expect(follow(turn, "U")).toBe(letter);
      expect(NEAR_EDGES[turn[0]]).toContain(letter);
    }
    expect(follow("R2", "M")).toBe("O");
    expect(follow("U'", "E")).toBe("I");
    expect(follow("U'", "J")).toBe("J");
    for (const side of "URLB") expect(follow(side, "U")).toBe("U");
  });

  it("with A, the fetch is what M2 has taught", () => {
    const withA = MIDDLE_PAIRS.filter(([first]) => first === "A");
    expect(withA).toHaveLength(16);
    for (const pair of withA) {
      const [, other] = pair;
      const { parts, fetch } = getPair(pair, "m2");
      expect(parts).toEqual(["M2", fetch]);
      const oldWay = getLetterMoves(other, "m2");
      expect(oldWay).toBe(`${fetch} M2 ${invertAlgorithm(fetch)}`);
      expect(getPairMoves(other + "A", "m2")).toBe(
        getMovesOfLetters([other, "A"], "m2")
      );
    }
  });

  // The first move of the fetch, for each second letter.
  const checkFetches = (first, sides) => {
    for (const [side, letters] of Object.entries(sides)) {
      for (const letter of letters) {
        const [move, middle] = getFetch(first + letter).split(" ");
        expect(move[0] + (side[1] ? middle[0] : ""), first + letter).toBe(side);
      }
    }
    expect(Object.values(sides).join("")).toHaveLength(16);
  };

  it("with I and S, one side takes the place to the edge", () => {
    expect(MIDDLE_PAIRS).toHaveLength(48);
    const isTurnFirst = (pair) => getPair(pair, "m2").isTurnFirst;
    expect(MIDDLE_PAIRS.every(isTurnFirst)).toBe(true);
    checkFetches("I", { U: "FGHNOP", F: "DRXBTV", BU: "EM", DF: "JL" });
    checkFetches("S", { D: "EFHMNP", B: "BDJLVX", FD: "GO", UB: "RT" });
    const FETCHES = {
      ...{ IN: "U' R' U", IB: "F R' F'", IE: "B U' B'", IJ: "D F' D'" },
      ...{ SN: "D' R D", SO: "F D F'", ST: "U B' U'" },
    };
    for (const [pair, fetch] of Object.entries(FETCHES)) {
      expect(getFetch(pair)).toBe(fetch);
    }
  });

  it("with the others, the middle layer is in the fetch", () => {
    const FETCHES = { CG: "D M' D'", FB: "U' M2 U", FR: "M B M'" };
    for (const [pair, fetch] of Object.entries(FETCHES)) {
      expect(getFetch(pair)).toBe(fetch);
    }
    expect(OUTER_PAIRS.length).toBeGreaterThan(40);
    for (const pair of OUTER_PAIRS) {
      const [first, second] = pair;
      const { turn, fetch, isTurnFirst } = getPair(pair, "m2");
      if (isTurnFirst) {
        expect(follow(turn, "U"), pair).toBe(first);
        expect(follow(fetch, second), pair).toBe(first);
        expect("CW").toContain(first);
      } else {
        expect(follow(turn, first), pair).toBe("U");
        expect(follow(fetch, second), pair).toBe("U");
      }
      const shape = fetch.replace(/['2]/g, "");
      if ("FP".includes(first)) {
        const expected = "BDEM".includes(second) ? "U M U" : "M B M";
        expect(shape, pair).toBe(expected);
        expect("BDEMRTW").toContain(second);
      }
      if ("VX".includes(first)) {
        const expected = "EM".includes(second) ? "M U M" : "B M B";
        expect(shape, pair).toBe(expected);
        expect("EMHNRT").toContain(second);
      }
    }
  });

  it("a turn before makes a pair with a letter near U", () => {
    expect(getPairGroups("EJ", "m2")).toEqual([
      ...["U'", "M'", "D F' D'"],
      ...["M", "D F D'", "U"],
    ]);
    expect(TURNED_EDGE_PAIRS.length).toBeGreaterThan(100);
    const near = Object.values(NEAR_EDGES).join("");
    for (const pair of TURNED_EDGE_PAIRS) {
      const { before } = getPair(pair, "m2");
      expect(before).toMatch(/^[URL]['2]?$/);
      const moved = [...pair].map((letter) => follow(before, letter));
      expect(
        moved.some((letter) => near.includes(letter)),
        pair
      ).toBe(true);
    }
  });

  it("a whole cube takes about as many moves", () => {
    let numMoves = 0;
    const numCubes = 60;
    for (let i = 0; i < numCubes; i++) {
      const parts = solveBlindAllPairs(makeCube(mix(22)));
      numMoves += getMoves(parts).split(" ").length;
    }
    expect(Math.abs(numMoves / numCubes - 110)).toBeLessThan(10);
    const { text } = lessons.blindEdgePairWhole.steps.full;
    expect(text.join(" ")).toContain("110");
  });
});

describe("solving the edges in pairs", () => {
  it("works from any mix, two letters at a time", () => {
    for (let i = 0; i < 40; i++) {
      const setup = mix(22);
      const cube = makeCube(setup);
      const parts = solveBlindAllPairs(cube);
      expect(isSolved(`${setup} ${getMoves(parts)}`), setup).toBe(true);
      const notes = parts.map(({ note }) => note);
      const { length } = m2.findLetters(m2.readLetters(cube));
      const alone = notes.filter(({ reason }) => reason === "aloneEdge");
      expect(alone).toHaveLength(length % 2);
      const repairs = notes.filter(({ id }) => id === "turnedMiddle");
      expect(repairs).toHaveLength(length % 2);
      for (const note of notes) {
        expect(explanations[note.id](note)).not.toMatch(/undefined/);
      }
    }
  });

  it("goes on in the middle of a pair, and after a wrong turn", () => {
    for (let i = 0; i < 12; i++) {
      const setup = mix(22);
      const start = makeCube(setup);
      const moves = getMoves(solveBlindAllPairs(start)).split(" ");
      const numMade = Math.floor(Math.random() * moves.length);
      const made = moves.slice(0, numMade).join(" ");
      for (const now of [`${setup} ${made}`, `${setup} ${made} ${mix(1)}`]) {
        const cube = makeCube(now);
        const parts = solveBlindAllPairs(cube, undefined, undefined, start);
        expect(isSolved(`${now} ${getMoves(parts)}`), now).toBe(true);
      }
    }
  });

  it("goes on after one letter with M2, in the middle of a word", () => {
    for (let i = 0; i < 20; i++) {
      const setup = mix(22);
      const [letter] = m2.findLetters(read(setup));
      const now = `${setup} ${letter ? getLetterMoves(letter, "m2") : ""}`;
      const parts = solveBlindAllPairs(
        makeCube(now.trim()),
        undefined,
        undefined,
        makeCube(setup)
      );
      expect(isSolved(`${now} ${getMoves(parts)}`), now).toBe(true);
    }
  });

  it("only solves the edges after a wrong turn, if nothing else counts", () => {
    const step = findStep("blindEdgePairSolve/turns");
    for (let i = 0; i < 20; i++) {
      const start = makeCase(step);
      const { setup, solution, parts } = solveFrom(step, start, ["R", "U'"]);
      expect(parts.every(({ stage }) => stage === "blindEdges")).toBe(true);
      const end = makeCube(`${setup} ${solution}`);
      expect(isStageReached("blindEdges", end), setup).toBe(true);
    }
  });

  it("solves two letters of the same edge with M2", () => {
    const letters = ["J", "P", "A", "G", "T"];
    const parts = solveBlindEdgePairs(makeCube(mix(20)), undefined, letters);
    const names = parts.map(
      ({ note }) => note.reason ?? note.letters ?? note.id
    );
    expect(names.slice(0, 4)).toEqual([
      ...["sameEdge", "sameEdge", "AG", "aloneEdge"],
    ]);
  });
});

describe("the exercises with pairs of edges", () => {
  const steps = STEPS.filter(({ lesson }) => lesson.level === 20);

  it("are an extra level", () => {
    expect(steps.length).toBeGreaterThan(30);
    expect(steps.every(({ lesson }) => isExtra(lesson))).toBe(true);
  });

  it("begin with the letters that the lessons name", () => {
    const LETTERS = {
      "blindEdgePairMeet/watch": "AJ",
      "blindEdgePairMeet/turned": "JA",
      "blindEdgePairMiddle/front": "IN",
      "blindEdgePairMiddle/back": "SN",
      "blindEdgePairOuter/front": "CG",
      "blindEdgePairOuter/home": "FB",
      "blindEdgePairOuter/below": "XM",
      "blindEdgePairPrepare/between": "MO",
      "blindEdgePairPrepare/before": "EJ",
      "blindEdgePairSolve/same": "JP",
      "blindEdgePairWhole/watch": "AJT",
    };
    for (const [key, letters] of Object.entries(LETTERS)) {
      const { setup, solution } = makeCase(findStep(key));
      expect(m2.findLetters(read(setup)).join(""), key).toBe(letters);
      expect(isSolved(`${setup} ${solution}`), key).toBe(true);
    }
  });

  it("have two letters each when single pairs are practised", () => {
    const practices = steps.filter(({ cases }) => cases);
    expect(practices).toHaveLength(10);
    for (const { cases, key } of practices) {
      expect(new Set(cases).size, key).toBe(cases.length);
      for (const algorithm of cases) {
        const pair = m2.findLetters(read(invertAlgorithm(algorithm)));
        expect(getPairMoves(pair.join(""), "m2"), key).toBe(algorithm);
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
        const parts = step.lesson.solve(makeCube(setup), undefined, letters);
        const goal = letters.corners ? "blindOdd" : "blindEdges";
        const end = makeCube(`${setup} ${getMoves(parts)}`);
        expect(isStageReached(goal, end), step.key).toBe(true);
      }
    }
  });
});
