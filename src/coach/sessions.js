// Ready-made sessions for a coach. Each one has some rounds: the coach shows a few steps
// of the lessons, everybody tries on a real cube, and the coach looks at the cubes. The
// words are in enCoach.js and the files beside it.
import { STEPS } from "../lessons/lessons.js";
import { PYRAMID } from "../pyramid/pyramidMoves.js";

// show: the steps, as lesson/step. goal: the step whose cube stays on the screen while
// everybody tries. The minutes come from experience with lessons in general. They are
// only a start, and the clock on the screen can be changed.
const makeRound = (show, goal, showMinutes, tryMinutes) => ({
  show: show.map((key) => STEPS.find((step) => step.key === key)),
  goal: STEPS.find((step) => step.key === goal),
  showMinutes,
  tryMinutes,
});

const inLesson = (lesson, ...steps) => steps.map((id) => `${lesson}/${id}`);

const MEET = ["faces", "turns", "pieces", "centres", "edges", "corners"];

export const SESSIONS = [
  {
    id: "meet",
    puzzle: 3,
    rounds: [
      makeRound(inLesson("meet", ...MEET, "quiz"), "meet/faces", 10, 5),
      makeRound(
        inLesson("moves", "letters", "sides", "amounts"),
        "meet/faces",
        10,
        10
      ),
    ],
  },
  {
    id: "cross",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("cross", "goal", "daisy", "lift", "room", "twice", "flip"),
        "cross/daisy",
        10,
        15
      ),
      makeRound(inLesson("cross", "lower", "quiz"), "cross/goal", 5, 15),
    ],
  },
  {
    id: "corners",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("corners", "goal", "find", "once", "threeTimes", "fiveTimes"),
        "corners/goal",
        10,
        15
      ),
      makeRound(inLesson("corners", "stuck"), "corners/goal", 5, 15),
    ],
  },
  {
    id: "middle",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("middle", "goal", "find", "right", "left"),
        "middle/goal",
        10,
        15
      ),
      makeRound(inLesson("middle", "stuck"), "middle/goal", 5, 15),
    ],
  },
  {
    id: "yellow",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("yellowCross", "goal", "line", "angle", "dot"),
        "yellowCross/goal",
        10,
        10
      ),
      makeRound(
        inLesson("yellowEdges", "goal", "neighbours", "opposite"),
        "yellowEdges/goal",
        5,
        10
      ),
    ],
  },
  {
    id: "last",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("placeCorners", "goal", "cycle", "twice"),
        "placeCorners/goal",
        5,
        10
      ),
      makeRound(
        inLesson("twistCorners", "goal", "warning", "two", "three"),
        "meet/faces",
        10,
        15
      ),
    ],
  },
  {
    id: "whole",
    puzzle: 3,
    rounds: [makeRound(["solve/full"], "meet/faces", 10, 30)],
  },
  {
    id: "miniLayer",
    puzzle: 2,
    rounds: [
      makeRound(
        [
          ...inLesson("miniMeet", "onlyCorners", "halves"),
          ...inLesson("miniLayer", "goal", "neighbour", "once"),
          ...inLesson("miniLayer", "threeTimes", "fiveTimes"),
        ],
        "miniLayer/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "miniPlaces",
    puzzle: 2,
    rounds: [
      makeRound(
        inLesson("miniPlaces", "goal", "one", "none"),
        "miniPlaces/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "miniTwist",
    puzzle: 2,
    rounds: [
      makeRound(
        inLesson("miniTwist", "goal", "warning", "two"),
        "miniMeet/onlyCorners",
        10,
        15
      ),
      makeRound(["miniSolve/full"], "miniMeet/onlyCorners", 5, 20),
    ],
  },
  {
    id: "pyraMeet",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson(
          "pyraMeet",
          ...["shape", "tips", "centres", "edges", "hold", "quiz"]
        ),
        "pyraMeet/hold",
        10,
        5
      ),
      makeRound(
        [
          ...inLesson("pyraMoves", "letters", "three", "small"),
          ...inLesson("pyraTips", "goal", "tips", "centres"),
        ],
        "pyraTips/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "pyraBottom",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson("pyraBottom", "goal", "find", "fromLeft", "fromRight"),
        "pyraBottom/goal",
        10,
        15
      ),
      makeRound(
        ["pyraMoves/whole", ...inLesson("pyraBottom", "turnFirst", "stuck")],
        "pyraBottom/goal",
        5,
        15
      ),
    ],
  },
  {
    id: "pyraLast",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson("pyraPlaces", "goal", "match", "once", "twice"),
        // All in their places, but two are still flipped.
        "pyraFlip/goal",
        10,
        10
      ),
      makeRound(
        inLesson("pyraFlip", "goal", "moves", "holding"),
        "pyraMeet/hold",
        10,
        15
      ),
    ],
  },
  {
    id: "pyraWhole",
    puzzle: PYRAMID,
    rounds: [makeRound(["pyraSolve/full"], "pyraMeet/hold", 10, 25)],
  },
];

export const SESSION_PUZZLES = [...new Set(SESSIONS.map((s) => s.puzzle))];

export const countMinutes = ({ rounds }) =>
  rounds.reduce((sum, round) => sum + round.showMinutes + round.tryMinutes, 0);

// Everything that comes on the screen, one after the other. The last one of a round has
// its number, and there everybody tries.
export const makeSlides = ({ rounds }) =>
  rounds.flatMap(({ show, goal }, round) => [
    ...show.map((step) => ({ step, inRound: round })),
    { step: goal, inRound: round, round },
  ]);
