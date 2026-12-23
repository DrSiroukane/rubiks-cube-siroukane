import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import CubeSizePicker from "../CubeSizePicker";
import { lessons as lessonTexts, timer } from "../lessons/en";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import { getAdvice } from "./advice";
import { TRAINER_SIZES } from "../trainer/trainerCases";
import { TIMER_SIZES } from "./timerScramble";
import {
  chooseTimerSize,
  getTimerSize,
  getTimerSolves,
  subscribeToTimer,
} from "./timerSolves";
import { formatResult, getBest } from "./timerStats";

const Advice = ({ cubeSize, solves, onTrain, onOpenStep }) => {
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const advice = getAdvice(solves, doneSteps, cubeSize);
  if (!advice) return null;
  const { id, average, step } = advice;
  const canTrain = TRAINER_SIZES.includes(cubeSize);
  const allDone = timer.advice[canTrain ? "allDone" : "allDoneBig"];
  return (
    <>
      <Typography component="h3" sx={{ mt: 2, fontWeight: 500 }}>
        {timer.advice.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {Number.isFinite(average) &&
          `${timer.advice.average(formatResult(average))} `}
        {step ? timer.advice[id] : allDone}
      </Typography>
      {(step || canTrain) && (
        <Button
          fullWidth
          variant="outlined"
          sx={{ minHeight: 44 }}
          onClick={() => (step ? onOpenStep(step) : onTrain(cubeSize))}
        >
          {step
            ? timer.advice.next(lessonTexts[step.lesson.id].title)
            : timer.advice.train}
        </Button>
      )}
    </>
  );
};

const TimerCard = ({ onStart, onTrain, onOpenStep }) => {
  const cubeSize = useSyncExternalStore(subscribeToTimer, getTimerSize);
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
        <CubeSizePicker
          sizes={TIMER_SIZES}
          value={cubeSize}
          onChange={chooseTimerSize}
        />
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
        <Advice
          cubeSize={cubeSize}
          solves={solves}
          onTrain={onTrain}
          onOpenStep={onOpenStep}
        />
      </CardContent>
    </Card>
  );
};

export default TimerCard;
