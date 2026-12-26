import {
  useEffect,
  useEffectEvent,
  useState,
  useSyncExternalStore,
} from "react";
import { LightbulbOutlined as HintIcon } from "@mui/icons-material";
import { Button, Snackbar, Typography } from "@mui/material";
import { StyledRow, StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { getProgress } from "../lessons/progress";
import { timer as texts } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { useWakeLock } from "../useWakeLock";
import { formatTime } from "../trainer/stopwatch";
import ChallengeNote from "./ChallengeNote";
import CubeNet from "./CubeNet";
import HintSheet from "./HintSheet";
import InspectionTime from "./InspectionTime";
import MoreSheet from "./MoreSheet";
import ResultsTable from "./ResultsTable";
import SolveButtons from "./SolveButtons";
import {
  PYRAMID_FONT,
  StyledButtons,
  StyledPad,
  StyledPicture,
  StyledScramble,
  StyledTimer,
} from "./Timer.styles";
import {
  canChallenge,
  closeChallenge,
  getChallenge,
  sendChallenge,
  subscribeToChallenge,
} from "./challenge";
import { getMix, keepMix } from "./currentMix";
import { getInspectionPenalty } from "./inspection";
import { createSolveTimer } from "./solveTimer";
import { markPracticeDay } from "../home/practiceDays";
import { makeTimerScramble } from "./timerScramble";
import {
  addSolve,
  deleteSolve,
  getHasInspection,
  getSeriesSolves,
  getTimerSize,
  getTimerSolves,
  subscribeToTimer,
} from "./timerSolves";
import {
  formatResult,
  formatSolve,
  getSolveTime,
  isNewBest,
} from "./timerStats";

const RunningTime = ({ timer }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => setTime(timer.getTime()), 50);
    return () => clearInterval(intervalId);
  }, [timer]);

  return formatTime(time);
};

// What the user did with the mix of a friend, after they got it.
const findAnswer = (challenge, solves) =>
  solves
    .filter(
      ({ scramble, date }) =>
        scramble === challenge.scramble && date >= challenge.date
    )
    .at(-1);

