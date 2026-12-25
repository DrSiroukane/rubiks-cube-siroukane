// The letters of the stickers, to solve a cube blindfolded. They are the ones that most
// cubers use (Speffz): each side starts at its top left and goes round like a clock. The
// corners and the edges have the same letters, as they are solved one after the other.
//
// The cube is always held with yellow on top and green in front. The names of the places
// are those of the faces: "UBL" is on top, at the back, on the left.
import { findLetterSide, readHalves } from "./halfEdges.js";
import { getStickerFaces, sortLetters, viewStickers } from "./stages.js";

const FIRST_LETTER = "A".charCodeAt(0);

export const ALL_LETTERS = Array.from({ length: 24 }, (_, index) =>
  String.fromCharCode(FIRST_LETTER + index)
);

// Which sticker is where, and how to follow them, for one kind of piece.
// sides: the order of the sides, and of the pieces on each of them.
// pieces: the letters of each piece, clockwise around it. So the same number of steps
// leads from one sticker to another on all of them.
// start: every piece passes through this place on its way.
// readView: for the pieces of a big cube, where several of them have the same colours.
const makeLetters = ({ sides, pieces, start, readView }) => {
  // { A: { face: "U", place: "UBL" }, ... }
  const LETTERS = Object.fromEntries(
    Object.entries(sides).flatMap(([face, places], side) =>
      places.map((place, index) => [
        ALL_LETTERS[side * places.length + index],
        { face, place: sortLetters(place) },
      ])
    )
  );
  const numStickers = pieces[0].length;

  const getLettersOfSide = (face) =>
    ALL_LETTERS.filter((letter) => LETTERS[letter].face === face);

  // All letters of the piece with this one, which comes first.
  const getPieceLetters = (letter) => {
    const letters = pieces.find((each) => each.includes(letter));
    const index = letters.indexOf(letter);
    return letters.slice(index) + letters.slice(0, index);
  };

  const startLetters = getPieceLetters(start);
  const isOfStart = (letter) => startLetters.includes(letter);

  // Which sticker is at each letter: { A: "M", ... }, where a solved cube has { A: "A" }.
  const readLettersOfPieces = (view) =>
    Object.fromEntries(
      Object.values(view).flatMap((faces) => {
        const name = Object.keys(faces).join("");
        if (name.length !== numStickers) return [];
        const place = Object.values(faces).join("");
        return Object.entries(faces).map(([letter, face]) => [
          findLetter(place, face),
          findLetter(name, letter),
        ]);
      })
    );

  const readLettersInView = (view) =>
    readView ? readView(view, findLetter) : readLettersOfPieces(view);

  const readLetters = (cube) => readLettersInView(viewStickers(cube));

  // Swaps the start piece with the piece of a letter, so that the sticker that was at
  // the start is at that letter now.
  const swapWith = (state, letter) => {
    const others = getPieceLetters(letter);
    const next = { ...state };
    [...startLetters].forEach((own, index) => {
      next[own] = state[others[index]];
      next[others[index]] = state[own];
    });
    return next;
  };

  const isAllRight = (state) =>
    ALL_LETTERS.every((letter) => state[letter] === letter);

  // The letters that can come next. While another piece is at the start, that is only
  // the one where it belongs. With the start piece itself, it is any letter of a piece
  // that is still wrong.
  const findNextLetters = (state) => {
    if (isAllRight(state)) return [];
    const letter = state[start];
    if (!isOfStart(letter)) return [letter];
    return ALL_LETTERS.filter(
      (other) => !isOfStart(other) && state[other] !== other
    );
  };

  const isNewLoop = (state) => isOfStart(state[start]);

  // Follows the pieces from one to the next, until all of them are right.
  const findLetters = (state) => {
    const letters = [];
    let current = state;
    for (;;) {
      const [letter] = findNextLetters(current);
      if (!letter) return letters;
      letters.push(letter);
      current = swapWith(current, letter);
    }
  };

  // How many of these letters are right from the start, and what the cube is like then.
  const checkLetters = (state, letters) => {
    let current = state;
    let numRight = 0;
    for (const letter of letters) {
      if (!findNextLetters(current).includes(letter)) break;
      current = swapWith(current, letter);
      numRight++;
    }
    return {
      numRight,
      isWrong: numRight < letters.length,
      isDone: numRight === letters.length && isAllRight(current),
      state: current,
      nextLetters: findNextLetters(current),
    };
  };

  return {
    LETTERS,
    START_LETTER: start,
    numStickers,
    getLettersOfSide,
    getPieceLetters,
    isOfStart,
    readLetters,
    readLettersInView,
    swapWith,
    isAllRight,
    findNextLetters,
    isNewLoop,
    findLetters,
    checkLetters,
  };
};

