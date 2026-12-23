import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { SIGNS, getSignPath } from "./shapes.js";
import { createStickerSigns } from "./stickerSigns.js";

const LETTERS = Object.keys(SIGNS);

describe("the signs of the colours", () => {
  it("are all different", () => {
    expect(LETTERS).toHaveLength(6);
    expect(new Set(LETTERS.map(getSignPath)).size).toBe(6);
    expect(new Set(LETTERS.map((letter) => SIGNS[letter].colour)).size).toBe(6);
  });

  it("stay inside of their sticker", () => {
    LETTERS.flatMap((letter) => SIGNS[letter].points).forEach(([x, y]) =>
      expect(Math.hypot(x, y)).toBeLessThan(1.2)
    );
  });

  it("are on the faces of a piece only when they are wanted", () => {
    const signs = createStickerSigns();
    const piece = new THREE.Mesh();
    const faces = { up: "U", front: "F", left: undefined };
    signs.update(piece, faces);
    expect(piece.children).toHaveLength(0);

    signs.setOn(true);
    signs.update(piece, faces);
    signs.update(piece, faces);
    expect(piece.children.map(({ name }) => name)).toEqual(["sign", "sign"]);
    // Just above the sticker, and facing the same way.
    const [up] = piece.children;
    expect(up.position.y).toBeGreaterThan(1);
    const direction = new THREE.Vector3(0, 0, 1).applyQuaternion(up.quaternion);
    expect(direction.y).toBeCloseTo(1);

    signs.setOn(false);
    signs.update(piece, faces);
    expect(piece.children).toHaveLength(0);
    signs.dispose();
  });
});
