import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Stack, Typography } from "@mui/material";
import CubeSizePicker from "../CubeSizePicker";
import { lessons as lessonTexts, timer } from "../lessons/words";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import { TRAINER_SIZES } from "../trainer/trainerCases";
import { getAdvice } from "./advice";
import { TIMER_SIZES } from "./timerScramble";
import {
  chooseTimerSize,
  getSeriesSolves,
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
  const hasTrainer = TRAINER_SIZES.includes(cubeSize);
  return (
    <>
      <Typography component="h3" sx={{ mt: 2, fontWeight: 500 }}>
        {timer.advice.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {Number.isFinite(average) &&
          `${timer.advice.average(formatResult(average))} `}
        {timer.advice[step || !hasTrainer ? id : "allDone"]}
      </Typography>
      {(step || hasTrainer) && (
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

const TimerCard = ({ onStart, onOpenTimes, onTrain, onOpenStep }) => {
  const cubeSize = useSyncExternalStore(subscribeToTimer, getTimerSize);
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const series = useSyncExternalStore(subscribeToTimer, getSeriesSolves);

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
          <Stack
            direction="row"
            sx={{
              mb: 1.5,
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography>
              {timer.summary(series.length, formatResult(getBest(series)))}
            </Typography>
            <Button sx={{ minHeight: 44 }} onClick={onOpenTimes}>
              {timer.times.title}
            </Button>
          </Stack>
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
