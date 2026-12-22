// Solves a cube the way the lessons teach it, and says why for each part.
import { makeMoves } from "../logic/index.js";
import { parseAlgorithm } from "../logic/moves3x3.js";
import {
  MIDDLE_EDGES,
  STAGES,
  WHITE_CORNERS,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStages,
  sortLetters,
  viewStickers,
} from "./stages.js";

const REPEATED = "R U R' U'";
const MIDDLE_RIGHT = "U R U' R' U' F' U F";
const MIDDLE_LEFT = "U' L' U L U F U' F'";
const YELLOW_CROSS = "F R U R' U' F'";
const YELLOW_EDGE = "R U R' U R U2 R'";
const CORNER_CYCLE = "U R U' L' U R' U' L";
const CORNER_TWIST = "R' D' R D";

const TOP_TURNS = ["", "U", "U'", "U2"];
const HOLDS = ["", "y", "y'", "y2"];

const join = (...parts) => parts.filter(Boolean).join(" ");

const repeat = (algorithm, count) => join(...Array(count).fill(algorithm));

const countQuarterTurns = (algorithm) =>
  algorithm
    .split(" ")
    .filter(Boolean)
    .reduce((count, move) => count + (move.endsWith("2") ? 2 : 1), 0);

const byLength = (a, b) => countQuarterTurns(a) - countQuarterTurns(b);

// Turns of the top and of the whole cube, from the shortest to the longest.
const TOP_TURNS_AND_HOLDS = TOP_TURNS.flatMap((turn) =>
  HOLDS.map((hold) => join(turn, hold))
).sort(byLength);

const apply = (cube, algorithm) => makeMoves(parseAlgorithm(algorithm), cube);

const findTurns = (cube, candidates, isReady) =>
  candidates.find((turns) => isReady(viewStickers(apply(cube, turns))));

const pickShortest = (options) =>
  options.reduce((best, option) => (option.cost < best.cost ? option : best));

const isHome = (view, name) =>
  [...name].every((letter) => view[name][letter] === view[letter][letter]);

const isOn = (view, name, faces) =>
  sortLetters(Object.values(view[name])) === sortLetters(faces);

const isInTopLayer = (view, name) => Object.values(view[name]).includes("U");

// Whether the centres of these colours are on these faces.
const areCentresOn = (view, letters, faces) =>
  sortLetters([...letters].map((letter) => view[letter][letter])) ===
  sortLetters(faces);

const sorted = (names) => names.map(sortLetters);
const whiteEdges = sorted(WHITE_EDGES);
const whiteCorners = sorted(WHITE_CORNERS);
const middleEdges = sorted(MIDDLE_EDGES);
const yellowEdges = sorted(YELLOW_EDGES);
const yellowCorners = sorted(YELLOW_CORNERS);

// Each function below gives the next part of its stage: { note, moves }.
// The note is the id of a text in en.js, with the details that it needs.

const isPetal = (view, name) => view[name].D === "U";

// The colour of a white edge that is not white.
const getSideLetter = (name) => name.replace("D", "");

const countWhere = (names, isTrue) => names.filter(isTrue).length;

// Turns that make one more petal, or null if they take away another one.
const tryLift = (cube, name, turns) => {
  const before = viewStickers(cube);
  const after = viewStickers(apply(cube, turns));
  const keepsPetals = whiteEdges.every(
    (other) => !isPetal(before, other) || isPetal(after, other)
  );
  if (!isPetal(after, name) || !keepsPetals) return null;
  const numLost =
    countWhere(whiteEdges, (other) => isHome(before, other)) -
    countWhere(whiteEdges, (other) => isHome(after, other));
  return { moves: turns, cost: countQuarterTurns(turns) + 2 * numLost };
};

const makePetal = (cube, name) => {
  const sideLetter = getSideLetter(name);
  const { D: whiteFace, [sideLetter]: sideFace } = viewStickers(cube)[name];
  const tryAll = (candidates) =>
    candidates.map((turns) => tryLift(cube, name, turns)).filter(Boolean);

  if (whiteFace === "D") {
    const options = TOP_TURNS.map((turn) => join(turn, `${sideFace}2`));
    return { ...pickShortest(tryAll(options)), id: "liftTwice" };
  }
  if (sideFace !== "U" && sideFace !== "D") {
    const options = TOP_TURNS.flatMap((turn) =>
      ["", "'"].map((suffix) => join(turn, `${sideFace}${suffix}`))
    );
    return { ...pickShortest(tryAll(options)), id: "lift" };
  }
  // White is on the side: first bring the edge to the middle layer.
  const firstTurns = sideFace === "U" ? [""] : TOP_TURNS;
  const options = firstTurns.flatMap((firstTurn) =>
    ["", "'"].flatMap((suffix) => {
      const start = join(firstTurn, `${whiteFace}${suffix}`);
      const face = viewStickers(apply(cube, start))[name][sideLetter];
      return TOP_TURNS.flatMap((turn) =>
        ["", "'"].map((lift) => join(start, turn, `${face}${lift}`))
      );
    })
  );
  return { ...pickShortest(tryAll(options)), id: "flip" };
};

