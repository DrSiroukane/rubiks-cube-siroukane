import { beforeEach, describe, expect, it } from "vitest";
import { parseMove } from "./logic/moves3x3.js";
import {
  TURN_MODES,
  getNextTurnMode,
  getSwipedTurn,
  getTurnMode,
  getTurnModes,
  saveTurnMode,
  widenTurn,
} from "./turnModes.js";

const chooseNextTurnMode = (modes) =>
  saveTurnMode(getNextTurnMode(getTurnMode(), modes));

const FACES = [..."UDLRFB"];

describe("turn modes", () => {
  beforeEach(() => window.localStorage.clear());

  it("lock the middle, unlock it, or turn two layers together", () => {
    expect(getSwipedTurn("R'", "faces")).toBe("R'");
    expect(getSwipedTurn("M'", "faces")).toBeNull();
    expect(getSwipedTurn("R'", "layers")).toBe("R'");
    expect(getSwipedTurn("M'", "layers")).toBe("M'");
    expect(getSwipedTurn("R'", "wide")).toBe("r'");
    expect(getSwipedTurn("M'", "wide")).toBeNull();
  });

  it("turn two layers when an inner one of a big cube is touched", () => {
    expect(getSwipedTurn("2R'", "layers")).toBe("r'");
    expect(getSwipedTurn("2R'", "wide")).toBe("r'");
    expect(getSwipedTurn("R'", "layers")).toBe("R'");
    expect(getSwipedTurn("2R'", "faces")).toBeNull();
  });

  it("turn one inner layer alone in the lessons about half edges", () => {
    expect(getSwipedTurn("2R'", "inner")).toBe("2R'");
    expect(getSwipedTurn("R'", "inner")).toBe("R'");
    expect(widenTurn("2R", "inner")).toBe("2R");
  });

  it("never lock the inner layers of a big cube", () => {
    const modes = getTurnModes(4);
    expect(modes).toEqual(["layers", "wide"]);
    // The faces are what the user chose for the 3x3.
    chooseNextTurnMode(modes);
    expect(getTurnMode()).toBe("wide");
    chooseNextTurnMode(modes);
    expect(getTurnMode()).toBe("layers");
    expect(getTurnModes(3)).toEqual(TURN_MODES);
  });

  it("only widen the faces", () => {
    expect(["R", "x", "M", "r"].map((turn) => widenTurn(turn, "wide"))).toEqual(
      ["r", "x", "M", "r"]
    );
    expect(widenTurn("R", "faces")).toBe("R");
  });

  it.each(FACES)("know %sw as the same move", (face) => {
    expect(parseMove(widenTurn(face, "wide"))).toBe(parseMove(`${face}w`));
  });

  it("are chosen one after the other, and remembered", () => {
    expect(getTurnMode()).toBe("faces");
    const chosen = TURN_MODES.map(() => {
      chooseNextTurnMode();
      return getTurnMode();
    });
    expect(chosen).toEqual(["layers", "wide", "faces"]);
    window.localStorage.setItem("rubiks-cube-turn-mode", '{"mode":"other"}');
    expect(getTurnMode()).toBe("faces");
  });
});
