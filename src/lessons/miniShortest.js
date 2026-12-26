// The shortest solution of a 2x2, which never needs more than 11 moves. It
// searches from the mixed cube and from the solved one at the same time, until
// they meet in the middle.
import { sortLetters, viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

// These never move the corner below at the back on the left. So the rest of the
// cube is solved around it, however it is held.
const MOVES = [..."URF"].flatMap((face) => [face, `${face}2`, `${face}'`]);

const invert = (move) =>
  move.endsWith("2") ? move : move.endsWith("'") ? move[0] : `${move}'`;

const CORNERS = ["URF", "URB", "ULB", "ULF", "DRF", "DRB", "DLB", "DLF"].map(
  sortLetters
);
const STICKERS = CORNERS.flatMap((name) =>
  [...name].map((face) => ({ name, face }))
);

const SOLVED = Object.fromEntries(
  CORNERS.map((name) => [
    name,
    Object.fromEntries([...name].map((letter) => [letter, letter])),
  ])
);

const findIndex = (stickers) => (letter) => {
  const place = sortLetters(Object.values(stickers));
  return STICKERS.findIndex(
    ({ name, face }) => name === place && face === stickers[letter]
  );
};

// Where each sticker comes from.
const makeSources = (move) => {
  const sources = [];
  const turned = turnStickers(SOLVED, move);
  STICKERS.forEach(({ name, face }, index) => {
    sources[findIndex(turned[name])(face)] = index;
  });
  return sources;
};

const SOURCES = Object.fromEntries(
  MOVES.map((move) => [move, makeSources(move)])
);

const turn = (colours, move) =>
  SOURCES[move].map((index) => colours[index]).join("");

const readColours = (view) => {
  const colours = [];
  for (const name of CORNERS) {
    for (const letter of name) {
      colours[findIndex(view[name])(letter)] = letter;
    }
  }
  return colours.join("");
};

const OPPOSITE = { U: "D", D: "U", L: "R", R: "L", F: "B", B: "F" };

// Solved around the corner that does not move.
const makeGoal = (colours) => {
  const colourOf = {};
  STICKERS.forEach(({ name, face }, index) => {
    if (name !== sortLetters("DLB")) return;
    colourOf[face] = colours[index];
    colourOf[OPPOSITE[face]] = OPPOSITE[colours[index]];
  });
  return STICKERS.map(({ face }) => colourOf[face]).join("");
};

export const solveMiniShortest = (cube) => {
  const start = readColours(viewStickers(cube));
  const goal = makeGoal(start);
  // From each position that was seen, the moves from where that side started.
  const sides = [start, goal].map((position) => ({
    seen: new Map([[position, []]]),
    last: [position],
  }));
  if (start === goal) return "";

  for (;;) {
    const [side, other] =
      sides[0].last.length <= sides[1].last.length
        ? sides
        : [...sides].reverse();
    if (side.last.length === 0) throw new Error("Cannot solve this cube");
    const next = [];
    for (const position of side.last) {
      const moves = side.seen.get(position);
      for (const move of MOVES) {
        if (moves.at(-1)?.[0] === move[0]) continue;
        const turned = turn(position, move);
        if (side.seen.has(turned)) continue;
        side.seen.set(turned, [...moves, move]);
        if (other.seen.has(turned)) {
          return [
            ...sides[0].seen.get(turned),
            ...sides[1].seen.get(turned).toReversed().map(invert),
          ].join(" ");
        }
        next.push(turned);
      }
    }
    side.last = next;
  }
};

const FACES = [..."UDLRFB"];

// For each side, where its four stickers are, and the two below them on each side
// around it.
const LAYERS = FACES.map((face) => {
  const inLayer = CORNERS.filter((name) => name.includes(face));
  const findAll = (names, one) =>
    names.map((name) =>
      STICKERS.findIndex(
        (sticker) => sticker.name === name && sticker.face === one
      )
    );
  return {
    face,
    own: findAll(inLayer, face),
    around: FACES.filter((one) => one !== face && one !== OPPOSITE[face]).map(
      (one) =>
        findAll(
          inLayer.filter((name) => name.includes(one)),
          one
        )
    ),
  };
});

const findLayer = (colours, colour) =>
  LAYERS.find(
    ({ own, around }) =>
      own.every((index) => colours[index] === colour) &&
      around.every(([one, other]) => colours[one] === colours[other])
  );

// The fewest moves to a finished white layer, and the side where it is then.
export const findMiniLayer = (cube) => {
  const start = readColours(viewStickers(cube));
  const seen = new Set([start]);
  let current = [{ colours: start, moves: [] }];
  for (;;) {
    for (const { colours, moves } of current) {
      const layer = findLayer(colours, "D");
      if (layer) return { moves, face: layer.face };
    }
    const next = [];
    for (const { colours, moves } of current) {
      for (const move of MOVES) {
        if (moves.at(-1)?.[0] === move[0]) continue;
        const turned = turn(colours, move);
        if (seen.has(turned)) continue;
        seen.add(turned);
        next.push({ colours: turned, moves: [...moves, move] });
      }
    }
    if (next.length === 0) throw new Error("Cannot solve this cube");
    current = next;
  }
};
