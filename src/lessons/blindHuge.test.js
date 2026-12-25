import { describe, expect, it } from "vitest";
import {
  BIG_CORNER_REPAIR,
  BIG_HALF_REPAIR,
  CORNER_SWAP,
  M2_REPAIR,
} from "./algorithms.js";
import { huge } from "./bigCube.js";
import {
  getMovesOfWholeBig,
  solveBlindEdgeCentres,
  solveBlindHugeWhole,
} from "./blindBigSolver.js";
import {
  ALL_LETTERS,
  LETTER_SETS,
  describePart,
  findLettersOfPiece,
  getKindsOfWhole,
  writeOnCentres,
} from "./blindLetters.js";
import {
  BLIND_WAYS,
  getLetterMoves,
  getMovesOfLetters,
  isOdd,
} from "./blindSolver.js";
import { STEPS, getPuzzle, isExtra, makeCase, solveFrom } from "./lessons.js";
import { isStageReached } from "./stages.js";

const { PLACES, invertAlgorithm, makeCube, readColours, turnColours } = huge;
const SOLVED = readColours(makeCube(""));
const GOAL = "blindHugeWhole";
const KINDS = getKindsOfWhole("huge");

// Every sticker is another one, so that nothing can hide behind a colour.
const OWN = PLACES.map(({ index }) => String.fromCharCode(200 + index)).join(
  ""
);

const findStep = (key) => STEPS.find((step) => step.key === key);
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const findChangedKinds = (colours, others) => [
  ...new Set(
    PLACES.filter(({ index }) => colours[index] !== others[index]).map(
      ({ kind }) => kind
    )
  ),
];

const isSolvedBy = (setup, moves) =>
  turnColours(turnColours(SOLVED, setup), moves) === SOLVED;

const solve = (setup, made = [], solveCube = solveBlindHugeWhole) =>
  solveCube(
    makeCube(`${setup} ${made.join(" ")}`),
    undefined,
    undefined,
    makeCube(setup),
    made
  );

const getLettersOf = (kind) =>
  ALL_LETTERS.filter((letter) => !LETTER_SETS[kind].isOfStart(letter));

describe("the pieces of a 5x5", () => {
  it("have the letters of their places", () => {
    const parts = makeCube("").map((piece) => ({
      piece,
      part: describePart(piece),
    }));
    const count = (kind) =>
      parts.filter(({ part }) => part?.kind === kind).length;
    expect(count("centres")).toBe(24);
    expect(count("edgeCentres")).toBe(24);
    expect(count("halves")).toBe(24);
    expect(count("middleEdges")).toBe(12);
    // The corners and the fixed centres.
    expect(parts.filter(({ part }) => !part)).toHaveLength(14);

    for (const kind of ["edgeCentres", "middleEdges"]) {
      const letters = parts
        .filter(({ part }) => part?.kind === kind)
        .flatMap(({ piece }) => Object.values(findLettersOfPiece(kind, piece)));
      expect(letters.sort()).toEqual(ALL_LETTERS);
    }
  });

  it("goes round a side like a clock", () => {
    const places = Object.fromEntries(
      makeCube("").flatMap((piece) => {
        const { kind, at, side } = describePart(piece) ?? {};
        return kind === "edgeCentres" && side === "F"
          ? [[at, [piece.x, piece.y]]]
          : [];
      })
    );
    expect(places).toEqual({ I: [0, 1], J: [1, 0], K: [0, -1], L: [-1, 0] });
  });

  it("writes the letters of the places on mixed centres", () => {
    const cube = makeCube("2U M' 2F2");
    const letters = writeOnCentres(
      "edgeCentres",
      { A: "A", J: "J" },
      cube,
      makeCube("")
    );
    expect(Object.values(letters).sort()).toEqual(["A", "J"]);
  });
});

