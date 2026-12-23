import { describe, expect, it } from "vitest";
import {
  invertAlgorithm,
  makeCube,
  parseAlgorithm,
} from "../logic/moves3x3.js";
import { LAST_PIECES } from "./algorithms.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import { explanations } from "./en.js";
import { solveFast, solveSmoothly } from "./fastSolver.js";
import { findShortCross } from "./shortCross.js";
import {
  LESSONS,
  PACKS,
  SOLVED,
  STEPS,
  isGoalReached,
  makeCase,
  needsMiddle,
  solveFrom,
} from "./lessons.js";
import {
  FAST_STAGES,
  MIDDLE_EDGES,
  PLL_STAGES,
  STAGES,
  WHITE_CORNERS,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  getStage,
  getStagesOf,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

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
  crossEdge: (view, { pieces }) => expect(pieces).not.toHaveLength(0),
  turnBottom: (view) => {
    for (const name of WHITE_EDGES) expect(view[sortLetters(name)].D).toBe("D");
  },
  insertThere: (view, { piece, place }) => {
    const [side, face] = {
      frontLeft: ["L", "F"],
      backRight: ["R", "B"],
      backLeft: ["L", "B"],
    }[place];
    const centres = [...piece.replace("D", "")].map(
      (letter) => view[letter][letter]
    );
    expect(centres.sort()).toEqual([side, face].sort());
  },
  aBack: (view) => checkGoodCorner(view),
  aRight: (view) => checkGoodCorner(view),
  joinedFront: (view, { piece }) => checkPair(view, piece, "L", "UF"),
  joinedRight: (view, { piece }) => checkPair(view, piece, "B", "UR"),
  apartBack: (view, { piece }) => checkPair(view, piece, "R", "UB"),
  apartLeft: (view, { piece }) => checkPair(view, piece, "F", "UL"),
  fastDot: (view) => {
    for (const name of YELLOW_EDGES) expect(view[name].U).not.toBe("U");
  },
};

// In some position of the top, all its edges and one corner are right.
const checkGoodCorner = (view) => {
  const counts = ["", "U", "U'", "U2"].map((turn) => {
    const turned = turnStickers(view, turn);
    const isRight = (name) =>
      Object.entries(turned[sortLetters(name)]).every(
        ([letter, face]) => turned[letter][letter] === face
      );
    return [YELLOW_EDGES, YELLOW_CORNERS].map(
      (names) => names.filter(isRight).length
    );
  });
  expect(counts).toContainEqual([4, 1]);
};

// The corner shows white on this face, and the edge is in this place.
const checkPair = (view, piece, whiteFace, place) => {
  const edge = piece.replace("D", "");
  expect(view[piece].D).toBe(whiteFace);
  expect(sortLetters(Object.values(view[edge]))).toBe(sortLetters(place));
  expect([...edge].map((letter) => view[letter][letter]).sort()).toEqual([
    "F",
    "R",
  ]);
};

const checkEdge = (view, piece, side) => {
  const [front, top] = [...piece].sort(
    (a, b) => (view[piece][a] === "U") - (view[piece][b] === "U")
  );
  expect(view[piece][front]).toBe("F");
  expect(view[front][front]).toBe("F");
  expect(view[top][top]).toBe(side);
};

