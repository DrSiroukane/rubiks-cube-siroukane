import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  EmojiEvents as AloneIcon,
  Support as LostIcon,
} from "@mui/icons-material";
import { Button, TextField, Typography } from "@mui/material";
import {
  StyledLessonText,
  StyledNote,
  StyledStages,
} from "./LessonPanel.styles";
import FindPair from "./blind/FindPair";
import LetterMap from "./blind/LetterMap";
import LetterTask from "./blind/LetterTask";
import SwapButtons from "./blind/SwapButtons";
import WholeTask from "./blind/WholeTask";
import CaseFigure from "./CaseFigure";
import CubeMessage from "./CubeMessage";
import { FocusButton, HintButton } from "./FocusButton";
import LessonText, { LessonParagraphs } from "./LessonText";
import MemoryRow from "./MemoryRow";
import MoveList from "./MoveList";
import { StyledMove, StyledSteps } from "./MovePlayer.styles";
import PauseMeter from "./PauseMeter";
import PlayerControls from "./PlayerControls";
import PracticeStatus from "./PracticeStatus";
import QuestionBox from "./QuestionBox";
import {
  StyledButtonRows,
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledStepInBar,
  StyledWords,
} from "./Screen.styles";
import SolutionGuide from "./SolutionGuide";
import TopBar from "./TopBar";
import TurnButtons from "./TurnButtons";
import TurnKeysButton from "./TurnKeysButton";
import { PracticeTurnMode } from "./TurnMode";
import { useThreeAppActions } from "./context";
import { markPracticeDay } from "./home/practiceDays";
import { findNames } from "./lessons/algorithmParts";
import { lessons as lessonTexts, ui } from "./lessons/words";
import {
  LESSONS,
  BLIND_LEVELS,
  PUZZLE_LEVELS,
  getCubeSize,
  getMovesOfSize,
  getPuzzleSteps,
  getStageLayers,
  isExercise,
  isGoalReached,
  isLessonDone,
  isPractice,
  makeCase,
  needsMiddle,
  turnsInnerLayers,
  solveFrom,
} from "./lessons/lessons";
import {
  findLookPositions,
  findLookPositionsOfPractice,
} from "./lessons/lookRound";
import {
  ALL_LETTERS,
  LETTER_SETS,
  hasEdges,
  isWhole,
  writeOnCentres,
} from "./lessons/blindLetters";
import { makePairCase } from "./lessons/blindSolver";
import { getClockOfStep } from "./lessons/clock";
import { getGroupIndex } from "./lessons/moveGroups";
import { makeQuestionCase } from "./lessons/questionCase";
import {
  getProgress,
  markSolvedAlone,
  markStepDone,
  saveLastStep,
  subscribeToProgress,
} from "./lessons/progress";
import {
  FAST_MINI_STAGES,
  FAST_STAGES,
  FULL_STAGES,
  MINI_STAGES,
  STAGES,
  BIG_STAGES,
  HUGE_STAGES,
  HUGE_YAU_STAGES,
  YAU_STAGES,
  countStages,
  makeStickerFilter,
} from "./lessons/stages";
import { canFocus, useHint, usePieceFocus } from "./pieceFocus";
import { usePracticeKeys } from "./turnKeys";
import { useDemo } from "./useDemo";
import { usePlayer } from "./usePlayer";
import { useQuestion } from "./useQuestion";
import { useFrontLabel } from "./useFrontLabel";
import { findBasicId } from "./trainer/basicCases";
import { saveReviewed } from "./trainer/reviews";
import { useWatched } from "./useWatched";
import { writeMoves } from "./wideLetters";

const STAGES_BY_LEVEL = {
  2: FAST_STAGES,
  4: FULL_STAGES,
  5: MINI_STAGES,
  6: FAST_MINI_STAGES,
  7: BIG_STAGES,
  8: HUGE_STAGES,
  9: YAU_STAGES,
  10: FULL_STAGES,
  11: HUGE_YAU_STAGES,
};

const LEVEL_WITH_HINTS = 1;

// Where a beginner solves a real cube along with the lessons: at the beginning of each
// stage, and in the exercises.
const hasWayBack = ({ id, lesson }) =>
  lesson.level === 1 && ["goal", "practice", "mixed", "full"].includes(id);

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