describe("one letter on a 5x5", () => {
  const cases = Object.values(KINDS).flatMap((kind) =>
    getLettersOf(kind).map((letter) => [kind, letter])
  );

  it.each(cases)("%s: %s only moves its own kind of piece", (kind, letter) => {
    const { swap } = BLIND_WAYS[kind];
    // While the middle layer is turned over, the edge centres only look right again.
    const start = kind === "middleEdges" ? SOLVED : OWN;
    for (const numBefore of [0, 1]) {
      const before = numBefore ? turnColours(start, swap) : start;
      const colours = turnColours(
        before,
        getLetterMoves(letter, kind, numBefore)
      );
      const expected = turnColours(before, swap);
      const changed = findChangedKinds(colours, expected);
      expect(changed.filter((other) => other !== kind)).toEqual([]);
    }
  });

  it.each(Object.values(KINDS))("%s: any letters get solved", (kind) => {
    const { readLetters, findLetters } = LETTER_SETS[kind];
    for (let i = 0; i < 20; i++) {
      const count = 2 * Math.ceil(Math.random() * 4);
      const letters = Array.from({ length: count }, () =>
        pickRandom(getLettersOf(kind))
      );
      const setup = invertAlgorithm(getMovesOfLetters(letters, kind));
      const found = findLetters(readLetters(makeCube(setup)));
      // Another choice between equal pieces can have an odd number.
      const moves = getMovesOfLetters(found, kind);
      const colours = turnColours(turnColours(SOLVED, setup), moves);
      if (!isOdd(found) || BLIND_WAYS[kind].last) expect(colours).toBe(SOLVED);
    }
  });
});

describe("the repairs of a 5x5", () => {
  it("are those that the learner knows", () => {
    const afterHalves = turnColours(OWN, BIG_HALF_REPAIR.replace("2R2 ", ""));
    const isWing = ({ kind }) => kind === "halves";
    expect(
      findChangedKinds(
        turnColours(SOLVED, BIG_HALF_REPAIR.replace("2R2 ", "")),
        SOLVED
      )
    ).toEqual(["halves"]);
    expect(
      PLACES.filter(isWing).filter(
        ({ index }) => afterHalves[index] !== OWN[index]
      )
    ).toHaveLength(4);

    // An odd number of middle edges and of corners.
    const moves = ["M2", M2_REPAIR, CORNER_SWAP, BIG_CORNER_REPAIR];
    expect(
      findChangedKinds(turnColours(SOLVED, moves.join(" ")), SOLVED).sort()
    ).toEqual(["corners", "middleEdges"]);
  });

  it("has a corner repair that is the same in both directions", () => {
    expect(BIG_CORNER_REPAIR).toContain("2R2 F2 U2 2R2 U2 F2 2R2");
    const colours = turnColours(SOLVED, BIG_CORNER_REPAIR);
    expect(findChangedKinds(colours, SOLVED)).toEqual(["halves"]);
  });
});

