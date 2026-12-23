import { useEffect, useState, useSyncExternalStore } from "react";
import { Button, Typography } from "@mui/material";
import { StyledRow, StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { timer as texts } from "../lessons/words";
import { useWakeLock } from "../useWakeLock";
import { formatTime } from "../trainer/stopwatch";
import CubeNet from "./CubeNet";
import ResultsTable from "./ResultsTable";
import {
  StyledButtons,
  StyledPad,
  StyledPicture,
  StyledScramble,
  StyledTimer,
} from "./Timer.styles";
import { createSolveTimer } from "./solveTimer";
import { markPracticeDay } from "../home/practiceDays";
import { makeTimerScramble } from "./timerScramble";
import {
  addSolve,
  deleteLastSolve,
  getTimerSize,
  getTimerSolves,
  subscribeToTimer,
  toggleLastPenalty,
} from "./timerSolves";
import { DNF, PLUS_TWO, formatSolve, isNewBest } from "./timerStats";

const RunningTime = ({ timer }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => setTime(timer.getTime()), 50);
    return () => clearInterval(intervalId);
  }, [timer]);

  return formatTime(time);
};

const confirmAndDelete = () => {
  if (window.confirm(texts.confirmDelete)) deleteLastSolve();
};

const TimerScreen = ({ onBack }) => {
  const [timer] = useState(() => createSolveTimer());
  const phase = useSyncExternalStore(timer.subscribe, timer.getPhase);
  const cubeSize = useSyncExternalStore(subscribeToTimer, getTimerSize);
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const [scramble, setScramble] = useState(null);
  const [hasSolved, setHasSolved] = useState(false);
  const isBusy = phase === "running" || phase === "stopped";
  const lastSolve = solves.at(-1);

  useWakeLock(true);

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

  useEffect(() => {
    // Says whether there was something to stop.
    const stop = () => {
      const time = timer.stop();
      if (time === null) return false;
      addSolve(time, scramble);
      markPracticeDay();
      setHasSolved(true);
      setScramble(null);
      return true;
    };

    const onKeyDown = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      const isSpace = event.code === "Space";
      // Also so that the space bar does not press a button.
      if (isSpace || timer.getPhase() === "running") event.preventDefault();
      if (event.repeat || stop()) return;
      if (isSpace && scramble) timer.press();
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
  }, [timer, scramble]);

  const onPadPointerDown = (event) => {
    if (event.button === 0 && scramble) timer.press();
  };

  const getHint = () => {
    if (phase !== "idle") return texts.hints[phase];
    if (hasSolved && isNewBest(solves)) return texts.newBest;
    return texts.hints.idle;
  };

  const renderPenalty = (penalty, text) => (
    <Button
      variant={lastSolve.penalty === penalty ? "contained" : "text"}
      aria-pressed={lastSolve.penalty === penalty}
      onClick={() => toggleLastPenalty(penalty)}
    >
      {text}
    </Button>
  );

  return (
    <StyledScreen data-busy={isBusy}>
      <TopBar title={texts.titleOf(cubeSize)} onBack={onBack} />
      <StyledTimer data-busy={isBusy}>
        <StyledScramble>
          <Typography variant="body2" color="text.secondary">
            {texts.howToHold}
          </Typography>
          <Typography
            aria-label={texts.scramble}
            role="group"
            dir={scramble ? "ltr" : undefined}
            sx={{
              fontSize: cubeSize > 3 ? "1rem" : "1.35rem",
              lineHeight: cubeSize > 3 ? 1.3 : 1.4,
              wordSpacing: "0.3em",
            }}
          >
            {scramble ?? texts.mixing}
          </Typography>
        </StyledScramble>
        <StyledPicture>
          {scramble && <CubeNet cubeSize={cubeSize} scramble={scramble} />}
        </StyledPicture>
        <StyledPad
          data-phase={phase}
          data-testid="timer-pad"
          onPointerDown={onPadPointerDown}
          onContextMenu={(event) => event.preventDefault()}
        >
          <div role="timer" aria-label={texts.time} dir="ltr">
            {phase === "running" ? (
              <RunningTime timer={timer} />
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
        <ResultsTable solves={solves} />
        <StyledButtons>
          <StyledRow data-spread="true">
            <Button disabled={!scramble} onClick={() => setScramble(null)}>
              {texts.newScramble}
            </Button>
            {lastSolve && (
              <div role="group" aria-label={texts.lastSolve}>
                {renderPenalty(PLUS_TWO, texts.plusTwo)}
                {renderPenalty(DNF, texts.notSolved)}
                <Button color="error" onClick={confirmAndDelete}>
                  {texts.delete}
                </Button>
              </div>
            )}
          </StyledRow>
        </StyledButtons>
      </StyledTimer>
    </StyledScreen>
  );
};

export default TimerScreen;
