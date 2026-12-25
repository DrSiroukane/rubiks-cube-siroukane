import { ui } from "../lessons/words";

// Some texts say "corner", so they are different for the edges, and for a whole cube.
export const getBlindWords = (letterKind) => ({
  ...ui.blind,
  ...{
    corners: ui.blind.corners,
    edges: ui.blind.edges,
    both: ui.blind.both,
  }[letterKind],
});
