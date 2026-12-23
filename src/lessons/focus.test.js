import { describe, expect, it } from "vitest";
import { solveLikeBeginner } from "./beginnerSolver";
import { solveBig } from "./bigSolver";
import { solveFast } from "./fastSolver";
import {
  areInPlace,
  findGroupFocus,
  findPartFocus,
  findSettled,
  getDrawnPieces,
} from "./focus";
import { solveHuge } from "./hugeSolver";
import { solveHugeYau } from "./hugeYauSolver";
import { STEPS, getCubeSize, getMovesOfSize, makeCase } from "./lessons";
import { solveMini } from "./miniSolver";
import { CENTRES, WHITE_EDGES, getPieceName, getStage } from "./stages";
import { solveYau } from "./yauSolver";

const makeMoves = (size, cube, algorithm) =>
  getMovesOfSize(size)
    .parseAlgorithm(algorithm)
    .reduce((turned, move) => move.makeMove(turned), cube);

const nameAll = (cube, ids) =>
  ids.map((id) => getPieceName(cube.find((piece) => piece.id === id))).sort();

const focusOnStep = (step) => {
  const size = getCubeSize(step.lesson);
  const { setup } = makeCase(step);
  const cubes = [getMovesOfSize(size).makeCube(setup)];
  step.moves.forEach((group) =>
    cubes.push(makeMoves(size, cubes.at(-1), group))
  );
  const drawn = cubes.map((cube) => getDrawnPieces(size, cube));
  return findGroupFocus(step.moves, drawn, step.focus ?? step.shown).map(
    (ids) => nameAll(cubes[0], ids)
  );
};

const focusOnLesson = (key) =>
  focusOnStep(STEPS.find((step) => step.key === key));

const MIXED = "R U2 F' L D2 B U' R2 F L' B2 U D' R F2 L2 B' U R' D";
const BIG_MIXED = "r U2 F' u L D2 r' B U' R2 u2 F L' r2 B2 U u' D' R r F2 L2";

describe("the moves of a lesson", () => {
  const steps = STEPS.filter(
    ({ lesson, moves, focus }) =>
      lesson.level > 0 && moves && focus?.length !== 0
  );

  it.each(steps.map((step) => [step.key, step]))(
    "are about some pieces in %s",
    (_key, step) => {
      const focus = focusOnStep(step);
      expect(focus).toHaveLength(step.moves.length);
      focus.forEach((names) => expect(names).not.toEqual([]));
    }
  );

  it.each([
    ["cross/lift", [["DR"]]],
    ["cross/lower", [["DR"], ["DF"], ["DL"], ["DB"]]],
    ["corners/threeTimes", [["DRF"], ["DRF"], ["DRF"]]],
    ["middle/right", [["RF"], ["RF"]]],
    ["shortCross/middle", [["DR"], ["DL"]]],
    ["yellowFace/sune", [["ULB", "ULF", "URF"]]],
    ["lastCorners/diagonal", Array(4).fill(["ULB", "URF"])],
    ["miniFace/together", [["DRB", "DRF"]]],
    // The parts of an edge that get joined, not the edges that only move.
    ["yauEdges/join", Array(3).fill(["UL", "UL"])],
    ["hugeLast/flip", Array(5).fill(["UF", "UF", "UF"])],
    // The pieces of a centre, not the edges above them.
    ["hugeFirst/two", Array(3).fill(["U", "U"])],
    ["bigFlip/moves", Array(5).fill(["UF", "UF"])],
  ])("light up what they solve in %s", (key, expected) => {
    expect(focusOnLesson(key)).toEqual(expected);
  });

  it("light up a pair together", () => {
    for (const id of ["joinedFront", "joinedRight", "apartBack", "stuck"]) {
      for (const names of focusOnLesson(`pairs/${id}`)) {
        expect(names).toEqual(["DRF", "RF"]);
      }
    }
  });
});

