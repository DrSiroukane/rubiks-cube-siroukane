import { describe, expect, it } from "vitest";
import { invertAlgorithm, isMiniSolved, makeCube } from "../logic/moves3x3.js";
import { MINI_ENDS, MINI_TOP } from "./algorithms.js";
import { explanations } from "./en.js";
import {
  LESSONS,
  STEPS,
  PUZZLES,
  getPuzzle,
  getPuzzleSteps,
  makeCase,
  solveFrom,
} from "./lessons.js";
import { solveMiniShortest } from "./miniShortest.js";
import { solveMini, solveMiniFast } from "./miniSolver.js";
import {
  FAST_MINI_STAGES,
  MINI_STAGES,
  WHITE_CORNERS,
  YELLOW_CORNERS,
  countStages,
  placeCentres,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = (length = 20) =>
  Array.from(
    { length },
    () => pickRandom([..."UDLRFB"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const joinMoves = (parts) => parts.map(({ moves }) => moves).join(" ");

const countMoves = (algorithm) => algorithm.split(" ").filter(Boolean).length;

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

const viewCorners = (setup) =>
  placeCentres(viewStickers(makeCube(setup)), WHITE_CORNERS[0]);

// The cube when the first groups of moves of a step have been made.
const viewStep = (lessonId, stepId, numGroups = 0) => {
  const step = getStep(lessonId, stepId);
  const { setup } = makeCase(step);
  return viewCorners(
    `${setup} ${(step.moves ?? []).slice(0, numGroups).join(" ")}`
  );
};

// Where yellow faces at each place on top, like { URF: "U", ... }.
const findYellow = (view) =>
  Object.fromEntries(
    YELLOW_CORNERS.map(sortLetters).map((name) => [
      sortLetters(Object.values(view[name])),
      view[name].U,
    ])
  );

const listColour = (view, letter) =>
  Object.values(view)
    .filter((stickers) => Object.keys(stickers).length === 3)
    .filter((stickers) => letter in stickers)
    .map((stickers) => stickers[letter])
    .sort()
    .join("");

// The colours that each side of a layer shows, like { F: "FB", ... }.
const getSides = (view, layer) =>
  Object.fromEntries(
    [..."FRBL"].map((side) => [
      side,
      sortLetters(
        Object.values(view)
          .filter((stickers) => Object.keys(stickers).length === 3)
          .filter((stickers) => Object.values(stickers).includes(layer))
          .flatMap((stickers) =>
            Object.keys(stickers).filter((letter) => stickers[letter] === side)
          )
      ),
    ])
  );

const getPairs = (view, layer) =>
  Object.entries(getSides(view, layer))
    .filter(([, [first, second]]) => first === second)
    .map(([side]) => side)
    .join("");

const getPlaced = (view) =>
  YELLOW_CORNERS.map(sortLetters)
    .map((name) => [
      sortLetters([...name].map((letter) => view[letter][letter])),
      sortLetters(Object.values(view[name])),
    ])
    .filter(([place, faces]) => place === faces)
    .map(([place]) => place);

// How many corners are in place for each way to turn the top.
const countPlacedByTurn = (view) =>
  ["", "U", "U2", "U'"].map(
    (turn) => getPlaced(turnStickers(view, turn)).length
  );

describe("2x2 stages", () => {
  it("do not depend on how the cube is held or on the hidden pieces", () => {
    for (const setup of ["", "R L'", "U' D x", "F B' y2", "R L' U D' F2 B2"]) {
      expect(countStages(makeCube(setup), MINI_STAGES)).toBe(3);
      expect(countStages(makeCube(setup), FAST_MINI_STAGES)).toBe(3);
      expect(isMiniSolved(makeCube(setup))).toBe(true);
    }
    expect(countStages(makeCube("U"), MINI_STAGES)).toBe(1);
    expect(countStages(makeCube("U"), FAST_MINI_STAGES)).toBe(2);
    expect(isMiniSolved(makeCube("U"))).toBe(false);
    expect(isMiniSolved(makeCube("R"))).toBe(false);
  });

  it("have their own part of the steps", () => {
    const steps = getPuzzleSteps(2);
    const others = PUZZLES.filter((size) => size !== 2).flatMap(getPuzzleSteps);
    expect(steps.length + others.length).toBe(STEPS.length);
    expect(new Set(steps.map(({ lesson }) => lesson.id)).size).toBe(9);
    expect(LESSONS.filter((lesson) => getPuzzle(lesson) === 2)).toHaveLength(9);
  });
});

describe("2x2 solvers", () => {
  const SOLVERS = [
    ["beginner", solveMini, MINI_STAGES, 150],
    ["fast", solveMiniFast, FAST_MINI_STAGES, 50],
  ];

  it.each(SOLVERS)(
    "%s: solve any cube",
    (_name, solve, stages, maxMoves) => {
      let total = 0;
      for (let i = 0; i < 60; i++) {
        const scramble = makeScramble();
        const parts = solve(makeCube(scramble));
        const moves = joinMoves(parts);
        expect(isMiniSolved(makeCube(`${scramble} ${moves}`)), scramble).toBe(
          true
        );
        expect(countMoves(moves), scramble).toBeLessThan(maxMoves);
        total += countMoves(moves);
        for (const { stage, note, moves } of parts) {
          expect(moves).not.toBe("");
          expect(stages.map(({ id }) => id)).toContain(stage);
          expect(explanations[note.id](note)).not.toMatch(/undefined/);
        }
      }
      // The lessons say about 85 and about 25.
      const average = total / 60;
      expect(average).toBeGreaterThan(maxMoves === 50 ? 20 : 70);
      expect(average).toBeLessThan(maxMoves === 50 ? 32 : 100);
    },
    30_000
  );

  it.each(SOLVERS)(
    "%s: stops at the stage",
    (_name, solve, stages) => {
      for (const [index, { id }] of stages.entries()) {
        for (let i = 0; i < 10; i++) {
          const scramble = makeScramble();
          const moves = joinMoves(solve(makeCube(scramble), id));
          expect(
            countStages(makeCube(`${scramble} ${moves}`), stages)
          ).toBeGreaterThan(index);
        }
      }
    },
    30_000
  );

  it("goes on in the middle of twisting the corners", () => {
    const { cases } = getStep("miniTwist", "practice");
    for (const algorithm of cases) {
      const moves = algorithm.split(" ");
      for (let numMade = 1; numMade < moves.length; numMade++) {
        // The hidden pieces do not say how the cube is held.
        const setup = `R L' x' ${invertAlgorithm(algorithm)}`;
        const made = `${setup} ${moves.slice(0, numMade).join(" ")}`;
        const parts = solveMini(makeCube(made));
        expect(isMiniSolved(makeCube(`${made} ${joinMoves(parts)}`))).toBe(
          true
        );
        expect(parts.every(({ stage }) => stage === "miniTwist")).toBe(true);
      }
    }
  }, 30_000);

  it("goes on when the corners are twisted from another side", () => {
    for (const way of ["B' D B D'", "L' D' L D", "R D' R' D", "F D F' D'"]) {
      const twice = `${way} ${way}`;
      const algorithm = `${twice} U ${twice} ${twice} U'`;
      const moves = algorithm.split(" ");
      for (let numMade = 1; numMade < moves.length; numMade++) {
        const made = `${invertAlgorithm(algorithm)} ${moves.slice(0, numMade).join(" ")}`;
        const parts = solveMini(makeCube(made));
        expect(isMiniSolved(makeCube(`${made} ${joinMoves(parts)}`))).toBe(
          true
        );
        expect(parts.every(({ stage }) => stage === "miniTwist")).toBe(true);
      }
    }
  }, 30_000);

  it("says the right thing about each white sticker", () => {
    const seen = new Set();
    for (let i = 0; i < 80; i++) {
      const scramble = makeScramble();
      const parts = solveMiniFast(makeCube(scramble), "miniFace");
      let view = viewStickers(makeCube(scramble));
      for (const { note, moves } of parts) {
        const whites = WHITE_CORNERS.map((name) => view[sortLetters(name)]);
        if (note.id === "miniTakeOut") {
          expect(
            whites.some(
              (faces) => faces.D !== "D" && Object.values(faces).includes("D")
            )
          ).toBe(true);
        }
        if (note.id === "miniWhiteUp") {
          expect(whites.some(({ D }) => D === "U")).toBe(true);
        }
        view = turnStickers(view, moves);
        if (note.id === "miniMoreWhite") {
          expect(
            WHITE_CORNERS.filter((name) => view[sortLetters(name)].D === "D")
          ).toHaveLength(note.count);
        }
        seen.add(note.id);
      }
    }
    expect([...seen].sort()).toEqual([
      "miniFirst",
      "miniMoreWhite",
      "miniTakeOut",
      "miniWhiteUp",
    ]);
  }, 30_000);

  it("find the shortest way", () => {
    expect(solveMiniShortest(makeCube(""))).toBe("");
    expect(solveMiniShortest(makeCube("R L'"))).toBe("");
    expect(countMoves(solveMiniShortest(makeCube("R U'")))).toBe(2);
    expect(countMoves(solveMiniShortest(makeCube("L2 D B")))).toBe(3);
    for (let i = 0; i < 25; i++) {
      const scramble = makeScramble();
      const moves = solveMiniShortest(makeCube(scramble));
      expect(isMiniSolved(makeCube(`${scramble} ${moves}`))).toBe(true);
      expect(countMoves(moves)).toBeLessThanOrEqual(11);
    }
  }, 30_000);

  it("helps from where the learner is", () => {
    for (const step of getPuzzleSteps(2).filter((step) => step.mixedStage)) {
      const { solution, setup } = solveFrom(step, makeCase(step), ["R", "U"]);
      const stages = [MINI_STAGES, FAST_MINI_STAGES].find((stages) =>
        stages.some(({ id }) => id === step.goal)
      );
      expect(
        countStages(makeCube(`${setup} ${solution}`), stages)
      ).toBeGreaterThan(stages.findIndex(({ id }) => id === step.goal));
    }
  });
});

describe("what the 2x2 lessons say", () => {
  it("miniMeet/halves: the halves do the same", () => {
    expect(isMiniSolved(makeCube("R L'"))).toBe(true);
    expect(isMiniSolved(makeCube("R"))).toBe(false);
  });

  it("miniLayer: the missing corner and its neighbours", () => {
    const view = viewStep("miniLayer", "neighbour");
    // The hidden centres tell where the neighbours are.
    const held = placeCentres(view, "DLB");
    expect(held[sortLetters("DLF")]).toEqual({ D: "D", L: "L", F: "F" });
    expect(held[sortLetters("DRB")]).toEqual({ D: "D", R: "R", B: "B" });
    expect(sortLetters(Object.values(held[sortLetters("DRF")]))).toBe("URF");
    for (const [id, face] of [
      ["once", "R"],
      ["threeTimes", "U"],
      ["fiveTimes", "F"],
    ]) {
      expect(viewStep("miniLayer", id)[sortLetters("DRF")].D).toBe(face);
    }
  });

  // Centres that fit the white layer.
  const viewLayer = (stepId, numGroups) => {
    const view = viewStep("miniPlaces", stepId, numGroups);
    expect(view.D.D).toBe("D");
    return view;
  };

  it("miniPlaces/one: two corners in place, then only one", () => {
    expect(getPlaced(viewLayer("one"))).toHaveLength(2);
    expect(getPlaced(viewLayer("one", 1))).toEqual(["URF"]);
    expect(getPlaced(viewLayer("one", 2))).toHaveLength(4);
  });

  it("miniPlaces/none: two or none, but never one", () => {
    expect(countPlacedByTurn(viewLayer("none")).sort()).toEqual([0, 0, 2, 2]);
    expect(getPlaced(viewLayer("none", 1))).toEqual(["ULF"]);
    expect(getPlaced(viewLayer("none", 2))).toEqual(["URF"]);
  });

  it("miniPlaces/practice: there is always a turn with only one", () => {
    for (const algorithm of getStep("miniPlaces", "practice").cases) {
      const view = viewCorners(invertAlgorithm(algorithm));
      expect(countPlacedByTurn(view)).toContain(1);
    }
  });

  it("miniTwist/two: yellow faces right, and then it faces you", () => {
    expect(findYellow(viewStep("miniTwist", "two")).URF).toBe("R");
    // The next corner, when the first one is brought to the front.
    const next = turnStickers(viewStep("miniTwist", "two"), "U");
    expect(findYellow(next).URF).toBe("F");
  });

  it("miniFace: where the white stickers are", () => {
    expect(listColour(viewStep("miniFace", "sides"), "D")).toBe("DDDD");
    expect(
      getPairs(viewStep("miniFace", "sides"), "D") +
        getPairs(viewStep("miniFace", "sides"), "U")
    ).toBe("FRBL");
    expect(listColour(viewStep("miniFace", "together"), "D")).toBe("DDUU");
    const front = viewStickers(makeCube("R"));
    expect(front[sortLetters("DRF")].D).toBe("F");
    expect(front[sortLetters("DRB")].D).toBe("F");
    expect(viewStickers(makeCube("R U' R'"))[sortLetters("DRF")].D).toBe("R");
    expect(viewStickers(makeCube("F' U F"))[sortLetters("DRF")].D).toBe("F");
    const stuck = viewStickers(
      makeCube(makeCase(getStep("miniFace", "stuck")).setup)
    );
    expect(sortLetters(Object.values(stuck[sortLetters("DRF")]))).toBe("DRF");
    expect("RF").toContain(stuck[sortLetters("DRF")].D);
  });

  it.each([
    ["sune", { ULF: "U", URF: "F" }, 1],
    ["antisune", { URB: "U", URF: "R" }, 1],
    ["headlights", { ULF: "L", ULB: "L", URF: "U", URB: "U" }, 2],
    ["oneSide", { ULF: "L", ULB: "L", URF: "F", URB: "B" }, 0],
    ["tShape", { ULF: "F", ULB: "B", URF: "U", URB: "U" }, 2],
    ["bowTie", { ULF: "U", ULB: "L", URF: "F", URB: "U" }, 2],
    ["twoSides", { ULF: "F", ULB: "B", URF: "F", URB: "B" }, 0],
  ])("miniTop/%s: where yellow is", (id, expected, numUp) => {
    const yellow = findYellow(viewStep("miniTop", id));
    expect(yellow).toMatchObject(expected);
    expect(Object.values(yellow).filter((face) => face === "U")).toHaveLength(
      numUp
    );
    expect(getStep("miniTop", id).moves.join(" ")).toBe(MINI_TOP[id]);
  });

  it.each([
    ["noPairs", "", ""],
    ["pairAbove", "F", ""],
    ["twoPairs", "F", "F"],
    ["onePair", "L", "FRBL"],
    ["noPair", "", "FRBL"],
  ])("miniEnds/%s: where the pairs are", (id, above, below) => {
    const view = viewStickers(makeCube(invertAlgorithm(MINI_ENDS[id])));
    expect(getPairs(view, "U")).toBe(above);
    expect(getPairs(view, "D")).toBe(below);
    expect(getStep("miniEnds", id).moves.join(" ")).toBe(MINI_ENDS[id]);
    // Without a pair, every side shows two opposite colours.
    for (const layer of "UD") {
      if (getPairs(view, layer) !== "") continue;
      for (const colours of Object.values(getSides(view, layer))) {
        expect(["RL", "LR", "FB", "BF"]).toContain(colours);
      }
    }
  });
});
