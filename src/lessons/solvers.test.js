import { beforeAll, describe, expect, it } from "vitest";
import {
  invertAlgorithm,
  makeCube,
  parseAlgorithm,
} from "../logic/moves3x3.js";
import { LAST_PIECES } from "./algorithms.js";
import { solveLikeBeginner } from "./beginnerSolver.js";
import { explanations } from "./en.js";
import { solveFast, solveFully, solveSmoothly } from "./fastSolver.js";
import { findPartFocus } from "./focus.js";
import { findClearCross } from "./shortCross.js";
import {
  LESSONS,
  PACKS,
  SOLVED,
  STEPS,
  isGoalReached,
  getCubeSize,
  makeCase,
  needsMiddle,
  solveFrom,
} from "./lessons.js";
import { HOLDS, join } from "./solverTools.js";
import {
  FAST_STAGES,
  FULL_STAGES,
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
  getStickerFaces,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { findBestSide } from "./viewSide.js";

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
  ["solveFully", solveFully, FULL_STAGES],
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
  // Here, an edge that was down once left again.
  scrambles.push(
    "F' F2 U U B' F' L2 R2 B L2 L U' U U' U' D2 R R' R2 U D' R2 D' R B"
  );

  it("takes about 6 moves, and never more than 8", () => {
    const lengths = scrambles.map(
      (scramble) => findClearCross(turnSolved(scramble)).moves.length
    );
    const mean = lengths.reduce((sum, length) => sum + length) / lengths.length;
    // It is 5.8 for all cubes.
    expect(mean).toBeGreaterThan(5.2);
    expect(mean).toBeLessThan(6.4);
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
            // The whole cube may have been turned.
            return Object.entries(edge).every(
              ([key, face]) => view[key][key] === face
            );
          });
        });
        expect(isRight).toBe(true);
      }
    }
  });
});

