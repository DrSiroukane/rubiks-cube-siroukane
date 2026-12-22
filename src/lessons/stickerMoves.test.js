import { describe, expect, it } from "vitest";
import { makeCube } from "../logic/moves3x3.js";
import { viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

const LAYERS = [..."UDLRFBMESudlrfbxyz"];

// Every piece is somewhere else, so that a wrong turn cannot go unnoticed.
const MIXED = "R U2 F' L D B' R' U";

describe("turnStickers", () => {
  it.each(LAYERS)("turns %s like the real cube", (layer) => {
    const view = viewStickers(makeCube(MIXED));
    for (const move of [layer, `${layer}2`, `${layer}'`]) {
      expect(turnStickers(view, move)).toEqual(
        viewStickers(makeCube(`${MIXED} ${move}`))
      );
    }
  });

  it("does nothing without moves, and does several in a row", () => {
    const view = viewStickers(makeCube(""));
    expect(turnStickers(view, "")).toEqual(view);
    expect(turnStickers(view, MIXED)).toEqual(viewStickers(makeCube(MIXED)));
  });
});