describe("the parts of a solver", () => {
  const getParts = (size, solve, mixed) => {
    let cube = getMovesOfSize(size).makeCube(mixed);
    return solve(cube).map((part) => {
      const endCube = makeMoves(size, cube, part.moves);
      const [before, after] = [cube, endCube].map((each) =>
        getDrawnPieces(size, each)
      );
      const names = nameAll(before, findPartFocus(part, before, after));
      cube = endCube;
      return { ...part, names };
    });
  };

  it.each([
    [2, "beginner", solveMini, MIXED],
    [3, "beginner", solveLikeBeginner, MIXED],
    [3, "fast", solveFast, MIXED],
    [4, "beginner", solveBig, BIG_MIXED],
    [4, "Yau", solveYau, BIG_MIXED],
    [5, "beginner", solveHuge, BIG_MIXED],
    [5, "Yau", solveHugeYau, BIG_MIXED],
  ])("are about some pieces for size %i, %s", (size, _name, solve, mixed) => {
    const parts = getParts(size, solve, mixed);
    expect(parts.length).toBeGreaterThan(3);
    for (const { names, moves } of parts) {
      // Holding the cube in another way does not need to be about a piece.
      if (/[^xyz'2 ]/.test(moves)) expect(names).not.toEqual([]);
    }
  });

  it("are about the piece that is named", () => {
    const parts = getParts(3, solveLikeBeginner, MIXED);
    const named = parts.filter(({ stage }) => stage === "corners");
    expect(named.length).toBeGreaterThan(0);
    for (const { note, names } of named) {
      expect(names).toHaveLength(1);
      expect([...names[0]].sort()).toEqual([...note.piece].sort());
    }
  });

  it("are about a corner and its edge while making pairs", () => {
    const parts = getParts(3, solveFast, MIXED);
    const pairs = parts.filter(({ stage }) => stage === "pairs");
    expect(pairs.length).toBeGreaterThan(0);
    for (const { names } of pairs) expect(names).toHaveLength(2);
  });
});

describe("findSettled", () => {
  const { makeCube } = getMovesOfSize(3);
  const { shown } = getStage("cross");
  const sortAll = (names) =>
    names.map((name) => [...name].sort().join("")).sort();
  const settle = (setup, moves) => {
    const cube = makeCube(setup);
    const endCube = makeCube(`${setup} ${moves}`);
    return sortAll(nameAll(cube, findSettled(cube, endCube, shown, moves)));
  };

  it("has the centres and the edges that are done", () => {
    expect(settle("R2", "R2")).toEqual(sortAll([...CENTRES, "DF", "DL", "DB"]));
    expect(settle("", "")).toEqual(sortAll([...CENTRES, ...WHITE_EDGES]));
  });

  it("does not mind how the cube is held at the end", () => {
    expect(settle("B2", "y R2")).toEqual(
      sortAll([...CENTRES, "DF", "DL", "DR"])
    );
  });

  it("does not count the pieces of a big centre that still have to move", () => {
    const big = getMovesOfSize(4);
    const [cube, endCube] = ["r", "r r'"].map((moves) => big.makeCube(moves));
    const names = nameAll(cube, findSettled(cube, endCube, ["U", "L"], "r'"));
    expect(names).toEqual(["L", "L", "L", "L", "U", "U"]);
  });
});

describe("areInPlace", () => {
  const { makeCube } = getMovesOfSize(3);
  const start = makeCube("R");
  const end = makeCube("R U R'");
  const ids = start
    .filter((piece) => getPieceName(piece) === "DRF")
    .map(({ id }) => id);

  it("knows when the pieces got there", () => {
    expect(areInPlace(ids, end, end, "U R'", "U R'")).toBe(true);
    expect(areInPlace(ids, start, end, "", "U R'")).toBe(false);
  });

  it("does not mind how the cube is held", () => {
    const turned = makeCube("R U R' y");
    expect(areInPlace(ids, turned, end, "U R' y", "U R'")).toBe(true);
    // The right face comes to the front.
    const turnedFirst = makeCube("R y U F'");
    expect(areInPlace(ids, turnedFirst, end, "y U F'", "U R'")).toBe(true);
  });
});
