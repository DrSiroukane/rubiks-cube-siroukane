// The colours of a real pyramid, as somebody typed them in. There are 36 stickers, side
// after side. The colours have the same letters as on a cube, so that everything can
// paint and name them: yellow is U, green F, red L and blue B.
import { invertAlgorithm, makeCube, OPPOSITE_CORNERS } from "./pyramidMoves.js";
import { solvePyramidView } from "./pyramidSolver.js";
import { sortLetters, viewStickers } from "../lessons/stages.js";

// Around the pyramid first, always turning it to the left, and then the bottom.
export const PYRAMID_SIDES = [..."FRLD"];
export const PYRAMID_COLOURS = [..."UFLB"];

const LETTERS = { U: "D", F: "F", L: "L", B: "R" };
const COLOURS = Object.fromEntries(
  Object.entries(LETTERS).map(([colour, letter]) => [letter, colour])
);
const FACES = Object.keys(OPPOSITE_CORNERS);

const NUM_OF_SIDE = 9;

// The corners of each side: the one alone, and those on the left and on the right. On
// the bottom the one alone is below, as it is tipped up from the front.
export const CORNERS_OF_SIDES = { F: "ULR", R: "URB", L: "UBL", D: "BLR" };

// What is at the places of a side, from the corner alone to the row of the two others.
const PLACES = [
  ["tip", [0]],
  ["edge", [0, 1]],
  ["centre", [0]],
  ["edge", [0, 2]],
  ["tip", [1]],
  ["centre", [1]],
  ["edge", [1, 2]],
  ["centre", [2]],
  ["tip", [2]],
];
const ORDER = PLACES.map((_, index) => index);
const ORDER_OF_BOTTOM = [4, 5, 6, 7, 8, 1, 2, 3, 0];

export const isUpsideDown = (side) => side === "D";

// The stickers of a side in the order in which people read them.
export const getPyramidSpots = (side) =>
  (isUpsideDown(side) ? ORDER_OF_BOTTOM : ORDER).map(
    (place) => PYRAMID_SIDES.indexOf(side) * NUM_OF_SIDE + place
  );

export const getSideOfSpot = (spot) =>
  PYRAMID_SIDES[Math.floor(spot / NUM_OF_SIDE)];

// Where a sticker is on its side, from 0 at the corner alone.
export const getPlaceOnSide = (spot) => spot % NUM_OF_SIDE;

const getFacesAt = (corners) =>
  FACES.filter((face) => !corners.includes(OPPOSITE_CORNERS[face]));

const getKey = (kind, faces) => `${kind} ${[...faces].sort().join("")}`;

// Each place for a piece: { kind, faces, spots: { [face]: spot } }.
const PIECE_PLACES = new Map();
PYRAMID_SIDES.forEach((side, sideIndex) =>
  PLACES.forEach(([kind, indexes], place) => {
    const corners = indexes.map((index) => CORNERS_OF_SIDES[side][index]);
    const faces = getFacesAt(corners);
    const key = getKey(kind, faces);
    if (!PIECE_PLACES.has(key)) {
      PIECE_PLACES.set(key, { kind, faces, spots: {} });
    }
    PIECE_PLACES.get(key).spots[side] = sideIndex * NUM_OF_SIDE + place;
  })
);
const ALL_PLACES = [...PIECE_PLACES.values()];
const getPlaces = (kind) => ALL_PLACES.filter((place) => place.kind === kind);

export const makeEmptyPyramid = () =>
  Array(PYRAMID_SIDES.length * NUM_OF_SIDE).fill(null);

export const countPyramidColour = (stickers, colour) =>
  stickers.filter((one) => one === colour).length;

export const NUM_OF_PYRAMID_COLOUR = NUM_OF_SIDE;

const isEven = (from, to) => {
  let numSwaps = 0;
  const left = [...from];
  to.forEach((wanted, index) => {
    const at = left.indexOf(wanted);
    if (at === index) return;
    [left[index], left[at]] = [left[at], left[index]];
    numSwaps++;
  });
  return numSwaps % 2 === 0;
};

// The colours of a piece, as { [face]: letter }.
const readPiece = (stickers, { spots }) =>
  Object.fromEntries(
    Object.entries(spots).map(([face, spot]) => [face, LETTERS[stickers[spot]]])
  );

// Which colour belongs on each side: { [face]: letter }. A centre never leaves its
// corner, and the colour that it does not have belongs on the side opposite of it.
const findScheme = (stickers) =>
  Object.fromEntries(
    getPlaces("centre").map((place) => {
      const colours = Object.values(readPiece(stickers, place));
      const [opposite] = FACES.filter((face) => !place.faces.includes(face));
      return [opposite, FACES.find((letter) => !colours.includes(letter))];
    })
  );

