import { beforeEach, describe, expect, it } from "vitest";
import {
  chooseWideLetters,
  getWideLetters,
  writeMoves,
} from "./wideLetters.js";

describe("the letters of a turn of two layers", () => {
  beforeEach(() => window.localStorage.clear());

  it("stay small until the user chooses the other way", () => {
    expect(writeMoves("r U2 x l'")).toBe("r U2 x l'");
    chooseWideLetters("w");
    expect(writeMoves("r U2 x r' M u2 f d l b'")).toBe(
      "Rw U2 x Rw' M Uw2 Fw Dw Lw Bw'"
    );
    expect(writeMoves("(R U R' U') y z2 3r")).toBe("(R U R' U') y z2 3Rw");
    expect(writeMoves("Rw")).toBe("Rw");
  });

  it("ignore what is not valid", () => {
    window.localStorage.setItem("rubiks-cube-wide-letters", '{"wide":"big"}');
    expect(getWideLetters()).toBe("small");
  });
});