describe("solving a whole 5x5", () => {
  it("works from any cube, with its letters and without them", () => {
    for (const key of ["blindHugeWhole/full", "blindHugeWhole/odd"]) {
      for (let i = 0; i < 4; i++) {
        const { setup, letters } = makeCase(findStep(key));
        for (const written of [letters, undefined]) {
          const parts = solveBlindHugeWhole(makeCube(setup), GOAL, written);
          expect(isSolvedBy(setup, getMoves(parts))).toBe(true);
        }
        for (const [name, kind] of Object.entries(KINDS)) {
          const { checkLetters, readLetters } = LETTER_SETS[kind];
          const state = readLetters(makeCube(setup));
          expect(checkLetters(state, letters[name]).isDone).toBe(true);
        }
        const moves = getMovesOfWholeBig(letters, "huge");
        const cube = makeCube(`${setup} ${moves}`);
        expect(isStageReached(GOAL, cube)).toBe(true);
      }
    }
  });

  it("goes on from anywhere on the way", () => {
    for (const key of ["blindHugePlan/practice", "blindHugeWhole/turns"]) {
      const { setup } = makeCase(findStep(key));
      const moves = getMoves(solve(setup)).split(" ");
      for (let made = 0; made <= moves.length; made += 5) {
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
    for (const key of ["blindHugePlan/practice", "blindHugeWhole/turns"]) {
      for (let i = 0; i < 4; i++) {
        const { setup } = makeCase(findStep(key));
        const moves = getMoves(solve(setup)).split(" ");
        expect(solve(setup, moves), setup).toEqual([]);
        expect(getMoves(solve(setup, moves.slice(0, -1)))).toBe(moves.at(-1));
      }
    }
  });

  it("goes back first after a wrong turn", () => {
    const { setup } = makeCase(findStep("blindHugeWhole/turns"));
    const moves = getMoves(solve(setup)).split(" ");
    for (let i = 0; i < 6; i++) {
      const right = moves.slice(0, Math.floor(Math.random() * moves.length));
      const made = [...right, pickRandom(["L", "B'", "E"]), "2L'"];
      const parts = solve(setup, made);
      expect(parts[0].note.id).toBe("goBack");
      const all = `${made.join(" ")} ${getMoves(parts)}`;
      expect(isSolvedBy(setup, all)).toBe(true);
    }
  });

  it("follows another choice for the edge centres", () => {
    // Red is missing at E and at G.
    const setup = invertAlgorithm(
      getMovesOfLetters([..."EJGS"], "edgeCentres")
    );
    const other = getLetterMoves("G", "edgeCentres").split(" ");
    const [part, ...rest] = solve(setup, other, solveBlindEdgeCentres);
    expect(part.note.letter).toBe("S");
    const moves = [...other, getMoves([part, ...rest])].join(" ");
    expect(isSolvedBy(setup, moves)).toBe(true);
  });
});

describe("the lessons about a 5x5", () => {
  const steps = STEPS.filter(({ lesson }) => [24, 25].includes(lesson.level));

  it("are a section of their own", () => {
    expect(steps).toHaveLength(41);
    for (const { lesson } of steps) {
      expect(getPuzzle(lesson)).toBe("blind5");
      expect(isExtra(lesson)).toBe(false);
    }
  });

  it("solve the cube of each exercise", () => {
    for (const step of steps.filter(({ goal, count }) => goal || count)) {
      for (let i = 0; i < 3; i++) {
        const currentCase = makeCase(step);
        const goal = step.goal ?? GOAL;
        const { solution } = solveFrom({ ...step, goal }, currentCase, []);
        expect(isSolvedBy(currentCase.setup, solution)).toBe(true);
      }
    }
  });

  it("have cubes with as many letters as they say", () => {
    for (const step of steps.filter(({ count }) => count)) {
      const { letters } = makeCase(step);
      const counts = step.count.centres
        ? Object.fromEntries(
            Object.entries(letters).map(([name, list]) => [name, list.length])
          )
        : letters.length;
      expect(counts).toEqual(step.count);
    }
  });

  it("follow the letters that the text names", () => {
    const { readLetters, findLetters } = LETTER_SETS.edgeCentres;
    const { setup } = findStep("blindEdgeCentreFollow/chain");
    const state = readLetters(makeCube(setup));
    expect(findLetters(state).join("")).toBe("EJOS");
    // Red, green, orange, blue, yellow.
    expect([..."AEJOS"].map((letter) => state[letter]).join("")).toBe("LFRBU");
  });

  it("need about 76 letters for any cube", () => {
    const cases = Array.from({ length: 150 }, () =>
      makeCase(findStep("blindHugeWhole/full"))
    );
    const getMean = (name) =>
      cases.reduce((sum, { letters }) => sum + letters[name].length, 0) /
      cases.length;
    expect(Math.abs(getMean("centres") - 18)).toBeLessThan(1.5);
    expect(Math.abs(getMean("edgeCentres") - 18)).toBeLessThan(1.5);
    expect(Math.abs(getMean("halves") - 21)).toBeLessThan(1.5);
    expect(Math.abs(getMean("edges") - 11)).toBeLessThan(1);
    expect(Math.abs(getMean("corners") - 7.5)).toBeLessThan(1);
  });
});
