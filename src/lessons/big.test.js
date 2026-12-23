import { describe, expect, it } from "vitest";
import {
  FLIP_EDGE,
  PAIR_EDGES,
  SWAP_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import {
  CENTRES,
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  big,
  countCentres,
  countPairs,
  isPaired,
  viewAsThree,
} from "./bigCube.js";
import { solveBig } from "./bigSolver.js";
import { explanations } from "./en.js";
import {
  STEPS,
  getPuzzleSteps,
  getStageLayers,
  isGoalReached,
  isPractice,
  makeCase,
  solveFrom,
} from "./lessons.js";
import {
  BIG_STAGES,
  STAGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  countStagesInView,
  getStagesOf,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { makeCube as makeThree } from "../logic/moves3x3.js";

const { invertAlgorithm, isSolvedHoweverHeld, makeCube, turnColours } = big;

const SOLVED = big.readColours(makeCube(""));

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 45 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const joinMoves = (parts) => parts.map(({ moves }) => moves).join(" ");

const countMoves = (algorithm) => algorithm.split(" ").filter(Boolean).length;

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

// The colours when the first groups of moves of a step have been made.
const readStep = (lessonId, stepId, numGroups = 0) => {
  const step = getStep(lessonId, stepId);
  const { setup } = makeCase(step);
  return turnColours(
    SOLVED,
    `${setup} ${(step.moves ?? []).slice(0, numGroups).join(" ")}`
  );
};

const steps = getPuzzleSteps(4);
const getName = ({ id, lesson }) => `${lesson.id}/${id}`;
const named = (list) => list.map((step) => [getName(step), step]);

// Where the places of a centre are, seen on the right half and so on.
const getCentre = (colours, face, isInHalf) =>
  CENTRES[face]
    .filter((index) => isInHalf(big.places[index].position))
    .map((index) => colours[index])
    .join("");
const right = ([x]) => x > 0;
const left = ([x]) => x < 0;
const below = ([, y]) => y < 0;

// The colours of the upper and the lower half of an edge in front.
const getHalves = (colours, name) =>
  EDGES[name].map((half) => half.map((index) => colours[index]).join(""));

describe("4x4 stages", () => {
  it("start solved, however the cube is held", () => {
    for (const setup of ["", "x", "y2 z'", "u d'"]) {
      expect(countStages(makeCube(setup), BIG_STAGES)).toBe(4);
    }
  });

  it.each([
    ["r", 0],
    ["u", 1],
    ["u2", 1],
    [PAIR_EDGES, 2],
    ["R U", 3],
    [FLIP_EDGE, 3],
    [SWAP_EDGES, 3],
  ])("%s undoes everything from stage %i on", (setup, numDone) => {
    expect(countStages(makeCube(setup), BIG_STAGES)).toBe(numDone);
  });

  it("want the centres in the right order", () => {
    // Green and blue change places, and all six are still complete.
    const swap = { F: "B", B: "F" };
    const colours = [...SOLVED]
      .map((colour, index) =>
        CENTRES.F.includes(index) || CENTRES.B.includes(index)
          ? swap[colour]
          : colour
      )
      .join("");
    expect(areFirstCentresDone(colours)).toBe(true);
    expect(areCentresDone(colours)).toBe(false);
  });

  it("see a paired cube as a 3x3", () => {
    for (const setup of ["", "R U F2 D' L B", "y x R' U2 F"]) {
      expect(viewAsThree(turnColours(SOLVED, setup))).toEqual(
        viewStickers(makeThree(setup))
      );
    }
  });
});

describe("4x4 solver", () => {
  it("solves any cube, and explains each part", () => {
    const seen = new Set();
    let total = 0;
    for (let i = 0; i < 30; i++) {
      const scramble = makeScramble();
      const parts = solveBig(makeCube(scramble));
      const start = turnColours(SOLVED, scramble);
      let colours = start;
      const stages = getStagesOf(parts.map(({ stage }) => stage));
      expect(stages).toBeDefined();
      for (const { note, moves } of parts) {
        expect(moves).not.toBe("");
        expect(explanations[note.id](note)).not.toMatch(/undefined/);
        const before = colours;
        colours = turnColours(colours, moves);
        if (note.id === "bigCentre") {
          expect(countCentres(colours, "U", note.colour)).toBe(note.count);
        }
        if (note.id === "bigPair") {
          expect(countPairs(colours) - countPairs(before)).toBe(
            note.pieces.length
          );
        }
        seen.add(note.id);
      }
      const end = makeCube(`${scramble} ${joinMoves(parts)}`);
      expect(isSolvedHoweverHeld(end), scramble).toBe(true);
      expect(countMoves(joinMoves(parts))).toBeLessThan(500);
      total += countMoves(joinMoves(parts));
    }
    expect(total / 30).toBeLessThan(380);
    for (const id of ["bigCentre", "bigPair", "bigFlip", "bigSwap"]) {
      expect(seen).toContain(id);
    }
  }, 60_000);

  it("stops at the stage", () => {
    for (const [index, { id }] of BIG_STAGES.entries()) {
      for (let i = 0; i < 4; i++) {
        const scramble = makeScramble();
        const moves = joinMoves(solveBig(makeCube(scramble), id));
        expect(
          countStages(makeCube(`${scramble} ${moves}`), BIG_STAGES)
        ).toBeGreaterThan(index);
      }
    }
  }, 60_000);

  it("goes on in the middle of twisting the corners", () => {
    const { cases } = getStep("twistCorners", "practice");
    for (const algorithm of cases) {
      const moves = algorithm.split(" ");
      for (const numMade of [1, 6, 11]) {
        const made = `${invertAlgorithm(algorithm)} ${moves.slice(0, numMade).join(" ")}`;
        const parts = solveBig(makeCube(made));
        expect(parts.every(({ stage }) => stage === "twistCorners")).toBe(true);
        expect(
          isSolvedHoweverHeld(makeCube(`${made} ${joinMoves(parts)}`))
        ).toBe(true);
      }
    }
  });

  // What the solver says about the two things that go wrong.
  const getThree = (setup) => viewAsThree(turnColours(SOLVED, setup));

  it("turns an edge over when an odd number is yellow", () => {
    const view = getThree(invertAlgorithm(FLIP_EDGE));
    const flipped = YELLOW_EDGES.map(sortLetters).filter(
      (name) => view[name].U !== "U"
    );
    expect(flipped).toHaveLength(1);
    expect(Object.values(view[flipped[0]]).sort()).toEqual(["F", "U"]);
    // The first two layers stay.
    expect(countStagesInView(view)).toBe(3);
  });

  it("swaps the edges in front and at the back", () => {
    const view = getThree(SWAP_EDGES);
    expect(view.UF).toEqual({ U: "U", F: "B" });
    expect(view.UB).toEqual({ U: "U", B: "F" });
    expect(view.UR).toEqual({ U: "U", R: "R" });
    expect(countStagesInView(view)).toBe(4);
    for (const name of YELLOW_CORNERS.map(sortLetters)) {
      expect(sortLetters(Object.values(view[name]))).toBe(name);
    }
    expect(turnColours(SOLVED, `${SWAP_EDGES} ${SWAP_EDGES}`)).toBe(SOLVED);
  });
});

describe("4x4 lessons", () => {
  it.each(named(steps.filter(({ moves }) => moves)))(
    "%s starts unfinished and ends finished",
    (_name, step) => {
      const { setup, solution } = makeCase(step);
      const end = turnColours(SOLVED, `${setup} ${solution}`);
      expect(end).toBe(turnColours(SOLVED, step.end ?? ""));
      if (!step.goal || step.end === "x2") return;
      expect(isGoalReached(step.goal, makeCube(setup))).toBe(false);
    }
  );

  it.each(named(steps.filter(({ cases }) => cases)))(
    "%s has cases that need every earlier stage and reach the goal",
    (_name, step) => {
      const index = BIG_STAGES.findIndex(({ id }) => id === step.goal);
      for (const algorithm of step.cases) {
        const setup = `${step.end ?? ""} ${invertAlgorithm(algorithm)}`;
        expect(countStages(makeCube(setup), BIG_STAGES), algorithm).toBe(index);
        expect(countStages(makeCube(`${setup} ${algorithm}`), BIG_STAGES)).toBe(
          4
        );
      }
    }
  );

  it.each(named(steps.filter(({ mixedStage }) => mixedStage)))(
    "%s starts at its stage, and can be helped from anywhere",
    (_name, step) => {
      const index = BIG_STAGES.findIndex(({ id }) => id === step.mixedStage);
      const goal = BIG_STAGES.findIndex(({ id }) => id === step.goal);
      for (let i = 0; i < 4; i++) {
        const current = makeCase(step);
        expect(countStages(makeCube(current.setup), BIG_STAGES)).toBe(index);
        const { setup, solution } = solveFrom(step, current, ["r", "U", "F'"]);
        expect(
          countStages(makeCube(`${setup} ${solution}`), BIG_STAGES)
        ).toBeGreaterThan(goal);
      }
    },
    30_000
  );

  it("mixes a cube well", () => {
    const getMean = (lessonId, count) => {
      const step = getStep(lessonId, "mixed");
      const counts = Array.from({ length: 20 }, () =>
        count(turnColours(SOLVED, makeCase(step).setup))
      );
      return counts.reduce((sum, one) => sum + one) / counts.length;
    };
    // How many pieces are right already. By chance it is one of four in a
    // centre, and one of 23 edges.
    expect(
      getMean("bigFirst", (colours) => countCentres(colours, "U", "U"))
    ).toBeLessThan(2);
    expect(
      getMean("bigSides", (colours) => countCentres(colours, "F", "F"))
    ).toBeLessThan(2);
    expect(getMean("bigEdges", countPairs)).toBeLessThan(2.5);
  });

  it("shows every button that the solution of a stage needs", () => {
    for (let i = 0; i < 5; i++) {
      const scramble = makeScramble();
      let cube = makeCube(scramble);
      let numDone = 0;
      for (const { note, moves } of solveBig(cube)) {
        numDone = Math.max(numDone, countStages(cube, BIG_STAGES));
        const layers = getStageLayers(numDone);
        expect(layers.length).toBeLessThanOrEqual(10);
        for (const move of moves.split(" ")) {
          expect(layers, `${note.id}: ${moves}`).toContain(move[0]);
          cube = big.parseMove(move).makeMove(cube);
        }
      }
    }
  }, 30_000);

  it("practises everything that it teaches", () => {
    expect(steps.filter(isPractice).map(getName)).toEqual([
      "bigFirst/practice",
      "bigFirst/mixed",
      "bigSides/practice",
      "bigSides/mixed",
      "bigEdges/practice",
      "bigEdges/mixed",
      "bigRest/mixed",
      "bigFlip/practice",
      "bigSwap/practice",
      "bigSolve/full",
    ]);
  });
});

describe("what the 4x4 lessons say", () => {
  it("bigFirst: where the white pieces are", () => {
    const lift = readStep("bigFirst", "lift");
    expect(getCentre(lift, "U", left)).toBe("DD");
    expect(getCentre(lift, "F", right)).toBe("DD");
    expect(countCentres(readStep("bigFirst", "lift", 1), "U", "D")).toBe(4);
    const next = readStep("bigFirst", "turnFirst");
    expect(getCentre(next, "F", below)).toBe("DD");
    expect(getCentre(readStep("bigFirst", "turnFirst", 1), "F", right)).toBe(
      "DD"
    );
  });

  it("bigFirst/opposite: white goes away and comes back", () => {
    const start = readStep("bigFirst", "opposite");
    expect(countCentres(start, "D", "D")).toBe(4);
    expect(getCentre(start, "F", right)).toBe("UU");
    expect(getCentre(start, "U", left)).toBe("FF");
    const up = readStep("bigFirst", "opposite", 1);
    expect(countCentres(up, "D", "D")).toBe(2);
    expect(getCentre(up, "U", right)).toBe("UU");
    expect(getCentre(up, "B", right)).toBe("UU");
    const turned = readStep("bigFirst", "opposite", 2);
    expect(getCentre(turned, "U", left)).toBe("UU");
    expect(areFirstCentresDone(readStep("bigFirst", "opposite", 3))).toBe(true);
  });

  it("bigFirst/single: one yellow piece is missing", () => {
    const start = readStep("bigFirst", "single");
    expect(countCentres(start, "U", "U")).toBe(3);
    expect(countCentres(start, "F", "U")).toBe(1);
    expect(getCentre(start, "U", ([x, , z]) => x < 0 && z < 0)).toBe("F");
    expect(getCentre(start, "F", ([x, y]) => x > 0 && y < 0)).toBe("U");
    expect(areFirstCentresDone(readStep("bigFirst", "single", 3))).toBe(true);
  });

  it("bigSides: white is on the left, and r only spins yellow", () => {
    const held = readStep("bigSides", "hold", 1);
    expect(countCentres(held, "L", "D")).toBe(4);
    expect(countCentres(held, "R", "U")).toBe(4);
    for (const turn of ["r", "r2", "x"]) {
      const turned = turnColours(held, turn);
      expect(countCentres(turned, "L", "D")).toBe(4);
      expect(countCentres(turned, "R", "U")).toBe(4);
    }
    expect(countCentres(held, "U", SOLVED[CENTRES.L[0]])).toBe(2);
    const single = readStep("bigSides", "single");
    expect(
      [..."UFDB"].map((face) =>
        Math.max(...[..."LRFB"].map((c) => countCentres(single, face, c)))
      )
    ).toEqual([3, 3, 4, 4]);
  });

  it("bigEdges/halves: both green and orange halves are up", () => {
    const start = readStep("bigEdges", "halves");
    const [leftDown, leftUp] = getHalves(start, "LF");
    const [rightDown, rightUp] = getHalves(start, "RF");
    expect(sortLetters(leftUp)).toBe("RF");
    expect(sortLetters(rightUp)).toBe("RF");
    expect(sortLetters(leftDown)).toBe("LF");
    expect(sortLetters(rightDown)).toBe("LF");
    expect(areCentresDone(start)).toBe(true);
    expect(countPairs(start)).toBe(10);
  });

  it("bigEdges/pair: only the edges in front change", () => {
    // Any other pair stays a pair.
    const turned = turnColours(SOLVED, PAIR_EDGES);
    const apart = Object.keys(EDGES).filter((name) => !isPaired(turned, name));
    expect(apart.map(sortLetters).sort()).toEqual(["LF", "RF"]);
    expect(areCentresDone(turned)).toBe(true);
    expect(areCentresDone(readStep("bigEdges", "pair", 1))).toBe(false);
    expect(getStep("bigEdges", "pair").moves.join(" ")).toBe(PAIR_EDGES);
  });

  it("bigEdges/over: one half is up and the other is down", () => {
    const start = readStep("bigEdges", "over");
    expect(sortLetters(getHalves(start, "LF")[1])).toBe("RF");
    expect(sortLetters(getHalves(start, "RF")[0])).toBe("RF");
    const over = readStep("bigEdges", "over", 1);
    expect(sortLetters(getHalves(over, "RF")[1])).toBe("RF");
    // It turns over in its place.
    const turned = turnColours(SOLVED, TURN_EDGE_OVER);
    expect(getHalves(turned, "RF")).toEqual(["FR", "FR"]);
    expect(areEdgesDone(turned)).toBe(true);
  });

  it("bigFlip and bigSwap: the steps teach the algorithms", () => {
    expect(getStep("bigFlip", "moves").moves.join(" ")).toBe(FLIP_EDGE);
    expect(getStep("bigSwap", "moves").moves.join(" ")).toBe(SWAP_EDGES);
    expect(countStagesInView(viewAsThree(readStep("bigSwap", "look")))).toBe(4);
    expect(STAGES[4].id).toBe("yellowEdges");
  });
});
