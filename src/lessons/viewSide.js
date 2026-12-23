// From which side the cube is seen best. The front and the top can always be seen,
// and also the right side or the left one.
import { getStickerFaces } from "./stages.js";

const SIDES = [
  { side: "right", farSide: "farRight", face: "R", hiddenTurn: /l/i },
  { side: "left", farSide: "farLeft", face: "L", hiddenTurn: /r/i },
];

// A piece that cannot be seen is worse than a layer that is hard to follow.
const PIECES_WEIGHT = 2;

// The cube only turns to the other side if that is clearly better.
const MIN_DIFFERENCE = 0.5;

const getPart = (list, isTrue) =>
  list.length === 0 ? 0 : list.filter(isTrue).length / list.length;

// Gives the side to look from for some moves and the pieces that they are about, or
// null if it does not matter. The cubes are before and after the moves. From a far
// side the pieces at the back can be seen too.
export const findBestSide = ({ moves, ids, cube, endCube }) => {
  const notations = moves.split(" ").filter(Boolean);
  const sideTurns = notations.filter((notation) => /[lr]/i.test(notation));
  // Turning the whole cube brings the pieces to where they can be seen.
  const cubes = /[xyz]/.test(moves) ? [endCube] : [cube, endCube];
  const places = cubes.flatMap((each) =>
    each
      .filter(({ id }) => ids.includes(id))
      .map((piece) => Object.values(getStickerFaces(piece)))
  );

  const [best, other] = SIDES.map(({ side, farSide, face, hiddenTurn }) => {
    const isInFront = (faces) => faces.includes("U") || faces.includes("F");
    const isHidden = (faces) => !isInFront(faces) && !faces.includes(face);
    const isFar = (faces) => !isInFront(faces) && faces.includes(face);
    return {
      side: getPart(places, isFar) >= 0.5 ? farSide : side,
      cost:
        PIECES_WEIGHT * getPart(places, isHidden) +
        getPart(sideTurns, (notation) => hiddenTurn.test(notation)),
    };
  }).sort((a, b) => a.cost - b.cost);
  return other.cost - best.cost < MIN_DIFFERENCE ? null : best.side;
};

// The last moves that say something about how the user turns the cube.
const NUM_RECENT = 4;

// The same for moves that the user chose. Some algorithms turn both sides, and then
// the cube stays as it is.
export const findTurnedSide = (notations) => {
  for (let end = notations.length; end > 0; end--) {
    const recent = notations
      .slice(Math.max(0, end - NUM_RECENT), end)
      .join(" ");
    const [hasRight, hasLeft] = [/r/i.test(recent), /l/i.test(recent)];
    if (hasRight !== hasLeft) return hasRight ? "right" : "left";
  }
  return null;
};