// What the panel is about. Beginners start an exercise with the light on, to get used
// to what they have to look at. When they have solved it once, they try without it.
const makeView = (
  steps,
  stepIndex,
  { previousCase, questions = steps[stepIndex].questions } = {}
) => {
  const step = steps[stepIndex];
  return {
    stepIndex,
    // The first one is asked now.
    questions,
    currentCase: questions
      ? makeQuestionCase(step, questions[0])
      : makeCase(step, previousCase),
    isShowingMoves: false,
    hadSolution: false,
    startsWithHint:
      step.lesson.level === LEVEL_WITH_HINTS &&
      !step.isMemory &&
      !getProgress().doneSteps.includes(step.key),
  };
};

const LessonPicker = ({ levels, lessonId, doneSteps, onSelect }) => (
  <TextField
    id="lesson"
    select
    fullWidth
    size="small"
    variant="standard"
    value={lessonId}
    onChange={(event) => {
      onSelect(event.target.value);
      // Let the keyboard turn the cube again.
      event.target.blur();
    }}
    slotProps={{
      select: { native: true },
      input: {
        disableUnderline: true,
        sx: { fontSize: "1.1rem", "& select": { minHeight: "2.75rem" } },
      },
      htmlInput: { "aria-label": ui.lesson },
    }}
  >
    {levels.map((level) => (
      <optgroup key={level} label={ui.levels[level]}>
        {LESSONS.filter((lesson) => lesson.level === level).map((lesson) => (
          <option key={lesson.id} value={lesson.id}>
            {isLessonDone(lesson, doneSteps) ? "✓ " : ""}
            {lessonTexts[lesson.id].title}
          </option>
        ))}
      </optgroup>
    ))}
  </TextField>
);

const StepButtons = ({ steps, step, doneSteps, aloneSteps, onSelect }) => {
  const { lesson } = step;
  return (
    <StyledSteps data-steps>
      <Typography variant="caption">
        {ui.step(step.number, lesson.steps.length)}
      </Typography>
      <div role="group" aria-label={ui.steps}>
        {steps.map((other, index) => {
          if (other.lesson !== lesson) return null;
          const { title } = lessonTexts[lesson.id].steps[other.id];
          const isDone = doneSteps.includes(other.key);
          const isAlone = aloneSteps.includes(other.key);
          const label = ui.goToStep(other.number, title);
          const state = isAlone ? ui.alone.label : ui.done;
          return (
            <StyledMove
              key={other.key}
              type="button"
              title={title}
              aria-label={isDone ? `${label} (${state})` : label}
              aria-current={other === step ? "step" : undefined}
              data-state={isDone ? "done" : undefined}
              data-alone={isAlone}
              onClick={() => onSelect(index)}
            >
              {isAlone ? (
                <AloneIcon fontSize="small" />
              ) : isDone ? (
                "✓"
              ) : (
                other.number
              )}
            </StyledMove>
          );
        })}
      </div>
    </StyledSteps>
  );
};

const StageList = ({ cube, stages }) => {
  const numDone = countStages(cube, stages);
  return (
    <StyledStages aria-label={ui.stages}>
      {stages.map(({ id }, index) => (
        <li key={id} data-done={index < numDone}>
          {index < numDone ? "✓" : "○"} {lessonTexts[id].title}
        </li>
      ))}
    </StyledStages>
  );
};

// Where beginners still have to get used to how the cube is held.
const FRONT_LEVELS = [0, 1, 5, ...BLIND_LEVELS];

// The turns that lead to the swap spot, and those of the swap.
const BLIND_EDGE_LAYERS = "UDLRFBldMy";
const INNER_LAYERS = {
  halves: [..."UDLRFB", "2R", "2L"],
  centres: ["U", "D", "2U", "2D", "2R", "2F"],
  big: [..."UDLRFB", "2U", "2D", "2R", "2L", "2F"],
  middleEdges: [..."UDLRFBM"],
  edgeCentres: [..."UDME", "2U", "2D", "2R", "2L", "2F"],
  huge: [..."UDLRFBME", "2U", "2D", "2R", "2L", "2F"],
};

// Without them, there are the usual ones.
const findBlindLayers = (lesson) => {
  if (turnsInnerLayers(lesson)) return INNER_LAYERS[lesson.letterKind];
  return hasEdges(lesson.letterKind) ? BLIND_EDGE_LAYERS : undefined;
};