// Like the mirror image of the usual colours, however it is held.
export const hasSwappedColours = (stickers) => {
  if (stickers.includes(null)) return false;
  const scheme = findScheme(stickers);
  if (new Set(Object.values(scheme)).size < FACES.length) return false;
  return !isEven(
    FACES,
    FACES.map((face) => scheme[face])
  );
};

const makeProblem = (id, places, more = {}) => ({
  id,
  spots: places.flatMap(({ spots }) => Object.values(spots)),
  ...more,
});

const hasOneTwice = (letters) => new Set(letters).size < letters.length;

const findTwice = (places, getColours) => {
  const seen = new Map();
  for (const place of places) {
    const key = [...getColours(place)].sort().join("");
    if (seen.has(key)) return makeProblem("twice", [seen.get(key), place]);
    seen.set(key, place);
  }
  return null;
};

// What is wrong first, or null: { id, spots, colour, count, needed }. The spots are the
// stickers to look at again.
export const findPyramidProblem = (stickers) => {
  const empty = stickers.flatMap((one, spot) => (one ? [] : [spot]));
  if (empty.length > 0) return { id: "empty", spots: empty };
  for (const colour of PYRAMID_COLOURS) {
    const count = countPyramidColour(stickers, colour);
    if (count > NUM_OF_SIDE) {
      return { id: "tooMany", spots: [], colour, count, needed: NUM_OF_SIDE };
    }
  }

  const getColours = (place) => Object.values(readPiece(stickers, place));
  const impossible = ALL_PLACES.filter((place) =>
    hasOneTwice(getColours(place))
  );
  if (impossible.length > 0) return makeProblem("noSuchPiece", impossible);
  const twice =
    findTwice(getPlaces("centre"), getColours) ??
    findTwice(getPlaces("edge"), getColours);
  if (twice) return twice;

  // Tips and centres only turn at their corner, so their colours always go round in the
  // same order.
  const scheme = findScheme(stickers);
  const wrongCorners = [...getPlaces("tip"), ...getPlaces("centre")].filter(
    (place) => {
      const piece = readPiece(stickers, place);
      const wanted = place.faces.map((face) => scheme[face]);
      const colours = place.faces.map((face) => piece[face]);
      return (
        colours.some((letter) => !wanted.includes(letter)) ||
        !isEven(colours, wanted)
      );
    }
  );
  if (wrongCorners.length > 0) return makeProblem("noSuchPiece", wrongCorners);

  const edges = getPlaces("edge");
  const getName = (letters) => [...letters].sort().join("");
  const wanted = edges.map(({ faces }) =>
    getName(faces.map((face) => scheme[face]))
  );
  const names = edges.map((place) => getName(getColours(place)));
  // Which way round is up to us, as every turn moves three edges round.
  const isTurned = (place) => {
    const [first] = getName(getColours(place));
    return readPiece(stickers, place)[place.faces[0]] !== first;
  };
  const isTurnedWhenSolved = ({ faces }) =>
    getName(faces.map((face) => scheme[face]))[0] !== scheme[faces[0]];
  const numTurned = edges.filter(
    (place) => isTurned(place) !== isTurnedWhenSolved(place)
  ).length;
  if (numTurned % 2 === 1) return { id: "flippedEdge", spots: [] };
  if (!isEven(names, wanted)) return { id: "swappedPieces", spots: [] };
  return null;
};

const swapColours = (letter) => ({ L: "R", R: "L" })[letter] ?? letter;

// Every way to hold a pyramid, by where each side goes.
const HOLDS = FACES.flatMap((first) =>
  FACES.flatMap((second) =>
    FACES.flatMap((third) => {
      const names = [first, second, third];
      const last = FACES.find((face) => !names.includes(face));
      if (new Set(names).size < 3) return [];
      const to = [...names, last];
      return isEven(FACES, to)
        ? [Object.fromEntries(FACES.map((face, index) => [face, to[index]]))]
        : [];
    })
  )
);

// The same as viewStickers gives for a pyramid of the app.
const makeView = (stickers) => {
  const isSwapped = hasSwappedColours(stickers);
  return Object.fromEntries(
    ALL_PLACES.map((place) => {
      const entries = Object.entries(readPiece(stickers, place)).map(
        ([face, letter]) => [isSwapped ? swapColours(letter) : letter, face]
      );
      const name = sortLetters(entries.map(([letter]) => letter).join(""));
      return [
        `${place.kind === "tip" ? "t" : ""}${name}`,
        Object.fromEntries(entries),
      ];
    })
  );
};

const isSameView = (one, other) =>
  Object.entries(one).every(([name, sides]) =>
    Object.entries(sides).every(
      ([letter, face]) => other[name][letter] === face
    )
  );