describe.each([
  ["solveLikeBeginner", solveLikeBeginner, STAGES],
  ["solveFast", solveFast, FAST_STAGES],
  ["solveSmoothly", solveSmoothly, PLL_STAGES],
])("%s", (_name, solve, stages) => {
  it("solves any cube, stage by stage, for the reasons that it gives", () => {
    for (let i = 0; i < NUM_CUBES; i++) {
      let algorithm = makeScramble();
      let stageIndex = 0;
      for (const { stage, note, moves } of solve(makeCube(algorithm))) {
        const index = stages.findIndex(({ id }) => id === stage);
        const cube = makeCube(algorithm);
        expect(index).toBeGreaterThanOrEqual(stageIndex);
        if (index > stageIndex) {
          expect(countStages(cube, stages)).toBeGreaterThanOrEqual(index);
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
    expect(solve(makeCube(""))).toEqual([]);
    expect(solve(makeCube("x y"))).toEqual([]);
  });

  it("stops after the last stage wanted", () => {
    const scramble = makeScramble();
    const lastStage = stages[1].id;
    const parts = solve(makeCube(scramble), lastStage);
    expect(parts.at(-1).stage).toBe(lastStage);
    const moves = parts.map((part) => part.moves).join(" ");
    const end = makeCube(`${scramble} ${moves}`);
    expect(countStages(end, stages)).toBeGreaterThan(1);
  });
});

describe("the short cross", () => {
  const turnSolved = (algorithm) => viewStickers(makeCube(algorithm));
  const scrambles = Array.from({ length: 60 }, () =>
    makeScramble().split(" ").slice(0, 25).join(" ")
  );

  it("takes about 6 moves, and never more than 8", () => {
    const lengths = scrambles.map(
      (scramble) => findShortCross(turnSolved(scramble)).length
    );
    const mean = lengths.reduce((sum, length) => sum + length) / lengths.length;
    expect(Math.round(mean)).toBe(6);
    expect(Math.max(...lengths)).toBeLessThanOrEqual(8);
  });

  it("puts each edge down, right next to the others", () => {
    for (const scramble of scrambles) {
      const down = [];
      let algorithm = scramble;
      for (const { note, moves } of solveFast(makeCube(scramble), "cross")) {
        algorithm += ` ${moves}`;
        down.push(...(note.pieces ?? []));
        const isRight = ["", "D", "D'", "D2"].some((turn) => {
          const view = turnSolved(`${algorithm} ${turn}`);
          return down.every((letter) => {
            const edge = view[sortLetters(`D${letter.replace("D", "")}`)];
            return Object.entries(edge).every(([key, face]) => key === face);
          });
        });
        expect(isRight).toBe(true);
      }
    }
  });
});

describe("the packs of Level 3", () => {
  // Every way to place the last pieces, as the shortest list of algorithms.
  const makeAllCases = () => {
    const start = viewStickers(makeCube(""));
    const cases = new Map([
      [JSON.stringify(start), { view: start, setup: "" }],
    ]);
    for (const { view, setup } of cases.values()) {
      for (const mixer of getStage("lastPieces").mixers) {
        const next = turnStickers(view, mixer);
        const key = JSON.stringify(next);
        if (cases.has(key)) continue;
        cases.set(key, { view: next, setup: `${setup} ${mixer}` });
      }
    }
    return [...cases.values()];
  };
  const allCases = makeAllCases();
  const TURNS_OF_THE_TOP = /^(U['2]?)?$/;

  const countInOneGo = (solve) =>
    allCases.filter(({ setup }) => {
      const parts = solve(makeCube(setup), "lastPieces").filter(
        ({ moves }) => !TURNS_OF_THE_TOP.test(moves)
      );
      return parts.length <= 1;
    }).length;

  it("finish more than half of all cubes in one go after two packs", () => {
    expect(allCases).toHaveLength(288);
    const [first, second] = Object.keys(PACKS).map((id) =>
      countInOneGo(LESSONS.find((lesson) => lesson.id === id).solve)
    );
    expect(first).toBeLessThan(288 / 2);
    expect(second).toBeGreaterThan(288 / 2);
  }, 60_000);

  it("only help with algorithms that were already taught", () => {
    const known = [];
    for (const [id, names] of Object.entries(PACKS)) {
      known.push(...names);
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      const used = new Set(
        allCases
          .flatMap(({ setup }) => solve(makeCube(setup), "lastPieces"))
          .map(({ note }) => note.id)
          .filter((noteId) => noteId in LAST_PIECES)
      );
      expect([...used].sort()).toEqual([...known].sort());
    }
    expect(known.sort()).toEqual(Object.keys(LAST_PIECES).sort());
  }, 60_000);
});

describe("the text about the corners", () => {
  it("knows a true shortcut for five rounds", () => {
    const five = Array(5).fill("R U R' U'").join(" ");
    expect(viewStickers(makeCube(five))).toEqual(
      viewStickers(makeCube("U R U' R'"))
    );
  });
});

describe("help in the middle of twisting the corners", () => {
  const TWIST = "R' D' R D";
  const rounds = (count) => Array(count).fill(TWIST).join(" ");
  // One corner needs two rounds, and the next one four.
  const solution = [rounds(2), "U", rounds(4), "U'"].join(" ").split(" ");
  const setup = invertAlgorithm(solution.join(" "));

  it.each(solution.map((_, index) => index))(
    "goes on after %i moves instead of starting again",
    (numMade) => {
      const start = [setup, ...solution.slice(0, numMade)].join(" ");
      const parts = solveLikeBeginner(makeCube(start));
      expect(parts.every(({ stage }) => stage === "twistCorners")).toBe(true);
      const moves = parts.map((part) => part.moves).join(" ");
      expect(moves.split(" ").length).toBeLessThanOrEqual(solution.length + 8);
      expect(countStages(makeCube(`${start} ${moves}`))).toBe(STAGES.length);
      parts.forEach(({ note }) =>
        expect(explanations[note.id](note)).toBeTruthy()
      );
    }
  );
});

describe("lessons with locked middle layers", () => {
  it("never need them", () => {
    const moves = STEPS.filter(({ lesson }) => !needsMiddle(lesson))
      .flatMap(({ moves = [], cases = [] }) => [...moves, ...cases])
      .join(" ");
    expect(moves).not.toMatch(/[MES]/);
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
      if (!needsMiddle(step.lesson)) expect(solution).not.toMatch(/[MES]/);
      const end = makeCube(`${setup} ${solution}`);
      expect(isGoalReached(step.goal, end)).toBe(true);
      if (step.goal === SOLVED) return;
      const stages = getStagesOf([step.goal]);
      const index = stages.findIndex(({ id }) => id === step.goal);
      expect(countStages(end, stages)).toBeGreaterThan(index);
    },
    30_000
  );
});
