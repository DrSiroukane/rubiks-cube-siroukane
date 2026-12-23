// What the solvers of the Yau method share, for a 4x4 and a 5x5.
import {
  BIG_YELLOW_FACE,
  SINGLE_YELLOW_CROSS,
  WIDE_YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import {
  applySources,
  holdWhiteBelow,
  makeBigTools,
  turnsOf,
} from "./bigCentres.js";
import {
  TOP_TURNS,
  countQuarterTurns,
  join,
  pickShortest,
} from "./solverTools.js";
import { sortLetters } from "./stages.js";
import { COLOURS_AROUND_WHITE } from "./whiteEdges.js";

const WHITE = "D";

// The place around white that is still empty stays on top, so that turning the
// top does no harm. This turns another face: it comes to the top and goes back,
// while the white side stays where it is.
export const TURNS_ON_TOP = [
  ["x L", "x' L'"],
  ["x' L'", "x L"],
  ["x2 L2", "x2 L2"],
].flatMap(([bring, back]) =>
  turnsOf("U").map((turn) => join(bring, turn, back))
);

export const getPiece = ({ colour }) => sortLetters(`${WHITE}${colour}`);

export const pickEdge = (edges, findMoves) =>
  pickShortest(
    edges.map((edge) => {
      const moves = findMoves(edge);
      return { edge, moves, cost: countQuarterTurns(moves) };
    })
  );

// On a big cube the wide turns of a 3x3 would be three or four layers. These algorithms do the
// same with single faces. The first one starts from the other side.
const REPLACED = [
  ["yauAngle", WIDE_YELLOW_CROSS, `U2 ${SINGLE_YELLOW_CROSS}`],
  ["yauTShape", YELLOW_FACE.tShape, BIG_YELLOW_FACE.tShape],
  ["yauBowTie", YELLOW_FACE.bowTie, BIG_YELLOW_FACE.bowTie],
];

const joinTopTurns = (moves) =>
  moves.replace(
    /^U('|2)? U2 ?/,
    (_, suffix) => ({ "'": "U ", 2: "" })[suffix] ?? "U' "
  );

export const useSingleFaces = (part) => {
  const found = REPLACED.find(([, before]) => part.moves.includes(before));
  if (!found) return part;
  const [id, before, after] = found;
  return {
    ...part,
    // The dot needs two algorithms, and only the second one is another.
    note: { id: part.note.id === "fastDot" ? "yauDot" : id },
    moves: joinTopTurns(part.moves.replace(before, after)),
  };
};

export const makeYauTools = (cube, whiteEdges) => {
  const { CENTRES, EDGES, findCentre, isPaired, places, turnColours } = cube;
  const { areTogether, getFaceAt, getShift, getSideFace, splitWhiteEdges } =
    whiteEdges;
  const { isWhiteCrossDone } = whiteEdges;
  const { prepare } = makeBigTools(cube);

  // Where each sticker goes.
  const makeDestinations = (moves) => {
    const destinations = [];
    prepare(moves).sources.forEach((source, place) => {
      destinations[source] = place;
    });
    return destinations;
  };

  const makeSearchMoves = (layers) =>
    ["", "'", "2"].flatMap((suffix) =>
      layers.map((layer) => ({
        move: layer + suffix,
        destinations: makeDestinations(layer + suffix),
      }))
    );

  const FACE_TURNS = makeSearchMoves([..."UFDBLR"]);

  // The fewest turns until finish gives something for the places of an edge. The
  // edges that are placed never come apart, and are back around white at the end.
  const searchTurns = (edge, placed, turns, whiteFace, finish) => {
    const ownParts = [edge.first, ...edge.others];
    const numOwn = ownParts.length;
    const getPlacedShift = (positions) => {
      const [first, ...others] = placed.map(({ colour }, index) =>
        getShift(positions[index + numOwn], colour, whiteFace)
      );
      return others.every((shift) => shift === first) ? first : -1;
    };
    const getKey = (positions) =>
      positions.reduce((key, place) => key * places.length + place, 0);

    const start = [...ownParts, ...placed.map(({ first }) => first)];
    const seen = new Set([getKey(start)]);
    let level = [
      { positions: start, mates: placed.map(({ others }) => others), path: [] },
    ];
    while (level.length > 0) {
      const nextLevel = [];
      for (const { positions, mates, path } of level) {
        const shift = getPlacedShift(positions);
        if (shift !== -1) {
          const result = finish(positions, shift);
          if (result !== undefined) return join(...path, result);
        }
        for (const { move, destinations } of turns) {
          if (path.at(-1)?.[0] === move[0]) continue;
          const next = positions.map((place) => destinations[place]);
          const nextMates = mates.map((others) =>
            others.map((place) => destinations[place])
          );
          const isWhole = nextMates.every((others, index) =>
            others.every((mate) => areTogether(mate, next[index + numOwn]))
          );
          if (!isWhole) continue;
          const key = getKey(next);
          if (seen.has(key)) continue;
          seen.add(key);
          nextLevel.push({
            positions: next,
            mates: nextMates,
            path: [...path, move],
          });
        }
      }
      level = nextLevel;
    }
    throw new Error("Cannot place this edge");
  };

  // Puts a complete edge where it fits to the others. The first one fits anywhere.
  const placeEdge = (edge, placed, whiteFace) =>
    searchTurns(edge, placed, FACE_TURNS, whiteFace, ([place], placedShift) => {
      const shift = getShift(place, edge.colour, whiteFace);
      return shift === (placedShift ?? shift) && shift !== -1 ? "" : undefined;
    });

  const bringGapUp = (colours, hold) => {
    const turn = ["", ...turnsOf("L")].find((candidate) => {
      const { placed } = splitWhiteEdges(
        turnColours(colours, join(hold, candidate))
      );
      return (
        placed.length === 4 ||
        placed.every(({ first }) => getSideFace(first) !== "U")
      );
    });
    return join(hold, turn);
  };

  // The turn of the bottom after which the white edges match their centres.
  const findWhiteMatch = (colours, moves = "") =>
    ["", ...turnsOf("D")].find((turn) =>
      isWhiteCrossDone(turnColours(colours, join(moves, turn)))
    );

  const holdWhite = (colours, isWhiteLeft) => {
    const whiteFace = findCentre(colours, WHITE);
    if (whiteFace === (isWhiteLeft ? "L" : WHITE)) return null;
    if (!isWhiteLeft) {
      return {
        note: { id: "whiteBelow" },
        moves: holdWhiteBelow(cube, colours),
      };
    }
    const moves = { D: "z", U: "z'", F: "y", B: "y'", R: "z2" }[whiteFace];
    return { note: { id: "yauWhiteLeft" }, moves };
  };

  // Turns that bring edges up or down and keep the white cross.
  const TRIGGERS = ["R", "R'", "L", "L'", "F", "F'", "B", "B'"].flatMap(
    (turn) =>
      turnsOf("U").map((top) => join(turn, top, cube.invertAlgorithm(turn)))
  );

  const makeSetups = () => [
    ...TOP_TURNS,
    ...TOP_TURNS.flatMap((turn) =>
      TRIGGERS.flatMap((trigger) =>
        TOP_TURNS.map((next) => join(turn, trigger, next))
      )
    ),
  ];

  const EDGE_NAMES = Object.keys(EDGES);

  const getPairs = (colours) =>
    EDGE_NAMES.filter((name) => isPaired(colours, name)).map((name) => {
      const [[first, second]] = EDGES[name];
      return sortLetters(colours[first] + colours[second]);
    });

  const WHITE_PLACES = [...COLOURS_AROUND_WHITE].map((face) => ({
    centre: CENTRES[face][0],
    parts: EDGES[
      EDGE_NAMES.find((name) => sortLetters(name) === sortLetters(`D${face}`))
    ].map((part) => [...part].sort((a) => (getFaceAt(a) === WHITE ? -1 : 1))),
  }));

  const isCrossKept = (colours, sources) =>
    WHITE_PLACES.every(({ centre, parts }) =>
      parts.every(
        ([below, side]) =>
          colours[sources[below]] === WHITE &&
          colours[sources[side]] === colours[sources[centre]]
      )
    );

  const combine = (first, second) => ({
    moves: join(first.moves, second.moves),
    cost: first.cost + second.cost,
    sources: second.sources.map((place) => first.sources[place]),
  });

  return {
    FACE_TURNS,
    TRIGGERS,
    applySources,
    bringGapUp,
    combine,
    findWhiteMatch,
    getPairs,
    holdWhite,
    isCrossKept,
    makeDestinations,
    makeSearchMoves,
    makeSetups,
    placeEdge,
    prepare,
    searchTurns,
  };
};
