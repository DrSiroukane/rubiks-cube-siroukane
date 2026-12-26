// The signs on the stickers of the 3D cube. They belong to the pieces, so they turn along.
import * as THREE from "three";
import { SIGNS } from "./shapes";

// In the units of a piece, which goes from -1 to 1 on every side.
const SIZE = 0.38;
const ABOVE_STICKER = 1.012;

const NORMALS = {
  up: [0, 1, 0],
  down: [0, -1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};
const FRONT = new THREE.Vector3(0, 0, 1);

const placeOnCube = (face) => {
  const normal = new THREE.Vector3(...NORMALS[face]);
  return {
    position: normal.clone().multiplyScalar(ABOVE_STICKER),
    quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, normal),
    size: SIZE,
  };
};

const toVectors = (points) => points.map(([x, y]) => new THREE.Vector2(x, y));

export const createStickerSigns = () => {
  let isOn = false;
  // Made when they are needed, and shared by all the stickers.
  let shared = null;

  const makeShared = () =>
    Object.fromEntries(
      Object.entries(SIGNS).map(([letter, { points, hole, ink }]) => {
        const shape = new THREE.Shape(toVectors(points));
        if (hole) shape.holes.push(new THREE.Path(toVectors(hole)));
        return [
          letter,
          {
            geometry: new THREE.ShapeGeometry(shape),
            material: new THREE.MeshBasicMaterial({ color: ink }),
          },
        ];
      })
    );

  // letters: the sign on each face of the piece, if it has one.
  // getPlace: where it goes on that face.
  const update = (uiPiece, letters, getPlace = placeOnCube) => {
    uiPiece.clear();
    if (!isOn) return;
    shared ??= makeShared();
    Object.entries(letters).forEach(([face, letter]) => {
      if (!shared[letter]) return;
      const { geometry, material } = shared[letter];
      const sign = new THREE.Mesh(geometry, material);
      sign.name = "sign";
      const { position, quaternion, size } = getPlace(face);
      sign.quaternion.copy(quaternion);
      sign.position.copy(position);
      sign.scale.setScalar(size);
      uiPiece.add(sign);
    });
  };

  const dispose = () => {
    Object.values(shared ?? {}).forEach(({ geometry, material }) => {
      geometry.dispose();
      material.dispose();
    });
    shared = null;
  };

  const setOn = (value) => {
    isOn = value;
  };

  return { update, setOn, dispose };
};
