// Shows the case of a step on the cube, for a lesson and for a presentation of it.
import { useEffect } from "react";
import { useThreeAppActions } from "./context";
import {
  ALL_LETTERS,
  LETTER_SETS,
  writeOnCentres,
} from "./lessons/blindLetters";
import { getClockOfStep } from "./lessons/clock";
import {
  BLIND_LEVELS,
  getCubeSize,
  getMovesOfSize,
  needsMiddle,
  turnsInnerLayers,
} from "./lessons/lessons";
import {
  findLookPositions,
  findLookPositionsOfPractice,
} from "./lessons/lookRound";
import { makeStickerFilter } from "./lessons/stages";
import { PYRAMID_LEVEL } from "./pyramid/pyramidLessons";

// Where beginners still have to get used to how the cube is held.
export const FRONT_LEVELS = [0, 1, 5, PYRAMID_LEVEL, ...BLIND_LEVELS];

// What a swipe turns at first.
export const findStartMode = (lesson) => {
  if (turnsInnerLayers(lesson)) return "inner";
  return needsMiddle(lesson) ? "layers" : "faces";
};

// { A: "A", ... } for the letters of a step, which are a text or "all".
const getLettersOfStep = ({ letters = "", lesson }, { setup }) => {
  const shown = Object.fromEntries(
    (letters === "all" ? ALL_LETTERS : [...letters]).map((letter) => [
      letter,
      letter,
    ])
  );
  const { letterKind } = lesson;
  if (!LETTER_SETS[letterKind]?.hasOnlyColours) return shown;
  const { makeCube } = getMovesOfSize(getCubeSize(lesson));
  return writeOnCentres(letterKind, shown, makeCube(setup), makeCube(""));
};

// view: { currentCase, isShowingMoves }, which is new whenever the cube starts again.
export const useCaseOnCube = ({ view, step, isYourTurn, canSwipe }) => {
  const threeAppActions = useThreeAppActions();
  const { currentCase, isShowingMoves } = view;
  const { question } = currentCase;
  const isTask = Boolean(step.task) && !isShowingMoves;
  const isStill =
    !isYourTurn && !step.moves && !isShowingMoves && !question && !isTask;
  const tour = isStill ? (step.tour ?? "sway") : undefined;

  useEffect(() => {
    threeAppActions.showCase({
      id: view,
      cubeSize: getCubeSize(step.lesson),
      setup: currentCase.setup,
      moves: isYourTurn ? "" : currentCase.solution,
      parts: isYourTurn ? [] : currentCase.parts,
      isStickerShown: makeStickerFilter(currentCase.shown ?? step.shown),
      isFromBelow: step.view === "below",
      tour,
      lookPositions: isYourTurn
        ? findLookPositionsOfPractice(step)
        : findLookPositions(step, currentCase),
      canSwipe,
      canTap: Boolean(question),
      clock: getClockOfStep(step, question),
      letters: getLettersOfStep(step, currentCase),
      letterKind: step.lesson.letterKind,
    });
  }, [
    threeAppActions,
    view,
    currentCase,
    isYourTurn,
    step,
    tour,
    question,
    canSwipe,
  ]);
};