describe("what can be seen of the solutions", () => {
  // Goes through the parts of a stage, with the side that the app shows.
  const findHidden = (solve, stageId, numCubes) => {
    let numParts = 0;
    let numHidden = 0;
    for (let i = 0; i < numCubes; i++) {
      let cube = makeCube(makeScramble());
      let seen = "R";
      for (const part of solve(cube, stageId)) {
        const endCube = parseAlgorithm(part.moves).reduce(
          (turned, move) => move.makeMove(turned),
          cube
        );
        if (part.stage === stageId && /[UDLRFBrfl]/.test(part.moves)) {
          const ids = findPartFocus(part, cube, endCube);
          const side = findBestSide({ ...part, ids, cube, endCube });
          if (side) seen = /left/i.test(side) ? "L" : "R";
          const isHidden = endCube
            .filter(({ id }) => ids.includes(id))
            .map((piece) => Object.values(getStickerFaces(piece)))
            .some((faces) => !faces.some((face) => `UF${seen}`.includes(face)));
          numParts++;
          if (isHidden) numHidden++;
        }
        cube = endCube;
      }
    }
    return numHidden / numParts;
  };

  it("never puts an edge of the first cross at the back", () => {
    expect(findHidden(solveLikeBeginner, "cross", 40)).toBe(0);
  });

  it("never puts a pair where nobody can see it", () => {
    expect(findHidden(solveFast, "pairs", 20)).toBe(0);
    expect(findHidden(solveSmoothly, "pairs", 20)).toBe(0);
  });

  it("rarely does so with the short cross, which has no turns to waste", () => {
    expect(findHidden(solveFast, "cross", 60)).toBeLessThan(0.3);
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
      for (const algorithm of getStage("lastPieces").mixers) {
        // Some algorithms turn the whole cube, so hold it as before.
        const hold = HOLDS.find(
          (turn) => turnStickers(view, join(algorithm, turn)).F.F === view.F.F
        );
        const mixer = join(algorithm, hold);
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

  // For each pack, the algorithms that its solver uses for every case.
  const usedIds = {};
  beforeAll(() => {
    for (const id of Object.keys(PACKS)) {
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      usedIds[id] = allCases.map(({ setup }) =>
        solve(makeCube(setup), "lastPieces")
          .filter(({ moves }) => !TURNS_OF_THE_TOP.test(moves))
          .map(({ note }) => note.id)
      );
    }
  }, 120_000);

  // "More than half" after two packs, "three out of four" after three, "seven
  // out of eight" after four, and then all of them.
  it("finish more and more cubes in one go", () => {
    expect(allCases).toHaveLength(288);
    const counts = Object.values(usedIds).map(
      (cases) => cases.filter((ids) => ids.length <= 1).length
    );
    expect(counts).toEqual([116, 156, (288 * 3) / 4, (288 * 7) / 8, 288]);
  });

  // The stickers on top of each side, from left to right.
  const getRows = (view) =>
    [
      ["F", "L", "R"],
      ["R", "F", "B"],
      ["B", "R", "L"],
      ["L", "B", "F"],
    ].map(([side, left, right]) =>
      [[left], [], [right]].map((others) => {
        const place = sortLetters(["U", side, ...others]);
        const piece = Object.values(view).find(
          (faces) => sortLetters(Object.values(faces)) === place
        );
        return Object.keys(piece).find((letter) => piece[letter] === side);
      })
    );

  // What the lessons tell the learner to look for.
  const recognise = (view) => {
    const rows = getRows(view);
    const isPairLeft = rows.map(([a, b, c]) => a === b && b !== c);
    const isPairRight = rows.map(([a, b, c]) => a !== b && b === c);
    if (rows.some(([a, b, c]) => a === b && b === c)) return "finishedSide";
    const numPairs = [...isPairLeft, ...isPairRight].filter(Boolean).length;
    const corners = rows.flatMap(([a, , c], side) => (a === c ? [side] : []));
    const hasGoodCorner = rows.some(
      (_, side) => isPairLeft[side] && isPairRight[(side + 3) % 4]
    );
    if (corners.length === 1) {
      const touchesRight = isPairLeft[(corners[0] + 1) % 4];
      const touchesLeft = isPairRight[(corners[0] + 3) % 4];
      if (hasGoodCorner) return "a";
      if (touchesLeft && touchesRight) return "t";
      if (touchesLeft && numPairs === 1) return "rRight";
      if (touchesRight && numPairs === 1) return "rLeft";
      const front = (corners[0] + 1) % 4;
      const right = (corners[0] + 2) % 4;
      const back = (corners[0] + 3) % 4;
      if (isPairRight[front]) return "gFront";
      if (isPairRight[right]) return "gRightBack";
      if (isPairLeft[right]) return "gRightFront";
      if (isPairLeft[back]) return "gBack";
    }
    if (isPairRight.every(Boolean)) return "nRight";
    if (isPairLeft.every(Boolean)) return "nLeft";
    if (corners.length === 0 && hasGoodCorner) return "v";
    if (corners.length === 0 && numPairs === 2) return "y";
    if (corners.length === 0 && numPairs === 0) return "e";
    return "other";
  };

  it("can be told apart the way that the lessons say", () => {
    const NAMES = {
      aBack: "a",
      aRight: "a",
      jRight: "finishedSide",
      jLeft: "finishedSide",
      f: "finishedSide",
    };
    const seen = {};
    allCases.forEach(({ view }, index) => {
      const ids = Object.values(usedIds).at(-1)[index];
      const name = recognise(view);
      seen[name] = (seen[name] ?? 0) + 1;
      const [id] = ids;
      if (id in LAST_PIECES) expect(name).toBe(NAMES[id] ?? id);
      if (name in LAST_PIECES) expect(id).toBe(name);
      if (name === "a") expect(NAMES[id]).toBe("a");
      if (name === "t") expect(ids).toEqual(["sameCorners"]);
    });
    expect(seen).toMatchObject({ a: 32, t: 16, rRight: 16, rLeft: 16 });
    expect(seen).toMatchObject({ v: 16, y: 16, e: 8 });
    expect(seen).toMatchObject({ gFront: 16, gRightBack: 16, nRight: 4 });
    expect(seen).toMatchObject({ gBack: 16, gRightFront: 16, nLeft: 4 });
  });

  it("only help with algorithms that were already taught", () => {
    const known = [];
    for (const [id, names] of Object.entries(PACKS)) {
      known.push(...names);
      const used = new Set(
        usedIds[id].flat().filter((usedId) => usedId in LAST_PIECES)
      );
      expect([...used].sort()).toEqual([...known].sort());
    }
    expect(known.sort()).toEqual(Object.keys(LAST_PIECES).sort());
  });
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

describe("twisting the corners from another side", () => {
  const WAYS = ["R' D' R D", "R' D R D'", "F D F' D'", "F D' F' D"];
  // The corner that the learner sees in front can be at any place.
  const turnNames = (moves, count) =>
    moves.replace(
      /[FRBL]/g,
      (face) => "FRBL"[("FRBL".indexOf(face) + count) % 4]
    );
  const ways = [0, 1, 2, 3].flatMap((count) =>
    WAYS.map((way) => turnNames(way, count))
  );

  it.each(ways)("goes on with %s", (way) => {
    const rounds = (count) => Array(count).fill(way).join(" ");
    const solution = `${rounds(2)} U ${rounds(4)} U'`;
    const setup = invertAlgorithm(solution);
    const moves = solution.split(" ");
    for (let numMade = 1; numMade < moves.length; numMade++) {
      const start = `${setup} ${moves.slice(0, numMade).join(" ")}`;
      const parts = solveLikeBeginner(makeCube(start));
      expect(parts.every(({ stage }) => stage === "twistCorners")).toBe(true);
      const rest = parts.map((part) => part.moves).join(" ");
      expect(rest.split(" ").length).toBeLessThanOrEqual(moves.length + 8);
      expect(countStages(makeCube(`${start} ${rest}`))).toBe(STAGES.length);
    }
  });

  it("only has one move left for the corner that is already right", () => {
    const setup = invertAlgorithm(
      "B' D B D' B' D B D' U B' D B D' B' D B D' B' D B D' B' D B D' U'"
    );
    const parts = solveLikeBeginner(makeCube(`${setup} B' D B D' B' D B`));
    expect(parts[0]).toMatchObject({
      note: { id: "finishTwist", moves: "B' D B D'" },
      moves: "D'",
    });
    expect(parts[1].note).toEqual({ id: "twistSameWay", moves: "B' D B D'" });
  });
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
  // The big cubes have their own tests.
  it.each(
    STEPS.filter(
      ({ mixedStage, lesson }) => mixedStage && getCubeSize(lesson) < 4
    ).map((step) => [step.lesson.id, step])
  )(
    "finishes the practice of %s from where the user is",
    (_id, step) => {
      // Now and then these turns reach the goal by luck, with nothing to solve.
      let start;
      do {
        start = makeCase(step);
      } while (isGoalReached(step.goal, makeCube(`${start.setup} R y U`)));
      const { setup, solution, parts } = solveFrom(step, start, [
        "R",
        "y",
        "U",
      ]);
      expect(setup).toBe(`${start.setup} R y U`);
      expect(parts.length).toBeGreaterThan(0);
      // The guide next to the cube shows them.
      expect(getStagesOf(parts.map(({ stage }) => stage))).toBeDefined();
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
