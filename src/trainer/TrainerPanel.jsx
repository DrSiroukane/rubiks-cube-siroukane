import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import CaseFigure from "../CaseFigure";
import { FocusButton } from "../FocusButton";
import { StyledLessonText } from "../LessonPanel.styles";
import LessonText from "../LessonText";
import MemoryRow from "../MemoryRow";
import MoveList from "../MoveList";
import PlayerControls from "../PlayerControls";
import PracticeStatus from "../PracticeStatus";
import {
  StyledButtonRows,
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../Screen.styles";
import SolutionGuide from "../SolutionGuide";
import TopBar from "../TopBar";
import TurnButtons from "../TurnButtons";
import TurnKeysButton from "../TurnKeysButton";
import { PracticeTurnMode } from "../TurnMode";
import LetterMap from "../blind/LetterMap";
import { useThreeAppActions } from "../context";
import { markPracticeDay } from "../home/practiceDays";
import { hasEdges } from "../lessons/blindLetters";
import { lessons as lessonTexts, review, trainer, ui } from "../lessons/words";
import {
  getLayersOfStage,
  isGoalReached,
  needsMiddle,
} from "../lessons/lessons";
import { getProgress } from "../lessons/progress";
import { countQuarterTurns } from "../lessons/solverTools";
import { getStage, makeStickerFilter } from "../lessons/stages";
import { usePieceFocus } from "../pieceFocus";
import { usePracticeKeys } from "../turnKeys";
import { useFrontLabel } from "../useFrontLabel";
import { usePlayer } from "../usePlayer";
import { getWatchingSpeed } from "../watching";
import ReviewDone from "./ReviewDone";
import { getBasicName } from "./basicCases";
import { saveForgotten, saveReviewed } from "./reviews";
import { createStopwatch, formatTime } from "./stopwatch";
import {
  ALL_CASES,
  MAX_LEVEL,
  findPairsToTrain,
  makeTrainerCube,
  pickCase,
} from "./trainerCases";
import {
  getChosenCases,
  getFirstLetters,
  getTrainerState,
  saveCleanSolve,
  saveNeededHelp,
} from "./trainerResults";
import { readDueCases, useReviews } from "./useReviews";

// Turning the top and the cube first can always be done in other ways.
const EXTRA_TURNS = 4;

// While the clock is running.
const FAST = 150;

const findCase = (id) => ALL_CASES.find((other) => other.id === id);

// A review can have cases of two cubes. Stay with one of them as long as there is
// another case of it.
const preferSameCube = (ids, previousCase) => {
  if (!previousCase) return ids;
  const sameCube = ids.filter(
    (id) => findCase(id).cubeSize === previousCase.cubeSize
  );
  return sameCube.some((id) => id !== previousCase.id) ? sameCube : ids;
};

const FIND_CASES = {
  chosen: () => getChosenCases(getProgress().doneSteps),
  review: readDueCases,
};

const findCases = (source) =>
  FIND_CASES[source]?.() ??
  findPairsToTrain(source, getFirstLetters(source), getTrainerState().results);

const getTitle = (source) =>
  ({ chosen: trainer.title, review: review.title })[source] ??
  trainer.pairs.titles[source];

const getTexts = ({ id, stageId, letters, letterKind, step }) => {
  if (step) {
    const { title, text } = lessonTexts[step.lesson.id].steps[step.id];
    // One of two is asked for by its name.
    return step.cases.length > 1
      ? { name: ui.algorithms[getBasicName(id)] }
      : { name: title, task: text[0] };
  }
  if (letters) {
    return {
      name: trainer.pairs.name(...letters),
      goal: trainer.pairs.goals[letterKind],
    };
  }
  return { name: trainer.cases[id], goal: trainer.goals[stageId] };
};

// Gives null when every review of today is done.
const makeView = (source, previousCase) => {
  const { results } = getTrainerState();
  const ids = findCases(source);
  if (ids.length === 0) return null;
  const trainerCase = pickCase(
    preferSameCube(ids, previousCase),
    results,
    previousCase?.id
  );
  return {
    trainerCase,
    cube: makeTrainerCube(trainerCase),
    isShowingMoves: false,
    hadHelp: false,
  };
};

// Remembers how it went, and says so.
const saveSolve = ({ trainerCase, cube, hadHelp }, notations, time) => {
  markPracticeDay();
  if (hadHelp) return { message: trainer.solvedAfterHelp };
  const count = countQuarterTurns(notations.join(" "));
  const needed = countQuarterTurns(cube.solution);
  if (count > needed + EXTRA_TURNS) {
    return { time, message: trainer.tooManyMoves(count, needed) };
  }
  const { isBest } = saveCleanSolve(trainerCase.id, time);
  saveReviewed(trainerCase.id);
  const isRecord = isBest && !trainerCase.step;
  return { time, message: isRecord ? trainer.newBest : null };
};

const CasePanel = ({ view, setView, source, onBack }) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const keys = usePracticeKeys();
  const { due } = useReviews();
  const [clock, setClock] = useState({ time: 0 });
  const [result, setResult] = useState(null);
  const { trainerCase, isShowingMoves, hadHelp } = view;
  const { id, stageId, cubeSize, letterKind, step } = trainerCase;
  const isBig = cubeSize > 3;
  // The corners never need the middle layer.
  const hasMiddle = letterKind
    ? hasEdges(letterKind)
    : needsMiddle({ id: stageId });
  const isReview = source === "review";
  const texts = getTexts(trainerCase);
  // Letters only fit when the cube is held in one way.
  useFrontLabel(Boolean(letterKind));

  useEffect(() => {
    const { cube } = view;
    threeAppActions.setAnimationSpeed(
      isShowingMoves ? getWatchingSpeed() : FAST
    );
    threeAppActions.showCase({
      id: view,
      cubeSize,
      setup: cube.setup,
      moves: isShowingMoves ? cube.solution : "",
      parts: isShowingMoves ? cube.parts : [],
      isStickerShown: makeStickerFilter(step?.shown ?? getStage(stageId).shown),
      canSwipe: !isShowingMoves,
    });
    if (isShowingMoves) return;

    const stopwatch = createStopwatch();
    let numMoves = 0;
    let lastTurnTime = 0;
    let isDone = false;

    const onPlayerChanged = (state) => {
      if (isDone || state.shownCase !== view) return;
      // The time ends with the last turn, not with its animation.
      if (state.total !== numMoves) {
        numMoves = state.total;
        lastTurnTime = stopwatch.getTime();
      }
      if (state.total === 0 || state.direction !== 0) return;
      if (!isGoalReached(stageId, state.cube)) return;
      isDone = true;
      const notations = state.notations.slice(0, state.position);
      setResult({ view, ...saveSolve(view, notations, lastTurnTime) });
    };

    const onVisibilityChanged = () =>
      document.hidden ? stopwatch.pause() : stopwatch.resume();

    const intervalId = setInterval(() => {
      if (!isDone) setClock({ view, time: stopwatch.getTime() });
    }, 100);
    threeAppActions.addPlayerChangedListener(onPlayerChanged);
    document.addEventListener("visibilitychange", onVisibilityChanged);
    return () => {
      clearInterval(intervalId);
      threeAppActions.removePlayerChangedListener(onPlayerChanged);
      document.removeEventListener("visibilitychange", onVisibilityChanged);
    };
  }, [threeAppActions, view, isShowingMoves, stageId, cubeSize, step]);

  usePieceFocus({
    cubeSize,
    playerState,
    view,
    isTimed: !isShowingMoves,
  });

  const isDone = result?.view === view;
  const time = isDone ? result.time : clock.view === view ? clock.time : 0;

  const showMoves = () => {
    saveNeededHelp(id);
    saveForgotten(id);
    setView({ ...view, isShowingMoves: true, hadHelp: true });
  };

  const tryAgain = () => setView({ ...view, isShowingMoves: false });

  // The clock goes on, so that starting again is not a way to win time.
  const restart = () => threeAppActions.seek(0);

  return (
    <>
      <TopBar
        title={getTitle(source)}
        onBack={onBack}
        actions={
          <>
            {letterKind && <LetterMap letterKind={letterKind} />}
            {isShowingMoves && <FocusButton />}
          </>
        }
      >
        {isReview && (
          <Typography variant="body2">{review.left(due.length)}</Typography>
        )}
      </TopBar>
      <PracticeTurnMode
        key={stageId}
        cubeSize={cubeSize}
        startMode={isBig || hasMiddle ? "layers" : "faces"}
        canChoose={!isShowingMoves}
      />
      <CaseFigure
        playerState={playerState}
        view={view}
        viewKey={view.cube.setup}
        stageId={stageId}
      />
      <StyledPanel>
        <StyledWords>
          {!isShowingMoves && !hadHelp && !step && (
            <Typography
              role="timer"
              aria-label={trainer.time}
              sx={{ fontSize: "2.5rem", lineHeight: 1.1, textAlign: "center" }}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatTime(time)}
            </Typography>
          )}
          <Typography variant="h6" component="h2" sx={{ textAlign: "center" }}>
            {isDone || hadHelp || step ? texts.name : texts.goal}
          </Typography>
          {hadHelp && !isDone && !step && (
            <Typography sx={{ textAlign: "center" }}>{texts.goal}</Typography>
          )}
          {texts.task && !isDone && !isShowingMoves && (
            <StyledLessonText style={{ textAlign: "center" }}>
              <LessonText>{texts.task}</LessonText>
            </StyledLessonText>
          )}
          {isDone && (
            <>
              <Typography sx={{ textAlign: "center" }}>
                {result.message}
              </Typography>
              <Typography color="text.secondary" sx={{ textAlign: "center" }}>
                {trainer.level(
                  getTrainerState().results[id]?.level ?? 0,
                  MAX_LEVEL
                )}
              </Typography>
            </>
          )}
        </StyledWords>
        <StyledControls>
          {playerState.solutionParts.length > 0 && (
            <SolutionGuide playerState={playerState} />
          )}
          {step && !isShowingMoves ? (
            <MemoryRow
              solution={view.cube.solution}
              playerState={playerState}
              isDone={isDone}
              isInTitle
            />
          ) : (
            <MoveList
              playerState={playerState}
              groups={step && [view.cube.solution]}
              isOneRow={!isShowingMoves}
            />
          )}
          {!isShowingMoves && !isDone && keys.isOpen && (
            <TurnButtons
              isNarrow
              hasFastLayers={!step && (!letterKind || hasMiddle)}
              turnMode={settings.turnMode}
              cubeSize={cubeSize}
              layers={isBig ? getLayersOfStage(stageId) : undefined}
            />
          )}
          <StyledButtonRows>
            <StyledRow>
              <PlayerControls
                playerState={playerState}
                animationSpeed={settings.animationSpeed}
                onRestart={restart}
                isYourTurn={!isShowingMoves}
              >
                {!isShowingMoves && (
                  <TurnKeysButton keys={keys} disabled={isDone} />
                )}
              </PlayerControls>
              {!isShowingMoves && (
                <Button size="small" disabled={isDone} onClick={showMoves}>
                  {ui.showMoves}
                </Button>
              )}
            </StyledRow>
            <StyledRow data-spread="true">
              {isShowingMoves ? (
                <Button variant="outlined" onClick={tryAgain}>
                  {ui.tryMyself}
                </Button>
              ) : (
                <PracticeStatus isDone={isDone} />
              )}
              <Button
                variant="contained"
                onClick={() => setView(makeView(source, trainerCase))}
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

// source: "chosen" for the cases that the learner chose, "review" for those of today, or
// the kind of the letters for two of them at once.
const TrainerPanel = ({ source = "chosen", onBack }) => {
  const [view, setView] = useState(() => makeView(source));
  return view ? (
    <CasePanel view={view} setView={setView} source={source} onBack={onBack} />
  ) : (
    <ReviewDone onBack={onBack} />
  );
};

export default TrainerPanel;
