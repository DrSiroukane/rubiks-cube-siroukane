// The corners of a 4x4, which are read from the colours of all its places.
import { big } from "./bigCube.js";

const CORNERS = big.PLACES.filter(({ piece }) => piece.length === 3);

// The same as viewStickers gives for a 3x3: { UBL: { U: "U", ... }, ... }.
export const viewCorners = (colours) => {
  const corners = new Map();
  for (const { index, face, position } of CORNERS) {
    const key = position.join();
    corners.set(key, { ...corners.get(key), [colours[index]]: face });
  }
  return Object.fromEntries(
    [...corners.values()].map((faces) => [Object.keys(faces).join(""), faces])
  );
};
