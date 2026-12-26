// Arrows on the cube that show which layers turn next, and in which direction.
import * as THREE from "three";

const COLOR = 0x00e5ff;

// All sizes are in widths of a layer.
const SHAFT = 0.14;
const HEAD = 0.34;
const HEAD_LENGTH = 0.45;
const OUTLINE = 0.06;
const ABOVE_STICKERS = 0.04;

// A part of the width of the cube.
const LENGTH = 0.8;

const AXES = ["x", "y", "z"];
const FRONT = new THREE.Vector3(0, 0, 1);

// Points to the right, from the middle. A half turn has two heads. The border makes
// it bigger on all sides.
const makeGeometry = (length, numHeads, border = 0) => {
  const end = length / 2;
  const neck = end - HEAD_LENGTH * numHeads;
  const shaft = SHAFT + border;
  const upperHalf = [
    [-end - border, shaft],
    [neck - border, shaft],
  ];
  for (let i = 0; i < numHeads; i++) {
    const start = neck + i * HEAD_LENGTH;
    const isLast = i === numHeads - 1;
    // The tip is sharp, so its border is longer.
    upperHalf.push([start - border, HEAD + border * 1.6]);
    upperHalf.push(
      isLast
        ? [start + HEAD_LENGTH + border * 1.6, 0]
        : [start + HEAD_LENGTH - border, shaft]
    );
  }
  const lowerHalf = upperHalf
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => [x, -y]);
  const points = [...upperHalf, ...lowerHalf];
  return new THREE.ShapeGeometry(
    new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))
  );
};

// Where the arrows of a turn go: one on each side of each layer, so that some can
// be seen from everywhere. The quaternion is the turn, and the positions are those
// of the pieces that it moves.
export const placeArrows = (quaternion, positions, cubeSize) => {
  const { x, y, z } = quaternion;
  const axis = new THREE.Vector3(x, y, z).normalize().round();
  const axisName = AXES.find((name) => axis[name] !== 0);
  const layers = [...new Set(positions.map((position) => position[axisName]))];
  const sides = AXES.filter((name) => name !== axisName).flatMap((name) =>
    [1, -1].map((sign) => {
      const side = new THREE.Vector3();
      side[name] = sign;
      return side;
    })
  );
  // The layers from front to back are seen from the side, so there the arrows rise
  // from the cube, to face the front as well.
  const isTilted = axisName === "z";
  return layers.flatMap((layer) =>
    sides.map((side) => {
      const direction = new THREE.Vector3().crossVectors(axis, side);
      const position = side
        .clone()
        .multiplyScalar(cubeSize / 2 + (isTilted ? HEAD : 0));
      position[axisName] = layer;
      const normal = isTilted
        ? side.clone().add(FRONT).normalize()
        : side.clone();
      return { position, direction, normal };
    })
  );
};

export const createTurnArrows = () => {
  const group = new THREE.Group();
  // These stay, as preparing them again for each move takes time on a phone.
  const material = new THREE.MeshBasicMaterial({
    color: COLOR,
    side: THREE.DoubleSide,
  });
  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.DoubleSide,
  });
  let geometries = [];

  const hide = () => {
    group.removeFromParent();
    group.clear();
    geometries.forEach((geometry) => geometry.dispose());
    geometries = [];
  };

  const dispose = () => {
    hide();
    material.dispose();
    outlineMaterial.dispose();
  };

  // places: other ones than on a cube, where the arrows can also have another size.
  const show = ({
    quaternion,
    positions,
    cubeSize,
    numTurns,
    places = placeArrows(quaternion, positions, cubeSize),
  }) => {
    hide();
    const layersByLength = new Map();
    const getLayers = (length) => {
      if (!layersByLength.has(length)) {
        const geometry = makeGeometry(length, numTurns);
        const outlineGeometry = makeGeometry(length, numTurns, OUTLINE);
        geometries.push(geometry, outlineGeometry);
        // A bigger one in the middle is the outline, to stand out on every colour. The
        // last one is for looking from behind.
        layersByLength.set(length, [
          [geometry, material, ABOVE_STICKERS],
          [outlineGeometry, outlineMaterial, ABOVE_STICKERS / 2],
          [geometry, material, 0],
        ]);
      }
      return layersByLength.get(length);
    };
    for (const place of places) {
      const { position, direction, normal, size = 1 } = place;
      const layers = getLayers(place.length ?? cubeSize * LENGTH);
      const up = new THREE.Vector3().crossVectors(normal, direction);
      const basis = new THREE.Matrix4().makeBasis(direction, up, normal);
      for (const [shape, color, height] of layers) {
        const arrow = new THREE.Mesh(shape, color);
        arrow.position.copy(position).addScaledVector(normal, height);
        arrow.quaternion.setFromRotationMatrix(basis);
        arrow.scale.setScalar(size);
        group.add(arrow);
      }
    }
  };

  return { group, show, hide, dispose };
};
