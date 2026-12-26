import { useMemo } from "react";
import { timer } from "../lessons/words";
import { isOwnPyramidSwapped } from "../own/ownCube";
import {
  PYRAMID_SIDES,
  getPlaceOnSide,
  getPyramidSpots,
  getSideOfSpot,
  readPyramidStickers,
} from "../pyramid/pyramidFacelets";
import { makeCube } from "../pyramid/pyramidMoves";
import { SIDE_HEIGHT, SIDE_WIDTH, drawSideBetween } from "../pyramid/triangles";

const COLOURS = { U: "#ffff00", F: "#009a00", L: "#e00000", B: "#0050ff" };

// The pyramid folded open, as at a competition: the front is in the middle, and the three
// others hang on its edges. So the left and the right side stand on their heads. For each
// side, its corners in the order of pyramidFacelets.js.
const GAP = 0.15;
const HALF = SIDE_WIDTH / 2;
const CORNERS_OF_SIDES = {
  F: [
    [0, 0],
    [-HALF, SIDE_HEIGHT],
    [HALF, SIDE_HEIGHT],
  ],
  R: [
    [GAP, 0],
    [HALF + GAP, SIDE_HEIGHT],
    [SIDE_WIDTH + GAP, 0],
  ],
  L: [
    [-GAP, 0],
    [-SIDE_WIDTH - GAP, 0],
    [-HALF - GAP, SIDE_HEIGHT],
  ],
  D: [
    [0, 2 * SIDE_HEIGHT + GAP],
    [-HALF, SIDE_HEIGHT + GAP],
    [HALF, SIDE_HEIGHT + GAP],
  ],
};
const STICKERS = Object.fromEntries(
  Object.entries(CORNERS_OF_SIDES).map(([side, corners]) => [
    side,
    drawSideBetween(corners, 0.86),
  ])
);

const WIDTH = 2 * (SIDE_WIDTH + GAP);
const BOX = `${-WIDTH / 2} -0.05 ${WIDTH} ${2 * SIDE_HEIGHT + GAP + 0.1}`;

const SPOTS = PYRAMID_SIDES.flatMap(getPyramidSpots);

// All four sides of the scrambled pyramid, to compare with a real one. marked: the
// stickers to look at. The others are pale then.
const PyramidNet = ({ scramble, marked }) => {
  const stickers = useMemo(
    () => readPyramidStickers(makeCube(scramble), isOwnPyramidSwapped()),
    [scramble]
  );
  return (
    <svg viewBox={BOX} role="img" aria-label={timer.pyramid.picture}>
      {SPOTS.map((spot) => (
        <polygon
          key={spot}
          points={STICKERS[getSideOfSpot(spot)][getPlaceOnSide(spot)].points}
          fill={COLOURS[stickers[spot]]}
          stroke="var(--sticker-line)"
          strokeWidth={0.05}
          strokeLinejoin="round"
          opacity={!marked || marked.includes(spot) ? 1 : 0.25}
        />
      ))}
    </svg>
  );
};

export default PyramidNet;
