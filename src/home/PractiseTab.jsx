import { useState, useSyncExternalStore } from "react";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card,
  List,
  Typography,
} from "@mui/material";
import { app, lessons as lessonTexts, ui } from "../lessons/words";
import { LEVELS, STEPS, isExercise } from "../lessons/lessons";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import TimerCard from "../timer/TimerCard";
import PairCard from "../trainer/PairCard";
import TrainerCard from "../trainer/TrainerCard";
import { chooseCubeSize } from "../trainer/trainerResults";
import { WIDE, useIsDesktop } from "../wide";
import { StyledCards } from "./Home.styles";
import LevelList from "./LevelList";
import ShowAllButton from "./ShowAllButton";
import StepRow from "./StepRow";

const EXERCISES = STEPS.filter(isExercise);

const ExerciseList = ({ steps, doneSteps, onOpenStep }) => (
  <List
    disablePadding
    sx={{
      [WIDE]: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
      },
    }}
  >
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
);

const getExercises = (level) =>
  EXERCISES.filter(({ lesson }) => lesson.level === level);

const describeExercises = (steps, doneSteps) =>
  app.exercisesDone(
    steps.filter(({ key }) => doneSteps.includes(key)).length,
    steps.length
  );

const LevelExercises = ({ level, isOpen, ...props }) => {
  const { steps, doneSteps } = props;
  return (
    <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <div>
          <Typography>{ui.levels[level]}</Typography>
          <Typography variant="body2" color="text.secondary">
            {describeExercises(steps, doneSteps)}
          </Typography>
        </div>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <ExerciseList {...props} />
      </AccordionDetails>
    </Accordion>
  );
};

// The first exercise that is not solved yet, from the level of the last lesson on.
const findNextExercise = (lastLevel, doneSteps) => {
  const start = EXERCISES.findIndex(({ lesson }) => lesson.level === lastLevel);
  const index = Math.max(0, start);
  return [...EXERCISES.slice(index), ...EXERCISES.slice(0, index)].find(
    ({ key }) => !doneSteps.includes(key)
  );
};

// Before a lesson about them, nobody would know what a card with pairs is about.
const PAIR_CARDS = [
  { letterKind: "corners", screen: "pairs", lessons: "blindPair" },
  { letterKind: "m2", screen: "edgePairs", lessons: "blindEdgePair" },
];

// Every exercise of the lessons, to go straight to one of them.
const PractiseTab = ({ onOpenScreen, onOpenStep }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLevel = STEPS.find(({ key }) => key === lastStep)?.lesson.level;
  const next = findNextExercise(lastLevel, doneSteps);
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useIsDesktop();

  return (
    <>
      <StyledCards data-kind="tools">
        <TrainerCard onStart={() => onOpenScreen("trainer")} />
        {PAIR_CARDS.filter(({ lessons }) =>
          doneSteps.some((key) => key.startsWith(lessons))
        ).map(({ letterKind, screen }) => (
          <PairCard
            key={letterKind}
            letterKind={letterKind}
            onStart={() => onOpenScreen(screen)}
          />
        ))}
        <TimerCard
          onStart={() => onOpenScreen("timer")}
          onOpenTimes={() => onOpenScreen("times")}
          onTrain={(cubeSize) => {
            chooseCubeSize(cubeSize);
            onOpenScreen("trainer");
          }}
          onOpenStep={onOpenStep}
        />
      </StyledCards>
      <Typography color="text.secondary">{app.practiseIntro}</Typography>
      {/* Hidden parts would keep the exercises from staying in view. */}
      <Card sx={{ overflow: "clip" }}>
        {!isOpen && next && (
          <>
            <Typography sx={{ p: 2, pb: 0.5 }}>
              {ui.levels[next.lesson.level]}
            </Typography>
            <ExerciseList
              steps={[next]}
              doneSteps={doneSteps}
              onOpenStep={onOpenStep}
            />
          </>
        )}
        {isOpen && isDesktop && (
          <LevelList
            levels={LEVELS.map((level) => ({
              level,
              details: describeExercises(getExercises(level), doneSteps),
            }))}
            firstLevel={next?.lesson.level}
          >
            {(level) => (
              <ExerciseList
                steps={getExercises(level)}
                doneSteps={doneSteps}
                onOpenStep={onOpenStep}
              />
            )}
          </LevelList>
        )}
        {isOpen &&
          !isDesktop &&
          LEVELS.map((level) => (
            <LevelExercises
              key={level}
              level={level}
              steps={getExercises(level)}
              doneSteps={doneSteps}
              isOpen={level === next?.lesson.level}
              onOpenStep={onOpenStep}
            />
          ))}
        <ShowAllButton
          label={app.showAllExercises(EXERCISES.length)}
          isOpen={isOpen}
          onToggle={() => setIsOpen(!isOpen)}
        />
      </Card>
    </>
  );
};

export default PractiseTab;
