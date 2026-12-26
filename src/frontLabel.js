// A small label at the edge of the front face, as a beginner cannot tell which side is
// the front when two of them are seen equally well. Only the camera moves around the
// cube, so the front is always at the same place.
import { Vector3 } from "three";

// How far it is from the edge of the cube, in widths of a layer.
const DISTANCE = 0.3;

// Closer to the side than this, the face can hardly be seen.
const MIN_IN_SIGHT = 0.12;

const STYLE = {
  position: "absolute",
  left: "0",
  top: "0",
  padding: "0 0.5em",
  borderRadius: "1em",
  font: "600 0.75rem/1.5 Roboto, Arial, sans-serif",
  color: "var(--on-accent)",
  background: "var(--accent)",
  whiteSpace: "nowrap",
  pointerEvents: "none",
};

export const createFrontLabel = () => {
  const element = document.createElement("div");
  element.dataset.front = "true";
  // The moves and the texts say the same in words.
  element.setAttribute("aria-hidden", "true");
  Object.assign(element.style, STYLE);

  const setText = (text, container) => {
    element.textContent = text ?? "";
    if (text) container.append(element);
    else element.remove();
  };

  // On the side of the cube that is nearer to the edge of the picture.
  const findSpotOnCube = ({ camera, cubeSize }) => {
    const { x, y, z } = camera.position;
    const half = cubeSize / 2;
    const edge = (half + DISTANCE) * (y < 0 ? 1 : -1);
    return {
      isInSight: z - half > MIN_IN_SIGHT * Math.hypot(x, y, z),
      point: new Vector3(0, edge, half),
    };
  };

  // findSpot: for another shape than a cube.
  const update = (
    { camera, cubeSize, container },
    findSpot = () => findSpotOnCube({ camera, cubeSize })
  ) => {
    if (!element.isConnected) return;
    const { offsetWidth: width, offsetHeight: height } = container;
    const spot = findSpot(camera);
    element.style.visibility = spot.isInSight ? "visible" : "hidden";
    if (!spot.isInSight) return;
    const point = spot.point.project(camera);
    const clamp = (value, size, max) =>
      Math.max(size / 2, Math.min(max - size / 2, value));
    const left = clamp(((point.x + 1) / 2) * width, element.offsetWidth, width);
    const top = clamp(
      ((1 - point.y) / 2) * height,
      element.offsetHeight,
      height
    );
    element.style.transform = `translate(${left}px, ${top}px) translate(-50%, -50%)`;
  };

  return { setText, update };
};
