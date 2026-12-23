import { useSyncExternalStore } from "react";
import { Card, List, ListSubheader, Typography } from "@mui/material";
import { app, lessons as lessonTexts, ui } from "../lessons/en";
import { STEPS, isPractice } from "../lessons/lessons";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import TimerCard from "../timer/TimerCard";
import TrainerCard from "../trainer/TrainerCard";
import StepRow from "./StepRow";

const EXERCISES = STEPS.filter(isPractice);

// Every exercise of the lessons, to go straight to one of them.
const PractiseTab = ({ onOpenScreen, onOpenStep }) => {
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);

  return (
    <>
      <TrainerCard onStart={() => onOpenScreen("trainer")} />
      <TimerCard onStart={() => onOpenScreen("timer")} />
      <Typography color="text.secondary">{app.practiseIntro}</Typography>
      {ui.levels.map((title, level) => (
        <Card key={title}>
          <List
            disablePadding
            subheader={<ListSubheader disableSticky>{title}</ListSubheader>}
          >
            {EXERCISES.filter(({ lesson }) => lesson.level === level).map(
              (step) => {
                const text = lessonTexts[step.lesson.id];
                return (
                  <StepRow
                    key={step.key}
                    title={text.title}
                    details={text.steps[step.id].title}
                    isDone={doneSteps.includes(step.key)}
                    onClick={() => onOpenStep(step)}
                  />
                );
              }
            )}
          </List>
        </Card>
      ))}
    </>
  );
};

export default PractiseTab;
