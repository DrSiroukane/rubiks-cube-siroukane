import { beforeEach, describe, expect, it } from "vitest";
import { parseMove } from "./logic/moves3x3.js";
import {
  TURN_MODES,
  chooseNextTurnMode,
  getSwipedTurn,
  getTurnMode,
  widenTurn,
} from "./turnModes.js";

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
