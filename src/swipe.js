// Turns a swipe over a cube into a move, like pushing a real cube with a
// finger. The cube never moves in space, only the camera goes around it.
import * as THREE from "three";

const MIN_SWIPE = 12;

const AXES = ["x", "y", "z"];

// From the negative to the positive side of each axis.
const LAYERS = {
  2: { x: ["L", "R"], y: ["D", "U"], z: ["B", "F"] },
  3: { x: ["L", "M", "R"], y: ["D", "E", "U"], z: ["B", "S", "F"] },
  4: {
    x: ["L", "2L", "2R", "R"],
    y: ["D", "2D", "2U", "U"],
    z: ["B", "2B", "2F", "F"],
  },
  5: {
    x: ["L", "2L", "M", "2R", "R"],
    y: ["D", "2D", "E", "2U", "U"],
    z: ["B", "2B", "S", "2F", "F"],
  },
};

// Seen from the positive side of their axis, these turn counter-clockwise. A
// middle layer turns like the face that it is named after: L, D and F. The other
// inner layers turn like the face in their name.
const COUNTER_CLOCKWISE = ["L", "M", "D", "E", "B"];

const makeCubeBox = (cubeSize) =>
  new THREE.Box3().setFromCenterAndSize(
    new THREE.Vector3(),
    new THREE.Vector3(cubeSize, cubeSize, cubeSize)
  );

// Screen positions go from -1 to 1, with y up, as three.js has them.
export const findTouchedPoint = (camera, screenPosition, cubeSize = 3) => {
  camera.updateMatrixWorld();
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(screenPosition, camera);
  return raycaster.ray.intersectBox(makeCubeBox(cubeSize), new THREE.Vector3());
};

const getAxisVector = (axis) => {
  const vector = new THREE.Vector3();
  vector[axis] = 1;
  return vector;
};

// The swipe is in pixels, with y up.
export const getTurn = (camera, size, point, swipe, cubeSize = 3) => {
  const faceAxis = AXES.reduce((best, axis) =>
    Math.abs(point[axis]) > Math.abs(point[best]) ? axis : best
  );
  const toPixels = (position) => {
    const { x, y } = position.clone().project(camera);
    return new THREE.Vector2((x * size.width) / 2, (y * size.height) / 2);
  };

  // A sticker can go two ways. Which one looks most like the swipe?
  const [direction] = AXES.filter((axis) => axis !== faceAxis)
    .map((axis) => {
      const vector = getAxisVector(axis);
      const onScreen = toPixels(point.clone().addScaledVector(vector, 0.1))
        .sub(toPixels(point))
        .normalize();
      return { vector, similarity: onScreen.dot(swipe) };
    })
    .sort((a, b) => Math.abs(b.similarity) - Math.abs(a.similarity));

  const movement = direction.vector.multiplyScalar(
    Math.sign(direction.similarity)
  );
  const outwards = getAxisVector(faceAxis).multiplyScalar(
    Math.sign(point[faceAxis])
  );
  const rotation = outwards.cross(movement);
  const turnAxis = AXES.find((axis) => Math.abs(rotation[axis]) > 0.5);
  const index = Math.floor(point[turnAxis] + cubeSize / 2);
  const layer =
    LAYERS[cubeSize][turnAxis][Math.max(0, Math.min(cubeSize - 1, index))];
  const isClockwise =
    rotation[turnAxis] > 0 === COUNTER_CLOCKWISE.includes(layer.at(-1));
  return `${layer}${isClockwise ? "" : "'"}`;
};

// Calls onTurn once for each swipe that starts on the cube. A drag that starts
// beside the cube is left to the camera controls.
// findPoint and findTurn are for another shape than a cube.
export const listenToSwipes = ({
  container,
  camera,
  controls,
  getCubeSize,
  isEnabled,
  onTurn,
  findPoint = (screenPosition) =>
    findTouchedPoint(camera, screenPosition, getCubeSize()),
  findTurn = (size, point, swipe) =>
    getTurn(camera, size, point, swipe, getCubeSize()),
}) => {
  let start = null;

  const stop = () => {
    if (!start) return;
    start = null;
    controls.enabled = true;
  };

  const onPointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    stop();
    if (!isEnabled()) return;
    const { left, top, width, height } = container.getBoundingClientRect();
    const point = findPoint(
      new THREE.Vector2(
        ((event.clientX - left) / width) * 2 - 1,
        1 - ((event.clientY - top) / height) * 2
      )
    );
    if (!point) return;
    start = { x: event.clientX, y: event.clientY, point, width, height };
    controls.enabled = false;
  };

  const onPointerMove = (event) => {
    if (!start?.point || !event.isPrimary) return;
    const swipe = new THREE.Vector2(
      event.clientX - start.x,
      start.y - event.clientY
    );
    if (swipe.length() < MIN_SWIPE) return;
    const { point } = start;
    // Wait for the finger to be lifted before the next turn.
    start.point = null;
    const turn = findTurn(start, point, swipe);
    if (turn) onTurn(turn);
  };

  const onPointerEnd = (event) => {
    if (event.isPrimary) stop();
  };

  // Before the camera controls hear about it.
  container.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("pointermove", onPointerMove);
  document.addEventListener("pointerup", onPointerEnd);
  document.addEventListener("pointercancel", onPointerEnd);

  return () => {
    container.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", onPointerEnd);
    document.removeEventListener("pointercancel", onPointerEnd);
  };
};