const solveCrossPart = (cube) => {
  const view = viewStickers(cube);
  const toLift = whiteEdges.filter(
    (name) => !isHome(view, name) && !isPetal(view, name)
  );
  if (toLift.length > 0) {
    const { id, moves, name } = pickShortest(
      toLift.map((name) => ({ ...makePetal(cube, name), name }))
    );
    return { note: { id, piece: name }, moves };
  }
  const petals = whiteEdges.filter((name) => isPetal(view, name));
  const { name, moves } = pickShortest(
    petals.map((name) => {
      const colour = getSideLetter(name);
      const turn = findTurns(
        cube,
        TOP_TURNS,
        (turned) => turned[name][colour] === turned[colour][colour]
      );
      const moves = join(turn, `${view[colour][colour]}2`);
      return { name, moves, cost: countQuarterTurns(moves) };
    })
  );
  return { note: { id: "lower", piece: name }, moves };
};

const solveCornersPart = (cube) => {
  const view = viewStickers(cube);
  const missing = whiteCorners.filter((name) => !isHome(view, name));
  const onTop = missing.filter((name) => isInTopLayer(view, name));
  if (onTop.length === 0) {
    const [name] = missing;
    const hold = findTurns(cube, HOLDS, (held) => isOn(held, name, "DRF"));
    return {
      note: { id: "takeOutCorner", piece: name },
      moves: join(hold, REPEATED),
    };
  }
  const { name, turns, count } = pickShortest(
    onTop.map((name) => {
      const turns = findTurns(
        cube,
        TOP_TURNS_AND_HOLDS,
        (turned) =>
          isOn(turned, name, "URF") &&
          areCentresOn(turned, name.replace("D", ""), "RF")
      );
      const ready = apply(cube, turns);
      const count = [1, 3, 5].find((rounds) =>
        isHome(viewStickers(apply(ready, repeat(REPEATED, rounds))), name)
      );
      return { name, turns, count, cost: countQuarterTurns(turns) + 4 * count };
    })
  );
  return turns
    ? { note: { id: "aboveCorner", piece: name }, moves: turns }
    : {
        note: { id: "insertCorner", piece: name, count },
        moves: repeat(REPEATED, count),
      };
};

const solveMiddlePart = (cube) => {
  const view = viewStickers(cube);
  const missing = middleEdges.filter((name) => !isHome(view, name));
  const onTop = missing.filter((name) => isInTopLayer(view, name));
  if (onTop.length === 0) {
    const [name] = missing;
    const hold = findTurns(cube, HOLDS, (held) => isOn(held, name, "RF"));
    return {
      note: { id: "takeOutEdge", piece: name },
      moves: join(hold, MIDDLE_RIGHT),
    };
  }
  const { name, turns } = pickShortest(
    onTop.map((name) => {
      const side = [...name].find((letter) => view[name][letter] !== "U");
      const turns = findTurns(
        cube,
        TOP_TURNS_AND_HOLDS,
        (turned) => turned[name][side] === "F" && turned[side][side] === "F"
      );
      return { name, turns, cost: countQuarterTurns(turns) };
    })
  );
  if (turns) return { note: { id: "matchEdge", piece: name }, moves: turns };
  const top = [...name].find((letter) => view[name][letter] === "U");
  return view[top][top] === "R"
    ? { note: { id: "edgeRight", piece: name }, moves: MIDDLE_RIGHT }
    : { note: { id: "edgeLeft", piece: name }, moves: MIDDLE_LEFT };
};