// The moves that scramble a solved pyramid like this one: the way back from its
// solution. If yellow does not belong below as it was held, it is held another way.
export const findPyramidSetup = (stickers) => {
  const typed = makeView(stickers);
  const isYellowBelow = (view) => !Object.values(view.LRF).includes("D");
  const hold =
    HOLDS.find(
      (one) => FACES.every((face) => one[face] === face) && isYellowBelow(typed)
    ) ??
    HOLDS.find(
      (one) => !Object.values(typed.LRF).some((face) => one[face] === "D")
    );
  const view = Object.fromEntries(
    Object.entries(typed).map(([name, sides]) => [
      name,
      Object.fromEntries(
        Object.entries(sides).map(([letter, face]) => [letter, hold[face]])
      ),
    ])
  );
  const solution = solvePyramidView(view)
    .map(({ moves }) => moves)
    .join(" ");
  const setup = ["", "y", "y'"]
    .map((turn) => `${turn} ${invertAlgorithm(solution)}`.trim())
    .find((one) => isSameView(view, viewStickers(makeCube(one))));
  if (setup === undefined) throw new Error("Cannot find this pyramid");
  return setup;
};

const KINDS_BY_LENGTH = { 2: "edge", 3: "centre", 4: "tip" };

const getPlaceOfPiece = (name, sides) =>
  PIECE_PLACES.get(getKey(KINDS_BY_LENGTH[name.length], Object.values(sides)));

// The stickers of a pyramid of the app, in the order of this file.
export const readPyramidStickers = (pyramid, isSwapped = false) => {
  const stickers = makeEmptyPyramid();
  Object.entries(viewStickers(pyramid)).forEach(([name, sides]) => {
    const { spots } = getPlaceOfPiece(name, sides);
    Object.entries(sides).forEach(([letter, face]) => {
      stickers[spots[face]] = COLOURS[isSwapped ? swapColours(letter) : letter];
    });
  });
  return stickers;
};

// Where the stickers of these pieces are, named like in pyramidStages.js.
export const findPyramidSpots = (pyramid, pieces) => {
  const view = viewStickers(pyramid);
  return pieces.flatMap((name) => {
    const { spots } = getPlaceOfPiece(name, view[name]);
    return Object.values(spots);
  });
};

// Where each sticker of a side comes from if the side is turned once.
const TURNED_PLACES = PLACES.map(([kind, indexes]) => {
  const from = indexes.map((index) => (index + 1) % 3).sort();
  return PLACES.findIndex(
    ([otherKind, others]) => otherKind === kind && others.join() === from.join()
  );
});

const turnSide = (colours, times) =>
  times === 0
    ? colours
    : turnSide(
        TURNED_PLACES.map((place) => colours[place]),
        times - 1
      );

const getColoursOfSide = (stickers, index) =>
  stickers.slice(index * NUM_OF_SIDE, (index + 1) * NUM_OF_SIDE);

const TIMES = [0, 1, 2];
const combine = (lists) =>
  lists.reduce(
    (all, list) => all.flatMap((one) => list.map((item) => [...one, item])),
    [[]]
  );

// The other ways to put the same sides together. First those that only turn some sides,
// and then those that also move them. There the first one stays, as anything else would
// be the same pyramid, held in another way.
const ONLY_TURNED = combine([TIMES, TIMES, TIMES, TIMES]).map((turns) => ({
  from: [0, 1, 2, 3],
  turns,
}));
const ALSO_MOVED = [
  [0, 1, 3, 2],
  [0, 2, 1, 3],
  [0, 2, 3, 1],
  [0, 3, 1, 2],
  [0, 3, 2, 1],
].flatMap((from) =>
  combine([[0], TIMES, TIMES, TIMES]).map((turns) => ({ from, turns }))
);

const fitTogether = (stickers, ways) => {
  const fitting = ways.flatMap(({ from, turns }) => {
    const put = from.flatMap((index, to) =>
      turnSide(getColoursOfSide(stickers, index), turns[to])
    );
    return findPyramidProblem(put) ? [] : [{ stickers: put, turns }];
  });
  // With more than one way, only the user can tell.
  return fitting.length === 1 ? fitting[0] : null;
};

// If the user held some sides in another way than the app asked for, or typed them in
// another order: { stickers, sides, isMoved }, or null if nobody can tell. The sides are
// those that were only turned.
export const putPyramidTogether = (stickers) => {
  const turned = fitTogether(stickers, ONLY_TURNED);
  if (turned) {
    return {
      stickers: turned.stickers,
      sides: PYRAMID_SIDES.filter((_, index) => turned.turns[index] > 0),
      isMoved: false,
    };
  }
  const moved = fitTogether(stickers, ALSO_MOVED);
  return moved && { stickers: moved.stickers, sides: [], isMoved: true };
};
