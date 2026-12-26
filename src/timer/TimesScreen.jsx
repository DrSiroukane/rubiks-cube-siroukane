import { useMemo, useState, useSyncExternalStore } from "react";
import { Button, Snackbar, Typography } from "@mui/material";
import { StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { timer } from "../lessons/words";
import ResultsTable from "./ResultsTable";
import SolveSheet from "./SolveSheet";
import { StyledDays, StyledTile, StyledTimes } from "./Times.styles";
import { formatDay, groupByDay } from "./timerDays";
import {
  deleteSolve,
  getSolveKey,
  getTimerSize,
  getTimerSolves,
  subscribeToTimer,
} from "./timerSolves";
import { formatResult, formatSolve, getBest, getSolveTime } from "./timerStats";

// So many at once. A list of thousands takes long to show.
const PORTION = 200;

// The first days, with as many solves as there may be.
const takeSolves = (days, count) => {
  const taken = [];
  let left = count;
  for (const day of days) {
    if (left <= 0) break;
    taken.push({ ...day, shown: day.solves.slice(0, left) });
    left -= day.solves.length;
  }
  return taken;
};

const Day = ({ day, solves, shown, best, onOpen }) => (
  <section>
    <header>
      <h2>{day === null ? timer.times.noDate : formatDay(day)}</h2>
      <Typography variant="body2" color="text.secondary" component="span">
        {timer.summary(solves.length, formatResult(best))}
      </Typography>
    </header>
    <ul>
      {shown.map((solve, index) => (
        <li key={solves.length - index}>
          <StyledTile
            type="button"
            dir="ltr"
            data-best={
              solves.length > 1 &&
              Number.isFinite(best) &&
              getSolveTime(solve) === best
            }
            onClick={() => onOpen(solve)}
          >
            {formatSolve(solve)}
          </StyledTile>
        </li>
      ))}
    </ul>
  </section>
);

// openKey: the solve to show at once, for somebody who comes back to it.
// onShowMix: opens the cube that shows how to solve this mix.
const TimesScreen = ({ openKey = null, onShowMix, onBack }) => {
  const words = timer.times;
  const cubeSize = useSyncExternalStore(subscribeToTimer, getTimerSize);
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const [chosenKey, setChosenKey] = useState(openKey);
  const [count, setCount] = useState(PORTION);
  // A function, as long as the last change can be taken back.
  const [undo, setUndo] = useState(null);

  const days = useMemo(() => groupByDay(solves), [solves]);
  const chosen =
    chosenKey === null
      ? undefined
      : solves.find((solve) => getSolveKey(solve) === chosenKey);

  const remove = () => {
    const takeBack = deleteSolve(chosen);
    setChosenKey(null);
    setUndo(() => takeBack);
  };

  return (
    <StyledScreen>
      <TopBar title={words.titleOf(cubeSize)} onBack={onBack} />
      <StyledTimes>
        <div>
          <ResultsTable solves={solves} />
          <StyledDays>
            {solves.length === 0 && <Typography>{words.empty}</Typography>}
            {takeSolves(days, count).map((day) => (
              <Day
                key={day.day}
                {...day}
                onOpen={(solve) => setChosenKey(getSolveKey(solve))}
              />
            ))}
            {solves.length > count && (
              <Button
                variant="outlined"
                sx={{ minHeight: 44 }}
                onClick={() => setCount(count + PORTION)}
              >
                {words.more}
              </Button>
            )}
          </StyledDays>
        </div>
      </StyledTimes>
      <SolveSheet
        solve={chosen}
        cubeSize={cubeSize}
        isBest={
          Boolean(chosen) &&
          solves.length > 1 &&
          getSolveTime(chosen) < Infinity &&
          getSolveTime(chosen) === getBest(solves)
        }
        onDelete={remove}
        onShow={() => onShowMix(cubeSize, chosen.scramble, chosenKey)}
        onClose={() => setChosenKey(null)}
      />
      <Snackbar
        open={Boolean(undo)}
        autoHideDuration={8000}
        onClose={(_event, reason) => reason !== "clickaway" && setUndo(null)}
        message={words.deleted}
        action={
          <Button
            onClick={() => {
              undo();
              setUndo(null);
            }}
          >
            {words.undo}
          </Button>
        }
      />
    </StyledScreen>
  );
};

export default TimesScreen;
