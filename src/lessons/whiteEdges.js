// The white edges of a 4x4 or a 5x5 and how they fit together around the white
// centre, for the methods that start with them.
import { big, huge } from "./bigCube.js";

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

const describeWhiteEdges = (cube) => {
  const { CENTRES, EDGES, areCentresDone, findCentre, places } = cube;

  const getFaceAt = (place) => places[place].face;

  // For each sticker of an edge: the same one of the other parts, and the other one
  // of its own part.
  const STICKERS = [];
  for (const parts of Object.values(EDGES)) {
    for (const part of parts) {
      part.forEach((place, side) => {
        STICKERS[place] = {
          mates: parts.filter((other) => other !== part).map((p) => p[side]),
          side: part[1 - side],
          isMiddle: parts.length === 3 && part === parts[1],
        };
      });
    }
  }

  const areTogether = (first, second) => STICKERS[first].mates.includes(second);

  const getSideFace = (place) => getFaceAt(STICKERS[place].side);

  // How far this white sticker is from its place around white, in quarter turns.
  // Edges with the same distance fit together. Gives -1 if it is not there.
  const getShift = (place, colour, whiteFace) => {
    if (getFaceAt(place) !== whiteFace) return -1;
    const index = AROUND[whiteFace].indexOf(getSideFace(place));
    return (index - COLOURS_AROUND_WHITE.indexOf(colour) + 4) % 4;
  };

  // The places of the white stickers of each white edge. The middle of a 5x5 comes
  // first.
  const findWhiteEdges = (colours) => {
    const found = Object.fromEntries(
      [...COLOURS_AROUND_WHITE].map((colour) => [colour, []])
    );
    STICKERS.forEach(({ side, isMiddle }, place) => {
      if (colours[place] !== WHITE) return;
      const stickers = found[colours[side]];
      if (isMiddle) stickers.unshift(place);
      else stickers.push(place);
    });
    return Object.entries(found).map(([colour, [first, ...others]]) => ({
      colour,
      first,
      others,
      isPaired: others.every((other) => areTogether(first, other)),
    }));
  };

  // The edges that already fit together around the white centre, and the others.
  const splitWhiteEdges = (colours) => {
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

  const areThreeWhiteEdgesDone = (colours) =>
    Boolean(findCentre(colours, WHITE)) &&
    splitWhiteEdges(colours).placed.length >= 3;

  const isWhiteCrossDone = (colours) => {
    if (!areCentresDone(colours)) return false;
    const { placed } = splitWhiteEdges(colours);
    return (
      placed.length === 4 &&
      placed.every(
        ({ first, colour }) =>
          colours[CENTRES[getSideFace(first)][0]] === colour
      )
    );
  };

  return {
    getFaceAt,
    areTogether,
    getSideFace,
    getShift,
    splitWhiteEdges,
    areThreeWhiteEdgesDone,
    isWhiteCrossDone,
  };
};

export const bigWhiteEdges = describeWhiteEdges(big);
export const hugeWhiteEdges = describeWhiteEdges(huge);
