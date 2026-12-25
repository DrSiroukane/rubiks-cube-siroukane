// The half edges of a 4x4, and the two outer parts of the edges of a 5x5. Each of them has
// two stickers, but it needs only one letter: it can never be turned over in its place.
import { getCubeOfColours } from "./bigCube.js";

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
const findHalves = ({ PLACES }) => {
  const halves = new Map();
  for (const place of PLACES.filter(({ kind }) => kind === "halves")) {
    const key = place.position.join();
    halves.set(key, [...(halves.get(key) ?? []), place]);
  }
  return [...halves.values()].map(([one, other]) => {
    const side = findLetterSide(one.position, [one.face, other.face]);
    return side === one.face ? [one, other] : [other, one];
  });
};

const savedHalves = new Map();

// Which letter is at each place: { A: "M", ... }. findLetter gives that of a sticker, by
// the two sides of its edge and by its own.
export const readHalves = ({ colours }, findLetter) => {
  const cube = getCubeOfColours(colours);
  if (!savedHalves.has(cube)) savedHalves.set(cube, findHalves(cube));
  return Object.fromEntries(
    savedHalves.get(cube).map(([one, other]) => {
      const colour = colours[one.index];
      return [
        findLetter(one.face + other.face, one.face),
        findLetter(colour + colours[other.index], colour),
      ];
    })
  );
};
