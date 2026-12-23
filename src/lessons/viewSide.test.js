import { describe, expect, it } from "vitest";
import { STEPS, makeCase } from "./lessons";
import { getPieceName } from "./stages";
import { findBestSide, findTurnedSide } from "./viewSide";
import * as moves3x3 from "../logic/moves3x3";

const { invertAlgorithm, makeCube } = moves3x3;

// The moves solve these pieces.
const look = (moves, names = []) => {
  const cube = makeCube(invertAlgorithm(moves));
  return findBestSide({
    moves,
    ids: cube
      .filter((piece) => names.includes(getPieceName(piece)))
      .map(({ id }) => id),
    cube,
    endCube: makeCube(""),
  });
};

describe("findBestSide", () => {
  it("shows the side that turns", () => {
    expect(look("R U R' U'")).toBe("right");
    expect(look("L' U' L U")).toBe("left");
    expect(look("r U R' U'")).toBe("right");
    expect(look("l' U' L U")).toBe("left");
  });

  it("does not matter for the other layers, or for both sides", () => {
    expect(look("U F U' F'")).toBe(null);
    expect(look("M2 U M2")).toBe(null);
    expect(look("U R U' L' U R' U' L")).toBe(null);
    expect(look("y")).toBe(null);
  });

  it("shows where a pair goes in", () => {
    expect(look("R U R'", ["DRF", "RF"])).toBe("right");
    expect(look("L' U' L", ["DLF", "LF"])).toBe("left");
    // At the back.
    expect(look("R' U R", ["DRB", "RB"])).toBe("farRight");
    expect(look("L U' L'", ["DLB", "LB"])).toBe("farLeft");
  });

  it("does not look at where the pieces were before the cube turned", () => {
    expect(look("y' R U R'", ["DRF", "RF"])).toBe("right");
  });
});

describe("findTurnedSide", () => {
  const find = (moves) => findTurnedSide(moves.split(" ").filter(Boolean));

  it("follows the user", () => {
    expect(find("")).toBe(null);
    expect(find("U F2")).toBe(null);
    expect(find("R U R'")).toBe("right");
    expect(find("U L'")).toBe("left");
    expect(find("U L' U L F U F'")).toBe("left");
    expect(find("2L U l")).toBe("left");
  });

  it("waits until the user has stopped with the other side", () => {
    expect(find("R U R' L'")).toBe("right");
    expect(find("U R U' L' U R' U' L")).toBe("right");
    expect(find("R U R' U' F' L' U' L")).toBe("left");
  });
});

describe("the exercises", () => {
  it("only use names of layers that the sides know", () => {
    STEPS.filter(({ moves, cases }) => moves || cases).forEach((step) => {
      const { solution } = makeCase(step);
      expect(solution).toMatch(/^[2UDLRFBMESudlrfbxyz' ]+$/);
    });
  });
});
