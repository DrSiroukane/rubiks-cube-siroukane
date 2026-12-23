import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { lessons as lessonTexts, timer } from "../lessons/en";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import { getAdvice } from "./advice";
import { getTimerSolves, subscribeToTimer } from "./timerSolves";
import { formatResult, getBest } from "./timerStats";

const Advice = ({ solves, onTrain, onOpenStep }) => {
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const advice = getAdvice(solves, doneSteps);
  if (!advice) return null;
  const { id, average, step } = advice;
  return (
    <>
      <Typography component="h3" sx={{ mt: 2, fontWeight: 500 }}>
        {timer.advice.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {Number.isFinite(average) &&
          `${timer.advice.average(formatResult(average))} `}
        {step ? timer.advice[id] : timer.advice.allDone}
      </Typography>
      <Button
        fullWidth
        variant="outlined"
        sx={{ minHeight: 44 }}
        onClick={() => (step ? onOpenStep(step) : onTrain())}
      >
        {step
          ? timer.advice.next(lessonTexts[step.lesson.id].title)
          : timer.advice.train}
      </Button>
    </>
  );
};

const TimerCard = ({ onStart, onTrain, onOpenStep }) => {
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
        <Advice solves={solves} onTrain={onTrain} onOpenStep={onOpenStep} />
      </CardContent>
    </Card>
  );
};

export default TimerCard;
