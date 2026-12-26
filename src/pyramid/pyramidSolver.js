// Solves a pyramid like the lessons of Level 1, one part after the other. The words for
// the notes are under the same ids in enPyramid.js.
import { countStagesInView, viewStickers } from "../lessons/stages.js";
import { join } from "../lessons/solverTools.js";
import { PUT_FROM_LEFT, PUT_FROM_RIGHT } from "./pyramidInserts.js";
import { nameAfterColours, turnPyramid } from "./pyramidMoves.js";
import {
  CYCLE,
  FLIP,
  LOWER_CENTRES,
  LOWER_EDGES,
  PYRAMID_STAGES,
  TOP_CENTRE,
  TOP_EDGES,
  findTipsToTurn,
} from "./pyramidStages.js";

const TURNS = ["", "U", "U'"];
const HOLDS = ["", "y", "y'"];

const countMoves = (moves) => moves.split(" ").filter(Boolean).length;

const pickShortest = (parts) =>
  parts.reduce((best, part) =>
    countMoves(part.moves) < countMoves(best.moves) ? part : best
  );

// The corner where a tip or a centre is, by the face that it does not touch.
const CORNERS_BY_MISSING_FACE = { B: "F", R: "L", L: "R", U: "D" };
const findCorner = (stickers) => {
  const faces = Object.values(stickers);
  return Object.keys(CORNERS_BY_MISSING_FACE).find(
    (corner) => !faces.includes(CORNERS_BY_MISSING_FACE[corner])
  );
};

const findTurn = (letter, isDone) =>
  [letter, `${letter}'`].find((move) => isDone(move));

const solveTips = (view) => {
  const [tip] = findTipsToTurn(view);
  if (tip) {
    const moves = findTurn(
      findCorner(view[tip]).toLowerCase(),
      (move) => !findTipsToTurn(turnPyramid(view, move)).includes(tip)
    );
    return { note: { id: "pyraTip", pieces: [tip] }, moves };
  }
  const centre = LOWER_CENTRES.find((name) => view[name].D !== "D");
  const moves = findTurn(
    findCorner(view[centre]),
    (move) => turnPyramid(view, move)[centre].D === "D"
  );
  return { note: { id: "pyraCentre", pieces: [centre] }, moves };
};

const getNamed = (view, name) => nameAfterColours(view)[name];

const isRight = (view, name) =>
  Object.entries(getNamed(view, name)).every(
    ([colour, face]) => colour === face
  );

// The edge that belongs below in front, as the pyramid is held now.
const findEdgeOfFront = (view) =>
  LOWER_EDGES.find((name) => {
    const colour = name.replace("D", "");
    // Both centres at the front corners have the colour of the front.
    return LOWER_CENTRES.filter((centre) => centre.includes(colour)).every(
      (centre) => view[centre][colour] === "F"
    );
  });

const findWaysIn = (view) =>
  HOLDS.flatMap((hold) => {
    const held = turnPyramid(view, hold);
    const piece = findEdgeOfFront(held);
    const colour = piece.replace("D", "");
    if (Object.values(held[piece]).includes("D")) return [];
    return TURNS.flatMap((turn) => {
      const edge = turnPyramid(held, turn)[piece];
      if (edge[colour] !== "F") return [];
      const isLeft = edge.D === "L";
      return {
        note: { id: isLeft ? "pyraFromLeft" : "pyraFromRight", piece },
        moves: join(hold, turn, isLeft ? PUT_FROM_LEFT : PUT_FROM_RIGHT),
      };
    });
  });

// An edge that is below, but not where it belongs or the wrong way round.
const findWaysOut = (view) =>
  HOLDS.flatMap((hold) => {
    const held = turnPyramid(view, hold);
    const piece = LOWER_EDGES.find((name) => {
      const faces = Object.values(held[name]);
      return faces.includes("D") && faces.includes("F");
    });
    return piece && !isRight(view, piece)
      ? [{ note: { id: "pyraOut", piece }, moves: join(hold, PUT_FROM_LEFT) }]
      : [];
  });

const solveBottom = (view) => {
  const waysIn = findWaysIn(view);
  return pickShortest(waysIn.length > 0 ? waysIn : findWaysOut(view));
};

const areInPlace = (view) =>
  TOP_EDGES.every((name) =>
    Object.values(getNamed(view, name)).every((face) => name.includes(face))
  );

const solvePlaces = (view) => {
  if (!isRight(view, TOP_CENTRE)) {
    const moves = findTurn("U", (move) =>
      isRight(turnPyramid(view, move), TOP_CENTRE)
    );
    return { note: { id: "pyraMatch", pieces: [TOP_CENTRE] }, moves };
  }
  const isOnce = areInPlace(turnPyramid(view, CYCLE));
  return {
    note: { id: isOnce ? "pyraCycle" : "pyraCycleTwice", pieces: TOP_EDGES },
    moves: CYCLE,
  };
};

const solveFlip = (view) => {
  const flipped = TOP_EDGES.filter((name) => !isRight(view, name));
  const hold = HOLDS.find((turns) =>
    flipped.every((name) =>
      Object.values(turnPyramid(view, turns)[name]).includes("F")
    )
  );
  return {
    note: { id: "pyraFlipTwo", pieces: flipped },
    moves: join(hold, FLIP),
  };
};

const PART_SOLVERS = {
  pyraTips: solveTips,
  pyraBottom: solveBottom,
  pyraPlaces: solvePlaces,
  pyraFlip: solveFlip,
};

// No pyramid needs nearly this many parts.
const MAX_PARTS = 40;

// startView: what viewStickers gives, or the same from the colours of a real pyramid.
export const solvePyramidView = (
  startView,
  lastStage = PYRAMID_STAGES.at(-1).id
) => {
  const numStages = PYRAMID_STAGES.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let view = startView;
  for (;;) {
    const numDone = countStagesInView(view, PYRAMID_STAGES);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS) {
      throw new Error("Cannot solve this pyramid");
    }
    const { id } = PYRAMID_STAGES[numDone];
    const part = { stage: id, ...PART_SOLVERS[id](view) };
    parts.push(part);
    view = turnPyramid(view, part.moves);
  }
};

export const solvePyramid = (pyramid, lastStage) =>
  solvePyramidView(viewStickers(pyramid), lastStage);
