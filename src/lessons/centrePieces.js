// The centre pieces of a 4x4. The four pieces of a side have the letters of its corners.
import { getBigMoves } from "../logic/bigMoves.js";

const BIG_SIZE = 4;

// The corner that is next to a centre piece.
export const findNearCorner = ([x, y, z]) =>
  (y > 0 ? "U" : "D") + (x < 0 ? "L" : "R") + (z > 0 ? "F" : "B");

const isCentre = ({ position }) =>
  position.filter((value) => Math.abs(value) === BIG_SIZE / 2).length === 1;

// Which colour is at each place: { A: "R", ... }. Nobody can tell the pieces of one colour
// apart, so that is all there is to know.
export const readCentres = ({ colours }, findLetter) =>
  Object.fromEntries(
    getBigMoves(BIG_SIZE).places.flatMap((place, index) =>
      isCentre(place)
        ? [
            [
              findLetter(findNearCorner(place.position), place.face),
              colours[index],
            ],
          ]
        : []
    )
  );
