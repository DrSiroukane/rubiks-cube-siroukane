// The half edges of a 4x4. Each of them has two stickers, but it needs only one letter:
// it can never be turned over in its place.
import { getBigMoves } from "../logic/bigMoves.js";

const BIG_SIZE = 4;

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

const multiply = (one, other) =>
  one.reduce((sum, value, index) => sum + value * other[index], 0);

// At a right angle to both of them.
const cross = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

// Of the two sides of a half edge, the one with the letter. Going round that side like a
// clock, it is the second half of its edge.
export const findLetterSide = (position, [side, other]) =>
  multiply(position, cross(NORMALS[other], NORMALS[side])) > 0 ? side : other;

// Both stickers of each half edge, first the one with the letter.
const findHalves = () => {
  const halves = new Map();
  getBigMoves(BIG_SIZE).places.forEach(({ position, face }, index) => {
    const key = position.join();
    halves.set(key, [...(halves.get(key) ?? []), { position, face, index }]);
  });
  return [...halves.values()]
    .filter(({ length }) => length === 2)
    .map(([one, other]) => {
      const side = findLetterSide(one.position, [one.face, other.face]);
      return side === one.face ? [one, other] : [other, one];
    });
};

let savedHalves = null;

// Which letter is at each place: { A: "M", ... }. findLetter gives that of a sticker, by
// the two sides of its edge and by its own.
export const readHalves = ({ colours }, findLetter) => {
  savedHalves ??= findHalves();
  return Object.fromEntries(
    savedHalves.map(([one, other]) => {
      const colour = colours[one.index];
      return [
        findLetter(one.face + other.face, one.face),
        findLetter(colour + colours[other.index], colour),
      ];
    })
  );
};
