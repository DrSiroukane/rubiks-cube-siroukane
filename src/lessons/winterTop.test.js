import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { CORNER_CYCLE, PAIR_INSERTS, YELLOW_FACE } from "./algorithms.js";
import { winterCases, winterLessons } from "./enWinter.js";
import { makeWinterSolver, solveWithLastPair } from "./fastSolver.js";
import { LESSONS, WINTER_PACK_NAMES } from "./lessons.js";
import {
  WINTER_STAGES,
  countStages,
  countStagesInView,
  getStage,
  isReachedInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { WHOLE_TOP } from "./wholeTop.js";
import { READY_PAIR, WINTER_TOP } from "./winterTop.js";

const SOLVED_VIEW = viewStickers(makeCube(""));
const PLAIN = PAIR_INSERTS.joinedFront;

const makeView = (algorithm) =>
  turnStickers(SOLVED_VIEW, invertAlgorithm(algorithm));

const reaches = (stageId, view) => isReachedInView(getStage(stageId), view);

// Where yellow faces on the corners that the names and the texts go through.
const FACES = { U: "up", F: "front", R: "right", B: "back", L: "left" };

const readCorners = (view) =>
  ["URF", "URB", "ULB"].map((place) => {
    const corner = Object.values(view).find(
      (faces) => sortLetters(Object.values(faces)) === sortLetters(place)
    );
    return FACES[corner.U];
  });

const splitName = (name) =>
  name.toLowerCase().match(/up|front|right|back|left/g);

describe("the cases of the last pair", () => {
  it("are all that there are", () => {
    // Three corners with three ways each, and one of them needs no help.
    expect(Object.keys(WINTER_TOP)).toHaveLength(3 ** 3 - 1);
    const looks = [PLAIN, ...Object.values(WINTER_TOP)].map((moves) =>
      readCorners(makeView(moves)).join()
    );
    expect(new Set(looks).size).toBe(27);
    expect(looks[0]).toBe("front,up,up");
  });

  it.each(Object.entries(WINTER_TOP))(
    "%s starts with a joined pair and looks like its name",
    (name, moves) => {
      const view = makeView(moves);
      // The pair is where it would be if it had just been taken out.
      const taken = turnStickers(SOLVED_VIEW, READY_PAIR);
      for (const piece of ["RF", "DRF"]) {
        expect(view[piece]).toEqual(taken[piece]);
      }
      expect(countStagesInView(view, WINTER_STAGES)).toBe(2);
      // The yellow cross is there as soon as the pair is in.
      expect(reaches("fastYellowCross", turnStickers(view, PLAIN))).toBe(true);
      const directions = splitName(name);
      expect(readCorners(view)).toEqual(directions);

      const { title, hold } = winterCases[name];
      expect(title.toLowerCase()).toBe(directions.join(", "));
      expect(hold).toContain(`: ${directions.join(", ")}.`);
    }
  );

  it("have texts that count the known cases right", () => {
    let numKnown = 1;
    for (const [id, names] of Object.entries(WINTER_PACK_NAMES)) {
      numKnown += names.length;
      expect(winterLessons[id].steps.mixed.text[0]).toContain(
        `you know ${numKnown} of them`
      );
    }
    expect(numKnown).toBe(27);
  });

  it("only get help from algorithms that were already taught", () => {
    const known = [];
    for (const [id, names] of Object.entries(WINTER_PACK_NAMES)) {
      known.push(...names);
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      for (const [name, moves] of Object.entries(WINTER_TOP)) {
        const setup = `${invertAlgorithm(moves)} U`;
        const parts = solve(makeCube(setup), "winterTop");
        const notes = parts.map(({ note }) => note);
        if (known.includes(name)) {
          expect(notes).toEqual([{ id: "winterTop", name }]);
        } else {
          expect(notes.map((note) => note.id)).not.toContain("winterTop");
          const solution = parts.map((part) => part.moves).join(" ");
          const end = viewStickers(makeCube(`${setup} ${solution}`));
          expect(reaches("winterTop", end)).toBe(true);
        }
      }
    }
  }, 60_000);

  it("are found at every place of the last pair", () => {
    for (const hold of ["y", "y'", "y2", "x2 U"]) {
      const setup = `${invertAlgorithm(WINTER_TOP.upUpLeft)} ${hold} U2`;
      const parts = solveWithLastPair(makeCube(setup), "winterTop");
      expect(parts.at(-1).note).toEqual({ id: "winterTop", name: "upUpLeft" });
    }
  });

  it("leave only the last pieces in a full solve", () => {
    const setup = `${invertAlgorithm(`${YELLOW_FACE.sune} U`)} ${READY_PAIR}`;
    const parts = solveWithLastPair(makeCube(setup));
    expect(parts[0].note.id).toBe("winterTop");
    expect(parts.length).toBeLessThanOrEqual(2);
    const solution = parts.map(({ moves }) => moves).join(" ");
    expect(countStages(makeCube(`${setup} ${solution}`))).toBe(7);
  });

  it("need the yellow cross", () => {
    const setup = `${invertAlgorithm(WHOLE_TOP.tLeft)} ${READY_PAIR}`;
    const notes = solveWithLastPair(makeCube(setup)).map(({ note }) => note.id);
    expect(notes.slice(0, 2)).toEqual(["joinedFront", "wholeTop"]);
  });

  it("are not needed when putting the pair in is enough", () => {
    const parts = makeWinterSolver([])(makeCube(READY_PAIR));
    expect(parts).toEqual([
      { stage: "winterTop", note: { id: "winterPlain" }, moves: PLAIN },
    ]);
  });
});

describe("what the texts say", () => {
  const turnOtherWay = (moves) =>
    moves.replace(/([A-Z])(['2]?)/g, (_, face, suffix) =>
      suffix === "2" ? `${face}2` : face + (suffix ? "" : "'")
    );
  const { sune, antisune, headlights } = YELLOW_FACE;
  const suneBack = turnOtherWay(sune);
  const antisuneBack = turnOtherWay(antisune);
  const FIRST = WINTER_TOP.rightRightUp;
  const FOUR_MOVES = "R U R' U'";

  it.each([
    ["upUpLeft", FOUR_MOVES, PLAIN],
    ["upRightBack", "U R U' R'", FIRST],
    ["rightBackLeft", FOUR_MOVES, FOUR_MOVES, PLAIN],
    ["frontBackBack", "U R U' R'", "U R U' R'", FIRST],
    ["frontRightBack", PLAIN, "U'", sune],
    ["upBackLeft", PLAIN, "U'", antisune],
    ["upBackUp", PLAIN, "U", suneBack],
    ["frontBackLeft", PLAIN, suneBack],
    ["rightRightBack", PLAIN, antisuneBack],
    ["frontUpLeft", FIRST, suneBack],
    ["rightBackBack", FIRST, antisuneBack],
  ])("%s is others, one after the other", (name, ...parts) => {
    expect(turnStickers(SOLVED_VIEW, WINTER_TOP[name])).toEqual(
      turnStickers(SOLVED_VIEW, parts.join(" "))
    );
  });

  it("rightUpLeft is the corner moves in a mirror, without the last turn", () => {
    const mirrored = turnOtherWay(CORNER_CYCLE).replace(/[RL]/g, (face) =>
      face === "R" ? "L" : "R"
    );
    // The last two moves of the corner moves are `U R'` in the mirror.
    expect(mirrored).toBe(`${WINTER_TOP.rightUpLeft.replace(/R'$/, "U R'")}`);
  });

  it("frontBackUp is upRightLeft backwards, without the turns of the top", () => {
    const withoutFirst = (moves) => moves.split(" ").slice(1).join(" ");
    expect(withoutFirst(WINTER_TOP.frontBackUp)).toBe(
      invertAlgorithm(withoutFirst(WINTER_TOP.upRightLeft))
    );
  });

  it("the headlights are inside frontRightLeft", () => {
    expect(headlights).toContain("D R' U2 R D'");
    expect(WINTER_TOP.frontRightLeft).toContain("D R' U2 R D'");
  });

  it("count and sort the cases of the packs right", () => {
    const getLayers = (name) => new Set(WINTER_TOP[name].match(/[A-Z]/g));
    const { winterInserts, winterSunes, winterLeft, winterHelpers } =
      WINTER_PACK_NAMES;
    for (const name of [...winterInserts, ...winterSunes, "upBackBack"]) {
      expect([...getLayers(name)].sort()).toEqual(["R", "U"]);
    }
    for (const name of winterLeft) expect(getLayers(name)).toContain("L");
    expect(
      winterLeft.filter((name) => splitName(name)[1] === "up").length
    ).toBe(5);
    const getHelpers = (face) =>
      winterHelpers.filter((name) => getLayers(name).has(face));
    expect(getHelpers("D")).toEqual(winterHelpers.slice(0, 3));
    expect(getHelpers("F")).toEqual(winterHelpers.slice(4));
  });
});
