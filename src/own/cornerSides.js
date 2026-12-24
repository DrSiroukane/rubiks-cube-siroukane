// A cube seen from a corner, with one side on top and two in front. Two such pictures
// show all six sides, and also which way up each of them is.
import { getSpots } from "./facelets.js";

// Seen with white on top, the sides in front are upside down, and the bottom is turned
// so that its left edge is in front. quarters: how often each side is turned clockwise.
const CORNERS = [
  [
    { face: "U", place: "top", quarters: 0 },
    { face: "F", place: "before", quarters: 0 },
    { face: "R", place: "next", quarters: 0 },
  ],
  [
    { face: "D", place: "top", quarters: 3 },
    { face: "L", place: "before", quarters: 2 },
    { face: "B", place: "next", quarters: 2 },
  ],
];

const turnSpots = (spots, cubeSize, quarters) =>
  quarters === 0
    ? spots
    : turnSpots(
        spots.map((_, index) => {
          const row = Math.floor(index / cubeSize);
          return spots[cubeSize * (cubeSize - 1 - (index % cubeSize)) + row];
        }),
        cubeSize,
        quarters - 1
      );

// The stickers of each side, row after row as they are in the picture. The first row of
// the top is at the back, and the side before the edge in the middle is on its left.
export const getCorners = (cubeSize) =>
  CORNERS.map((sides) =>
    sides.map(({ face, place, quarters }) => ({
      face,
      place,
      spots: turnSpots(getSpots(cubeSize, face), cubeSize, quarters),
    }))
  );
