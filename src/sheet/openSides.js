// Where a picture shows a part of a hidden side, open like the page of a book. That is
// only for pieces that have to move and that nobody can know from the sides in sight: with
// two of its colours a piece is known. Whatever the text or the picture tells already
// stays closed.
//
// On an open side, only the stickers of such pieces are there.
export const OPEN_SIDES = {
  "shortCross/middle": "L",
  "shortCross/flippedBottom": "D",
  "pairs/apartBack": "B",
  "pairs/apartLeft": "L",
  "bigEdges/pair": "L",
  "bigEdges/over": "L",
  "bigSwap/edges": "B",
  "hugeEdges/upper": "L",
  "hugeEdges/lower": "L",
  "hugeEdges/over": "L",
  "hugeLast/exchange": "L",
  // White is on the left there, and the right side is hidden.
  "yauThree/pair": "D",
  "yauThree/turnFirst": "DR",
  "yauThree/order": "B",
  "yauCross/right": "L",
  "yauCross/left": "L",
  "yauEdges/join": "L",
  "yauEdges/left": "L",
  "yauEdges/choose": "LB",
  "yauEdges/lastTwo": "L",
  "yauRest/swapped": "B",
  "hugeYauThree/middle": "D",
  "hugeYauThree/turnFirst": "DR",
  "hugeYauCross/upper": "L",
  "hugeYauCross/lower": "L",
  "hugeYauCross/upperLeft": "L",
  "hugeYauCross/lowerLeft": "L",
  "hugeYauEdges/choose": "LB",
  "hugeYauEdges/over": "L",
  "hugeYauLast/exchange": "L",
  "hugeYauLast/swapped": "L",
};