const TimerScreen = ({ onOpenTimes, onShowMix, onLearn, onBack }) => {
  const [timer] = useState(() => createSolveTimer());
  const phase = useSyncExternalStore(timer.subscribe, timer.getPhase);
  const isInspecting = useSyncExternalStore(
    timer.subscribe,
    timer.isInspecting
  );
  const hasInspection = useSyncExternalStore(
    subscribeToTimer,
    getHasInspection
  );
  const cubeSize = useSyncExternalStore(subscribeToTimer, getTimerSize);
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const series = useSyncExternalStore(subscribeToTimer, getSeriesSolves);
  const anyChallenge = useSyncExternalStore(subscribeToChallenge, getChallenge);
  const challenge = anyChallenge?.cubeSize === cubeSize ? anyChallenge : null;
  const answer = challenge && findAnswer(challenge, solves);
  const [scramble, setScramble] = useState(
    () => getMix(cubeSize) ?? (answer ? null : (challenge?.scramble ?? null))
  );
  // "more", "hint" or null
  const [sheet, setSheet] = useState(null);
  const isSheetOpen = sheet !== null;
  const [message, setMessage] = useState(null);
  // A function, until the next solve.
  const [undo, setUndo] = useState(null);
  const [hasSolved, setHasSolved] = useState(false);
  const isBusy = isInspecting || phase === "running" || phase === "stopped";
  const lastSolve = solves.at(-1);

  useWakeLock(true);
  useEffect(() => keepMix(cubeSize, scramble), [cubeSize, scramble]);

  useEffect(() => {
    if (scramble) return;
    let isCurrent = true;
    // Making the first one can take a second. Show the screen before that.
    const timeoutId = setTimeout(async () => {
      const newScramble = await makeTimerScramble(cubeSize);
      if (isCurrent) setScramble(newScramble);
    }, 50);
    return () => {
      isCurrent = false;
      clearTimeout(timeoutId);
    };
  }, [scramble, cubeSize]);

  // more: such as for a time that was typed.
  const finish = (time, mix, more) => {
    // The next solve is no longer about it.
    if (answer) closeChallenge();
    addSolve(time, mix, more);
    markPracticeDay();
    setHasSolved(true);
    setUndo(null);
    if (mix) setScramble(null);
  };
  const onFinish = useEffectEvent(finish);

  useEffect(() => {
    // Something else needs the keys.
    if (isSheetOpen) return;
    // Says whether there was something to stop.
    const stop = () => {
      const time = timer.stop();
      if (time === null) return false;
      onFinish(time, scramble, {
        penalty: getInspectionPenalty(timer.getInspection()),
      });
      return true;
    };

    const onKeyDown = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      const isSpace = event.code === "Space";
      // Also so that the space bar does not press a button.
      if (isSpace || timer.getPhase() === "running") event.preventDefault();
      if (event.repeat || stop()) return;
      if (event.key === "Escape") timer.leaveInspection();
      if (isSpace && scramble) timer.press(hasInspection);
    };

    const onKeyUp = (event) => {
      // Any key can stop it, but only the space bar starts it.
      if (event.code !== "Space" && timer.getPhase() !== "stopped") return;
      event.preventDefault();
      timer.release();
    };

    // Buttons can lose the focus too, but that does not matter.
    const onBlur = (event) => {
      if (event.target === event.currentTarget) timer.cancel();
    };

    const listeners = {
      keydown: onKeyDown,
      keyup: onKeyUp,
      pointerdown: stop,
      pointerup: timer.release,
      pointercancel: timer.cancel,
      blur: onBlur,
    };
    const entries = Object.entries(listeners);
    entries.forEach((entry) => window.addEventListener(...entry, true));
    return () =>
      entries.forEach((entry) => window.removeEventListener(...entry, true));
  }, [timer, scramble, isSheetOpen, hasInspection]);

  const onPadPointerDown = (event) => {
    if (event.button === 0 && scramble) timer.press(hasInspection);
  };

  const getHint = () => {
    if (phase !== "idle") return texts.hints[phase];
    if (hasSolved && isNewBest(solves)) return texts.newBest;
    return hasInspection ? texts.hints.inspect : texts.hints.idle;
  };

  const remove = () => {
    const takeBack = deleteSolve(lastSolve);
    setHasSolved(false);
    setUndo(() => takeBack);
  };

  const takeBack = () => {
    undo();
    setUndo(null);
    setHasSolved(true);
  };

  const send = async () => {
    const solve = answer ?? lastSolve;
    setSheet(null);
    const how = await sendChallenge(
      cubeSize,
      solve,
      texts.challenge.message(cubeSize, formatResult(getSolveTime(solve)))
    );
    if (how === "copied") setMessage(texts.challenge.copied);
  };

  const isNew = solves.length === 0 && getProgress().doneSteps.length === 0;

  return (
    <StyledScreen data-busy={isBusy}>
      <TopBar
        title={texts.titleOf(cubeSize)}
        actions={
          <Button color="inherit" onClick={() => setSheet("more")}>
            {texts.extras.open}
          </Button>
        }
        onBack={onBack}
      />
      <StyledTimer data-busy={isBusy}>
        <StyledScramble>
          {challenge && (
            <ChallengeNote
              time={challenge.time}
              solve={answer}
              onUseMix={
                scramble !== challenge.scramble &&
                (() => setScramble(challenge.scramble))
              }
              onSend={send}
              onLearn={isNew && onLearn}
              onClose={closeChallenge}
            />
          )}
          <Typography variant="body2" color="text.secondary">
            {cubeSize === PYRAMID ? texts.pyramid.howToHold : texts.howToHold}
          </Typography>
          <Typography
            aria-label={texts.scramble}
            role="group"
            dir={scramble ? "ltr" : undefined}
            sx={{
              fontSize: cubeSize > 3 ? "1rem" : "1.35rem",
              lineHeight: cubeSize > 3 ? 1.3 : 1.4,
              wordSpacing: "0.3em",
              ...(cubeSize === PYRAMID && {
                fontSize: "1.2rem",
                fontFamily: PYRAMID_FONT,
                wordSpacing: 0,
              }),
            }}
          >
            {scramble ?? texts.mixing}
          </Typography>
        </StyledScramble>
        <StyledPicture>
          {scramble && (
            <>
              <CubeNet cubeSize={cubeSize} scramble={scramble} />
              <Button startIcon={<HintIcon />} onClick={() => setSheet("hint")}>
                {texts.hint.open}
              </Button>
            </>
          )}
        </StyledPicture>
        <StyledPad
          data-phase={phase}
          data-busy={isBusy}
          data-testid="timer-pad"
          onPointerDown={onPadPointerDown}
          onContextMenu={(event) => event.preventDefault()}
        >
          <div role="timer" aria-label={texts.time} dir="ltr">
            {phase === "running" ? (
              <RunningTime timer={timer} />
            ) : isInspecting ? (
              <InspectionTime timer={timer} />
            ) : hasSolved && lastSolve ? (
              formatSolve(lastSolve)
            ) : (
              formatTime(0, 2)
            )}
          </div>
          <Typography color="text.secondary" sx={{ px: 1 }}>
            {getHint()}
            {phase === "idle" && (
              <span data-keyboard> {texts.hints.keyboard}</span>
            )}
          </Typography>
        </StyledPad>
        <ResultsTable
          solves={series}
          hasOlder={solves.length > 0}
          onOpen={onOpenTimes}
        />
        <StyledButtons>
          {isInspecting && (
            <Button data-leave onClick={timer.leaveInspection}>
              {texts.inspection.leave}
            </Button>
          )}
          <StyledRow data-spread="true">
            <Button disabled={!scramble} onClick={() => setScramble(null)}>
              {texts.newScramble}
            </Button>
            {undo && (
              <Button onClick={takeBack}>{texts.times.undoDelete}</Button>
            )}
            {!undo && lastSolve && (
              <SolveButtons
                solve={lastSolve}
                label={texts.lastSolve}
                onDelete={remove}
              />
            )}
          </StyledRow>
        </StyledButtons>
      </StyledTimer>
      <HintSheet
        isOpen={sheet === "hint" && Boolean(scramble)}
        cubeSize={cubeSize}
        scramble={scramble}
        onShowMix={() => onShowMix(cubeSize, scramble)}
        onClose={() => setSheet(null)}
      />
      <MoreSheet
        isOpen={sheet === "more"}
        cubeSize={cubeSize}
        hasMix={Boolean(scramble)}
        canSend={canChallenge(cubeSize, lastSolve)}
        onUseMix={(turns) => {
          setScramble(turns);
          setSheet(null);
        }}
        onAdd={(time, isThisMix) => {
          finish(time, isThisMix ? scramble : undefined, { isTyped: true });
          setSheet(null);
        }}
        onSend={send}
        onOpenTimes={onOpenTimes}
        onClose={() => setSheet(null)}
      />
      <Snackbar
        open={Boolean(message) && !isBusy}
        autoHideDuration={6000}
        onClose={() => setMessage(null)}
        message={message}
      />
    </StyledScreen>
  );
};

export default TimerScreen;
