// Where a picture shows a part of a hidden side, open like the page of a book. That is
// only for pieces that have to move and that nobody can know from the sides in sight: with
// two of its colours a piece is known. Whatever the text or the picture tells already
// stays closed.
//
// The side, and how many of its layers: { L: 1 } is the layer of the left side that
// touches the front.
const LEFT = { L: 1 };
const BACK = { B: 1 };

export const OPEN_SIDES = {
  "shortCross/middle": LEFT,
  "shortCross/flippedBottom": { D: 1 },
  "pairs/apartBack": BACK,
  "pairs/apartLeft": { L: 2 },
  "bigEdges/pair": LEFT,
  "bigEdges/over": LEFT,
  "bigSwap/edges": BACK,
  "hugeEdges/upper": LEFT,
  "hugeEdges/lower": LEFT,
  "hugeEdges/over": LEFT,
  "hugeLast/exchange": LEFT,
  // White is on the left there, and the right side is hidden.
  "yauThree/pair": { D: 1 },
  "yauThree/turnFirst": { D: 1, R: 3 },
  "yauThree/order": BACK,
  "yauCross/right": LEFT,
  "yauCross/left": LEFT,
  "yauEdges/join": LEFT,
  "yauEdges/left": LEFT,
  "yauEdges/choose": { L: 1, B: 1 },
  "yauEdges/lastTwo": LEFT,
  "yauRest/swapped": BACK,
  "hugeYauThree/middle": { D: 1 },
  "hugeYauThree/turnFirst": { D: 1, R: 4 },
  "hugeYauCross/upper": LEFT,
  "hugeYauCross/lower": LEFT,
  "hugeYauCross/upperLeft": LEFT,
  "hugeYauCross/lowerLeft": LEFT,
  "hugeYauEdges/choose": { L: 1, B: 1 },
  "hugeYauEdges/over": LEFT,
  "hugeYauLast/exchange": LEFT,
  "hugeYauLast/swapped": LEFT,
};