const EDGES = {
  sides: {
    U: ["UB", "UR", "UF", "UL"],
    L: ["UL", "FL", "DL", "BL"],
    F: ["UF", "FR", "DF", "FL"],
    R: ["UR", "BR", "DR", "FR"],
    B: ["UB", "BL", "DB", "BR"],
    D: ["DF", "DR", "DB", "DL"],
  },
  pieces: [
    ...["AQ", "BM", "CI", "DE", "FL", "GX"],
    ...["HR", "JP", "KU", "NT", "OV", "SW"],
  ],
};

export const LETTER_SETS = {
  corners: makeLetters({
    sides: {
      U: ["UBL", "URB", "UFR", "ULF"],
      L: ["UBL", "ULF", "DLF", "DBL"],
      F: ["ULF", "UFR", "DFR", "DLF"],
      R: ["UFR", "URB", "DRB", "DFR"],
      B: ["URB", "UBL", "DBL", "DRB"],
      D: ["DLF", "DFR", "DRB", "DBL"],
    },
    pieces: ["AER", "BQN", "CMJ", "DIF", "GLU", "HXS", "KPV", "OTW"],
    start: "A",
  }),
  edges: makeLetters({ ...EDGES, start: "B" }),
  // The faster way for the edges, by Stefan Pochmann too. It only starts elsewhere.
  m2: makeLetters({ ...EDGES, start: "U" }),
  // On a 4x4 every edge has two halves, with one letter each.
  halves: makeLetters({
    ...EDGES,
    pieces: ALL_LETTERS,
    start: "U",
    readView: readHalves,
  }),
};

// The lessons about a whole cube have letters for the edges and for the corners.
const EDGES_OF_WHOLE = { both: "edges", bothM2: "m2" };

export const isWhole = (letterKind) => letterKind in EDGES_OF_WHOLE;

// Whose letters are written first: those of the edges, for a whole cube.
export const getFirstKind = (letterKind = "corners") =>
  EDGES_OF_WHOLE[letterKind] ?? letterKind;

export const hasEdges = (letterKind) =>
  LETTER_SETS[getFirstKind(letterKind)]?.numStickers === 2;

const LETTERS_BY_STICKER = Object.fromEntries(
  Object.values(LETTER_SETS).flatMap(({ LETTERS }) =>
    Object.entries(LETTERS).map(([letter, { face, place }]) => [
      place + face,
      letter,
    ])
  )
);

// The letter of a sticker, by its place and its face. Centres have none.
export function findLetter(place, face) {
  return LETTERS_BY_STICKER[sortLetters(place) + face];
}

const getSides = (faces) => Object.values(faces).filter((face) => face !== "-");

// The letters of a piece, by the side on which each of them is: { U: "A", B: "Q" }.
// faces has the sides of its stickers. On a half edge, only one of them has a letter.
const findLettersOnSides = (letterKind, position, faces) => {
  const sides = getSides(faces);
  const isHalf = letterKind === "halves";
  if (sides.length !== (isHalf ? 2 : LETTER_SETS[letterKind].numStickers)) {
    return {};
  }
  const place = sides.join("");
  return Object.fromEntries(
    (isHalf ? [findLetterSide(position, sides)] : sides).map((side) => [
      side,
      findLetter(place, side),
    ])
  );
};

// The same for a piece of a solved cube.
export const findLettersOfPiece = (letterKind, { x, y, z, faces }) =>
  findLettersOnSides(letterKind, [x, y, z], faces);

// A half edge has the letter of its place and its own letter, which belongs to the sticker
// on that side: { at: "J", own: "T", side: "F" }.
export const describeHalf = (piece) => {
  const faces = getStickerFaces(piece);
  const [[side, at] = []] = Object.entries(
    findLettersOnSides("halves", [piece.x, piece.y, piece.z], faces)
  );
  if (!side) return null;
  const colour = Object.keys(faces).find((key) => faces[key] === side);
  return { at, side, own: findLetter(Object.keys(faces).join(""), colour) };
};
