// What must be true for all the lessons of the 4x4 and the 5x5.
import { describe, expect, it } from "vitest";
import { getBigCube } from "./bigCube.js";
import { solveBig } from "./bigSolver.js";
import { explanations } from "./en.js";
import { solveHuge } from "./hugeSolver.js";
import { solveHugeYau } from "./hugeYauSolver.js";
import {
  getPuzzleSteps,
  getStageLayers,
  isPractice,
  makeCase,
  solveFrom,
} from "./lessons.js";
import {
  BIG_STAGES,
  HUGE_STAGES,
  HUGE_YAU_STAGES,
  YAU_STAGES,
  countStages,
  getStagesOf,
} from "./stages.js";
import { solveYau } from "./yauSolver.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 45 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const joinMoves = (parts) => parts.map(({ moves }) => moves).join(" ");

const getName = ({ id, lesson }) => `${lesson.id}/${id}`;
const named = (list) => list.map((step) => [getName(step), step]);

const PUZZLES = [
  { size: 4, level: 7, stages: BIG_STAGES, solve: solveBig, maxMoves: 500 },
  { size: 4, level: 9, stages: YAU_STAGES, solve: solveYau, maxMoves: 330 },
  { size: 5, level: 8, stages: HUGE_STAGES, solve: solveHuge, maxMoves: 650 },
  {
    size: 5,
    level: 11,
    stages: HUGE_YAU_STAGES,
    solve: solveHugeYau,
    maxMoves: 520,
  },
];

describe.each(PUZZLES)("$size x $size, level $level", (puzzle) => {
  const { size, level, stages, solve, maxMoves } = puzzle;
  const cube = getBigCube(size);
  const { invertAlgorithm, isSolvedHoweverHeld, makeCube, turnColours } = cube;
  const solved = cube.readColours(makeCube(""));
  const allSteps = getPuzzleSteps(size);
  const steps = allSteps.filter(({ lesson }) => lesson.level === level);
  const countDone = (algorithm) => countStages(makeCube(algorithm), stages);

  it("solves any cube, and explains each part", () => {
    for (let i = 0; i < 10; i++) {
      const scramble = makeScramble();
      const parts = solve(makeCube(scramble));
      expect(getStagesOf(parts.map(({ stage }) => stage))).toBeDefined();
      for (const { note, moves } of parts) {
        expect(moves).not.toBe("");
        expect(explanations[note.id](note)).not.toMatch(/undefined/);
      }
      const moves = joinMoves(parts);
      expect(moves.split(" ").length).toBeLessThan(maxMoves);
      const end = makeCube(`${scramble} ${moves}`);
      expect(isSolvedHoweverHeld(end), scramble).toBe(true);
    }
  }, 60_000);

  it("stops at the stage", () => {
    for (const [index, { id }] of stages.entries()) {
      for (let i = 0; i < 2; i++) {
        const scramble = makeScramble();
        const moves = joinMoves(solve(makeCube(scramble), id));
        expect(countDone(`${scramble} ${moves}`)).toBeGreaterThan(index);
      }
    }
  }, 60_000);

  it("has every button that the solution of a stage needs", () => {
    for (let i = 0; i < 5; i++) {
      let current = makeCube(makeScramble());
      let numDone = 0;
      for (const { note, moves } of solve(current)) {
        numDone = Math.max(numDone, countStages(current, stages));
        const layers = getStageLayers(level, numDone);
        expect(layers.length).toBeLessThanOrEqual(10);
        for (const move of moves.split(" ")) {
          expect(layers, `${note.id}: ${moves}`).toContain(move[0]);
          current = cube.parseMove(move).makeMove(current);
        }
      }
    }
  }, 30_000);

  it.each(named(steps.filter(({ moves }) => moves)))(
    "%s ends finished",
    (_name, step) => {
      const { setup, solution } = makeCase(step);
      if (step.goal) expect(turnColours(solved, setup)).not.toBe(solved);
      expect(turnColours(solved, `${setup} ${solution}`)).toBe(
        turnColours(solved, step.end ?? "")
      );
    }
  );

  it.each(named(steps.filter(({ cases }) => cases)))(
    "%s has cases that need every earlier stage and reach the goal",
    (_name, step) => {
      const index = stages.findIndex(({ id }) => id === step.goal);
      for (const algorithm of step.cases) {
        const setup = `${step.end ?? ""} ${invertAlgorithm(algorithm)}`;
        expect(countDone(setup), algorithm).toBe(index);
        expect(countDone(`${setup} ${algorithm}`)).toBe(stages.length);
      }
    }
  );

  it.each(named(steps.filter(({ mixedStage }) => mixedStage)))(
    "%s starts at its stage, and can be helped from anywhere",
    (_name, step) => {
      const index = stages.findIndex(({ id }) => id === step.mixedStage);
      const goal = stages.findIndex(({ id }) => id === step.goal);
      for (let i = 0; i < 4; i++) {
        const current = makeCase(step);
        expect(countDone(current.setup)).toBe(index);
        const { setup, solution } = solveFrom(step, current, ["r", "U", "F'"]);
        expect(countDone(`${setup} ${solution}`)).toBeGreaterThan(goal);
      }
    },
    30_000
  );

  it("practises each stage", () => {
    const practised = allSteps
      .filter(isPractice)
      .map(({ lesson }) => lesson.id);
    for (const { id } of stages) expect(practised).toContain(id);
  });

  it.skipIf(level === 9 || level === 11)("mixes a cube well", () => {
    const getMean = (stage, count) => {
      const step = steps.find(({ mixedStage }) => mixedStage === stage.id);
      const counts = Array.from({ length: 20 }, () =>
        count(turnColours(solved, makeCase(step).setup))
      );
      return counts.reduce((sum, one) => sum + one) / counts.length;
    };
    // How many pieces are right already. By chance it is one of four in a
    // centre, apart from the middle of a 5x5, and one of 23 edges.
    const maxRight = { 4: 2, 5: 4.5 }[size];
    const [first, sides, edges] = stages;
    const { countCentres, countPairs } = cube;
    expect(
      getMean(first, (colours) => countCentres(colours, "U", "U"))
    ).toBeLessThan(maxRight);
    expect(
      getMean(sides, (colours) => countCentres(colours, "F", "F"))
    ).toBeLessThan(maxRight);
    expect(getMean(edges, countPairs)).toBeLessThan(2.5);
  });
});
