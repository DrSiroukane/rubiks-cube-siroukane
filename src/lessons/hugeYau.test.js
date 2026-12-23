import { describe, expect, it } from "vitest";
import {
  ADD_CORNER_PIECE,
  FLIP_OUTER_PARTS,
  INSERT_SIDE_PIECE,
  JOIN_LOWER,
  JOIN_LOWER_LEFT,
  JOIN_UPPER,
  JOIN_UPPER_LEFT,
  LAST_EDGES,
  PAIR_EDGES,
  SINGLE_LAST_EDGES,
  TURN_EDGE_OVER,
} from "./algorithms.js";
import { huge } from "./bigCube.js";
import { solveHuge } from "./hugeSolver.js";
import { solveHugeYau } from "./hugeYauSolver.js";
import { STEPS, makeCase } from "./lessons.js";
import {
  HUGE_YAU_STAGES,
  countStages,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { hugeWhiteEdges } from "./whiteEdges.js";
import { makeCube as makeThree } from "../logic/moves3x3.js";

const { CENTRES, EDGES, areEdgesDone, countCentres, countPairs } = huge;
const { invertAlgorithm, isPaired, makeCube, places, turnColours } = huge;
const { areThreeWhiteEdgesDone, splitWhiteEdges } = hugeWhiteEdges;

const SOLVED = huge.readColours(makeCube(""));
const turn = (algorithm) => turnColours(SOLVED, algorithm);

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 45 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const joinMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const countMoves = (parts) => joinMoves(parts).split(" ").length;

const getStep = (lessonId, stepId) =>
  STEPS.find(({ id, lesson }) => id === stepId && lesson.id === lessonId);

// The colours when the first groups of moves of a step have been made.
const readStep = (lessonId, stepId, numGroups = 0) => {
  const step = getStep(lessonId, stepId);
  return turn(
    `${makeCase(step).setup} ${step.moves.slice(0, numGroups).join(" ")}`
  );
};

// The three parts of an edge, from the left, from below or from the back. Each has
// the colour on this face first.
const getParts = (colours, name) => {
  const [, parts] = Object.entries(EDGES).find(
    ([other]) => sortLetters(other) === sortLetters(name)
  );
  return parts.map((part) =>
    [...part]
      .sort((place) => (places[place].face === name[0] ? -1 : 1))
      .map((place) => colours[place])
      .join("")
  );
};
const getPieces = (colours, name) => getParts(colours, name).map(sortLetters);

describe("faster 5x5 stages", () => {
  it("start solved, however the cube is held", () => {
    for (const setup of ["", "x", "y2 z'", "z"]) {
      expect(countStages(makeCube(setup), HUGE_YAU_STAGES)).toBe(7);
    }
  });

  it.each([
    ["r", 0],
    ["R F", 1],
    ["z r U r'", 2],
    ["z M U M'", 2],
    ["F", 3],
    ["D", 3],
    [JOIN_LOWER_LEFT, 4],
    [PAIR_EDGES, 5],
    [`R U R' ${FLIP_OUTER_PARTS} R U' R'`, 5],
    ["R U R' U'", 6],
  ])("%s undoes everything from stage %i on", (setup, numDone) => {
    expect(countStages(makeCube(setup), HUGE_YAU_STAGES)).toBe(numDone);
  });
});

describe("faster 5x5 solver", () => {
  it("needs far fewer turns than the first way", () => {
    let total = 0;
    let slowTotal = 0;
    for (let i = 0; i < 15; i++) {
      const cube = makeCube(makeScramble());
      total += countMoves(solveHugeYau(cube));
      slowTotal += countMoves(solveHuge(cube));
    }
    expect(total / 15).toBeLessThan(380);
    expect(total).toBeLessThan(0.9 * slowTotal);
  }, 60_000);

  it("keeps the white edges, and says what happens", () => {
    const seen = new Set();
    for (let i = 0; i < 12; i++) {
      const scramble = makeScramble();
      let colours = turn(scramble);
      for (const { stage, note, moves } of solveHugeYau(makeCube(scramble))) {
        seen.add(note.id);
        const before = colours;
        colours = turnColours(colours, moves);
        if (stage === "hugeYauSides") {
          expect(areThreeWhiteEdgesDone(colours)).toBe(true);
        }
        if (["hugeYauPair", "hugeYauJoinWhite"].includes(note.id)) {
          const { placed, others } = splitWhiteEdges(colours);
          const { isPaired } = [...placed, ...others].find(
            ({ colour }) => note.piece === sortLetters(`D${colour}`)
          );
          expect(isPaired).toBe(note.count === 3);
        }
        if (note.id === "hugeYauJoin") {
          const complete = note.joined.filter(({ count }) => count === 3);
          expect(note.joined.length).toBeGreaterThan(0);
          expect(complete.length).toBeLessThan(4);
          expect(moves.endsWith(note.algorithm)).toBe(true);
          const start = turnColours(
            before,
            moves.slice(0, -note.algorithm.length)
          );
          if (complete.length > 0) {
            const names = Object.keys(EDGES).filter((name) =>
              isPaired(colours, name)
            );
            const done = names.map((name) => getPieces(colours, name)[1]);
            for (const { piece } of complete) expect(done).toContain(piece);
          }
          expect(moves.includes(TURN_EDGE_OVER)).toBe(Boolean(note.isOver));
          expect(start).not.toBe(colours);
        }
      }
      expect(areEdgesDone(colours)).toBe(true);
    }
    for (const id of ["hugeYauPair", "hugeYauJoinWhite", "hugeYauJoin"]) {
      expect(seen).toContain(id);
    }
  }, 60_000);

  it("solves the last two edges, whatever they look like", () => {
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      const { setup } = makeCase(getStep("hugeYauLast", "mixed"));
      const parts = solveHugeYau(makeCube(setup), "hugeYauLast");
      expect(parts.length).toBeLessThan(4);
      let colours = turn(setup);
      for (const { note, moves } of parts) {
        seen.add(note.id);
        if (["hugeFlip", "hugeYauFlip"].includes(note.id)) {
          expect(moves.endsWith(FLIP_OUTER_PARTS)).toBe(true);
          const start = turnColours(
            colours,
            moves.slice(0, -FLIP_OUTER_PARTS.length)
          );
          expect(isPaired(start, "UF")).toBe(false);
        }
        colours = turnColours(colours, moves);
      }
      expect(areEdgesDone(colours)).toBe(true);
    }
    expect([...seen].sort()).toEqual([
      "hugeExchange",
      "hugeFlip",
      "hugeYauFlip",
    ]);
  }, 60_000);

  it("takes a white edge apart if its three parts do not fit", () => {
    const scramble =
      "r2 D d' D' f u d' B D D f2 f2 l l f' u2 L' r' r U' F2 F2 L' b2 R2 L' u2 u2 R2 u' R2 B' r2 r2 r2 r' d2 b2 B2 L l2 f' b R f b b U B2 u b u U2 L b F' r2 b' L' U";
    const parts = solveHugeYau(makeCube(scramble));
    expect(parts.map(({ note }) => note.id)).toContain("hugeYauSplit");
    expect(
      huge.isSolvedHoweverHeld(makeCube(`${scramble} ${joinMoves(parts)}`))
    ).toBe(true);
  });
});