// What a swipe turns at first.
const findStartMode = (lesson) => {
  if (turnsInnerLayers(lesson)) return "inner";
  return needsMiddle(lesson) ? "layers" : "faces";
};

// The buttons of the furthest stage that this cube got to, up to the goal. The
// centres come apart in the middle of many algorithms, and then the buttons must
// not change.
const BigTurnButtons = ({ playerState, step, ...props }) => {
  const { level } = step.lesson;
  const stages = STAGES_BY_LEVEL[level];
  const { shownCase, cube } = playerState;
  const numDone = countStages(cube, stages);
  const [furthest, setFurthest] = useState({ shownCase, numDone });
  if (furthest.shownCase !== shownCase || furthest.numDone < numDone) {
    setFurthest({ shownCase, numDone });
  }
  const goalIndex = stages.findIndex(({ id }) => id === step.goal);
  const layers = getStageLayers(level, Math.min(furthest.numDone, goalIndex));
  return <TurnButtons {...props} layers={layers} />;
};

// puzzle: a size of cube, or another kind of lessons.
const LessonPanel = ({ puzzle, onBack, onOpenOwnCube }) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const keys = usePracticeKeys();
  const { doneSteps, aloneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const steps = getPuzzleSteps(puzzle);
  const [view, setView] = useState(() => {
    const { lastStep } = getProgress();
    const lastIndex = steps.findIndex(({ key }) => key === lastStep);
    return makeView(steps, Math.max(0, lastIndex));
  });
  const { stepIndex, currentCase, isShowingMoves } = view;

  const step = steps[stepIndex];
  const { lesson } = step;
  const { letterKind } = lesson;
  const cubeSize = getCubeSize(lesson);
  const text = lessonTexts[lesson.id].steps[step.id];
  const isYourTurn = isPractice(step) && !isShowingMoves;
  const hasMovesToWatch = Boolean(step.moves) || isShowingMoves;
  useFrontLabel(FRONT_LEVELS.includes(lesson.level) && !step.hasClock);
  const names = useMemo(
    () => findNames(getPuzzleSteps(puzzle).slice(0, stepIndex)),
    [puzzle, stepIndex]
  );
  const { question } = currentCase;
  const isTask = Boolean(step.task) && !isShowingMoves;
  const isStill = !isYourTurn && !hasMovesToWatch && !question && !isTask;
  const tour = isStill ? (step.tour ?? "sway") : undefined;
  // With a cover, it only counts what the learner did after that.
  const [coveredView, setCoveredView] = useState(null);
  const isBeforeCover =
    isYourTurn && Boolean(step.hasCover) && coveredView !== view;
  const isDone =
    isYourTurn &&
    !isBeforeCover &&
    // Until the new cube is shown, the player is still about the previous one.
    playerState.shownCase === view &&
    playerState.total > 0 &&
    playerState.direction === 0 &&
    isGoalReached(step.goal, playerState.cube);

  useEffect(() => {
    threeAppActions.showCase({
      id: view,
      cubeSize,
      setup: currentCase.setup,
      moves: isYourTurn ? "" : currentCase.solution,
      parts: isYourTurn ? [] : currentCase.parts,
      isStickerShown: makeStickerFilter(currentCase.shown ?? step.shown),
      isFromBelow: step.view === "below",
      tour,
      lookPositions: isYourTurn
        ? findLookPositionsOfPractice(step)
        : findLookPositions(step, currentCase),
      // Only look around while watching, so that a swipe cannot spoil the moves.
      canSwipe: isYourTurn && !step.hasCover,
      canTap: Boolean(question),
      clock: getClockOfStep(step, question),
      letters: getLettersOfStep(step, currentCase),
      letterKind,
    });
  }, [
    threeAppActions,
    view,
    currentCase,
    isYourTurn,
    step,
    tour,
    question,
    cubeSize,
    letterKind,
  ]);

  const isCovered = isYourTurn && coveredView === view && !isDone;
  useEffect(() => {
    if (step.hasCover) threeAppActions.setCovered(isCovered);
  }, [threeAppActions, view, step, isCovered]);

  const [taskDoneView, setTaskDoneView] = useState(null);
  const isTaskDone = isTask && taskDoneView === view;

  // After the cube is shown, as this lights up its pieces.
  const answer = useQuestion({ view, question });
  const isQuizDone =
    answer.isRight && !answer.hadHelp && view.questions.length === 1;

  const isWatched = useWatched(view) && !isExercise(step);
  const isOnlyRead = !step.moves && !isExercise(step);

  // An exercise must be solved, and moves must be watched. Words can only be read.
  useEffect(() => {
    saveLastStep(step.key);
    const isSolved = isDone || isQuizDone || isTaskDone;
    if (isSolved || isWatched || isOnlyRead) markStepDone(step.key);
    // Reading alone is not practice yet.
    if (isSolved || isWatched) markPracticeDay();
  }, [step, isDone, isQuizDone, isTaskDone, isWatched, isOnlyRead]);

  // From memory in the lesson is the first review, so it comes back tomorrow.
  const reviewedId =
    isDone && !view.hadSolution && step.isMemory
      ? findBasicId(step, currentCase.solution)
      : undefined;
  useEffect(() => {
    if (reviewedId) saveReviewed(reviewedId);
  }, [reviewedId, view]);

  // Only for the cube that it was asked for.
  const hintKey = `${step.key} ${currentCase.setup}`;
  const [chosenHint, setChosenHint] = useState(null);
  const isHintWanted =
    chosenHint?.key === hintKey ? chosenHint.isOn : view.startsWithHint;
  const isHintOn = isYourTurn && canFocus(step) && isHintWanted;
  const { hint, showNextMove } = useHint({
    isOn: isHintOn && !isDone,
    view,
    step,
    currentCase,
    playerState,
  });
  usePieceFocus({
    cubeSize,
    playerState,
    view,
    step,
    hint,
    // A clock is easier to read from its own side.
    startSide: question?.hasClock ? question.move[0] : undefined,
  });

  // The whole cube without the light and without "Show me". Beginners start with the
  // light on, so it only counts when they turn with it.
  const [helpedKey, setHelpedKey] = useState(null);
  const isHelped =
    isHintOn &&
    !isDone &&
    playerState.shownCase === view &&
    playerState.position > 0;
  if (isHelped && helpedKey !== hintKey) setHelpedKey(hintKey);
  const hadHelp = view.hadSolution || helpedKey === hintKey;
  const isAlone = Boolean(step.showStages) && isDone && !hadHelp;
  useEffect(() => {
    if (isAlone) markSolvedAlone(step.key);
  }, [isAlone, step]);

  const getTask = () => {
    if (!doneSteps.includes(step.key)) return ui.solveForTick;
    const canWin = step.showStages && !aloneSteps.includes(step.key);
    return canWin ? ui.alone.task : ui.yourTurn;
  };

  const goToStep = (index) => setView(makeView(steps, index));

  const goToLesson = (id) =>
    goToStep(steps.findIndex((candidate) => candidate.lesson.id === id));

  const tryAnother = () =>
    setView(makeView(steps, stepIndex, { previousCase: currentCase }));

  // A question that was not right at once comes back at the end.
  const askNext = () => {
    const [asked, ...others] = view.questions;
    const questions = answer.hadHelp ? [...others, asked] : others;
    setView(makeView(steps, stepIndex, { questions }));
  };

  const tryMyself = () => setView({ ...view, isShowingMoves: false });

  // How the letters that the learner wrote solve the cube.
  const watchLetters = (letters) => {
    const parts = lesson.solve(playerState.cube, undefined, letters);
    const solution = parts.map(({ moves }) => moves).join(" ");
    setView({
      ...view,
      currentCase: { ...currentCase, solution, parts },
      isShowingMoves: true,
    });
  };

  const watchPair = (pair) =>
    setView({
      ...view,
      currentCase: makePairCase(pair, letterKind),
      isShowingMoves: true,
    });

  // A random cube has no moves of its own, so solve it from where the user is.
  const showMoves = () =>
    setView({
      ...view,
      currentCase: step.mixedStage
        ? solveFrom(
            step,
            currentCase,
            playerState.notations.slice(0, playerState.position)
          )
        : currentCase,
      isShowingMoves: true,
      hadSolution: true,
    });

  // A copy, so that the cube is shown again even if the user turned it.
  const restart = () => setView({ ...view, currentCase: { ...currentCase } });

  const note =
    step.moves &&
    playerState.hasSolution &&
    text.notes[getGroupIndex(step.moves, playerState)];

  const demo = useDemo({
    isEnabled: step.isDemo && note,
    view,
    groups: step.moves,
    note,
    playerState,
  });

  const [readKey, setReadKey] = useState(null);

  // A new one for each cube, also if it is mixed in the same way.
  const taskKey = `${hintKey} ${JSON.stringify(currentCase.letters)}`;
  const isSearch = step.task === "find";
  const TaskOfStep = isSearch
    ? FindPair
    : step.task === "blind" && isWhole(letterKind)
      ? WholeTask
      : LetterTask;

  return (
    <>
      <TopBar
        onBack={onBack}
        actions={
          <>
            {BLIND_LEVELS.includes(lesson.level) && (
              <LetterMap letterKind={letterKind} />
            )}
            {isYourTurn
              ? canFocus(step) &&
                !step.hasCover && (
                  <HintButton
                    key={hintKey}
                    isOn={isHintOn && !isDone}
                    disabled={isDone}
                    onlyMoves={step.isMemory}
                    nextMove={hint?.nextMove}
                    onChange={(isOn) => setChosenHint({ key: hintKey, isOn })}
                    onShowMove={showNextMove}
                  />
                )
              : hasMovesToWatch && <FocusButton />}
          </>
        }
      >
        <StyledStepInBar
          data-step={ui.step(step.number, lesson.steps.length)}
          data-short-step={`${step.number}/${lesson.steps.length}`}
        >
          <LessonPicker
            levels={PUZZLE_LEVELS[puzzle]}
            lessonId={lesson.id}
            doneSteps={doneSteps}
            onSelect={goToLesson}
          />
        </StyledStepInBar>
      </TopBar>
      <PracticeTurnMode
        key={lesson.id}
        cubeSize={cubeSize}
        startMode={findStartMode(lesson)}
        // Before the first letters, there is enough to learn.
        canChoose={
          isYourTurn && !lesson.hidesLetters && !turnsInnerLayers(lesson)
        }
      />
      {/* A question would be answered by it. */}
      {!question && (
        <CaseFigure
          playerState={playerState}
          view={view}
          viewKey={hintKey}
          stageId={step.goal}
          isOnlyRead={isOnlyRead}
        />
      )}
      <CubeMessage
        isOpen={isDone && isHintOn && readKey !== hintKey}
        message={step.isMemory ? ui.memory.withoutHint : ui.withoutHint}
        onClose={() => setReadKey(hintKey)}
      />
      <StyledPanel>
        <StyledWords key={step.key}>
          <StepButtons
            steps={steps}
            step={step}
            doneSteps={doneSteps}
            aloneSteps={aloneSteps}
            onSelect={goToStep}
          />
          <Typography variant="h6" component="h1">
            {text.title}
          </Typography>
          <StyledLessonText>
            <LessonParagraphs texts={text.text} />
          </StyledLessonText>
          {step.showStages && (
            <StageList
              cube={playerState.cube}
              stages={STAGES_BY_LEVEL[lesson.level] ?? STAGES}
            />
          )}
          {hasWayBack(step) && !isShowingMoves && (
            <Button
              size="small"
              startIcon={<LostIcon />}
              sx={{ alignSelf: "flex-start", flexShrink: 0 }}
              onClick={onOpenOwnCube}
            >
              {ui.lostWithRealCube}
            </Button>
          )}
        </StyledWords>
        <StyledControls>
          {note && (
            <StyledNote data-note aria-live="polite">
              <StyledLessonText>
                <LessonText>{note}</LessonText>
              </StyledLessonText>
            </StyledNote>
          )}
          {question && (
            <QuestionBox
              question={question}
              answer={answer}
              numLeft={view.questions.length}
              onNext={askNext}
              onStartAgain={() => goToStep(stepIndex)}
            />
          )}
          {isTask && playerState.shownCase === view && (
            <TaskOfStep
              key={taskKey}
              step={step}
              currentCase={currentCase}
              cube={playerState.cube}
              onDone={() => setTaskDoneView(view)}
              onTryAnother={tryAnother}
              onWatch={watchLetters}
              onWatchPair={watchPair}
            />
          )}
          {isBeforeCover && (
            <>
              <StyledNote data-note>
                <StyledLessonText>{ui.blind.lookAndTurn}</StyledLessonText>
              </StyledNote>
              <Button variant="outlined" onClick={() => setCoveredView(view)}>
                {ui.blind.cover}
              </Button>
            </>
          )}
          {playerState.solutionParts.length > 0 && (
            <SolutionGuide playerState={playerState} />
          )}
          {isYourTurn && step.showPauses && (
            <PauseMeter view={view} goal={step.goal} />
          )}
          {((isYourTurn && !isBeforeCover) || hasMovesToWatch) && (
            <>
              {isYourTurn && step.isMemory && (
                <MemoryRow
                  solution={currentCase.solution}
                  playerState={playerState}
                  isDone={isDone}
                  isInTitle={step.cases.length === 1}
                />
              )}
              {!lesson.hidesLetters && !(isYourTurn && step.isMemory) && (
                <MoveList
                  playerState={playerState}
                  groups={step.moves ?? [currentCase.solution]}
                  names={names}
                  isOneRow={isYourTurn}
                  onUse={demo.stop}
                />
              )}
              {step.showCaseMoves && (
                <StyledLessonText>
                  {ui.makeTheseMoves}{" "}
                  <code dir="ltr">{writeMoves(currentCase.solution)}</code>
                </StyledLessonText>
              )}
              {isYourTurn &&
                keys.isOpen &&
                (cubeSize > 3 && !turnsInnerLayers(lesson) ? (
                  <BigTurnButtons
                    isNarrow
                    turnMode={settings.turnMode}
                    playerState={playerState}
                    step={step}
                  />
                ) : (
                  <TurnButtons
                    isNarrow
                    turnMode={settings.turnMode}
                    cubeSize={cubeSize}
                    hasFastLayers={lesson.level >= 2}
                    layers={findBlindLayers(lesson)}
                  />
                ))}
              {isYourTurn && step.hasSwap && (
                <SwapButtons
                  letterKind={letterKind}
                  count={step.count}
                  disabled={isDone}
                />
              )}
            </>
          )}
          <StyledButtonRows>
            {(isYourTurn || hasMovesToWatch) && (
              <StyledRow>
                <PlayerControls
                  playerState={playerState}
                  animationSpeed={settings.animationSpeed}
                  onRestart={restart}
                  isYourTurn={isYourTurn}
                  isDemo={demo.isRunning}
                  onUse={demo.stop}
                >
                  {isYourTurn && <TurnKeysButton keys={keys} />}
                </PlayerControls>
                {isYourTurn && (
                  <div>
                    {/* With only one, "Restart" is enough until it is solved. */}
                    {(step.cases?.length !== 1 || isDone) && (
                      <Button size="small" onClick={tryAnother}>
                        {step.cases?.length === 1
                          ? ui.memory.again
                          : ui.tryAnother}
                      </Button>
                    )}
                    <Button size="small" disabled={isDone} onClick={showMoves}>
                      {ui.showMoves}
                    </Button>
                  </div>
                )}
              </StyledRow>
            )}
            <StyledRow data-spread="true">
              <Button
                disabled={stepIndex === 0}
                onClick={() => goToStep(stepIndex - 1)}
              >
                {ui.back}
              </Button>
              {isYourTurn && (
                <PracticeStatus
                  isDone={isDone}
                  isAlone={isAlone}
                  praise={isAlone ? ui.alone.praise : ui.wellDone}
                  task={getTask()}
                />
              )}
              {isTask && !isSearch && (
                <PracticeStatus isDone={isTaskDone} task={getTask()} />
              )}
              {question && (
                <PracticeStatus
                  isDone={isQuizDone}
                  task={
                    doneSteps.includes(step.key)
                      ? ui.yourTurn
                      : ui.question.forTick
                  }
                />
              )}
              {step.moves && (isWatched || !doneSteps.includes(step.key)) && (
                <PracticeStatus
                  isDone={isWatched}
                  praise={ui.watched}
                  task={ui.watchForTick}
                />
              )}
              {isShowingMoves && (
                <Button variant="outlined" onClick={tryMyself}>
                  {isSearch ? ui.blind.otherPair : ui.tryMyself}
                </Button>
              )}
              <Button
                variant="contained"
                disabled={stepIndex === steps.length - 1}
                onClick={() => goToStep(stepIndex + 1)}
              >
                {ui.next}
              </Button>
            </StyledRow>
          </StyledButtonRows>
        </StyledControls>
      </StyledPanel>
    </>
  );
};

export default LessonPanel;
