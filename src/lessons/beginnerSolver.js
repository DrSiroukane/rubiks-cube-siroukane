// Solves a cube the way the lessons teach it, and says why for each part.
import {
  CORNER_CYCLE,
  CORNER_TWIST,
  MIDDLE_LEFT,
  MIDDLE_RIGHT,
  REPEATED,
  YELLOW_CROSS,
  YELLOW_EDGE,
} from "./algorithms.js";
import {
  HOLDS,
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  areCentresOn,
  countQuarterTurns,
  findTurns,
  isHome,
  isInTopLayer,
  isOn,
  join,
  pickShortest,
  repeat,
  solveInStages,
} from "./solverTools.js";
import {
  MIDDLE_EDGES,
  STAGES,
  WHITE_CORNERS,
  WHITE_EDGES,
  YELLOW_CORNERS,
  YELLOW_EDGES,
  countStagesInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { makeCube } from "../logic/moves3x3.js";
import { turnStickers } from "./stickerMoves.js";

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

// What the side faces are called after turning the whole cube.
const NAMES_AFTER_HOLD = {
  y: { F: "L", L: "B", B: "R", R: "F" },
  "y'": { F: "R", R: "B", B: "L", L: "F" },
};

const BACK_COST = 1;

const usesBack = (turns) => turns.includes("B");

// Nobody can see what happens at the back, so turn the whole cube first.
const avoidBack = (turns) =>
  usesBack(turns)
    ? Object.entries(NAMES_AFTER_HOLD)
        .map(([hold, names]) =>
          join(
            hold,
            turns.replace(/[FRBL]/g, (face) => names[face])
          )
        )
        .find((moves) => !usesBack(moves))
    : turns;

// Turns that make one more petal, or null if they take away another one.
const tryLift = (view, name, turns) => {
  const before = view;
  const after = turnStickers(view, turns);
  const keepsPetals = whiteEdges.every(
    (other) => !isPetal(before, other) || isPetal(after, other)
  );
  if (!isPetal(after, name) || !keepsPetals) return null;
  const numLost =
    countWhere(whiteEdges, (other) => isHome(before, other)) -
    countWhere(whiteEdges, (other) => isHome(after, other));
  return {
    moves: turns,
    cost:
      countQuarterTurns(turns) +
      2 * numLost +
      (usesBack(turns) ? BACK_COST : 0),
  };
};

const makePetal = (view, name) => {
  const sideLetter = getSideLetter(name);
  const { D: whiteFace, [sideLetter]: sideFace } = view[name];
  const tryAll = (candidates) =>
    candidates.map((turns) => tryLift(view, name, turns)).filter(Boolean);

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
      const face = turnStickers(view, start)[name][sideLetter];
      return TOP_TURNS.flatMap((turn) =>
        ["", "'"].map((lift) => join(start, turn, `${face}${lift}`))
      );
    })
  );
  return { ...pickShortest(tryAll(options)), id: "flip" };
};

const solveCrossPart = (view) => {
  const toLift = whiteEdges.filter(
    (name) => !isHome(view, name) && !isPetal(view, name)
  );
  if (toLift.length > 0) {
    const { id, moves, name } = pickShortest(
      toLift.map((name) => ({ ...makePetal(view, name), name }))
    );
    return { note: { id, piece: name }, moves: avoidBack(moves) };
  }
  const petals = whiteEdges.filter((name) => isPetal(view, name));
  const { name, moves } = pickShortest(
    petals.map((name) => {
      const colour = getSideLetter(name);
      const turn = findTurns(
        view,
        TOP_TURNS,
        (turned) => turned[name][colour] === turned[colour][colour]
      );
      const moves = join(turn, `${view[colour][colour]}2`);
      return {
        name,
        moves,
        cost: countQuarterTurns(moves) + (usesBack(moves) ? BACK_COST : 0),
      };
    })
  );
  return { note: { id: "lower", piece: name }, moves: avoidBack(moves) };
};

