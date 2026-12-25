// The letters of the corner stickers, to solve a cube blindfolded. They are the ones that
// most cubers use (Speffz): each side starts at its top left and goes round like a clock.
//
// The cube is always held with yellow on top and green in front. The names of the places
// are those of the faces: "UBL" is on top, at the back, on the left.
import { getStickerFaces, sortLetters } from "./stages.js";

// The order of the sides, and of the corners on each of them.
const SIDES = {
  U: ["UBL", "URB", "UFR", "ULF"],
  L: ["UBL", "ULF", "DLF", "DBL"],
  F: ["ULF", "UFR", "DFR", "DLF"],
  R: ["UFR", "URB", "DRB", "DFR"],
  B: ["URB", "UBL", "DBL", "DRB"],
  D: ["DLF", "DFR", "DRB", "DBL"],
};

const FIRST_LETTER = "A".charCodeAt(0);

// { A: { face: "U", place: "UBL" }, ... }
export const LETTERS = Object.fromEntries(
  Object.entries(SIDES).flatMap(([face, places], side) =>
    places.map((place, index) => [
      String.fromCharCode(FIRST_LETTER + side * places.length + index),
      { face, place: sortLetters(place) },
    ])
  )
);

export const ALL_LETTERS = Object.keys(LETTERS);

export const getLettersOfSide = (face) =>
  ALL_LETTERS.filter((letter) => LETTERS[letter].face === face);

const LETTERS_BY_STICKER = Object.fromEntries(
  Object.entries(LETTERS).map(([letter, { face, place }]) => [
    place + face,
    letter,
  ])
);

// The letter of a sticker of a corner, by its place and its face. Edges have none.
export const findLetter = (place, face) =>
  LETTERS_BY_STICKER[sortLetters(place) + face];

// The letters of each corner, clockwise around it. So the same number of steps leads
// from one sticker to another on all of them.
const CORNERS = ["AER", "BQN", "CMJ", "DIF", "GLU", "HXS", "KPV", "OTW"];

const turnTo = (letters, letter) => {
  const index = letters.indexOf(letter);
  return letters.slice(index) + letters.slice(0, index);
};

// The three letters of the corner with this one, which comes first.
export const getCornerLetters = (letter) =>
  turnTo(
    CORNERS.find((letters) => letters.includes(letter)),
    letter
  );

// Every corner passes through here on its way.
export const START_LETTER = "A";
export const START_CORNER = getCornerLetters(START_LETTER);

export const isOfStartCorner = (letter) => START_CORNER.includes(letter);

// Which sticker is at each letter: { A: "M", ... }, where a solved cube has { A: "A" }.
export const readLetters = (cube) =>
  Object.fromEntries(
    cube.flatMap((piece) => {
      const faces = getStickerFaces(piece);
      const name = Object.keys(faces).join("");
      if (name.length !== 3) return [];
      const place = Object.values(faces).join("");
      return Object.entries(faces).map(([letter, face]) => [
        findLetter(place, face),
        findLetter(name, letter),
      ]);
    })
  );

// Swaps the start corner with the corner of a letter, so that the sticker that was at
// the start is at that letter now.
export const swapWith = (state, letter) => {
  const others = getCornerLetters(letter);
  const next = { ...state };
  [...START_CORNER].forEach((start, index) => {
    next[start] = state[others[index]];
    next[others[index]] = state[start];
  });
  return next;
};

export const isAllRight = (state) =>
  ALL_LETTERS.every((letter) => state[letter] === letter);

const isRightThere = (state, letter) => state[letter] === letter;

// The letters that can come next. While another corner is at the start, that is only
// the one where it belongs. With the start corner itself, it is any letter of a
// corner that is still wrong.
export const findNextLetters = (state) => {
  if (isAllRight(state)) return [];
  const letter = state[START_LETTER];
  if (!isOfStartCorner(letter)) return [letter];
  return ALL_LETTERS.filter(
    (other) => !isOfStartCorner(other) && !isRightThere(state, other)
  );
};

export const isNewLoop = (state) => isOfStartCorner(state[START_LETTER]);

// Follows the corners from one to the next, until all of them are right.
export const findLetters = (state) => {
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
export const checkLetters = (state, letters) => {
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
