// The centres of a 4x4 blindfolded. The four pieces of a side look the same, so the learner
// often has a choice.
import {
  BLIND_WAYS,
  getLetterGroups,
  getMovesOfLetters,
} from "./blindSolver.js";
import { big } from "./bigCube.js";
import { solveBlindCentres } from "./blindBigSolver.js";
import { CENTRES_AND_CORNERS } from "./stages.js";

const KIND = "centres";
const { stage: GOAL, last: LAST_TURN } = BLIND_WAYS[KIND];
const START = "A";

const mixWith = (letters) =>
  big.invertAlgorithm(getMovesOfLetters([...letters], KIND));

const makeCases = (words) =>
  words.map((letters) => getMovesOfLetters([...letters], KIND));

// The places of these letters light up. groups: the moves, if not those of the letters. An
// odd number of letters needs half a turn of the top at the end.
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
  cases: makeCases(words),
});

const FIRST_AND_THIRD = [..."EIMGOS"];
const SECOND_AND_FOURTH = [..."JNRLHT"];
const DOORS = [..."QFKP"];
const BELOW = [..."VUWX"];

// The start is yellow when B or D is needed, so another letter always comes after it.
const FIRST_ON_TOP = ["BJ", "DE", "BO", "DM"];
const SECOND_ON_TOP = ["EBJ", "JDE", "MBG", "ODI"];

export const BLIND_CENTRE_LESSONS = [
  {
    id: "blindCentreMeet",
    steps: [
      { id: "plan", tour: "around" },
      { id: "one", letters: "all", tour: "around" },
      {
        id: "quiz",
        questions: [
          "centreOnTop",
          "centreInFront",
          "centreRight",
          "centreLeft",
          "centreBack",
          "centreBelow",
        ],
      },
    ],
  },
  {
    id: "blindCentreFollow",
    steps: [
      { id: "chain", letters: "all", setup: mixWith("EJOS") },
      { id: "choose", letters: "all", setup: mixWith("EJGS") },
      { id: "yellow", letters: "all", setup: mixWith("CJEOE") },
      {
        id: "quiz",
        questions: ["centreBelongs", "centreBelongs", "centreBelongs"],
      },
      { id: "guided", task: "write", count: 4, isGuided: true },
      { id: "write", task: "write", count: 7, minLoops: 2 },
    ],
  },
  {
    id: "blindCentreSwap",
    steps: [
      {
        id: "layers",
        isDemo: true,
        focus: [],
        moves: ["2U", "2U'", "2D", "2D'", "2F", "2F'"],
      },
      {
        id: "move",
        letters: "AC",
        places: "AC",
        moves: [LAST_TURN],
        end: LAST_TURN,
      },
      // One turn after the other, as they are the idea of all the others.
      watch("first", "E", ["2R", "2U", "2R'", "U2", "2R 2U' 2R'"]),
      watch("third", "G"),
      practise("easy", FIRST_AND_THIRD),
      watch("second", "J"),
      watch("fourth", "L"),
      practise("practice", [
        ...FIRST_AND_THIRD,
        ...SECOND_AND_FOURTH,
        ...SECOND_AND_FOURTH,
      ]),
    ],
  },
  {
    id: "blindCentreRest",
    steps: [
      watch("doors", "Q", ["2U", "2R", "2U'", "2R'", "U2", "2R 2U 2R' 2U'"]),
      practise("doorPractice", DOORS),
      watch("below", "V"),
      practise("belowPractice", BELOW),
      watch("top", "BJ"),
      practise("topPractice", FIRST_ON_TOP),
      watch("trade", "EBJ", [
        getLetterGroups("E", KIND, 0).join(" "),
        ...getLetterGroups("B", KIND, 1),
        getLetterGroups("J", KIND, 2).join(" "),
      ]),
      practise("practice", [
        ...DOORS,
        ...BELOW,
        ...FIRST_ON_TOP,
        ...SECOND_ON_TOP,
      ]),
    ],
  },
  {
    id: "blindCentreSolve",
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
      { id: "real", tour: "around" },
    ],
  },
].map((lesson) => ({
  ...lesson,
  level: 22,
  letterKind: KIND,
  solve: solveBlindCentres,
  steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_CORNERS, ...step })),
}));