export const solveCornersPart = (view) => {
  const missing = whiteCorners.filter((name) => !isHome(view, name));
  const onTop = missing.filter((name) => isInTopLayer(view, name));
  if (onTop.length === 0) {
    const [name] = missing;
    const hold = findTurns(view, HOLDS, (held) => isOn(held, name, "DRF"));
    return {
      note: { id: "takeOutCorner", piece: name },
      moves: join(hold, REPEATED),
    };
  }
  const { name, turns, count } = pickShortest(
    onTop.map((name) => {
      const turns = findTurns(
        view,
        TOP_TURNS_AND_HOLDS,
        (turned) =>
          isOn(turned, name, "URF") &&
          areCentresOn(turned, name.replace("D", ""), "RF")
      );
      const ready = turnStickers(view, turns);
      const count = [1, 3, 5].find((rounds) =>
        isHome(turnStickers(ready, repeat(REPEATED, rounds)), name)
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

const solveMiddlePart = (view) => {
  const missing = middleEdges.filter((name) => !isHome(view, name));
  const onTop = missing.filter((name) => isInTopLayer(view, name));
  if (onTop.length === 0) {
    const [name] = missing;
    const hold = findTurns(view, HOLDS, (held) => isOn(held, name, "RF"));
    return {
      note: { id: "takeOutEdge", piece: name },
      moves: join(hold, MIDDLE_RIGHT),
    };
  }
  const { name, turns } = pickShortest(
    onTop.map((name) => {
      const side = [...name].find((letter) => view[name][letter] !== "U");
      const turns = findTurns(
        view,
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

const solveYellowCrossPart = (view) => {
  const getYellowPlaces = (view) =>
    yellowEdges
      .filter((name) => view[name].U === "U")
      .map((name) => Object.values(view[name]).find((face) => face !== "U"))
      .sort()
      .join("");
  const turnTo = (places) =>
    findTurns(view, TOP_TURNS, (view) => getYellowPlaces(view) === places);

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

const solveYellowEdgesPart = (view) => {
  const getMatching = (view) =>
    yellowEdges.filter((name) => isHome(view, name));
  const lastTurn = findTurns(
    view,
    TOP_TURNS,
    (view) => getMatching(view).length === yellowEdges.length
  );
  if (lastTurn !== undefined) {
    return { note: { id: "matchTop" }, moves: lastTurn };
  }
  const neighbourTurns = findTurns(view, TOP_TURNS_AND_HOLDS, (view) => {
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
    view,
    TOP_TURNS,
    (view) => getMatching(view).length === 2
  );
  return { note: { id: "opposite" }, moves: join(oppositeTurn, YELLOW_EDGE) };
};

const solvePlaceCornersPart = (view) => {
  const isPlaced = (view, name) =>
    areCentresOn(view, name, Object.values(view[name]));
  const hold = findTurns(view, HOLDS, (view) =>
    yellowCorners.some(
      (name) => isPlaced(view, name) && isOn(view, name, "URF")
    )
  );
  return hold === undefined
    ? { note: { id: "noCornerPlaced" }, moves: CORNER_CYCLE }
    : { note: { id: "cornerPlaced" }, moves: join(hold, CORNER_CYCLE) };
};

// The four moves work at any corner of the top, and in four ways. The lessons teach
// the first one, but someone who looks from another side uses the others.
const makeTwists = () => {
  const turnNames = (text) =>
    text.replace(/[FRBL]/g, (face) => NAMES_AFTER_HOLD["y'"][face]);
  const solved = viewStickers(makeCube(""));
  let place = "URF";
  let ways = [CORNER_TWIST, "R' D R D'", "F D F' D'", "F D' F' D"];
  return HOLDS.flatMap(() => {
    const twists = ways.map((moves) => {
      const turned = turnStickers(solved, moves);
      // A corner below that stays right, for a cube without centres.
      const still = whiteCorners.find((name) => isHome(turned, name));
      return { moves, place, still };
    });
    place = turnNames(place);
    ways = ways.map(turnNames);
    return twists;
  });
};

let savedTwists = null;
const getTwists = () => (savedTwists ??= makeTwists());

export const solveTwistCornersPart = (view, twist = getTwists()[0]) => {
  const { moves, place } = twist;
  const turn = findTurns(view, TOP_TURNS, (view) =>
    yellowCorners.some(
      (name) => isOn(view, name, place) && view[name].U !== "U"
    )
  );
  if (turn === undefined) {
    const lastTurn = findTurns(view, TOP_TURNS, (view) =>
      yellowCorners.every((name) => isHome(view, name))
    );
    return { note: { id: "lastTurn" }, moves: lastTurn };
  }
  const turned = turnStickers(view, turn);
  const name = yellowCorners.find((corner) => isOn(turned, corner, place));
  const isTwiceEnough = turnStickers(turned, repeat(moves, 2))[name].U === "U";
  const count = isTwiceEnough ? 2 : 4;
  return {
    note:
      moves === CORNER_TWIST
        ? { id: "twist", count }
        : { id: "twistSameWay", moves },
    moves: join(turn, repeat(moves, count)),
  };
};

const TWIST_STAGE = "twistCorners";

const PART_SOLVERS = {
  cross: solveCrossPart,
  corners: solveCornersPart,
  middle: solveMiddlePart,
  yellowCross: solveYellowCrossPart,
  yellowEdges: solveYellowEdgesPart,
  placeCorners: solvePlaceCornersPart,
  twistCorners: solveTwistCornersPart,
};

// The rest of the four moves that a learner may be in the middle of. An odd
// number of rounds leaves the corner below, and one more brings it back.
const getTwistEndings = (moves) =>
  ["", moves].flatMap((round) =>
    moves
      .split(" ")
      .map((_, index, all) =>
        join(index === 0 ? "" : all.slice(index).join(" "), round)
      )
  );

// Twisting leaves the rest of the top as it is, so most cubes can be ruled out at once.
const isTopYellow = (view, stages) =>
  yellowCorners.every((name) => isInTopLayer(view, name)) &&
  (stages !== STAGES || yellowEdges.every((name) => view[name].U === "U"));

// Twisting the corners mixes the rest of the cube until the last one is right.
// Someone who is in the middle of it must go on, and not start again. Gives
// nothing if that does not solve the cube. A view can need some work after each
// part, as the 2x2 has no centres. It gets a corner that is right.
export const finishTwisting = (
  start,
  stages = STAGES,
  prepare = (view) => view
) => {
  const stage = stages.at(-1).id;
  const isSolved = (view) => countStagesInView(view, stages) === stages.length;
  const twists = getTwists();
  const numDone = countStagesInView(prepare(start, twists[0].still), stages);
  if (numDone >= stages.length - 1) return null;

  const ways = twists.flatMap((twist) =>
    getTwistEndings(twist.moves).map((ending) => ({ twist, ending }))
  );
  for (const { twist, ending } of ways) {
    const parts = [];
    let view = prepare(start, twist.still);
    const add = (part) => {
      parts.push({ stage, ...part });
      view = prepare(turnStickers(view, part.moves), twist.still);
    };

    if (ending) {
      add({ note: { id: "finishTwist", moves: twist.moves }, moves: ending });
    }
    if (!isTopYellow(view, stages)) continue;
    // Four corners at most, and the last turn of the top.
    for (let i = 0; i <= yellowCorners.length; i++) {
      if (isSolved(view)) return parts;
      const part = solveTwistCornersPart(view, twist);
      if (part.moves === undefined) break;
      add(part);
    }
    if (isSolved(view)) return parts;
  }
  return null;
};

// Gives the parts of a solution, up to and including the last stage wanted:
// [{ stage: "cross", note: { id: "lift", piece: "DF" }, moves: "U R" }, ...]
export const solveLikeBeginner = (
  cube,
  lastStage = TWIST_STAGE,
  view = viewStickers(cube)
) => {
  const canTwist = lastStage === TWIST_STAGE && view.D.D === "D";
  return (
    (canTwist && finishTwisting(view)) ||
    solveInStages(cube, STAGES, PART_SOLVERS, lastStage, { view })
  );
};
