import { beforeEach, describe, expect, it } from "vitest";
import {
  isMiniSolved,
  isSolvedHoweverHeld,
  makeCube,
} from "../logic/moves3x3.js";
import { solveLikeBeginner } from "../lessons/beginnerSolver.js";
import { solveFast } from "../lessons/fastSolver.js";
import { solveMini } from "../lessons/miniSolver.js";
import { solveBig } from "../lessons/bigSolver.js";
import { solveHugeYau } from "../lessons/hugeYauSolver.js";
import { getBigMoves } from "../logic/bigMoves.js";
import { findChecks } from "./checks.js";
import {
  COLOURS,
  ROTATIONS,
  findProblem,
  getNeighbours,
  getSpots,
  makeEmpty,
  readStickers,
  readStickersHeldNormally,
} from "./facelets.js";
import { getCorners } from "./cornerSides.js";
import {
  chooseOwnSize,
  clearStickers,
  findSetup,
  getOwnCube,
  isOwnPyramidSwapped,
  saveCube,
  saveSetup,
  setSticker,
  setStickers,
} from "./ownCube.js";
import { readPyramidStickers } from "../pyramid/pyramidFacelets.js";
import { PYRAMID, makeCube as makePyramid } from "../pyramid/pyramidMoves.js";
import { putTogether, swapSides } from "./arrange.js";
import { straighten, turnFace } from "./straighten.js";
import { addWayBack, findSlips, matchSlips } from "./slips.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 25 },
    () => pickRandom([..."UDLRFB"]) + pickRandom(["", "2", "'"])
  ).join(" ");

// What somebody sees who looks at each side of this cube.
const readCube = (algorithm, cubeSize = 3) =>
  readStickers(makeCube(algorithm), cubeSize);

const big = getBigMoves(4);

