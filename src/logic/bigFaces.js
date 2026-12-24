// The stickers of a 4x4 or a 5x5 as somebody sees them who looks at one side after the
// other: face after face, and row after row.
import { getBigMoves } from "./bigMoves.js";

const FACES = "URFDLB";

// Where a sticker is on its face, when the cube is folded open.
const getSpot = ([x, y, z], face) =>
  ({
    U: [x, z],
    R: [-z, -y],
    F: [x, -y],
    D: [x, -z],
    L: [z, -y],
    B: [-x, -y],
  })[face];

const orders = new Map();

// Which place of getBigMoves each sticker has.
const getOrder = (cubeSize) => {
  if (!orders.has(cubeSize)) {
    const places = getBigMoves(cubeSize).places.map(
      ({ position, face }, index) => ({
        index,
        face,
        spot: getSpot(position, face),
      })
    );
    orders.set(
      cubeSize,
      [...FACES].flatMap((face) =>
        places
          .filter((place) => place.face === face)
          .sort((a, b) => a.spot[1] - b.spot[1] || a.spot[0] - b.spot[0])
          .map(({ index }) => index)
      )
    );
  }
  return orders.get(cubeSize);
};

export const toStickers = (colours, cubeSize) =>
  getOrder(cubeSize).map((index) => colours[index]);

export const readBigStickers = (cube, cubeSize) =>
  toStickers(getBigMoves(cubeSize).readColours(cube), cubeSize);

// The other way round: the text of colours that the solvers of the big cubes use.
export const toColours = (stickers, cubeSize) => {
  const colours = [];
  getOrder(cubeSize).forEach((index, spot) => {
    colours[index] = stickers[spot];
  });
  return colours.join("");
};