describe("what the faster 5x5 lessons say", () => {
  it("the last edges of Level 2 also work without the middle layer", () => {
    for (const [name, algorithm] of Object.entries(SINGLE_LAST_EDGES)) {
      expect(algorithm).not.toMatch(/[^URF2' ]/);
      expect(viewStickers(makeThree(algorithm))).toEqual(
        viewStickers(makeThree(LAST_EDGES[name]))
      );
    }
  });

  it("hugeYauThree/goal: the order of the white edges", () => {
    const end = turn("z");
    const getSide = (face) => getParts(end, `L${face}`)[1][1];
    expect([..."FUBD"].map(getSide)).toEqual(["F", "L", "B", "R"]);
  });

  it("hugeYauThree: where the parts are", () => {
    const start = readStep("hugeYauThree", "middle");
    expect(getPieces(start, "UF")[0]).toBe("DF");
    expect(getPieces(start, "DF").slice(1)).toEqual(["DF", "DF"]);
    const joined = readStep("hugeYauThree", "middle", 1);
    expect(getPieces(joined, "UF").slice(0, 2)).toEqual(["DF", "DF"]);
    expect(isPaired(readStep("hugeYauThree", "middle", 2), "UF")).toBe(true);

    const first = readStep("hugeYauThree", "turnFirst");
    expect(getPieces(first, "UR").filter((name) => name === "DF")).toHaveLength(
      2
    );
    expect(getPieces(first, "DF")[0]).toBe("DF");
    const atBack = readStep("hugeYauThree", "turnFirst", 1);
    expect(getPieces(atBack, "UB").slice(1)).toEqual(["DF", "DF"]);
    expect(isPaired(readStep("hugeYauThree", "turnFirst", 2), "DF")).toBe(true);
  });

  it("hugeYauSides: which pieces change places", () => {
    expect(getStep("hugeYauSides", "corner").moves.join(" ")).toBe(
      ADD_CORNER_PIECE.back
    );
    expect(getStep("hugeYauSides", "side").moves.join(" ")).toBe(
      INSERT_SIDE_PIECE
    );
    const start = readStep("hugeYauSides", "corner");
    const findWrong = (face) => {
      const middle = start[CENTRES[face][4]];
      return CENTRES[face]
        .filter((place) => start[place] !== middle)
        .map((place) => places[place].position);
    };
    // Up and right in front, and in front on the right on top.
    expect(findWrong("F").map(([x, y]) => [x, y])).toEqual([[1, 1]]);
    expect(findWrong("U").map(([x, , z]) => [x, z])).toEqual([[1, 1]]);
  });

  it("hugeYauSides: nothing takes the white edges apart", () => {
    for (const algorithm of [
      ...Object.values(ADD_CORNER_PIECE),
      INSERT_SIDE_PIECE,
      "r U2 r'",
      "r U r'",
    ]) {
      expect(algorithm).not.toMatch(/[lL]/);
      const colours = turn(`z ${algorithm}`);
      const { placed } = splitWhiteEdges(colours);
      expect(placed).toHaveLength(3);
      expect(getPieces(colours, "UL").join()).not.toContain("D");
      for (const [face, colour] of [
        ["L", "D"],
        ["R", "U"],
      ]) {
        expect(countCentres(colours, face, colour)).toBe(9);
      }
    }
  });

  it("hugeYauCross/left: the outer part is down on the right", () => {
    const start = readStep("hugeYauCross", "left");
    expect(getPieces(start, "FR")[0]).toBe("DF");
    expect(getPieces(start, "FL").slice(1)).toEqual(["DF", "DF"]);
    expect(getPieces(start, "DF")).not.toContain("DF");
    const [part] = getParts(start, "FR");
    expect(part[0]).not.toBe(getParts(start, "FL")[1][0]);
    expect(isPaired(readStep("hugeYauCross", "left", 1), "LF")).toBe(true);
    expect(getPieces(readStep("hugeYauCross", "left", 3), "UF")).toEqual(
      Array(3).fill("DF")
    );
    expect(getStep("hugeYauCross", "left").moves.slice(0, 3).join(" ")).toBe(
      JOIN_LOWER_LEFT
    );
  });

  it("hugeYauEdges: where the parts are", () => {
    const left = readStep("hugeYauEdges", "left");
    expect(getPieces(left, "FL")[1]).toBe("UR");
    expect(getPieces(left, "FR")[2]).toBe("UR");
    expect(getStep("hugeYauEdges", "left").moves.join(" ")).toBe(
      JOIN_UPPER_LEFT
    );
    const choose = readStep("hugeYauEdges", "choose");
    expect(getPieces(choose, "FL").slice(0, 2)).toEqual(["LF", "LF"]);
    expect(getPieces(choose, "FR")[2]).toBe("RF");
    expect(getPieces(choose, "UB").sort()).toEqual(["LF", "RF", "RF"]);
    expect(countPairs(choose)).toBe(9);
    expect(countPairs(readStep("hugeYauEdges", "choose", 2))).toBe(12);
  });

  // The parts on the left come from the side that the join turns.
  it.each([
    [JOIN_UPPER, "FL", 2, "FR"],
    [JOIN_LOWER, "FL", 0, "FR"],
    [JOIN_UPPER_LEFT, "FR", 2, "FL"],
    [JOIN_LOWER_LEFT, "FR", 0, "FL"],
  ])("%s brings a part from %s to the middle", (join, from, index, to) => {
    const start = turn(invertAlgorithm(join));
    const piece = getPieces(start, to)[1];
    expect(getPieces(start, from)[index]).toBe(piece);
    expect(countPairs(start)).toBe(9);
  });

  it("hugeYauLast/swapped: both edges have an upper part of the other", () => {
    const start = readStep("hugeYauLast", "swapped");
    expect(countPairs(start)).toBe(10);
    const left = getPieces(start, "FL");
    const right = getPieces(start, "FR");
    expect(left[0]).toBe(left[1]);
    expect(right[0]).toBe(right[1]);
    expect(left[2]).toBe(right[1]);
    expect(right[2]).toBe(left[1]);
    const middle = getPieces(start, "FR")[1];
    const onTop = readStep("hugeYauLast", "swapped", 1);
    expect(getPieces(onTop, "UF")[1]).toBe(middle);
    const { moves } = getStep("hugeYauLast", "swapped");
    expect(moves.slice(1, 3).join(" ")).toBe(FLIP_OUTER_PARTS);
  });

  it("hugeYauLast/swapped: exchanging does not help", () => {
    const start = readStep("hugeYauLast", "swapped");
    // Everything that turning over and exchanging can reach.
    const seen = new Set([start]);
    for (const colours of seen) {
      expect(areEdgesDone(colours)).toBe(false);
      if (seen.size > 300) break;
      for (const moves of [PAIR_EDGES, TURN_EDGE_OVER, "y", "U"]) {
        seen.add(turnColours(colours, moves));
      }
    }
  });
});
