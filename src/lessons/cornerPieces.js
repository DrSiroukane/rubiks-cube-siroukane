// The corners of a big cube, and the middle parts of the edges of a 5x5. They are like the
// pieces of a 3x3, but they are read from the colours of all the places.
import { getCubeOfColours } from "./bigCube.js";

const KINDS = { 2: "middleEdges", 3: "corners" };

// The same as viewStickers gives for a 3x3: { UBL: { U: "U", ... }, ... }.
export const viewWholePieces = (colours, numStickers) => {
  const pieces = new Map();
  for (const place of getCubeOfColours(colours).PLACES) {
    if (place.kind !== KINDS[numStickers]) continue;
    const key = place.position.join();
    const faces = { ...pieces.get(key), [colours[place.index]]: place.face };
    pieces.set(key, faces);
  }
  return Object.fromEntries(
    [...pieces.values()].map((faces) => [Object.keys(faces).join(""), faces])
  );
};
