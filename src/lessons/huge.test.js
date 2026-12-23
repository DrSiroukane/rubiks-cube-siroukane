import { describe, expect, it } from "vitest";
import {
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_UPPER,
  PAIR_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { huge } from "./bigCube.js";
import { solveHuge } from "./hugeSolver.js";
import { STEPS, makeCase } from "./lessons.js";
import {
  HUGE_STAGES,
  countStages,
  countStagesInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { makeCube as makeThree } from "../logic/moves3x3.js";

const {
  CENTRES,
  EDGES,
  areCentresDone,
  areEdgesDone,
  areFirstCentresDone,
  countCentres,
  countPairs,
  invertAlgorithm,
  isPaired,
  makeCube,
  places,
  turnColours,
  viewAsThree,
} = huge;

const SOLVED = huge.readColours(makeCube(""));

const turn = (algorithm) => turnColours(SOLVED, algorithm);

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

// The colours when the first groups of moves of a step have been made.
const readStep = (lessonId, stepId, numGroups = 0) => {
  const step = getStep(lessonId, stepId);
  const { setup } = makeCase(step);
  return turn(`${setup} ${(step.moves ?? []).slice(0, numGroups).join(" ")}`);
};

// Where the pieces of a centre are that do not have the colour of its middle, or
// that have another colour, as x and y seen from the front or x and z from above.
const findPieces = (colours, face, isWanted) =>
  CENTRES[face]
    .filter((index) => isWanted(colours[index]))
    .map((index) => {
      const [x, y, z] = places[index].position;
      return face === "U" ? [x, z] : [x, y];
    });

// The three parts of an edge in front, from below or from the left: first the
// colour in front (or on top), then the other one.
const getParts = (colours, name) =>
  EDGES[name].map(([one, other]) => {
    const isFront = places[one].face === "F";
    return isFront
      ? colours[one] + colours[other]
      : colours[other] + colours[one];
  });

const getChangedEdges = (algorithm) => {
  const colours = turn(algorithm);
  return Object.keys(EDGES).filter((name) => !isPaired(colours, name));
};

describe("5x5 stages", () => {
  it("start solved, however the cube is held", () => {
    for (const setup of ["", "x", "y2 z'", "u E' d'"]) {
      expect(countStages(makeCube(setup), HUGE_STAGES)).toBe(5);
    }
  });

  it.each([
    ["r", 0],
    ["u", 1],
    [`${JOIN_UPPER} F2 U2 ${JOIN_LOWER}`, 2],
    [PAIR_EDGES, 3],
    [FLIP_OUTER_PARTS, 3],
    ["R U", 4],
  ])("%s undoes everything from stage %i on", (setup, numDone) => {
    expect(countStages(makeCube(setup), HUGE_STAGES)).toBe(numDone);
  });

  it("see a finished cube as a 3x3", () => {
    for (const setup of ["", "R U F2 D' L B", "y x R' U2 F"]) {
      expect(viewAsThree(turn(setup))).toEqual(viewStickers(makeThree(setup)));
    }
  });
});

describe("5x5 solver", () => {
  const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

  it("says what each part of the edges does", () => {
    const seen = new Set();
    for (let i = 0; i < 12; i++) {
      const { setup } = makeCase(getStep("hugeEdges", "mixed"));
      let colours = turn(setup);
      for (const { note, moves } of solveHuge(makeCube(setup), "hugeLast")) {
        seen.add(`${note.id} ${note.isUp ?? ""} ${note.isOver ?? ""}`);
        const ending = {
          hugeJoin: note.isUp ? JOIN_UPPER : JOIN_LOWER,
          hugeExchange: PAIR_EDGES,
          hugeFlip: FLIP_OUTER_PARTS,
        }[note.id];
        if (!ending) continue;
        const all = note.isOver ? `${TURN_EDGE_OVER} ${ending}` : ending;
        expect(moves.endsWith(all)).toBe(true);
        const before = turnColours(colours, moves.slice(0, -all.length));
        const numBefore = countPairs(colours);
        colours = turnColours(colours, moves);
        expect(countPairs(colours)).toBeGreaterThanOrEqual(numBefore);
        if (note.id === "hugeFlip") expect(isPaired(before, "UF")).toBe(false);
        if (note.id === "hugeExchange") {
          expect(isPaired(before, "LF")).toBe(false);
          expect(isPaired(before, "RF")).toBe(false);
        }
        if (note.id !== "hugeJoin") continue;
        // The middle is on the right and its outer part on the left.
        const middle = getParts(before, "RF")[1];
        const part = getParts(before, "LF")[note.isUp ? 2 : 0];
        expect(sortLetters(middle)).toBe(note.piece);
        expect(part).toBe(
          note.isOver ? middle : [...middle].reverse().join("")
        );
        const done = Object.keys(EDGES)
          .filter((name) => isPaired(colours, name))
          .map((name) => sortLetters(getParts(colours, name)[1]));
        expect(done.includes(note.piece)).toBe(note.count === 3);
      }
      expect(areEdgesDone(colours)).toBe(true);
    }
    expect(seen).toContain("hugeJoin true false");
    expect(seen).toContain("hugeJoin false false");
  }, 60_000);

  it("solves the last edges, whatever they look like", () => {
    const { mixers } = HUGE_STAGES[3];
    for (let i = 0; i < 30; i++) {
      const setup = Array.from({ length: 25 }, () => pickRandom(mixers));
      const parts = solveHuge(makeCube(`${setup.join(" ")} L D`), "hugeLast");
      const moves = parts.map((part) => part.moves).join(" ");
      expect(areEdgesDone(turn(`${setup.join(" ")} L D ${moves}`))).toBe(true);
      expect(parts.length).toBeLessThan(5);
    }
  }, 60_000);
});

describe("what the 5x5 lessons say", () => {
  const isYellow = (colour) => colour === "U";
  const isNotYellow = (colour) => colour !== "U";

  it("hugeFirst/three: three in a row come from the right to the left", () => {
    const start = readStep("hugeFirst", "three");
    expect(countCentres(start, "D", "D")).toBe(9);
    const column = (x) => [-1, 0, 1].map((other) => [x, other]);
    expect(findPieces(start, "F", isYellow).sort()).toEqual(column(1).sort());
    expect(findPieces(start, "U", isNotYellow).sort()).toEqual(
      column(-1).sort()
    );
    expect(areFirstCentresDone(readStep("hugeFirst", "three", 3))).toBe(true);
  });

  it("hugeFirst/two: the lower two go up", () => {
    const start = readStep("hugeFirst", "two");
    expect(countCentres(start, "D", "D")).toBe(9);
    // On top, z goes to the front.
    const free = findPieces(start, "U", isNotYellow);
    expect(free.sort()).toEqual(
      [
        [-1, -1],
        [0, -1],
      ].sort()
    );
    // What comes from the front lands in the front row, on the left.
    const marked = turn("r U r'");
    expect(findPieces(marked, "U", isNotYellow).sort()).toEqual(
      [
        [-1, 1],
        [0, 1],
      ].sort()
    );
    const numbers = String.fromCharCode(...places.map((_, i) => i + 1));
    const moved = turnColours(numbers, "r U r'");
    const sources = CENTRES.U.map((i) => places[moved.charCodeAt(i) - 1])
      .filter(({ face }) => face === "F")
      .map(({ position: [x, y] }) => [x, y]);
    expect(sources.sort()).toEqual(
      [
        [1, -1],
        [1, 0],
      ].sort()
    );
  });

  it.each([
    ["corner", INSERT_CORNER_PIECE, [1, -1], [1, 1]],
    ["side", INSERT_SIDE_PIECE, [1, 0], [1, 0]],
  ])("hugeFirst/%s: only one piece changes places", (id, moves, front, top) => {
    const step = getStep("hugeFirst", id);
    expect(step.moves.join(" ")).toBe(moves);
    const start = readStep("hugeFirst", id);
    expect(findPieces(start, "F", isYellow)).toEqual([front]);
    expect(findPieces(start, "U", isNotYellow)).toEqual([top]);
    const end = turn(moves);
    for (const face of "DLRB") {
      expect(countCentres(end, face, face)).toBe(9);
    }
  });

  it("hugeSides: white is on the left, and nothing breaks it", () => {
    const held = turn("z");
    for (const algorithm of [
      "r",
      "l",
      "M",
      "x",
      "r U2 r'",
      "r U r'",
      INSERT_CORNER_PIECE,
      INSERT_SIDE_PIECE,
    ]) {
      const turned = turnColours(held, algorithm);
      expect(countCentres(turned, "L", "D")).toBe(9);
      expect(countCentres(turned, "R", "U")).toBe(9);
      if (algorithm.length < 3) continue;
      expect(countCentres(turned, "B", held[CENTRES.B[4]])).toBe(9);
      expect(countCentres(turned, "D", held[CENTRES.D[4]])).toBe(9);
    }
    const last = readStep("hugeSides", "lastTwo");
    for (const face of "UF") {
      const middle = last[CENTRES[face][4]];
      const wrong = findPieces(last, face, (colour) => colour !== middle);
      expect(wrong.map(([a, b]) => Math.abs(a) + Math.abs(b)).sort()).toEqual([
        1, 2,
      ]);
    }
  });

  it("hugeEdges/upper and lower: where the parts are and where they go", () => {
    const upper = readStep("hugeEdges", "upper");
    const [, middle] = getParts(upper, "RF");
    expect(middle).toBe("UL");
    expect(getParts(upper, "LF")[2]).toBe("LU");
    expect(isPaired(readStep("hugeEdges", "upper", 3), "UL")).toBe(true);
    // Only these edges change, and one of them is where the next one comes from.
    expect(getChangedEdges(invertAlgorithm(JOIN_UPPER)).sort()).toEqual(
      ["LF", "RF", "UR"].sort()
    );
    const lower = readStep("hugeEdges", "lower");
    const [part] = getParts(lower, "LF");
    expect(part).toBe([...getParts(lower, "RF")[1]].reverse().join(""));
    expect(areCentresDone(lower)).toBe(true);
  });

  it("hugeEdges: the new edge comes from the top", () => {
    const numbers = String.fromCharCode(...places.map((_, i) => i + 1));
    const getOrigin = (algorithm, name) => {
      const moved = turnColours(numbers, algorithm);
      const { position } = places[moved.charCodeAt(EDGES[name][1][0]) - 1];
      return position.join();
    };
    const middleOf = (name) => places[EDGES[name][1][0]].position.join();
    expect(getOrigin(JOIN_UPPER, "UL")).toBe(middleOf("RF"));
    expect(getOrigin(JOIN_UPPER, "RF")).toBe(middleOf("UR"));
    expect(getOrigin(JOIN_LOWER, "UF")).toBe(middleOf("RF"));
    expect(getOrigin(JOIN_LOWER, "RF")).toBe(middleOf("UB"));
  });

  it("hugeEdges/over: the colours in front are the same at first", () => {
    const start = readStep("hugeEdges", "over");
    expect(getParts(start, "RF")[1]).toBe(getParts(start, "LF")[2]);
    const over = readStep("hugeEdges", "over", 1);
    expect(getParts(over, "RF")[1][0]).not.toBe(getParts(over, "LF")[2][0]);
  });

  it("hugeEdges/practice: a few edges are left", () => {
    for (const algorithm of getStep("hugeEdges", "practice").cases) {
      const numDone = countPairs(turn(invertAlgorithm(algorithm)));
      expect(numDone).toBeGreaterThanOrEqual(5);
      expect(numDone).toBeLessThan(9);
    }
  });

  it("hugeLast/exchange: which parts are where", () => {
    const step = getStep("hugeLast", "exchange");
    expect(step.moves.join(" ")).toBe(PAIR_EDGES);
    const start = readStep("hugeLast", "exchange");
    expect(countPairs(start)).toBe(10);
    expect(sortLetters(getParts(start, "LF")[2])).toBe("RF");
    expect(sortLetters(getParts(start, "RF")[0])).toBe("LF");
    expect(areEdgesDone(readStep("hugeLast", "exchange", 4))).toBe(true);
  });

  it("hugeLast/flip: only the outer parts turn over", () => {
    const step = getStep("hugeLast", "flip");
    expect(step.moves.join(" ")).toBe(FLIP_OUTER_PARTS);
    expect(FLIP_OUTER_PARTS.replace("r' M", "r'")).toBe(FLIP_EDGE);
    const start = readStep("hugeLast", "look");
    expect(countPairs(start)).toBe(11);
    expect(getParts(start, "UF")).toEqual(["UF", "FU", "UF"]);
    expect(countStagesInView(viewAsThree(turn(FLIP_OUTER_PARTS)))).toBe(
      countStagesInView(viewAsThree(start))
    );
  });
});
