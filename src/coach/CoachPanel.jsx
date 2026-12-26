import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Typography } from "@mui/material";
import CaseFigure from "../CaseFigure";
import { HintButton } from "../FocusButton";
import { StyledLessonText } from "../LessonPanel.styles";
import { LessonParagraphs } from "../LessonText";
import { LessonPicker, StepButtons } from "../LessonNavigation";
import MemoryRow from "../MemoryRow";
import MoveList from "../MoveList";
import PlayerControls from "../PlayerControls";
import QuestionBox from "../QuestionBox";
import SolutionGuide from "../SolutionGuide";
import TopBar from "../TopBar";
import { PracticeTurnMode } from "../TurnMode";
import { useThreeAppActions } from "../context";
import { toggleFullscreen } from "../fullscreen";
import { findNames } from "../lessons/algorithmParts";
import { getGroupIndex } from "../lessons/moveGroups";
import {
  PUZZLE_LEVELS,
  getCubeSize,
  getPuzzleSteps,
  isGoalReached,
  isPractice,
  makeCase,
  solveFrom,
} from "../lessons/lessons";
import { makeQuestionCase } from "../lessons/questionCase";
import { coach, lessons as lessonTexts, ui } from "../lessons/words";
import { canFocus, useHint, usePieceFocus } from "../pieceFocus";
import { FRONT_LEVELS, findStartMode, useCaseOnCube } from "../useCaseOnCube";
import { useFrontLabel } from "../useFrontLabel";
import { usePlayer } from "../usePlayer";
import { useQuestion } from "../useQuestion";
import { useWakeLock } from "../useWakeLock";
import {
  StyledCoachButtons,
  StyledCoachMoves,
  StyledCoachPanel,
  StyledCoachWords,
  StyledPart,
  StyledTip,
} from "./Coach.styles";
import Countdown from "./Countdown";
import { getCoaching, saveClassStep } from "./coaching";
import { countPages, findNext, findPrevious } from "./coachSteps";
import { makeSlides } from "./sessions";
import { useCoachKeys } from "./useCoachKeys";
import { useCountdown } from "./useCountdown";

const makeView = (
  slides,
  index,
  { previousCase, questions = slides[index].step.questions } = {}
) => {
  const { step } = slides[index];
  return {
    index,
    questions,
    currentCase: questions
      ? makeQuestionCase(step, questions[0])
      : makeCase(step, previousCase),
    isShowingMoves: false,
  };
};

// round: only there when everybody tries, with the words of the session.
const getTexts = ({ step: { lesson, id }, round }, session) =>
  round === undefined
    ? lessonTexts[lesson.id].steps[id]
    : {
        title: coach.yourTurn,
        text: [coach.sessions[session.id].rounds[round].task],
      };

const getNumPages = (slide, session) =>
  countPages(getTexts(slide, session), slide.step);

// In letters. Longer texts are a bit smaller.
const LONG_TEXT = 150;

// Clicked with the mouse, a button must not catch the keys of the presentation.
const keepFocusAway = (event) => event.preventDefault();

