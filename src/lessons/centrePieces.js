// The centre pieces of a big cube. Each of them has the letter of the corner or of the edge
// that is next to it. A 4x4 only has those next to a corner.
import { getCubeOfColours } from "./bigCube.js";

// The corner or the edge that is next to a centre piece.
export const findNearPlace = ([x, y, z]) =>
  [y && (y > 0 ? "U" : "D"), x && (x < 0 ? "L" : "R"), z && (z > 0 ? "F" : "B")]
    .filter(Boolean)
    .join("");

// Which colour is at each place: { A: "R", ... }. Nobody can tell the pieces of one colour
// apart, so that is all there is to know.
export const makeCentreReader =
  (kind) =>
  ({ colours }, findLetter) =>
    Object.fromEntries(
      getCubeOfColours(colours)
        .PLACES.filter((place) => place.kind === kind)
        .map(({ index, face, position }) => [
          findLetter(findNearPlace(position), face),
          colours[index],
        ])
    );
