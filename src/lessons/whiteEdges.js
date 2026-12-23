// The white edges of a 4x4 and how they fit together around the white centre,
// for the method that starts with them.
import { big } from "./bigCube.js";

const { CENTRES, EDGES, areCentresDone, findCentre, places } = big;

const WHITE = "D";

// The colours around white, and the faces in the same order for each face where
// white can be.
const AROUND = {
  D: "FRBL",
  U: "BRFL",
  L: "FDBU",
  R: "FUBD",
  F: "URDL",
  B: "DRUL",
};
export const COLOURS_AROUND_WHITE = AROUND.D;

export const getFaceAt = (place) => places[place].face;

// For each sticker of an edge: the same one of the other half, and the other one
// of its own half.
const STICKERS = [];
for (const [first, second] of Object.values(EDGES)) {
  for (const [half, other] of [
    [first, second],
    [second, first],
  ]) {
    half.forEach((place, side) => {
      STICKERS[place] = { mate: other[side], side: half[1 - side] };
    });
  }
}

export const areTogether = (first, second) => STICKERS[first].mate === second;

export const getSideFace = (place) => getFaceAt(STICKERS[place].side);

// How far this white sticker is from its place around white, in quarter turns.
// Edges with the same distance fit together. Gives -1 if it is not there.
export const getShift = (place, colour, whiteFace) => {
  if (getFaceAt(place) !== whiteFace) return -1;
  const index = AROUND[whiteFace].indexOf(getSideFace(place));
  return (index - COLOURS_AROUND_WHITE.indexOf(colour) + 4) % 4;
};

// The places of the two white stickers of each white edge.
const findWhiteEdges = (colours) => {
  const found = Object.fromEntries(
    [...COLOURS_AROUND_WHITE].map((colour) => [colour, []])
  );
  STICKERS.forEach(({ side }, place) => {
    if (colours[place] === WHITE) found[colours[side]].push(place);
  });
  return Object.entries(found).map(([colour, [first, second]]) => ({
    colour,
    first,
    second,
    isPaired: areTogether(first, second),
  }));
};

// The edges that already fit together around the white centre, and the others.
export const splitWhiteEdges = (colours) => {
  const whiteFace = findCentre(colours, WHITE);
  const edges = findWhiteEdges(colours).map((edge) => ({
    ...edge,
    shift: edge.isPaired ? getShift(edge.first, edge.colour, whiteFace) : -1,
  }));
  const placed = [0, 1, 2, 3]
    .map((shift) => edges.filter((edge) => edge.shift === shift))
    .reduce((best, group) => (group.length > best.length ? group : best));
  return { placed, others: edges.filter((edge) => !placed.includes(edge)) };
};

export const areThreeWhiteEdgesDone = (colours) =>
  Boolean(findCentre(colours, WHITE)) &&
  splitWhiteEdges(colours).placed.length >= 3;

export const isWhiteCrossDone = (colours) => {
  if (!areCentresDone(colours)) return false;
  const { placed } = splitWhiteEdges(colours);
  return (
    placed.length === 4 &&
    placed.every(
      ({ first, colour }) => colours[CENTRES[getSideFace(first)][0]] === colour
    )
  );
};
