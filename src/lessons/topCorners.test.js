import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import {
  CORNER_CYCLE,
  SWAP_DIAGONAL_CORNERS,
  SWAP_RIGHT_CORNERS,
  YELLOW_FACE,
} from "./algorithms.js";
import { cornerCases, cornerLessons } from "./enCorners.js";
import {
  makeCornersSolver,
  solveFully,
  solveWithCorners,
} from "./fastSolver.js";
import { CORNER_PACK_NAMES, LESSONS } from "./lessons.js";
import {
  countStages,
  getStage,
  isReachedInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { TOP_CORNERS } from "./topCorners.js";
import { WHOLE_TOP } from "./wholeTop.js";

// What each text says. First the sides that show yellow: in front, on the right, at
// the back and on the left, each seen from that side, from left to right. Then how
// the colours compare: "F1" is the left sticker in front, "=" is the same, "~" is
// opposite and "/" is a neighbour.
const HOLDS = {
  twoSame: [".. yy .. yy", "F1=F2 B1=B2"],
  twoNeighbours: [".. yy .. yy", "F1/F2 B1/B2 F1=B2"],
  twoMixed: [".. yy .. yy", "F1~F2 B1=B2"],
  lightsTurned: [".. .. yy ..", "F1/F2 R1/R2 L1/L2 F1=L1"],
  lightsBelow: ["yy .. .. ..", "B1~B2 R1/R2"],
  lightsSunes: ["yy .. .. ..", "B1=B2 R1/R2"],
  lightsBowTie: ["yy .. .. ..", "B1=B2 R1~R2"],
  lightsLong: [".. .. yy ..", "F1~F2 R1~R2"],
  tTurned: ["y. .. .y ..", "L1/L2 R1/R2 L2=F2"],
  tMixed: [".. .y .. y.", "F1~F2 B1=B2"],
  tSame: ["y. .. .y ..", "R1=R2 L1=L2"],
  tAntisunes: [".. .y .. y.", "F1=F2 B1~B2"],
  tOpposite: ["y. .. .y ..", "R1~R2 L1~L2"],
  bowLights: ["y. .y .. ..", "L1~L2 L2=F2"],
  bowLightsTurned: [".. y. .y ..", "L1~L2 L2=F2"],
  bowQuarter: [".y .. .. y.", "R1~R2 R2=F1"],
  bowTwice: [".y .. .. y.", "R1=B1 R2=B2"],
  // The only ways to see four different colours without opposite ones on a side.
  bowLong: [".. .. y. .y", "F1~R1 F2~R2"],
  oneOpen: ["yy .y .. y.", "B1=B2 R1~L2"],
  oneAntisune: ["y. yy .y ..", "L1~L2 F2~B1"],
  oneSuneBack: [".. y. yy .y", "F1/F2 F2=L1"],
  oneSune: ["yy .y .. y.", "B1/B2 B1=L2"],
  oneMixed: [".. y. yy .y", "F1=F2 R2=L1"],
  suneCorners: [".y .y .y ..", "L1/L2 F1~B1"],
  suneOpen: [".y .. .y .y", "R1/R2 B1~L1"],
  suneLights: [".y .. .y .y", "R1~R2 B1=L1"],
  suneLightsFirst: [".y .. .y .y", "R1/R2 F1=B1"],
  suneLong: [".. .y .y .y", "F1~F2 R1=L1"],
  antisuneCorners: ["y. .. y. y.", "R1/R2 F2~B2"],
  antisuneOpen: ["y. .. y. y.", "R1/R2 F2~L2"],
  antisuneLights: ["y. .. y. y.", "R1~R2 F2=L2"],
  antisuneLightsFirst: ["y. .. y. y.", "R1/R2 F2=B2"],
  antisuneLong: ["y. .. y. y.", "R1~R2 F2=B2"],
};

// Each side from left to right, as the corner and the face.
const PLACES = [
  ["F1", "ULF", "F"],
  ["F2", "URF", "F"],
  ["R1", "URF", "R"],
  ["R2", "URB", "R"],
  ["B1", "URB", "B"],
  ["B2", "ULB", "B"],
  ["L1", "ULB", "L"],
  ["L2", "ULF", "L"],
];

const SOLVED_VIEW = viewStickers(makeCube(""));

const getColour = (view, corner, face) => {
  const piece = Object.values(view).find(
    (faces) => sortLetters(Object.values(faces)) === sortLetters(corner)
  );
  return Object.keys(piece).find((letter) => piece[letter] === face);
};

const getColours = (view) =>
  Object.fromEntries(
    PLACES.map(([place, corner, face]) => [
      place,
      getColour(view, corner, face),
    ])
  );

const OPPOSITES = { F: "B", B: "F", L: "R", R: "L" };

const COMPARE = {
  "=": (a, b) => a === b,
  "~": (a, b) => OPPOSITES[a] === b,
  "/": (a, b) => a !== b && OPPOSITES[a] !== b,
};

const matches = ([yellow, relations], colours) =>
  [...yellow.replaceAll(" ", "")].every(
    (letter, index) => (colours[PLACES[index][0]] === "U") === (letter === "y")
  ) &&
  relations
    .split(" ")
    .every((relation) =>
      COMPARE[relation[2]](
        colours[relation.slice(0, 2)],
        colours[relation.slice(3)]
      )
    );

const makeView = (algorithm) =>
  turnStickers(SOLVED_VIEW, invertAlgorithm(algorithm));

// Only how the colours follow each other counts, as the top can still turn.
const getLook = (colours) => {
  const numbers = Object.values(colours).map((colour) =>
    "FRBL".indexOf(colour)
  );
  const first = numbers.find((number) => number >= 0);
  return numbers
    .map((number) => (number < 0 ? "y" : (number - first + 4) % 4))
    .join("");
};

// Every way in which the corners can look, with the name of its case.
const allLooks = new Map(
  Object.entries({
    solved: "",
    same: SWAP_RIGHT_CORNERS,
    diagonal: SWAP_DIAGONAL_CORNERS,
    ...YELLOW_FACE,
    ...TOP_CORNERS,
  }).flatMap(([name, moves]) =>
    ["", "U", "U'", "U2"].map((turn) => {
      const colours = getColours(turnStickers(makeView(moves), turn));
      return [getLook(colours), { name, colours }];
    })
  )
);

describe("the cases of the extra level", () => {
  it("are all the cases that there are", () => {
    expect(Object.keys(TOP_CORNERS)).toHaveLength(33);
    expect(Object.keys(cornerCases)).toEqual(Object.keys(TOP_CORNERS));
    // Four corners have 24 orders and 27 twists. How the top is turned at the end
    // does not matter, which leaves a quarter of them.
    expect(allLooks.size).toBe((24 * 27) / 4);
  });

  it.each(Object.entries(TOP_CORNERS))(
    "%s keeps the rest of the cube and looks like its text says",
    (name, moves) => {
      const view = makeView(moves);
      expect(isReachedInView(getStage("fastYellowCross"), view)).toBe(true);
      const colours = getColours(view);
      expect(matches(HOLDS[name], colours)).toBe(true);
      // No other case fits the words, and this one only when held like this.
      const fitting = [...allLooks].filter(([, other]) =>
        matches(HOLDS[name], other.colours)
      );
      expect(fitting.map(([look, other]) => [look, other.name])).toEqual([
        [getLook(colours), name],
      ]);
    }
  );

  it("bowLong is the only bow tie with four colours on two sides", () => {
    const isFourColours = ({ F1, F2, R1, R2 }) =>
      new Set([F1, F2, R1, R2]).size === 4;
    const [yellow] = HOLDS.bowLong;
    const names = [...allLooks.values()]
      .filter(({ colours }) => matches([yellow, "F1/F2 R1/R2"], colours))
      .filter(({ colours }) => isFourColours(colours))
      .map(({ name }) => name);
    expect(names).toEqual(["bowLong"]);
  });

  it("have texts that count the known cases right", () => {
    let numKnown = Object.keys(YELLOW_FACE).length;
    for (const [id, names] of Object.entries(CORNER_PACK_NAMES)) {
      numKnown += names.length;
      expect(cornerLessons[id].steps.mixed.text[0]).toContain(
        `You know ${numKnown} of the 40`
      );
    }
    expect(numKnown).toBe(40);
  });

  // For each shape, how the case of Level 2 is told apart in the practice text.
  it.each([
    ["twoSides", ".. yy .. yy", "F1~F2 B1~B2"],
    ["headlights", ".. .. yy ..", "F1/F2 R1/R2 F1~L1"],
    ["tShape", "y. .. .y ..", "L1/L2 R1/R2 L2~F2"],
    ["bowTie", "y. .y .. ..", "L1~L2 L2~F2"],
    ["oneSide", ".y .. y. yy", "R1~R2 F1=B2"],
    ["sune", ".y .y .y ..", "L1/L2 F1=R1"],
    ["antisune", "y. .. y. y.", "R1/R2 F2=L2"],
  ])("%s of Level 2 already does everything", (name, ...hold) => {
    const fitting = [...allLooks.values()].filter(({ colours }) =>
      matches(hold, colours)
    );
    expect(fitting.map((other) => other.name)).toEqual([name]);
  });

  it("only get help from algorithms that were already taught", () => {
    const known = [];
    for (const [id, names] of Object.entries(CORNER_PACK_NAMES)) {
      known.push(...names);
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      for (const [name, moves] of Object.entries(TOP_CORNERS)) {
        const setup = `${invertAlgorithm(moves)} U`;
        const parts = solve(makeCube(setup), "topCorners");
        const notes = parts.map(({ note }) => note);
        if (known.includes(name)) {
          expect(notes).toEqual([{ id: "topCorners", name }]);
        } else {
          expect(notes.map(({ id }) => id)).not.toContain("topCorners");
        }
      }
    }
  }, 60_000);

  it("leave only the edges in a full solve", () => {
    for (const [name, moves] of Object.entries(TOP_CORNERS)) {
      const setup = `M2 U M2 U2 M2 U M2 ${invertAlgorithm(moves)} U`;
      const parts = solveWithCorners(makeCube(setup));
      expect(parts[0].note).toEqual({ id: "topCorners", name });
      expect(parts.length).toBeLessThanOrEqual(2);
      const solution = parts.map((part) => part.moves).join(" ");
      expect(countStages(makeCube(`${setup} ${solution}`))).toBe(7);
      // Level 4 does not know them.
      const others = solveFully(makeCube(setup)).map(({ note }) => note.id);
      expect(others).not.toContain("topCorners");
    }
  });

  it("are not needed when the yellow cross is missing", () => {
    const setup = invertAlgorithm(WHOLE_TOP.tLeft);
    expect(solveWithCorners(makeCube(setup))[0].note).toEqual({
      id: "wholeTop",
      name: "tLeft",
    });
    const [first] = makeCornersSolver([])(makeCube(setup));
    expect(first.stage).toBe("fastYellowCross");
  });
});

describe("what the texts of the extra level say", () => {
  const turnOtherWay = (moves) =>
    moves.replace(/([A-Za-z])(['2]?)/g, (_, face, suffix) =>
      suffix === "2" ? `${face}2` : face + (suffix ? "" : "'")
    );
  const mirror = (moves) =>
    turnOtherWay(moves).replace(/[RL]/g, (face) => (face === "R" ? "L" : "R"));
  const reverse = (moves) => turnOtherWay(moves).split(" ").reverse().join(" ");
  const cornerMoves = CORNER_CYCLE.replace(/^U /, "");
  const { sune, antisune, headlights, tShape, bowTie, twoSides } = YELLOW_FACE;
  const {
    suneCorners,
    suneOpen,
    suneLights,
    suneLightsFirst,
    suneLong,
    bowLights,
    oneSuneBack,
  } = TOP_CORNERS;

  it.each([
    ["suneCorners", cornerMoves],
    ["antisuneCorners", mirror(cornerMoves)],
    ["antisuneCorners", reverse(suneCorners)],
    ["antisuneOpen", turnOtherWay(suneOpen)],
    ["antisuneLights", turnOtherWay(suneLights)],
    ["antisuneLightsFirst", turnOtherWay(suneLightsFirst)],
    ["antisuneLong", reverse(suneLong)],
    ["lightsTurned", turnOtherWay(headlights)],
    ["bowLights", reverse(headlights)],
    ["bowLightsTurned", turnOtherWay(bowLights)],
    ["bowQuarter", headlights.replace("U2", "U").replace("U2", "U'")],
    ["bowLong", twoSides.replace("R U' R' U", "R U' R' U R U' R' U")],
    ["oneSune", turnOtherWay(oneSuneBack)],
    [
      "tTurned",
      [...tShape.split(" ").slice(-3), ...tShape.split(" ").slice(0, -3)].join(
        " "
      ),
    ],
    ["suneOpen", `R U R' U ${mirror(cornerMoves).replace(/U R'$/, "U2 R'")}`],
  ])("%s is made from another algorithm", (name, moves) => {
    expect(TOP_CORNERS[name]).toBe(moves);
  });

  it.each([
    ["twoSame", mirror(cornerMoves), mirror(cornerMoves)],
    ["twoNeighbours", sune, cornerMoves],
    ["lightsSunes", sune, turnOtherWay(sune)],
    ["lightsBowTie", bowTie, headlights],
    ["tMixed", TOP_CORNERS.tTurned, cornerMoves],
    ["tSame", bowTie, turnOtherWay(sune)],
    ["tAntisunes", antisune, turnOtherWay(antisune)],
    ["oneAntisune", mirror(cornerMoves), antisune],
    ["oneSuneBack", mirror(cornerMoves), turnOtherWay(sune)],
    ["oneSune", turnOtherWay(mirror(cornerMoves)), sune],
  ])("%s is others, one after the other", (name, ...parts) => {
    expect(turnStickers(SOLVED_VIEW, TOP_CORNERS[name])).toEqual(
      turnStickers(SOLVED_VIEW, parts.join(" "))
    );
  });

  it("oneOpen is a Sune with eight moves in the middle", () => {
    const inside = "L' U R U' L U' R' U";
    expect(TOP_CORNERS.oneOpen).toBe(
      sune.replace("R U R' U ", `R U R' U ${inside} `)
    );
  });

  it("oneMixed has the middle of twoMixed", () => {
    const { twoMixed, oneMixed } = TOP_CORNERS;
    const middle = twoMixed.slice("F ".length, -" U' F'".length);
    expect(oneMixed).toBe(`F U ${middle} F'`);
  });

  it("shows opposite colours in front and the same behind at the start", () => {
    const colours = getColours(makeView(TOP_CORNERS.twoMixed));
    expect(OPPOSITES[colours.F1]).toBe(colours.F2);
    expect(colours.B1).toBe(colours.B2);
  });
});
