import { useSyncExternalStore } from "react";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card,
  List,
  Typography,
} from "@mui/material";
import { app, lessons as lessonTexts, ui } from "../lessons/en";
import { STEPS, isPractice } from "../lessons/lessons";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import TimerCard from "../timer/TimerCard";
import TrainerCard from "../trainer/TrainerCard";
import { chooseCubeSize } from "../trainer/trainerResults";
import StepRow from "./StepRow";

const EXERCISES = STEPS.filter(isPractice);

const LevelExercises = ({ title, steps, doneSteps, isOpen, onOpenStep }) => (
  <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <div>
        <Typography>{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {app.exercisesDone(
            steps.filter(({ key }) => doneSteps.includes(key)).length,
            steps.length
          )}
        </Typography>
      </div>
    </AccordionSummary>
    <AccordionDetails sx={{ p: 0 }}>
      <List disablePadding>
        {steps.map((step) => {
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
        })}
      </List>
    </AccordionDetails>
  </Accordion>
);

// Every exercise of the lessons, to go straight to one of them.
const PractiseTab = ({ onOpenScreen, onOpenStep }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLevel = STEPS.find(({ key }) => key === lastStep)?.lesson.level;

  return (
    <>
      <TrainerCard onStart={() => onOpenScreen("trainer")} />
      <TimerCard
        onStart={() => onOpenScreen("timer")}
        onTrain={() => {
          // The timer is for the 3x3.
          chooseCubeSize(3);
          onOpenScreen("trainer");
        }}
        onOpenStep={onOpenStep}
      />
      <Typography color="text.secondary">{app.practiseIntro}</Typography>
      <Card>
        {ui.levels
          .map((title, level) => ({
            title,
            level,
            steps: EXERCISES.filter(({ lesson }) => lesson.level === level),
          }))
          .map(({ title, level, steps }) => (
            <LevelExercises
              key={title}
              title={title}
              steps={steps}
              doneSteps={doneSteps}
              isOpen={level === lastLevel}
              onOpenStep={onOpenStep}
            />
          ))}
      </Card>
    </>
  );
};

export default PractiseTab;
