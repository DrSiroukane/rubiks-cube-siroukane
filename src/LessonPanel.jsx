import { useEffect, useState } from "react";
import { Alert, Button, TextField, Typography } from "@mui/material";
import {
  StyledLessonNavigation,
  StyledLessonPanel,
  StyledLessonText,
  StyledNote,
  StyledPlayerSection,
  StyledStages,
} from "./LessonPanel.styles";
import LessonText from "./LessonText";
import MoveList from "./MoveList";
import {
  StyledButtonGroup,
  StyledMovePlayerControls,
} from "./MovePlayer.styles";
import PlayerControls from "./PlayerControls";
import SolutionGuide from "./SolutionGuide";
import TurnButtons from "./TurnButtons";
import { useThreeAppActions } from "./context";
import { lessons as lessonTexts, ui } from "./lessons/en";
import {
  LESSONS,
  STEPS,
  isGoalReached,
  isPractice,
  makeCase,
  solveFrom,
} from "./lessons/lessons";
import { getGroupIndex } from "./lessons/moveGroups";
import { STAGES, countStages, makeStickerFilter } from "./lessons/stages";
import { usePlayer } from "./usePlayer";

const LessonPicker = ({ lessonId, onSelect }) => (
  <TextField
    id="lesson"
    select
    size="small"
    label={ui.lesson}
    value={lessonId}
    onChange={(event) => {
      onSelect(event.target.value);
      // Let the keyboard turn the cube again.
      event.target.blur();
    }}
    slotProps={{ select: { native: true } }}
  >
    {ui.levels.map((title, level) => (
      <optgroup key={title} label={title}>
        {LESSONS.filter((lesson) => lesson.level === level).map(({ id }) => (
          <option key={id} value={id}>
            {lessonTexts[id].title}
          </option>
        ))}
      </optgroup>
    ))}
  </TextField>
);

const StageList = ({ cube }) => {
  const numDone = countStages(cube);
  return (
    <StyledStages aria-label={ui.stages}>
      {STAGES.map(({ id }, index) => (
        <li key={id} data-done={index < numDone}>
          {index < numDone ? "✓" : "○"} {lessonTexts[id].title}
        </li>
      ))}
    </StyledStages>
  );
};

const LessonPanel = () => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const [{ stepIndex, currentCase, isShowingMoves }, setView] = useState(
    () => ({
      stepIndex: 0,
      currentCase: makeCase(STEPS[0]),
      isShowingMoves: false,
    })
  );

  const step = STEPS[stepIndex];
  const { lesson } = step;
  const text = lessonTexts[lesson.id].steps[step.id];
  const isYourTurn = isPractice(step) && !isShowingMoves;
  const hasMovesToWatch = Boolean(step.moves) || isShowingMoves;
  const isDone =
    isYourTurn &&
    playerState.total > 0 &&
    playerState.direction === 0 &&
    isGoalReached(step.goal, playerState.cube);

  useEffect(() => {
    threeAppActions.showCase({
      setup: currentCase.setup,
      moves: isYourTurn ? "" : currentCase.solution,
      parts: isYourTurn ? [] : currentCase.parts,
      isStickerShown: makeStickerFilter(step.shown),
      isFromBelow: step.view === "below",
    });
  }, [threeAppActions, currentCase, isYourTurn, step]);

  const goToStep = (index) =>
    setView({
      stepIndex: index,
      currentCase: makeCase(STEPS[index]),
      isShowingMoves: false,
    });

  const goToLesson = (id) =>
    goToStep(STEPS.findIndex((candidate) => candidate.lesson.id === id));

  const tryAnother = () =>
    setView({
      stepIndex,
      currentCase: makeCase(step, currentCase),
      isShowingMoves: false,
    });

  const tryMyself = () =>
    setView({ stepIndex, currentCase, isShowingMoves: false });

  // A random cube has no moves of its own, so solve it from where the user is.
  const showMoves = () =>
    setView({
      stepIndex,
      currentCase: step.mixedStage
        ? solveFrom(
            step,
            currentCase,
            playerState.notations.slice(0, playerState.position)
          )
        : currentCase,
      isShowingMoves: true,
    });

  // A copy, so that the cube is shown again even if the user turned it.
  const restart = () =>
    setView({ stepIndex, currentCase: { ...currentCase }, isShowingMoves });

  const note =
    step.moves &&
    playerState.hasSolution &&
    text.notes[getGroupIndex(step.moves, playerState)];

  return (
    <StyledLessonPanel>
      <LessonPicker lessonId={lesson.id} onSelect={goToLesson} />
      <div>
        <Typography variant="caption">
          {ui.step(step.number, lesson.steps.length)}
        </Typography>
        <Typography variant="h6" component="h1">
          {text.title}
        </Typography>
      </div>
      <StyledLessonText>
        {text.text.map((paragraph) => (
          <p key={paragraph}>
            <LessonText>{paragraph}</LessonText>
          </p>
        ))}
        {step.showCaseMoves && (
          <p>
            {ui.makeTheseMoves} <code>{currentCase.solution}</code>
          </p>
        )}
      </StyledLessonText>
      {step.showStages && <StageList cube={playerState.cube} />}
      {note && (
        <StyledNote aria-live="polite">
          <StyledLessonText>
            <LessonText>{note}</LessonText>
          </StyledLessonText>
        </StyledNote>
      )}
      {playerState.solutionParts.length > 0 && (
        <SolutionGuide playerState={playerState} />
      )}
      {(isYourTurn || hasMovesToWatch) && (
        <StyledPlayerSection>
          {isDone ? (
            <Alert severity="success" variant="filled">
              {ui.wellDone}
            </Alert>
          ) : (
            isYourTurn && <Typography>{ui.yourTurn}</Typography>
          )}
          <MoveList playerState={playerState} />
          {isYourTurn && <TurnButtons isNarrow />}
          <StyledMovePlayerControls>
            <PlayerControls
              playerState={playerState}
              animationSpeed={settings.animationSpeed}
              onRestart={restart}
            />
          </StyledMovePlayerControls>
          {isPractice(step) && (
            <StyledButtonGroup>
              <Button size="small" variant="outlined" onClick={tryAnother}>
                {ui.tryAnother}
              </Button>
              {isShowingMoves ? (
                <Button size="small" onClick={tryMyself}>
                  {ui.tryMyself}
                </Button>
              ) : (
                <Button size="small" disabled={isDone} onClick={showMoves}>
                  {step.mixedStage ? ui.showFromHere : ui.showMoves}
                </Button>
              )}
            </StyledButtonGroup>
          )}
        </StyledPlayerSection>
      )}
      <StyledLessonNavigation>
        <Button
          disabled={stepIndex === 0}
          onClick={() => goToStep(stepIndex - 1)}
        >
          {ui.back}
        </Button>
        <Button
          variant="contained"
          disabled={stepIndex === STEPS.length - 1}
          onClick={() => goToStep(stepIndex + 1)}
        >
          {ui.next}
        </Button>
      </StyledLessonNavigation>
    </StyledLessonPanel>
  );
};

export default LessonPanel;
