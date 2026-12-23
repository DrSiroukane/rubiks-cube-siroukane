import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { parseMove } from "./logic/moves3x3.js";
import { findTouchedPoint, getTurn } from "./swipe.js";

const SIZE = { width: 360, height: 250 };

const makeCamera = (...position) => {
  const camera = new THREE.PerspectiveCamera(
    34,
    SIZE.width / SIZE.height,
    1,
    100
  );
  camera.position.set(...position);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  return camera;
};

const toPixels = (camera, point) => {
  const { x, y } = point.clone().project(camera);
  return new THREE.Vector2((x * SIZE.width) / 2, (y * SIZE.height) / 2);
};

const isSameLayer = (move, { x, y, z }) =>
  move.coordsList.some(
    ([a, b, c]) =>
      a === Math.round(x) && b === Math.round(y) && c === Math.round(z)
  );

// Every sticker that the camera sees, in every direction that it can go.
const makeSwipes = (camera, cubeSize) => {
  const places = cubeSize === 2 ? [-0.5, 0.5] : [-1, 0, 1];
  const swipes = [];
  for (const [index, axis] of ["x", "y", "z"].entries()) {
    const side = Math.sign(camera.position[axis]);
    const [across, along] = ["x", "y", "z"].filter((_, i) => i !== index);
    for (const a of places) {
      for (const b of places) {
        const sticker = new THREE.Vector3();
        sticker[axis] = (side * cubeSize) / 2;
        sticker[across] = a;
        sticker[along] = b;
        for (const direction of [across, along]) {
          for (const sign of [1, -1]) {
            const movement = new THREE.Vector3();
            movement[direction] = sign;
            swipes.push({ sticker, movement, axis });
          }
        }
      }
    }
  }
  return swipes;
};

describe("swipes", () => {
  it.each([
    [3, "the front, the right and the top", [4, 4, 12]],
    [3, "below", [4, -4, 12]],
    [3, "the back", [-5, 6, -9]],
    [3, "the left", [-9, 5, 6]],
    [2, "the front, the right and the top", [3, 3, 8]],
    [2, "the back and below", [-3, -4, -8]],
  ])("push a sticker of a %ix cube, seen from %s", (cubeSize, _name, place) => {
    const camera = makeCamera(...place);
    const swipes = makeSwipes(camera, cubeSize);
    expect(swipes).toHaveLength(3 * cubeSize ** 2 * 4);
    for (const { sticker, movement, axis } of swipes) {
      const start = toPixels(camera, sticker);
      const end = toPixels(camera, sticker.clone().add(movement));
      const touched = findTouchedPoint(
        camera,
        new THREE.Vector2(
          (2 * start.x) / SIZE.width,
          (2 * start.y) / SIZE.height
        ),
        cubeSize
      );
      expect(touched.distanceTo(sticker)).toBeLessThan(0.001);

      const move = parseMove(
        getTurn(camera, SIZE, touched, end.clone().sub(start), cubeSize)
      );
      // The corners of a 2x2 are those of a 3x3.
      const piece = sticker.clone();
      if (cubeSize === 2) piece.multiplyScalar(2);
      piece[axis] = Math.sign(sticker[axis]);
      expect(isSameLayer(move, piece)).toBe(true);

      // The same turn as three-app.js shows, which has the rows as columns.
      const matrix = new THREE.Matrix3()
        .set(...move.rotationMatrix3.toArray().flat())
        .transpose();
      const moved = sticker.clone().applyMatrix3(matrix);
      expect(moved.sub(sticker).dot(movement)).toBeGreaterThan(0.4);
      expect(move.numTurns).toBe(1);
    }
  });

  it("follow the closest direction when the finger is not exact", () => {
    const camera = makeCamera(4, 4, 12);
    const point = new THREE.Vector3(1, 0, 1.5);
    const swipe = (x, y) =>
      getTurn(camera, SIZE, point, new THREE.Vector2(x, y));
    expect(swipe(5, 30)).toBe("R");
    expect(swipe(-8, -30)).toBe("R'");
    expect(swipe(30, 6)).toBe("E");
    expect(swipe(-30, 6)).toBe("E'");
  });

  it("miss when they start beside the cube", () => {
    const camera = makeCamera(4, 4, 12);
    expect(findTouchedPoint(camera, new THREE.Vector2(-0.95, 0.9))).toBeNull();
  });
});
