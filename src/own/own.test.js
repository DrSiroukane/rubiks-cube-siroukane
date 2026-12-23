import { beforeEach, describe, expect, it } from "vitest";
import { exportFacelets } from "../logic/notation.js";
import {
  isMiniSolved,
  isSolvedHoweverHeld,
  makeCube,
} from "../logic/moves3x3.js";
import { solveLikeBeginner } from "../lessons/beginnerSolver.js";
import { solveMini } from "../lessons/miniSolver.js";
import {
  COLOURS,
  FACES,
  findProblem,
  getSpots,
  makeEmpty,
} from "./facelets.js";
import {
  chooseOwnSize,
  clearStickers,
  findSetup,
  getOwnCube,
  setSticker,
} from "./ownCube.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 25 },
    () => pickRandom([..."UDLRFB"]) + pickRandom(["", "2", "'"])
  ).join(" ");

// What somebody sees who looks at each side of this cube.
const readCube = (algorithm, cubeSize = 3) => {
  const facelets = exportFacelets(makeCube(algorithm));
  // The up face is read from front to back.
  const seen = [
    ...facelets.slice(6, 9),
    ...facelets.slice(3, 6),
    ...facelets.slice(0, 3),
    ...facelets.slice(9),
  ];
  const spots = FACES.flatMap((face) => getSpots(cubeSize, face));
  return seen.map((colour, index) => (spots.includes(index) ? colour : null));
};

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

  it("needs no moves for a solved one", async () => {
    expect(await findSetup(readCube(""), 3)).toBe("");
    expect(await findSetup(readCube("y", 2), 2)).toBe("y");
  });
});

describe("what the browser remembers of it", () => {
  beforeEach(() => window.localStorage.clear());

  it("keeps the colours of both sizes", () => {
    setSticker(0, "L");
    chooseOwnSize(2);
    setSticker(0, "F");
    expect(getOwnCube().stickers[3][0]).toBe("L");
    expect(getOwnCube().stickers[2][0]).toBe("F");
    clearStickers();
    expect(getOwnCube().stickers[2]).toEqual(makeEmpty(2));
    expect(getOwnCube().stickers[3][0]).toBe("L");
  });

  it("ignores what cannot be", () => {
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: 7,
        stickers: { 3: ["pink", "U", null, "U", "L"] },
        setups: { 3: "nonsense" },
      })
    );
    const { cubeSize, stickers, setups } = getOwnCube();
    expect(cubeSize).toBe(3);
    // The centre stays what it is.
    expect(stickers[3].slice(0, 5)).toEqual([null, "U", null, "U", "U"]);
    expect(setups).toEqual({ 2: "", 3: "" });
    expect(COLOURS).toHaveLength(6);
  });
});
