import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Button,
  Snackbar,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { StyledScreen } from "../Screen.styles";
import TopBar from "../TopBar";
import { timer } from "../lessons/words";
import ProgressChart from "./ProgressChart";
import ResultsTable from "./ResultsTable";
import SolveSheet from "./SolveSheet";
import {
  StyledDays,
  StyledSummary,
  StyledTile,
  StyledTimes,
} from "./Times.styles";
import { sendChallenge } from "./challenge";
import { formatDay, groupByDay } from "./timerDays";
import {
  deleteSolve,
  getSeriesSolves,
  getSolveKey,
  getTimerSize,
  getTimerSolves,
  hasSeries,
  startSeries,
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
  const all = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const series = useSyncExternalStore(subscribeToTimer, getSeriesSolves);
  const hasOlder = useSyncExternalStore(subscribeToTimer, hasSeries);
  const [isAll, setIsAll] = useState(
    () =>
      openKey !== null && !series.some((one) => getSolveKey(one) === openKey)
  );
  const solves = isAll ? all : series;
  const [chosenKey, setChosenKey] = useState(openKey);
  const [count, setCount] = useState(PORTION);
  // { text, takeBack }: what happened last, and how to undo it if that is possible.
  const [undo, setUndo] = useState(null);

  const days = useMemo(() => groupByDay(solves), [solves]);
  const chosen =
    chosenKey === null
      ? undefined
      : all.find((solve) => getSolveKey(solve) === chosenKey);

  const remove = () => {
    setUndo({ text: words.deleted, takeBack: deleteSolve(chosen) });
    setChosenKey(null);
  };

  const send = async () => {
    const how = await sendChallenge(
      cubeSize,
      chosen,
      timer.challenge.message(cubeSize, formatResult(getSolveTime(chosen)))
    );
    if (how === "copied") setUndo({ text: timer.challenge.copied });
  };

  const startNewSeries = () => {
    setUndo({ text: words.series.started, takeBack: startSeries() });
    setIsAll(false);
  };

  return (
    <StyledScreen>
      <TopBar title={words.titleOf(cubeSize)} onBack={onBack} />
      <StyledTimes>
        <div>
          <StyledSummary>
            {hasOlder && (
              <ToggleButtonGroup
                exclusive
                fullWidth
                size="small"
                color="primary"
                value={isAll}
                aria-label={words.series.choice}
                onChange={(_event, value) => value !== null && setIsAll(value)}
              >
                {[false, true].map((value) => (
                  <ToggleButton
                    key={value}
                    value={value}
                    sx={{ minHeight: 44, textTransform: "none" }}
                  >
                    {value ? words.series.all : words.series.now}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
            <ResultsTable solves={solves} />
            <ProgressChart solves={solves} />
            {series.length > 0 && !isAll && (
              <div>
                <Button sx={{ minHeight: 44 }} onClick={startNewSeries}>
                  {words.series.start}
                </Button>
                <Typography variant="body2" color="text.secondary">
                  {words.series.help}
                </Typography>
              </div>
            )}
          </StyledSummary>
          <StyledDays>
            {solves.length === 0 && (
              <Typography>
                {all.length > 0 ? words.series.empty : words.empty}
              </Typography>
            )}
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
          all.length > 1 &&
          getSolveTime(chosen) < Infinity &&
          getSolveTime(chosen) === getBest(all)
        }
        onDelete={remove}
        onShow={() => onShowMix(cubeSize, chosen.scramble, chosenKey)}
        onSend={send}
        onClose={() => setChosenKey(null)}
      />
      <Snackbar
        open={Boolean(undo)}
        autoHideDuration={8000}
        onClose={(_event, reason) => reason !== "clickaway" && setUndo(null)}
        message={undo?.text}
        action={
          undo?.takeBack && (
            <Button
              color="inherit"
              onClick={() => {
                undo.takeBack();
                setUndo(null);
              }}
            >
              {words.undo}
            </Button>
          )
        }
      />
    </StyledScreen>
  );
};

export default TimesScreen;
