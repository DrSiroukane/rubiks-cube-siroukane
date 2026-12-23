import { useSyncExternalStore } from "react";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  LinearProgress,
  List,
  Typography,
} from "@mui/material";
import { app, lessons as lessonTexts, ui } from "../lessons/en";
import {
  LESSONS,
  PUZZLE_LEVELS,
  STEPS,
  countDoneSteps,
  countExercisesLeft,
  getNextStep,
  getPuzzleSteps,
  isLessonDone,
} from "../lessons/lessons";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import ReviewCard from "../trainer/ReviewCard";
import { StyledPuzzleHeader } from "./Home.styles";
import PuzzleIcon from "./PuzzleIcon";
import StepRow from "./StepRow";

const SIZES_WITH_LESSONS = [3, 2];
const SIZES_WITHOUT_LESSONS = [4, 5];

const ContinueCard = ({ lastStep, onOpenStep }) => {
  const step = STEPS.find(({ key }) => key === lastStep);
  const { lesson, id, number } = step ?? STEPS[0];
  const text = lessonTexts[lesson.id];
  return (
    <Card>
      <CardContent>
        <Typography variant="overline">
          {step ? app.whereYouStopped : app.startHere}
        </Typography>
        <Typography variant="h6" component="h2">
          {text.steps[id].title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {text.title} · {ui.step(number, lesson.steps.length)}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={() => onOpenStep(step ?? STEPS[0])}
        >
          {step ? app.continue : app.start}
        </Button>
      </CardContent>
    </Card>
  );
};

// Says what is left, as a step that is only read gets a tick by itself.
const describeLesson = (lesson, doneSteps) => {
  const numLeft = countExercisesLeft(lesson, doneSteps);
  return [
    app.stepsDone(countDoneSteps([lesson], doneSteps), lesson.steps.length),
    ...(numLeft > 0 ? [app.exercisesLeft(numLeft)] : []),
  ].join(" · ");
};

const Level = ({ title, lessons, doneSteps, isOpen, onOpenStep }) => {
  const numDone = lessons.filter((lesson) =>
    isLessonDone(lesson, doneSteps)
  ).length;
  return (
    <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <div>
          <Typography>{title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {app.lessonsDone(numDone, lessons.length)}
          </Typography>
        </div>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <List disablePadding>
          {lessons.map((lesson) => (
            <StepRow
              key={lesson.id}
              title={lessonTexts[lesson.id].title}
              details={describeLesson(lesson, doneSteps)}
              isDone={isLessonDone(lesson, doneSteps)}
              onClick={() => onOpenStep(getNextStep(lesson, doneSteps))}
            />
          ))}
        </List>
      </AccordionDetails>
    </Accordion>
  );
};

const PuzzleCard = ({ size, lastLevel, doneSteps, onOpenStep }) => {
  const lessons = LESSONS.filter(({ level }) =>
    PUZZLE_LEVELS[size].includes(level)
  );
  const percentage = Math.round(
    (100 * countDoneSteps(lessons, doneSteps)) / getPuzzleSteps(size).length
  );
  return (
    <Card>
      <StyledPuzzleHeader>
        <PuzzleIcon size={size} />
        <div>
          <Typography variant="h6" component="h2">
            {app.puzzle(size)}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={percentage}
            aria-label={app.puzzle(size)}
          />
        </div>
        <Typography>{percentage}%</Typography>
      </StyledPuzzleHeader>
      {PUZZLE_LEVELS[size].map((level) => (
        <Level
          key={level}
          title={ui.levels[level]}
          lessons={lessons.filter((lesson) => lesson.level === level)}
          doneSteps={doneSteps}
          isOpen={level === lastLevel}
          onOpenStep={onOpenStep}
        />
      ))}
    </Card>
  );
};

const LearnTab = ({ onOpenScreen, onOpenStep }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLevel =
    STEPS.find(({ key }) => key === lastStep)?.lesson.level ?? 0;

  return (
    <>
      <ContinueCard lastStep={lastStep} onOpenStep={onOpenStep} />
      <ReviewCard onStart={() => onOpenScreen("review")} />
      {SIZES_WITH_LESSONS.map((size) => (
        <PuzzleCard
          key={size}
          size={size}
          lastLevel={lastLevel}
          doneSteps={doneSteps}
          onOpenStep={onOpenStep}
        />
      ))}
      <Card sx={{ opacity: 0.6 }}>
        {SIZES_WITHOUT_LESSONS.map((size) => (
          <StyledPuzzleHeader key={size}>
            <PuzzleIcon size={size} />
            <Typography component="div">{app.puzzle(size)}</Typography>
            <Typography variant="body2">{app.comingSoon}</Typography>
          </StyledPuzzleHeader>
        ))}
      </Card>
    </>
  );
};

export default LearnTab;
