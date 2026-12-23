import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { timer } from "../lessons/en";
import { getTimerSolves, subscribeToTimer } from "./timerSolves";
import { formatResult, getBest } from "./timerStats";

const TimerCard = ({ onStart }) => {
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {timer.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {timer.intro}
        </Typography>
        {solves.length > 0 && (
          <Typography sx={{ mb: 1.5 }}>
            {timer.summary(solves.length, formatResult(getBest(solves)))}
          </Typography>
        )}
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {timer.start}
        </Button>
      </CardContent>
    </Card>
  );
};

export default TimerCard;
