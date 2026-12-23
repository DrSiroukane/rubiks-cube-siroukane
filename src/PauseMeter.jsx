import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import { isGoalReached } from "./lessons/lessons";
import { createStopwatch, formatTime } from "./trainer/stopwatch";

const NOTHING = { numMoves: 0, longest: 0 };

// Measures how long the user stops between two moves. Thinking before the first
// move is free, and nothing counts after the goal.
const PauseMeter = ({ view, goal }) => {
  const threeAppActions = useThreeAppActions();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const stopwatch = createStopwatch();
    let numMoves = 0;
    let lastTurnTime = 0;
    let longest = 0;
    let isDone = false;

    const onPlayerChanged = (state) => {
      if (isDone || state.shownCase !== view) return;
      if (state.total !== numMoves) {
        const time = stopwatch.getTime();
        if (numMoves > 0) longest = Math.max(longest, time - lastTurnTime);
        numMoves = state.total;
        lastTurnTime = time;
        setResult({ view, numMoves, longest });
      }
      isDone =
        state.total > 0 &&
        state.direction === 0 &&
        isGoalReached(goal, state.cube);
    };

    const onVisibilityChanged = () =>
      document.hidden ? stopwatch.pause() : stopwatch.resume();

    threeAppActions.addPlayerChangedListener(onPlayerChanged);
    document.addEventListener("visibilitychange", onVisibilityChanged);
    return () => {
      threeAppActions.removePlayerChangedListener(onPlayerChanged);
      document.removeEventListener("visibilitychange", onVisibilityChanged);
    };
  }, [threeAppActions, view, goal]);

  const { numMoves, longest } = result?.view === view ? result : NOTHING;
  return (
    <Typography variant="body2" data-pauses>
      {ui.pauses(numMoves, formatTime(longest))}
    </Typography>
  );
};

export default PauseMeter;
