// The flat picture of the top layer that cubers use, seen from above with the front at
// the bottom. It either shows where the yellow stickers are, also those on the sides,
// or arrows from the pieces to where they belong.
import {
  getStage,
  parseSticker,
  placeCentres,
  sortLetters,
  viewStickers,
} from "./stages.js";

const YELLOW = "yellow";
const ARROWS = "arrows";

const FIGURES = {
  yellowCross: { kind: YELLOW },
  yellowEdges: { kind: ARROWS },
  placeCorners: { kind: ARROWS },
  twistCorners: { kind: YELLOW },
  fastYellowCross: { kind: YELLOW },
  yellowFace: { kind: YELLOW },
  lastCorners: { kind: ARROWS },
  lastEdges: { kind: ARROWS },
  lastPieces: { kind: ARROWS },
  wholeTop: { kind: YELLOW },
  topCorners: { kind: YELLOW },
  // A corner is only right above the white corner that belongs below it.
  miniPlaces: { kind: ARROWS, isMini: true, isTopFixed: true },
  miniTwist: { kind: YELLOW, isMini: true },
  miniTop: { kind: YELLOW, isMini: true },
};

export const hasFigure = (stageId) => stageId in FIGURES;

// The way that the sides go when the top turns once.
const SIDES = "FLBR";

const turnFace = (face, numTurns) =>
  face === "U" ? face : SIDES[(SIDES.indexOf(face) + numTurns + 4) % 4];

const turnPlace = (place, numTurns) =>
  sortLetters([...place].map((face) => turnFace(face, numTurns)));

const isBelowSolved = (view) =>
  view.U.U === "U" &&
  Object.entries(view)
    .filter(([name]) => !name.includes("U"))
    .every(([, stickers]) =>
      Object.entries(stickers).every(
        ([letter, face]) => view[letter][letter] === face
      )
    );

const getColumn = (faces, last) =>
  faces.includes("L") ? 0 : faces.includes("R") ? last : last / 2;

const getRow = (faces, last) =>
  faces.includes("B") ? 0 : faces.includes("F") ? last : last / 2;

const findStickers = (view, kind, isShown, last) =>
  Object.entries(view)
    // A 2x2 has no centre.
    .filter(([name]) => name.includes("U") && (last === 2 || name !== "U"))
    .flatMap(([name, stickers]) => {
      const faces = Object.values(stickers);
      const column = getColumn(faces, last);
      const row = getRow(faces, last);
      return Object.entries(stickers).map(([letter, face]) => {
        const isKnown =
          isShown(name, letter) && (kind === ARROWS || letter === "U");
        return { name, face, column, row, letter: isKnown ? letter : null };
      });
    })
    // Next to the square, only what helps.
    .filter(({ face, letter }) => face === "U" || letter);

// A corner and the edge next to it that both stay where they are.
const countStillPairs = (pieces, moved) => {
  const still = pieces
    .map(({ place }) => place)
    .filter((place) => !moved.some((one) => one.place === place));
  const [corners, edges] = [3, 2].map((length) =>
    still.filter((place) => place.length === length)
  );
  return edges.flatMap((edge) =>
    corners.filter((corner) => [...edge].every((face) => corner.includes(face)))
  ).length;
};

// The top may have to be turned as well. So this takes the turn after which the fewest
// pieces are wrong. If there are several, a pair that is ready stays still, as in the
// pictures of a G everywhere, and then the fewest corners move. isTopFixed: the top
// already has to be right.
const findMoved = (view, names, isTopFixed) => {
  const pieces = names.map((name) => ({
    place: sortLetters(Object.values(view[name])),
    home: sortLetters([...name].map((letter) => view[letter][letter])),
  }));
  const options = (isTopFixed ? [0] : [0, 1, 2, 3]).map((numTurns) =>
    pieces
      .map(({ place, home }) => ({ place, home: turnPlace(home, -numTurns) }))
      .filter(({ place, home }) => place !== home)
  );
  const count = (moved) =>
    100 * moved.length -
    10 * countStillPairs(pieces, moved) +
    moved.filter(({ place }) => place.length === 3).length;
  return options.reduce((best, moved) =>
    count(moved) < count(best) ? moved : best
  );
};

const findArrows = (view, names, last, isTopFixed) => {
  const moved = findMoved(view, names, isTopFixed);
  const homes = Object.fromEntries(moved.map((one) => [one.place, one.home]));
  return (
    moved
      .map(({ place, home }) => ({
        from: { column: getColumn(place, last), row: getRow(place, last) },
        to: { column: getColumn(home, last), row: getRow(home, last) },
        place,
        home,
        isDouble: homes[home] === place,
      }))
      // Two pieces that change places have one arrow with two heads.
      .filter(({ place, home, isDouble }) => !isDouble || place < home)
  );
};

// Gives null while the layers below are apart, such as in the middle of the moves.
// isFinished: nothing is left to do in this stage.
export const findFigure = (cube, stageId) => {
  const { kind, isMini, isTopFixed } = FIGURES[stageId];
  const seen = viewStickers(cube);
  if (seen.colours) return null;
  const view = isMini ? placeCentres(seen, "DFR") : seen;
  if (!isBelowSolved(view)) return null;

  const shown = new Map(getStage(stageId).shown.map(parseSticker));
  const isShown = (name, letter) => Boolean(shown.get(name)?.includes(letter));
  const last = isMini ? 1 : 2;
  const stickers = findStickers(view, kind, isShown, last);
  const names = Object.keys(view).filter(
    (name) =>
      name.length > 1 &&
      name.includes("U") &&
      [...name].every((letter) => isShown(name, letter))
  );
  const arrows =
    kind === ARROWS ? findArrows(view, names, last, isTopFixed) : [];
  return {
    size: last + 1,
    stickers,
    arrows,
    isFinished:
      kind === ARROWS
        ? arrows.length === 0
        : stickers.every(({ face, letter }) => letter !== "U" || face === "U"),
  };
};
