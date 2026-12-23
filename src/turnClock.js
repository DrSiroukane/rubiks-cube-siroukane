// A clock on the face that turns. The numbers stay where they are, and the hand turns
// along with the face: from 12 to 3 for R, to 9 for R' and to 6 for R2.
import * as THREE from "three";
import { HOURS, getHour, getSideOfHour } from "./lessons/clock";

const COLOR = "#00e5ff";
const BACKGROUND = "#101010";

// All sizes are in widths of a layer, and of a cube with three layers.
const HOUR_DISTANCE = 0.93;
const HOUR_RADIUS = 0.34;
const HAND_LENGTH = 0.56;
const HAND_WIDTH = 0.09;
const HAND_HEAD = 0.2;
const PATH_RADIUS = 1.36;
const PATH_WIDTH = 0.06;
const PATH_HEAD = 0.17;
const OUTLINE = 0.05;
const ABOVE_FACE = 0.05;

// The path leaves some room at both ends, in radians.
const PATH_START = 0.12;

const VECTORS = {
  R: [1, 0, 0],
  L: [-1, 0, 0],
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

const getVector = (face) => new THREE.Vector3(...VECTORS[face]);

const makePicture = (hour) => {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = BACKGROUND;
    context.fillRect(0, 0, 128, 128);
    context.fillStyle = "#ffffff";
    context.font = "bold 84px Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(hour, 64, 70);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  // It is often seen from aside.
  texture.anisotropy = 8;
  return texture;
};

const makeShape = (points) =>
  new THREE.ShapeGeometry(
    new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))
  );

// Points up, from the middle.
const makeHand = (border = 0) => {
  const width = HAND_WIDTH + border;
  const head = HAND_HEAD + border * 1.6;
  const neck = HAND_LENGTH - 0.26 - border;
  const tip = HAND_LENGTH + border * 1.6;
  return makeShape([
    [-width, -HAND_WIDTH - border],
    [-width, neck],
    [-head, neck],
    [0, tip],
    [head, neck],
    [width, neck],
    [width, -HAND_WIDTH - border],
  ]);
};

// The way from 12 to another number, around the outside. The turn is in radians, and
// clockwise if it is positive.
const makePath = (turn, border = 0) => {
  const direction = Math.sign(turn);
  const end = Math.abs(turn) - PATH_START;
  const headStart = end - 0.24;
  const at = (radius, angle) => [
    direction * radius * Math.sin(angle),
    radius * Math.cos(angle),
  ];
  const arc = (radius, from, to) =>
    Array.from({ length: 25 }, (_, i) =>
      at(radius, from + ((to - from) * i) / 24)
    );
  const width = PATH_WIDTH + border;
  const head = PATH_HEAD + border * 1.4;
  const gap = border / PATH_RADIUS;
  return makeShape([
    ...arc(PATH_RADIUS + width, PATH_START - gap, headStart - gap),
    at(PATH_RADIUS + head, headStart - gap),
    at(PATH_RADIUS, end + 1.6 * gap),
    at(PATH_RADIUS - head, headStart - gap),
    ...arc(PATH_RADIUS - width, headStart - gap, PATH_START - gap),
  ]);
};

const TURNS = { 3: Math.PI / 2, 6: Math.PI, 9: -Math.PI / 2 };

export const createTurnClock = () => {
  // The hand has its own group, to turn along with a layer.
  const face = new THREE.Group();
  const hand = new THREE.Group();
  const material = new THREE.MeshBasicMaterial({
    color: COLOR,
    side: THREE.DoubleSide,
  });
  const outlineMaterial = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.DoubleSide,
  });
  let geometries = [];
  let hourMaterials = null;

  const getHourMaterials = () =>
    (hourMaterials ??= HOURS.map(
      (hour) => new THREE.MeshBasicMaterial({ map: makePicture(hour) })
    ));

  const hide = () => {
    for (const group of [face, hand]) {
      group.removeFromParent();
      group.clear();
    }
    geometries.forEach((geometry) => geometry.dispose());
    geometries = [];
  };

  const dispose = () => {
    hide();
    [material, outlineMaterial, ...(hourMaterials ?? [])].forEach((each) => {
      each.map?.dispose();
      each.dispose();
    });
  };

  const add = (group, geometry, color, height) => {
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, color);
    mesh.name = "clock";
    mesh.position.z = height;
    group.add(mesh);
    return mesh;
  };

  // move: such as R'. hasPath: false to only show the clock, and not where 12 goes.
  const show = ({ move, cubeSize, hasPath = true }) => {
    hide();
    const [letter] = move;
    const normal = getVector(letter);
    const up = getVector(getSideOfHour(letter, 12));
    const right = getVector(getSideOfHour(letter, 3));
    const basis = new THREE.Matrix4().makeBasis(right, up, normal);
    for (const group of [face, hand]) {
      group.quaternion.setFromRotationMatrix(basis);
      group.position.copy(normal).multiplyScalar(cubeSize / 2 + ABOVE_FACE);
      group.scale.setScalar(cubeSize / 3);
    }

    HOURS.forEach((hour, i) => {
      const angle = (hour / 12) * 2 * Math.PI;
      const picture = add(
        face,
        new THREE.CircleGeometry(HOUR_RADIUS, 32),
        getHourMaterials()[i],
        0.02
      );
      picture.name = `clock-${hour}`;
      picture.position.x = HOUR_DISTANCE * Math.sin(angle);
      picture.position.y = HOUR_DISTANCE * Math.cos(angle);
    });
    add(hand, makeHand(), material, 0.02);
    add(hand, makeHand(OUTLINE), outlineMaterial, 0.01);
    if (hasPath) {
      const turn = TURNS[getHour(move)];
      add(face, makePath(turn), material, 0.02);
      add(face, makePath(turn, OUTLINE), outlineMaterial, 0.01);
    }
  };

  return { face, hand, show, hide, dispose };
};
