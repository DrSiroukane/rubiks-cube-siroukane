import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  OPPOSITE_CORNERS,
  getSolvedPyramid,
  parseAlgorithm,
} from "./pyramidMoves.js";
import { createPyramidShape } from "./pyramidShape.js";

const SIZE = { width: 360, height: 250 };
const DISTANCE = 13;

const shape = createPyramidShape();
const { holder } = shape;

const makeCamera = ({ angle, height = shape.height }) => {
  const camera = new THREE.PerspectiveCamera(
    34,
    SIZE.width / SIZE.height,
    1,
    100
  );
  const { x, y, z } = new THREE.Vector3(
    Math.sin(angle),
    height,
    Math.cos(angle)
  )
    .normalize()
    .multiplyScalar(DISTANCE);
  camera.position.set(x, y, z);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  return camera;
};

const CAMERAS = Object.entries(shape.looks).map(([side, look]) => [
  side,
  makeCamera(look),
]);

const PIECES = getSolvedPyramid();

// Like the 3D app has them, in the solved position.
const UI_PIECES = PIECES.map((piece) => {
  const geometry = shape.makePieceGeometry(piece, () => new THREE.Color());
  const mesh = new THREE.Mesh(geometry, shape.material);
  mesh.userData = piece.id;
  holder.add(mesh);
  return mesh;
});

const STICKERS = PIECES.flatMap((piece) =>
  Object.entries(shape.getSignPlaces(piece)).map(
    ([localFace, { position, quaternion }]) => ({
      piece,
      face: piece.faces[localFace],
      position,
      normal: new THREE.Vector3(0, 0, 1).applyQuaternion(quaternion),
    })
  )
);

const toScreen = (camera, point) =>
  holder.localToWorld(point.clone()).project(camera);

const touch = (camera, point) => {
  const { x, y } = toScreen(camera, point);
  return shape.findTouched(camera, new THREE.Vector2(x, y), UI_PIECES);
};

const toPixels = (camera, point) => {
  const { x, y } = toScreen(camera, point);
  return new THREE.Vector2((x * SIZE.width) / 2, (y * SIZE.height) / 2);
};

// Where a turn takes a point of the solved pyramid.
const turnPoint = (notation, point) => {
  const [{ rotationMatrix3 }] = parseAlgorithm(notation);
  const matrix = new THREE.Matrix3()
    .set(...rotationMatrix3.toArray().flat())
    .transpose();
  return point.clone().applyMatrix3(matrix);
};

describe("the shape of a pyramid", () => {
  it("has a sticker for each colour of a piece, without broken points", () => {
    expect(STICKERS).toHaveLength(36);
    for (const { geometry } of UI_PIECES) {
      for (const value of geometry.getAttribute("position").array) {
        expect(Number.isFinite(value)).toBe(true);
      }
    }
  });

  it("has pieces with round edges, like a cube", () => {
    const getPoints = ({ geometry }) => {
      const { array } = geometry.getAttribute("position");
      return Array.from({ length: array.length / 3 }, (_, index) =>
        new THREE.Vector3().fromArray(array, index * 3)
      );
    };
    const isInsideOut = ({ geometry }) => {
      // Every triangle shows its outer side, away from the middle of the piece.
      const points = getPoints({ geometry });
      const middle = points
        .reduce((sum, point) => sum.add(point), new THREE.Vector3())
        .divideScalar(points.length);
      return Array.from({ length: points.length / 3 }, (_, index) =>
        points.slice(index * 3, index * 3 + 3)
      ).some(([a, b, c]) => {
        const normal = b.clone().sub(a).cross(c.clone().sub(a));
        return normal.dot(a.clone().sub(middle)) < -1e-9;
      });
    };
    expect(UI_PIECES.filter(isInsideOut)).toEqual([]);

    // The tips do not reach as far as a sharp pyramid would.
    const farthest = Math.max(
      ...UI_PIECES.flatMap(getPoints).map((point) => point.length())
    );
    const sharpCorner = 1.52 * 3 * Math.sqrt(3 / 8);
    expect(farthest).toBeLessThan(sharpCorner - 0.1);
    expect(farthest).toBeGreaterThan(sharpCorner - 0.25);
  });

  it.each(CAMERAS)("fits in the picture: %s", (_, camera) => {
    for (const { position } of STICKERS) {
      const { x, y } = toScreen(camera, position);
      expect(Math.abs(x)).toBeLessThan(1);
      expect(Math.abs(y)).toBeLessThan(1);
    }
  });

  it.each(CAMERAS)("knows what is under a finger: %s", (_, camera) => {
    let numTouched = 0;
    for (const { piece, face, position } of STICKERS) {
      const touched = touch(camera, position);
      // The ones at the back have another piece before them.
      if (!touched || touched.point.distanceTo(position) > 0.05) continue;
      expect(touched).toMatchObject({ id: piece.id, face });
      numTouched++;
    }
    expect(numTouched).toBeGreaterThanOrEqual(9);
  });

  it("misses beside the pyramid", () => {
    const [[, camera]] = CAMERAS;
    const corner = new THREE.Vector2(-0.95, 0.9);
    expect(shape.findTouched(camera, corner, UI_PIECES)).toBeNull();
  });
});

describe("swipes on a pyramid", () => {
  it.each(CAMERAS)("turn what is under the finger along: %s", (_, camera) => {
    for (const { piece, position, normal } of STICKERS) {
      const touched = touch(camera, position);
      if (!touched || touched.point.distanceTo(position) > 0.05) continue;
      const turns = new Set();
      for (let angle = 0; angle < 360; angle += 15) {
        const swipe = new THREE.Vector2(30, 0).rotateAround(
          new THREE.Vector2(),
          (angle * Math.PI) / 180
        );
        const turn = shape.getTurn(camera, SIZE, touched, swipe);
        if (!turn) continue;
        turns.add(turn);
        expect(shape.isMove(turn)).toBe(true);
        expect(turn[0] === turn[0].toLowerCase()).toBe(Boolean(piece.isTip));
        // The corner itself is on this face, or it would turn out of the picture.
        expect(turn[0].toUpperCase()).not.toBe(OPPOSITE_CORNERS[touched.face]);
        const [move] = parseAlgorithm(turn);
        expect(
          move.coordsList.some(
            ([x, y, z]) => x === piece.x && y === piece.y && z === piece.z
          )
        ).toBe(true);
        // The middle of the row begins to go where the finger goes.
        const axis = turnAxis(turn);
        const row = normal.clone().cross(axis).normalize();
        const middle = position
          .clone()
          .addScaledVector(row, -position.dot(row));
        const moved = middle.clone().applyAxisAngle(axis, 0.05);
        const onScreen = toPixels(camera, moved).sub(toPixels(camera, middle));
        expect(onScreen.dot(swipe)).toBeGreaterThan(0);
      }
      expect(turns.size).toBeGreaterThanOrEqual(2);
    }
  });
});

// The axis of a turn by less than half a circle, from three points that it moves.
const turnAxis = (notation) => {
  const x = turnPoint(notation, new THREE.Vector3(1, 0, 0));
  const y = turnPoint(notation, new THREE.Vector3(0, 1, 0));
  const z = turnPoint(notation, new THREE.Vector3(0, 0, 1));
  return new THREE.Vector3(y.z - z.y, z.x - x.z, x.y - y.x).normalize();
};
