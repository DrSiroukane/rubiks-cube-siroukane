// The centre pieces of a 5x5 that are next to an edge, blindfolded. The others are solved
// like those of a 4x4, and these have nearly the same moves.
import { huge } from "./bigCube.js";
import { solveBlindEdgeCentres } from "./blindBigSolver.js";
import {
  BLIND_WAYS,
  getLetterGroups,
  getMovesOfLetters,
} from "./blindSolver.js";
import { CENTRES } from "./stages.js";

const KIND = "edgeCentres";
const { stage: GOAL, last: LAST_TURN } = BLIND_WAYS[KIND];
const START = "A";

// groups: the moves, if not those of the letters. An odd number of letters needs half a turn
// of the top at the end.
const watch = (
  id,
  letters,
  groups = [...letters].flatMap((letter, index) =>
    getLetterGroups(letter, KIND, index)
  )
) => ({
  id,
  letters: START + letters,
  places: START + letters,
  moves: letters.length % 2 === 1 ? [...groups, LAST_TURN] : groups,
});

const practise = (id, words) => ({
  id,
  goal: GOAL,
  letters: "all",
  cases: words.map((letters) => getMovesOfLetters([...letters], KIND)),
});

const EASY = [..."EGMOHJLNRT"];
const DOORS = [..."QKFPISIS"];
const BELOW = [..."UVWX"];
// The start is yellow when B or D is needed, so another letter always comes after it.
const ON_TOP = ["BJ", "DE", "BO", "DM"];
const ON_TOP_LATER = ["EBJ", "JDE", "MBG", "ODL"];

export const BLIND_EDGE_CENTRE_LESSONS = [
  {
    id: "blindEdgeCentreMeet",
    steps: [
      { id: "plan", tour: "around" },
      { id: "one", letters: "all", tour: "around" },
      {
        id: "quiz",
        questions: [
          "edgeCentreOnTop",
          "edgeCentreInFront",
          "edgeCentreRight",
          "edgeCentreLeft",
          "edgeCentreBack",
          "edgeCentreBelow",
        ],
      },
    ],
  },
  {
    id: "blindEdgeCentreFollow",
    steps: [
      {
        id: "chain",
        letters: "all",
        setup: huge.invertAlgorithm(getMovesOfLetters([..."EJOS"], KIND)),
      },
      {
        id: "quiz",
        questions: [
          "edgeCentreBelongs",
          "edgeCentreBelongs",
          "edgeCentreBelongs",
        ],
      },
      { id: "write", task: "write", count: 7, minLoops: 2 },
    ],
  },
  {
    id: "blindEdgeCentreSwap",
    steps: [
      {
        id: "layers",
        isDemo: true,
        focus: [],
        moves: ["M", "M'", "E", "E'"],
      },
      // One turn after the other, as they are the idea of all the others.
      watch("first", "E", ["M'", "2U", "M", "U2", "M' 2U' M"]),
      watch("third", "G"),
      watch("sides", "J"),
      practise("practice", EASY),
    ],
  },
  {
    id: "blindEdgeCentreRest",
    steps: [
      watch("doors", "Q", ["2U", "M'", "2U'", "M", "U2", "M' 2U M 2U'"]),
      watch("on", "I"),
      practise("doorPractice", DOORS),
      watch("below", "V"),
      practise("belowPractice", BELOW),
      watch("top", "BJ"),
      practise("practice", [...DOORS, ...BELOW, ...ON_TOP, ...ON_TOP_LATER]),
    ],
  },
  {
    id: "blindEdgeCentreSolve",
    steps: [
      { id: "short", task: "blind", count: 6 },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: GOAL,
        mixedStage: GOAL,
        count: 4,
        hasCover: true,
      },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 24,
  letterKind: KIND,
  solve: solveBlindEdgeCentres,
  steps: lesson.steps.map((step) => ({ shown: CENTRES, ...step })),
}));