const solveYellowCrossPart = (cube) => {
  const getYellowPlaces = (view) =>
    yellowEdges
      .filter((name) => view[name].U === "U")
      .map((name) => Object.values(view[name]).find((face) => face !== "U"))
      .sort()
      .join("");
  const turnTo = (places) =>
    findTurns(cube, TOP_TURNS, (view) => getYellowPlaces(view) === places);

  const lineTurn = turnTo("LR");
  if (lineTurn !== undefined) {
    return { note: { id: "line" }, moves: join(lineTurn, YELLOW_CROSS) };
  }
  const angleTurn = turnTo("BL");
  if (angleTurn !== undefined) {
    return {
      note: { id: "angle" },
      moves: join(angleTurn, repeat(YELLOW_CROSS, 2)),
    };
  }
  return { note: { id: "dot" }, moves: YELLOW_CROSS };
};

const solveYellowEdgesPart = (cube) => {
  const getMatching = (view) =>
    yellowEdges.filter((name) => isHome(view, name));
  const lastTurn = findTurns(
    cube,
    TOP_TURNS,
    (view) => getMatching(view).length === yellowEdges.length
  );
  if (lastTurn !== undefined) {
    return { note: { id: "matchTop" }, moves: lastTurn };
  }
  const neighbourTurns = findTurns(cube, TOP_TURNS_AND_HOLDS, (view) => {
    const matching = getMatching(view);
    return (
      matching.length === 2 &&
      matching.every((name) => isOn(view, name, "UR") || isOn(view, name, "UB"))
    );
  });
  if (neighbourTurns !== undefined) {
    return {
      note: { id: "neighbours" },
      moves: join(neighbourTurns, YELLOW_EDGE),
    };
  }
  const oppositeTurn = findTurns(
    cube,
    TOP_TURNS,
    (view) => getMatching(view).length === 2
  );
  return { note: { id: "opposite" }, moves: join(oppositeTurn, YELLOW_EDGE) };
};

const solvePlaceCornersPart = (cube) => {
  const isPlaced = (view, name) =>
    areCentresOn(view, name, Object.values(view[name]));
  const hold = findTurns(cube, HOLDS, (view) =>
    yellowCorners.some(
      (name) => isPlaced(view, name) && isOn(view, name, "URF")
    )
  );
  return hold === undefined
    ? { note: { id: "noCornerPlaced" }, moves: CORNER_CYCLE }
    : { note: { id: "cornerPlaced" }, moves: join(hold, CORNER_CYCLE) };
};

const solveTwistCornersPart = (cube) => {
  const turn = findTurns(cube, TOP_TURNS, (view) =>
    yellowCorners.some(
      (name) => isOn(view, name, "URF") && view[name].U !== "U"
    )
  );
  if (turn === undefined) {
    const lastTurn = findTurns(cube, TOP_TURNS, (view) =>
      yellowCorners.every((name) => isHome(view, name))
    );
    return { note: { id: "lastTurn" }, moves: lastTurn };
  }
  const view = viewStickers(apply(cube, turn));
  const name = yellowCorners.find((corner) => isOn(view, corner, "URF"));
  const count = view[name].U === "R" ? 2 : 4;
  return {
    note: { id: "twist", count },
    moves: join(turn, repeat(CORNER_TWIST, count)),
  };
};

const PART_SOLVERS = {
  cross: solveCrossPart,
  corners: solveCornersPart,
  middle: solveMiddlePart,
  yellowCross: solveYellowCrossPart,
  yellowEdges: solveYellowEdgesPart,
  placeCorners: solvePlaceCornersPart,
  twistCorners: solveTwistCornersPart,
};

const WHITE_BELOW = ["", "x", "x'", "z", "z'", "x2"];

// No cube needs nearly this many parts. It only guards against a cube that
// cannot be solved.
const MAX_PARTS = 100;

// Gives the parts of a solution, up to and including the last stage wanted:
// [{ stage: "cross", note: { id: "lift", piece: "DF" }, moves: "U R" }, ...]
export const solveLikeBeginner = (cube, lastStage = STAGES.at(-1).id) => {
  const numStages = STAGES.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let current = cube;

  const add = (part) => {
    if (parts.length === MAX_PARTS) throw new Error("Cannot solve this cube");
    parts.push(part);
    current = apply(current, part.moves);
  };

  const numDone = countStages(cube);
  if (numDone >= numStages) return parts;

  const hold = findTurns(cube, WHITE_BELOW, (view) => view.D.D === "D");
  if (hold) {
    add({ stage: STAGES[numDone].id, note: { id: "whiteBelow" }, moves: hold });
  }

  STAGES.slice(0, numStages).forEach(({ id }, index) => {
    // Corners are twisted one at a time, and the other layers only come back
    // together at the end. So a stage goes on until it is reached.
    while (countStages(current) <= index) {
      add({ stage: id, ...PART_SOLVERS[id](current) });
    }
  });

  return parts;
};
