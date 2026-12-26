// Where a hidden side of a drawn cube can open like the page of a book: along one of its
// two edges that can be seen. Only paper needs that, as the cube of the app can turn.
export const VECTORS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
  R: [1, 0, 0],
  L: [-1, 0, 0],
};

// How far a page turns around its edge, so that it lies beside the cube and faces the
// user. Along the front and at the back it is seen best.
const ALONG_FRONT = { L: 1.25, R: 1.25, D: 1.35 };
const AT_BACK = Math.PI - 0.35;
const ASIDE = (3 * Math.PI) / 4;

export const getOpenAngle = (side, edge) => {
  if (side === "B") return AT_BACK;
  return edge === "F" ? ALONG_FRONT[side] : ASIDE;
};

// The sides that can be seen, from the right and from the left.
export const SEEN = { right: ["F", "U", "R"], left: ["F", "U", "L"] };

const OPPOSITE = { U: "D", D: "U", F: "B", B: "F", R: "L", L: "R" };

// The direction of an edge: the axis that belongs to neither of its two sides.
export const getAxis = (side, edge) =>
  [0, 1, 2].find(
    (axis) => VECTORS[side][axis] === 0 && VECTORS[edge][axis] === 0
  );

// The edge that is the nearest to a sticker, so that the page is as short as possible.
// getDepth: how far the sticker is from the side at that edge.
export const findEdge = (side, seen, getDepth) => {
  const edges = seen.filter((face) => face !== OPPOSITE[side]);
  // Of two that are as near as each other, the first one is seen better.
  return edges.reduce((best, edge) =>
    getDepth(edge) < getDepth(best) - 0.01 ? edge : best
  );
};