// A lesson for a whole room: a big cube, and only the sentence that the coach is at. The
// progress of the coach stays as it is, as somebody else learns here.
// session: only its steps, with a task and a clock after each round. Otherwise there are
// all the lessons of the puzzle, from where the class was.
const CoachPanel = ({ puzzle, session, startRound = 0, onBack }) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const steps = getPuzzleSteps(puzzle);
  const slides = useMemo(
    () =>
      session
        ? makeSlides(session)
        : getPuzzleSteps(puzzle).map((step) => ({ step })),
    [session, puzzle]
  );
  const [view, setView] = useState(() => {
    const first = session
      ? slides.findIndex(({ inRound }) => inRound === startRound)
      : slides.findIndex(({ step }) => step.key === getCoaching().step);
    return makeView(slides, Math.max(0, first));
  });
  const [page, setPage] = useState(0);
  const [hasUsedKeys, setHasUsedKeys] = useState(false);
  // The view with the light on the pieces that come next.
  const [litView, setLitView] = useState(null);

  const { index, currentCase, isShowingMoves } = view;
  const slide = slides[index];
  const { step, inRound, round } = slide;
  const isTask = round !== undefined;
  const { lesson } = step;
  const text = getTexts(slide, session);
  const countdown = useCountdown(
    inRound,
    session?.rounds[inRound].tryMinutes ?? 0
  );
  const isYourTurn = isPractice(step) && !isShowingMoves;
  const hasMoves = Boolean(step.moves) || isShowingMoves;
  const { question } = currentCase;
  const isShown = playerState.shownCase === view;

  useWakeLock(true);
  useFrontLabel(FRONT_LEVELS.includes(lesson.level) && !step.hasClock);
  useCaseOnCube({ view, step, isYourTurn, canSwipe: isYourTurn });
  const answer = useQuestion({ view, question });

  const isDone =
    isYourTurn &&
    isShown &&
    playerState.total > 0 &&
    playerState.direction === 0 &&
    isGoalReached(step.goal, playerState.cube);
  const isHintOn = isYourTurn && !isDone && litView === view;
  const { hint, showNextMove } = useHint({
    isOn: isHintOn,
    view,
    step,
    currentCase,
    playerState,
  });
  usePieceFocus({
    cubeSize: getCubeSize(lesson),
    playerState,
    view,
    step,
    hint,
    startSide: question?.hasClock ? question.move[0] : undefined,
  });

  const names = useMemo(() => {
    const known = getPuzzleSteps(puzzle);
    return findNames(known.slice(0, known.indexOf(step)));
  }, [puzzle, step]);

  const goToSlide = (next, firstPage = 0) => {
    if (next < 0 || next >= slides.length) return;
    setView(makeView(slides, next));
    setPage(firstPage);
    if (!session) saveClassStep(slides[next].step.key);
  };

  const askNext = () =>
    setView(makeView(slides, index, { questions: view.questions.slice(1) }));

  const where = {
    page,
    numPages: getNumPages(slide, session),
    hasMoves,
    playerState: isShown ? playerState : null,
    question: question && {
      isKnown: answer.isRight || answer.isShown,
      isLast: view.questions.length === 1,
    },
  };

  const goOn = () =>
    ({
      page: () => setPage(page + 1),
      answer: answer.showAnswer,
      question: askNext,
      move: threeAppActions.stepForward,
      step: () => goToSlide(index + 1),
      wait: () => {},
    })[findNext(where)]();

  // Back at the end of the step before, like in any presentation.
  const goBack = () =>
    ({
      page: () => setPage(page - 1),
      move: threeAppActions.stepBack,
      step: () =>
        index > 0 &&
        goToSlide(index - 1, getNumPages(slides[index - 1], session) - 1),
    })[findPrevious(where)]();

  // All the moves in one go, or what comes next if there are none.
  const playAll = () => {
    if (isTask) return countdown.toggle();
    if (!hasMoves || !isShown) return goOn();
    if (playerState.isPlaying) return threeAppActions.pause();
    setPage(getNumPages(slide, session) - 1);
    threeAppActions.play();
  };

  const withKeys =
    (action) =>
    (...args) => {
      setHasUsedKeys(true);
      action(...args);
    };
  useCoachKeys({
    goOn: withKeys(goOn),
    goBack: withKeys(goBack),
    nextStep: withKeys(() => goToSlide(index + 1)),
    previousStep: withKeys(() => goToSlide(index - 1)),
    playAll: withKeys(playAll),
    fullscreen: toggleFullscreen,
  });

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
    });

  const isAsking = Boolean(question) && page === where.numPages - 1;

  // The words of the page. The last one can be about the moves that come next.
  const note =
    step.moves &&
    page === text.text.length &&
    text.notes[isShown ? getGroupIndex(step.moves, playerState) : 0];
  const words = note || text.text[Math.min(page, text.text.length - 1)];

  // A long text starts at its top again.
  const wordsRef = useRef(null);
  useEffect(() => {
    wordsRef.current.scrollTop = 0;
  }, [words]);

  return (
    <>
      <TopBar
        onBack={onBack}
        actions={
          isYourTurn &&
          canFocus(step) && (
            <HintButton
              isOn={isHintOn}
              disabled={isDone}
              onlyMoves={step.isMemory}
              nextMove={hint?.nextMove}
              onChange={(isOn) => setLitView(isOn ? view : null)}
              onShowMove={showNextMove}
            />
          )
        }
      >
        {session ? (
          <Typography variant="h6" component="p" noWrap>
            {coach.sessions[session.id].title}
          </Typography>
        ) : (
          <LessonPicker
            levels={PUZZLE_LEVELS[puzzle]}
            lessonId={lesson.id}
            doneSteps={[]}
            onSelect={(id) =>
              goToSlide(steps.findIndex((other) => other.lesson.id === id))
            }
          />
        )}
      </TopBar>
      <PracticeTurnMode
        key={lesson.id}
        cubeSize={getCubeSize(lesson)}
        startMode={findStartMode(lesson)}
        canChoose={false}
      />
      {!question && (
        <CaseFigure
          playerState={playerState}
          view={view}
          viewKey={`${step.key} ${currentCase.setup}`}
          stageId={step.goal}
          isOnlyRead={!hasMoves && !isYourTurn}
        />
      )}
      <StyledCoachPanel>
        <StyledCoachWords
          ref={wordsRef}
          aria-live="polite"
          data-is-long={words.length > LONG_TEXT}
        >
          <h1>{text.title}</h1>
          {playerState.solutionParts.length > 0 && (
            <SolutionGuide playerState={playerState} />
          )}
          {playerState.solutionParts.length === 0 && !isAsking && (
            <StyledLessonText data-coach-words>
              <LessonParagraphs texts={[words]} />
            </StyledLessonText>
          )}
          {isAsking && (
            <QuestionBox
              question={question}
              answer={answer}
              numLeft={view.questions.length}
              onNext={askNext}
              onStartAgain={() => goToSlide(index)}
            />
          )}
          {isDone && <p role="status">{ui.wellDone}</p>}
          {isTask && <Countdown countdown={countdown} />}
        </StyledCoachWords>
        {(hasMoves || isYourTurn) && !lesson.hidesLetters && (
          <StyledCoachMoves>
            {isYourTurn && step.isMemory ? (
              <MemoryRow
                solution={currentCase.solution}
                playerState={playerState}
                isDone={isDone}
                isInTitle={step.cases.length === 1}
              />
            ) : (
              <MoveList
                playerState={playerState}
                groups={step.moves ?? [currentCase.solution]}
                names={names}
                isOneRow={isYourTurn}
              />
            )}
          </StyledCoachMoves>
        )}
        {!hasUsedKeys && <StyledTip>{ui.coach.tip}</StyledTip>}
        <StyledCoachButtons onMouseDown={keepFocusAway}>
          <Button
            disabled={index === 0 && findPrevious(where) === "step"}
            onClick={goBack}
          >
            {ui.back}
          </Button>
          {hasMoves && (
            <PlayerControls
              playerState={playerState}
              animationSpeed={settings.animationSpeed}
              onUse={() => setPage(where.numPages - 1)}
            />
          )}
          {isYourTurn && (
            <>
              <Button
                onClick={() =>
                  setView(
                    makeView(slides, index, { previousCase: currentCase })
                  )
                }
              >
                {ui.tryAnother}
              </Button>
              <Button disabled={isDone} onClick={showMoves}>
                {ui.showMoves}
              </Button>
            </>
          )}
          <Button
            variant="contained"
            disabled={index === slides.length - 1 && findNext(where) === "step"}
            onClick={goOn}
          >
            {ui.next}
          </Button>
        </StyledCoachButtons>
        {session ? (
          <StyledPart>
            {coach.part(inRound + 1, session.rounds.length)}
          </StyledPart>
        ) : (
          <StepButtons
            steps={steps}
            step={step}
            doneSteps={[]}
            aloneSteps={[]}
            onSelect={goToSlide}
          />
        )}
      </StyledCoachPanel>
    </>
  );
};

export default CoachPanel;
