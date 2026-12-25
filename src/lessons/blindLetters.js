// The letters of the stickers, to solve a cube blindfolded. They are the ones that most
// cubers use (Speffz): each side starts at its top left and goes round like a clock. The
// corners and the edges have the same letters, as they are solved one after the other.
//
// The cube is always held with yellow on top and green in front. The names of the places
// are those of the faces: "UBL" is on top, at the back, on the left.
import { getKindOfPart } from "./bigCube.js";
import { findNearPlace, makeCentreReader } from "./centrePieces.js";
import { viewWholePieces } from "./cornerPieces.js";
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
// hasOnlyColours: the pieces of a side look the same, so what is at a place is only a colour.
// Then there can be several places to go to.
const makeLetters = ({
  sides,
  pieces,
  start,
  readView,
  hasOnlyColours = false,
}) => {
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
      Object.values(
        view.colours ? viewWholePieces(view.colours, numStickers) : view
      ).flatMap((faces) => {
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

  // What belongs at the place of a letter.
  const getOwn = (letter) => (hasOnlyColours ? LETTERS[letter].face : letter);

  const SOLVED = Object.fromEntries(
    ALL_LETTERS.map((letter) => [letter, getOwn(letter)])
  );

  const isRight = (state, letter) => state[letter] === getOwn(letter);

  const isAllRight = (state) =>
    ALL_LETTERS.every((letter) => isRight(state, letter));

  const isNewLoop = (state) =>
    hasOnlyColours ? isRight(state, start) : isOfStart(state[start]);

  // The letters that can come next. While another piece is at the start, that is only
  // the one where it belongs, or any wrong place of its colour. With the start piece itself,
  // it is any letter of a piece that is still wrong. But a colour is not exchanged with itself.
  const findNextLetters = (state) => {
    if (isAllRight(state)) return [];
    const wrong = ALL_LETTERS.filter(
      (letter) => !isOfStart(letter) && !isRight(state, letter)
    );
    if (hasOnlyColours) {
      return isNewLoop(state)
        ? wrong.filter((letter) => state[letter] !== state[start])
        : wrong.filter((letter) => getOwn(letter) === state[start]);
    }
    return isNewLoop(state) ? wrong : [state[start]];
  };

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
    SOLVED,
    numStickers,
    hasOnlyColours,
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

const CORNER_SIDES = {
  U: ["UBL", "URB", "UFR", "ULF"],
  L: ["UBL", "ULF", "DLF", "DBL"],
  F: ["ULF", "UFR", "DFR", "DLF"],
  R: ["UFR", "URB", "DRB", "DFR"],
  B: ["URB", "UBL", "DBL", "DRB"],
  D: ["DLF", "DFR", "DRB", "DBL"],
};

export const LETTER_SETS = {
  corners: makeLetters({
    sides: CORNER_SIDES,
    pieces: ["AER", "BQN", "CMJ", "DIF", "GLU", "HXS", "KPV", "OTW"],
    start: "A",
  }),
  edges: makeLetters({ ...EDGES, start: "B" }),
  // The faster way for the edges, by Stefan Pochmann too. It only starts elsewhere.
  m2: makeLetters({ ...EDGES, start: "U" }),
  // The same for the middle parts of the edges of a 5x5.
  middleEdges: makeLetters({ ...EDGES, start: "U" }),
  // On a 4x4 every edge has two halves, with one letter each.
  halves: makeLetters({
    ...EDGES,
    pieces: ALL_LETTERS,
    start: "U",
    readView: readHalves,
  }),
  // Its centre pieces have the letters of the corners next to them.
  centres: makeLetters({
    sides: CORNER_SIDES,
    pieces: ALL_LETTERS,
    start: "A",
    readView: makeCentreReader("centres"),
    hasOnlyColours: true,
  }),
  // A 5x5 also has centre pieces next to the edges, with their letters.
  edgeCentres: makeLetters({
    ...EDGES,
    pieces: ALL_LETTERS,
    start: "A",
    readView: makeCentreReader("edgeCentres"),
    hasOnlyColours: true,
  }),
};

// The lessons about a whole cube have several lists of letters, in the order in which they
// are solved. "big" is a 4x4, and "huge" is a 5x5.
const KINDS_OF_WHOLE = {
  both: { edges: "edges", corners: "corners" },
  bothM2: { edges: "m2", corners: "corners" },
  big: { centres: "centres", halves: "halves", corners: "corners" },
  huge: {
    centres: "centres",
    edgeCentres: "edgeCentres",
    halves: "halves",
    edges: "middleEdges",
    corners: "corners",
  },
};

export const isWhole = (letterKind) => letterKind in KINDS_OF_WHOLE;

export const getKindsOfWhole = (letterKind) => KINDS_OF_WHOLE[letterKind];

// Whose letters are written first: those of the edges, for a whole 3x3.
export const getFirstKind = (letterKind = "corners") =>
  isWhole(letterKind)
    ? Object.values(KINDS_OF_WHOLE[letterKind])[0]
    : letterKind;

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

// The letter of a sticker, by its place and its face. The centres of a 3x3 have none.
export function findLetter(place, face) {
  return LETTERS_BY_STICKER[sortLetters(place) + face];
}

const getSides = (faces) => Object.values(faces).filter((face) => face !== "-");

// Only big cubes have these.
const KINDS_OF_PARTS = ["centres", "edgeCentres", "halves", "middleEdges"];

// The letters of a piece, by the side on which each of them is: { U: "A", B: "Q" }.
// faces has the sides of its stickers. On a half edge, only one of them has a letter.
const findLettersOnSides = (letterKind, position, faces) => {
  const sides = getSides(faces);
  const isOfKind = KINDS_OF_PARTS.includes(letterKind)
    ? getKindOfPart(sides.length, position) === letterKind
    : sides.length === LETTER_SETS[letterKind].numStickers;
  if (!isOfKind) return {};
  const place = sides.length === 1 ? findNearPlace(position) : sides.join("");
  const written =
    letterKind === "halves" ? [findLetterSide(position, sides)] : sides;
  return Object.fromEntries(
    written.map((side) => [side, findLetter(place, side)])
  );
};

// The same for a piece of a solved cube.
export const findLettersOfPiece = (letterKind, { x, y, z, faces }) =>
  findLettersOnSides(letterKind, [x, y, z], faces);

// Nobody can tell the centre pieces of one colour apart. So there the letters are not those
// of the pieces, but of the places where they are on this cube. They go along with the turns.
export const writeOnCentres = (letterKind, letters, cube, solvedCube) => {
  const findOwn = ({ id }) =>
    describePart(solvedCube.find((piece) => piece.id === id)).at;
  return Object.fromEntries(
    cube.flatMap((piece) => {
      const { kind, at } = describePart(piece) ?? {};
      return kind === letterKind && letters[at]
        ? [[findOwn(piece), letters[at]]]
        : [];
    })
  );
};

// A half edge of a big cube has the letter of its place and its own letter, which belongs to
// the sticker on that side: { kind: "halves", at: "J", own: "T", side: "F" }. What a centre
// piece has of its own is only its colour. The middle of an edge has two letters: at: "UK".
// Corners and fixed centres give null.
export const describePart = (piece) => {
  const faces = getStickerFaces(piece);
  const name = Object.keys(faces).join("");
  const position = [piece.x, piece.y, piece.z];
  const kind = getKindOfPart(name.length, position);
  if (!KINDS_OF_PARTS.includes(kind)) return null;
  const letters = findLettersOnSides(kind, position, faces);
  const [side] = Object.keys(letters);
  const colour = Object.keys(faces).find((key) => faces[key] === side);
  const own = LETTER_SETS[kind].hasOnlyColours
    ? colour
    : findLetter(name, colour);
  return { kind, at: Object.values(letters).join(""), side, own };
};