const makeBigScramble = () =>
  Array.from(
    { length: 40 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const readBigCube = (algorithm) => readStickers(big.makeCube(algorithm), 4);

const huge = getBigMoves(5);

const readHugeCube = (algorithm) =>
  readStickersHeldNormally(huge.makeCube(algorithm), 5);

const swap = (stickers, ...pairs) =>
  pairs.reduce((current, [a, b]) => {
    const next = [...current];
    [next[a], next[b]] = [current[b], current[a]];
    return next;
  }, stickers);

describe("the colours of a real cube", () => {
  it("fit for every cube that turns can reach", () => {
    for (let i = 0; i < 200; i++) {
      const scramble = makeScramble();
      expect(findProblem(readCube(scramble), 3)).toBeNull();
      const held = `${pickRandom(["", "x", "x'", "z", "x2 y"])} ${scramble}`;
      expect(findProblem(readCube(held, 2), 2)).toBeNull();
    }
  });

  it("must all be there", () => {
    expect(findProblem(makeEmpty(3), 3)).toMatchObject({
      id: "empty",
      count: 48,
    });
    expect(findProblem(makeEmpty(2), 2)).toMatchObject({
      id: "empty",
      count: 24,
    });
  });

  it("must be there as often as each other", () => {
    const stickers = readCube("");
    // A yellow one on the front.
    stickers[18] = "U";
    expect(findProblem(stickers, 3)).toMatchObject({
      id: "tooMany",
      colour: "U",
      count: 10,
      needed: 9,
    });
  });

  it("must be on pieces that exist", () => {
    // White and yellow are never on the same edge.
    const { id, spots } = findProblem(swap(readCube(""), [28, 10]), 3);
    expect(id).toBe("noSuchPiece");
    // The other one is an edge that exists.
    expect(spots).toEqual([5, 10]);
  });

  it("fit for every 4x4 that turns can reach, however it is held", () => {
    for (let i = 0; i < 60; i++) {
      const held = `${pickRandom(ROTATIONS)} ${makeBigScramble()}`;
      expect(findProblem(readBigCube(held), 4)).toBeNull();
    }
  });

  it("are looked at on a 4x4 too", () => {
    expect(findProblem(makeEmpty(4), 4)).toMatchObject({
      id: "empty",
      count: 96,
    });
    const solved = readBigCube("");
    const [top, front] = [..."UF"].map((face) => getSpots(4, face));
    // Next to each other at the front edge, and both pieces turned round.
    const [a, b, c, d] = [top[13], front[1], top[14], front[2]];
    expect(findProblem(swap(solved, [a, b], [c, d]), 4)).toBeNull();
    // One piece alone would look like the one beside it.
    const twice = findProblem(swap(solved, [a, b]), 4);
    expect(twice.id).toBe("twice");
    expect(twice.spots).toEqual(expect.arrayContaining([a, b, c, d]));
    // Yellow and white.
    const bottom = getSpots(4, "D");
    const wrong = findProblem(swap(solved, [b, bottom[5]]), 4);
    expect(wrong).toEqual({ id: "noSuchPiece", spots: expect.anything() });
    expect([...wrong.spots].sort()).toEqual([a, b].sort());
    // A corner that somebody has twisted by hand.
    const corner = [top[15], getSpots(4, "R")[0], front[3]];
    const twisted = swap(
      solved,
      [corner[0], corner[1]],
      [corner[1], corner[2]]
    );
    expect(findProblem(twisted, 4).id).toBe("twistedCorner");
  });

  it("fit for every 5x5 that turns can reach", () => {
    for (let i = 0; i < 40; i++) {
      const held = `${makeBigScramble()} ${pickRandom(ROTATIONS)}`;
      const stickers = readHugeCube(held);
      expect(findProblem(stickers, 5)).toBeNull();
      // The middles of the sides say how to hold it.
      expect([..."URFDLB"].map((_, face) => stickers[25 * face + 12])).toEqual([
        ..."URFDLB",
      ]);
    }
  });

  it("are looked at on a 5x5 too", () => {
    expect(findProblem(makeEmpty(5), 5)).toMatchObject({
      id: "empty",
      count: 144,
    });
    const solved = readHugeCube("");
    const [top, front, right] = [..."UFR"].map((face) => getSpots(5, face));
    // The middle of an edge alone, like on a 3x3.
    const middle = [top[22], front[2]];
    expect(findProblem(swap(solved, middle), 5).id).toBe("flippedEdge");
    const other = [top[14], right[2]];
    const swapped = swap(solved, [middle[0], other[0]], [middle[1], other[1]]);
    expect(findProblem(swapped, 5).id).toBe("swappedPieces");
    // Both outer parts of an edge can be the wrong way round, but not one alone.
    const [a, b, c, d] = [top[21], front[1], top[23], front[3]];
    expect(findProblem(swap(solved, [a, b], [c, d]), 5)).toBeNull();
    expect(findProblem(swap(solved, [a, b]), 5).id).toBe("twice");
    const corner = [top[24], right[0], front[4]];
    const twisted = swap(
      solved,
      [corner[0], corner[1]],
      [corner[1], corner[2]]
    );
    expect(findProblem(twisted, 5).id).toBe("twistedCorner");
  });

  it("notices a piece that is there twice", () => {
    // The edges in front get orange, and the ones on the right green.
    const stickers = readCube("");
    [stickers[19], stickers[32]] = ["R", "D"];
    stickers[16] = "F";
    const problem = findProblem(stickers, 3);
    expect(problem.id).toBe("twice");
    expect(problem.spots.length % 2).toBe(0);
  });

  it("notices a cube that was put together wrongly", () => {
    for (let i = 0; i < 50; i++) {
      const stickers = readCube(makeScramble());
      const [a, b, c] = [8, 9, 20];
      const twisted = [...stickers];
      [twisted[a], twisted[b], twisted[c]] = [
        stickers[b],
        stickers[c],
        stickers[a],
      ];
      expect(findProblem(twisted, 3).id).toBe("twistedCorner");
      expect(findProblem(swap(stickers, [7, 19]), 3).id).toBe("flippedEdge");
      // Two edges change places, each as a whole.
      expect(findProblem(swap(stickers, [7, 5], [19, 10]), 3).id).toBe(
        "swappedPieces"
      );
      const mini = readCube(makeScramble(), 2);
      expect(findProblem(swap(mini, [8, 6], [9, 18], [20, 38]), 2)).toBeNull();
      const twistedMini = [...mini];
      [twistedMini[a], twistedMini[b], twistedMini[c]] = [
        mini[b],
        mini[c],
        mini[a],
      ];
      expect(findProblem(twistedMini, 2).id).toBe("twistedCorner");
    }
  });
});

describe("the solution of a real cube", () => {
  it("is for exactly this 3x3", async () => {
    for (let i = 0; i < 8; i++) {
      const stickers = readCube(makeScramble());
      const setup = await findSetup(stickers, 3);
      expect(readCube(setup)).toEqual(stickers);
      const parts = solveLikeBeginner(makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${setup} ${moves}`))).toBe(true);
    }
  }, 30_000);

  it("is for exactly this 2x2, however it is held", async () => {
    for (const hold of ["", "x", "x' y", "z", "x2 y'", "z' y2"]) {
      const stickers = readCube(`${hold} ${makeScramble()}`, 2);
      const setup = await findSetup(stickers, 2);
      expect(readCube(setup, 2)).toEqual(stickers);
      const parts = solveMini(makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isMiniSolved(makeCube(`${setup} ${moves}`))).toBe(true);
    }
  }, 30_000);

  it("is for exactly this 4x4, however it is held", async () => {
    for (const hold of ["", "x", "x' y", "z", "x2 y'", "z' y2"]) {
      const stickers = readBigCube(`${hold} ${makeBigScramble()}`);
      const setup = await findSetup(stickers, 4);
      expect(readBigCube(setup)).toEqual(stickers);
      const parts = solveBig(big.makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(big.isSolvedHoweverHeld(big.makeCube(`${setup} ${moves}`))).toBe(
        true
      );
    }
  }, 30_000);

  it("is for exactly this 5x5", async () => {
    for (let i = 0; i < 4; i++) {
      const stickers = readHugeCube(makeBigScramble());
      const setup = await findSetup(stickers, 5);
      expect(readStickers(huge.makeCube(setup), 5)).toEqual(stickers);
      const parts = solveHugeYau(huge.makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      const end = huge.makeCube(`${setup} ${moves}`);
      expect(huge.isSolvedHoweverHeld(end)).toBe(true);
    }
    expect(await findSetup(readHugeCube(""), 5)).toBe("");
  }, 60_000);

  it("starts from any moment of it, however it is held", () => {
    const stickers = readStickersHeldNormally(makeCube("R U y F x' D"));
    expect([stickers[4], stickers[22]]).toEqual(["U", "F"]);
    expect(findProblem(stickers, 3)).toBeNull();
  });

  it("needs no moves for a solved one", async () => {
    expect(await findSetup(readCube(""), 3)).toBe("");
    expect(await findSetup(readCube("y", 2), 2)).toBe("y");
    expect(await findSetup(readBigCube("x' y"), 4)).toBe("x' y");
  });
});

const split = (algorithm) => algorithm.split(" ").filter(Boolean);

describe("a slip on the way", () => {
  // The moves between two checks of a real solution.
  const makeSection = (solve = solveLikeBeginner) => {
    const scramble = makeScramble();
    const solutionParts = solve(makeCube(scramble));
    const notations = solutionParts.flatMap(({ moves }) => split(moves));
    const checks = findChecks({ solutionParts, notations });
    const index = Math.floor(Math.random() * checks.length);
    const start = checks[index - 1] ?? 0;
    const before = [scramble, ...notations.slice(0, start)].join(" ");
    const moves = notations.slice(start, checks[index]);
    return { solutionParts, notations, start, before, moves };
  };

  it("is asked about between the parts, and at the end", () => {
    for (let i = 0; i < 10; i++) {
      const solutionParts = solveLikeBeginner(makeCube(makeScramble()));
      const notations = solutionParts.flatMap(({ moves }) => split(moves));
      const checks = findChecks({ solutionParts, notations });
      expect(checks.at(-1)).toBe(notations.length);
      expect(checks.length).toBeGreaterThan(8);
      expect(checks.length).toBeLessThan(28);
      expect(checks).toEqual([...new Set(checks)].sort((a, b) => a - b));
    }
    const notations = split("R U F2 D L B U2");
    expect(findChecks({ solutionParts: [], notations })).toEqual([5, 7]);
  });

  it("is found from the colours of the sides", () => {
    const numSides = [0, 0, 0, 0];
    for (let i = 0; i < 40; i++) {
      const { before, moves } = makeSection();
      const index = Math.floor(Math.random() * moves.length);
      const others = [..."UDLRFB"].flatMap((face) => [face, `${face}'`]);
      const made = [...moves];
      // Another move, or none.
      made.splice(index, 1, ...(i % 2 ? [pickRandom(others)] : []));
      const slips = findSlips(makeCube(before), moves);

      // The user turns the whole cube until the centres are like on the screen.
      const wanted = readCube([before, ...moves].join(" "));
      const centres = [4, 22];
      const turn = ROTATIONS.find((rotation) => {
        const stickers = readCube([before, ...made, rotation].join(" "));
        return centres.every((spot) => stickers[spot] === wanted[spot]);
      });
      const real = readCube([before, ...made, turn].join(" "));

      const typed = makeEmpty(2);
      const sides = [..."FRBL"];
      let matches = slips;
      let count = 0;
      while (matches.length > 1 && count < sides.length) {
        getSpots(3, sides[count++]).forEach((spot) => {
          typed[spot] = real[spot];
        });
        matches = matchSlips(slips, typed);
      }
      numSides[count - 1] += 1;
      expect(matches).toHaveLength(1);
      const [slip] = matches;
      expect(slip.stickers).toEqual(real);
      // The way back really leads back.
      const fixed = [before, ...slip.made, ...slip.back].join(" ");
      expect(readCube(fixed)).toEqual(
        readCube([before, ...moves.slice(0, slip.numRight)].join(" "))
      );
    }
    // One side is often enough, and two nearly always.
    expect(numSides[0]).toBeGreaterThan(10);
    expect(numSides[0] + numSides[1]).toBeGreaterThan(34);
  }, 60_000);

  it("is told in the way that it happened", () => {
    const find = (moves, made) =>
      findSlips(makeCube("R2 U F"), split(moves)).find(
        ({ stickers }) => stickers.join() === readCube(`R2 U F ${made}`).join()
      );
    const moves = "R U R' F";
    expect(find(moves, moves)).toMatchObject({ id: "same", back: [] });
    expect(find(moves, "R U")).toMatchObject({
      id: "stopped",
      moves: "R' F",
      back: [],
      numRight: 2,
    });
    expect(find(moves, "R U R F")).toMatchObject({
      id: "instead",
      moves: "R",
      needed: "R'",
      back: ["F'", "R'"],
    });
    expect(find(moves, "R R' F")).toMatchObject({ id: "leftOut", moves: "U" });
    expect(find(moves, "R U R' F D")).toMatchObject({
      id: "extra",
      moves: "D",
      back: ["D'"],
      numRight: 4,
    });
    // Once too often.
    expect(find("U R U R' U'", "U R U R' U' R U R' U'")).toMatchObject({
      id: "extra",
      moves: "R U R' U'",
    });
  });

  it("puts the way back into the solution", () => {
    for (let i = 0; i < 20; i++) {
      const section = makeSection(i % 2 ? solveFast : undefined);
      const { solutionParts, notations, start, before, moves } = section;
      const slips = findSlips(makeCube(before), moves).filter(
        ({ back }) => back.length > 0
      );
      const slip = pickRandom(slips);
      const parts = addWayBack({ solutionParts, notations, start, slip });
      expect(parts.every((part) => part.moves && part.stage)).toBe(true);
      const all = parts.map((part) => part.moves).join(" ");
      const scramble = before.split(" ").slice(0, 25).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${scramble} ${all}`))).toBe(true);
      const position = start + slip.made.length;
      const checks = findChecks({
        solutionParts: parts,
        notations: split(all),
      });
      expect(checks).toContain(position);
      expect(checks).toContain(position + slip.back.length);
    }
  });
});

describe("what the browser remembers of it", () => {
  beforeEach(() => window.localStorage.clear());

  it("keeps the colours of all sizes", () => {
    setSticker(0, "L");
    chooseOwnSize(2);
    setSticker(0, "F");
    expect(getOwnCube().stickers[3][0]).toBe("L");
    expect(getOwnCube().stickers[2][0]).toBe("F");
    chooseOwnSize(4);
    setSticker(95, "B");
    saveSetup("r U2 3l");
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify(getOwnCube())
    );
    expect(getOwnCube().stickers[4][95]).toBe("B");
    expect(getOwnCube().setups[4]).toBe("r U2 3l");
    chooseOwnSize(2);
    clearStickers();
    expect(getOwnCube().stickers[2]).toEqual(makeEmpty(2));
    expect(getOwnCube().stickers[3][0]).toBe("L");
  });

  it("keeps a pyramid beside the cubes, and how far it is", async () => {
    const start = makePyramid("y L R' U B' u");
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: PYRAMID,
        // Orange and white are on no pyramid.
        stickers: { [PYRAMID]: ["R", "D", ...readPyramidStickers(start)] },
      })
    );
    expect(getOwnCube().cubeSize).toBe(PYRAMID);
    expect(getOwnCube().stickers[PYRAMID]).toHaveLength(36);
    expect(getOwnCube().stickers[PYRAMID].slice(0, 2)).toEqual([null, null]);
    expect(getOwnCube().stickers[3]).toEqual(makeEmpty(3));

    // Red and blue stay the other way round when the solution goes on.
    setStickers(readPyramidStickers(start, true));
    expect(isOwnPyramidSwapped()).toBe(true);
    const setup = await findSetup(getOwnCube().stickers[PYRAMID], PYRAMID);
    const next = makePyramid(`${setup} R`);
    saveCube(next, `${setup} R`);
    expect(getOwnCube().stickers[PYRAMID]).toEqual(
      readPyramidStickers(next, true)
    );
    expect(getOwnCube().setups[PYRAMID]).toBe(`${setup} R`);
    clearStickers();
    expect(getOwnCube().stickers[PYRAMID]).toEqual(Array(36).fill(null));
    chooseOwnSize(3);
  });

  it("ignores what cannot be", () => {
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: 7,
        stickers: { 3: ["pink", "U", null, "U", "L"] },
        setups: { 3: "nonsense", 4: "R nonsense", 5: "7r" },
      })
    );
    const { cubeSize, stickers, setups } = getOwnCube();
    expect(cubeSize).toBe(3);
    // The centre stays what it is.
    expect(stickers[3].slice(0, 5)).toEqual([null, "U", null, "U", "U"]);
    expect(setups).toEqual({ 2: "", 3: "", 4: "", 5: "", pyraminx: "" });
    expect(stickers[4]).toEqual(makeEmpty(4));
    expect(COLOURS).toHaveLength(6);
  });
});

describe("sides that were held in another way", () => {
  const join = (sides) => [..."URFDLB"].flatMap((face) => [...sides[face]]);

  it("are turned until all the pieces exist", () => {
    // A real cube, as somebody showed it to the camera. Only the top was held right.
    const seen = join({
      U: "BBRRURRDD",
      R: "LLLRRURRU",
      F: "ULBFFFFFF",
      D: "FLLFDDUUB",
      L: "UULLLBRUD",
      B: "DDFBBDBBD",
    });
    expect(findProblem(seen, 3).id).toBe("noSuchPiece");
    const { stickers, sides } = straighten(seen, 3);
    expect(findProblem(stickers, 3)).toBeNull();
    expect(sides).toEqual([..."RFDLB"]);
    expect(straighten(stickers, 3)).toBeNull();

    // Photos of the same cube from two corners, each side row after row.
    const corners = getCorners(3).map((shown) =>
      shown.map(({ spots }) => spots.map((spot) => stickers[spot]).join(""))
    );
    expect(corners).toEqual([
      ["BBRRURRDD", "BFFLFFUFF", "LUULRRLRR"],
      ["UFFUDLBDL", "RLUULUDBL", "BBDBBDDDF"],
    ]);
  });

  it("are found although a colour is wrong", () => {
    const mix = "R U2 F' L D B2 R' U F2 L'";
    const right = readStickers(makeCube(mix));
    right[2] = right[2] === "D" ? "L" : "D";
    const seen = turnFace(turnFace(right, "B"), "L");
    expect(straighten(seen, 3)).toEqual({ stickers: right, sides: ["L", "B"] });
  });

  it("are found on a 4x4, although two colours are wrong", () => {
    const mix = "x r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D";
    const right = readBigCube(mix);
    const other = right.findIndex((colour) => colour !== right[2]);
    const known = swap(right, [2, other]);
    const seen = turnFace(turnFace(turnFace(known, "B"), "L"), "L");
    expect(straighten(seen, 4)).toEqual({ stickers: known, sides: ["L", "B"] });
  });

  it("are found on a 5x5, although two colours are wrong", () => {
    const right = readHugeCube(
      "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D"
    );
    const other = right.findIndex((colour) => colour !== right[1]);
    const known = swap(right, [1, other]);
    const seen = turnFace(turnFace(turnFace(known, "B"), "L"), "L");
    const straight = { stickers: known, sides: ["L", "B"] };
    expect(straighten(seen, 5)).toEqual(straight);
    // Its sides cannot be in another order.
    expect(putTogether(seen, 5)).toEqual(straight);
  });

  it("are put in order if they were shown in another one", () => {
    const right = readBigCube(
      "x r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D"
    );
    const mixedUp = swapSides(swapSides(right, "R", "U", 4), "L", "R", 4);
    const seen = turnFace(turnFace(mixedUp, "B"), "L");
    const moved = { stickers: right, sides: [], isMoved: true };
    expect(putTogether(seen, 4)).toEqual(moved);

    // Also with two wrong colours, which stay where they are.
    const other = right.findIndex((colour) => colour !== right[2]);
    const known = swap(right, [2, other]);
    expect(putTogether(swapSides(known, "D", "B", 4), 4)).toEqual({
      ...moved,
      stickers: known,
    });

    // Nothing to move.
    expect(putTogether(right, 4)).toBeNull();
    expect(putTogether(turnFace(right, "U"), 4)).toEqual({
      stickers: right,
      sides: ["U"],
    });
    expect(putTogether(makeEmpty(4), 4)).toBeNull();
  });

  it("change places, and look the same as before in the pictures", () => {
    const right = readBigCube(
      "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r'"
    );
    const look = (stickers, face) =>
      getCorners(4)
        .flat()
        .find((side) => side.face === face)
        .spots.map((spot) => stickers[spot]);
    const swapped = swapSides(right, "F", "L", 4);
    expect(look(swapped, "F")).toEqual(look(right, "L"));
    expect(look(swapped, "L")).toEqual(look(right, "F"));
    for (const face of "URDB") {
      expect(look(swapped, face)).toEqual(look(right, face));
    }
    // If that makes the cube right, sides that were held in another way are turned too.
    expect(swapSides(turnFace(swapped, "F"), "L", "F", 4)).toEqual(right);
  });

  it("are left alone while something is missing", () => {
    expect(straighten(makeEmpty(3), 3)).toBeNull();
    expect(straighten(makeEmpty(2), 2)).toBeNull();
  });

  it("turn clockwise, like the moves", () => {
    // A turn of the front also takes the sides around it along.
    const front = (stickers) => getSpots(3, "F").map((spot) => stickers[spot]);
    expect(front(turnFace(readStickers(makeCube("R U")), "F"))).toEqual(
      front(readStickers(makeCube("R U F")))
    );
  });

  it("have the same centres around them as the cube of the app", () => {
    expect(getNeighbours("F")).toEqual({
      top: "U",
      before: "L",
      next: "R",
      bottom: "D",
    });
    expect(getNeighbours("U")).toMatchObject({ top: "B", next: "R" });
    expect(getNeighbours("D")).toMatchObject({ top: "F", next: "R" });
    expect(getNeighbours("B")).toMatchObject({ top: "U", next: "L" });
  });
});
