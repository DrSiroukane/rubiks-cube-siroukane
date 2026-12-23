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
  Typography,
} from "@mui/material";
import { app, lessons as lessonTexts, ui } from "../lessons/words";
import {
  LESSONS,
  PUZZLE_LEVELS,
  STEPS,
  countDoneSteps,
  countExercisesLeft,
  findNextLesson,
  getNextStep,
  isExtra,
  isLessonDone,
} from "../lessons/lessons";
import { getLessonName, getLevelName } from "../lessons/realNames";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import ReviewCard from "../trainer/ReviewCard";
import { StyledPuzzleHeader } from "./Home.styles";
import LessonPath from "./LessonPath";
import LastDays from "./LastDays";
import PuzzleIcon from "./PuzzleIcon";
import RealName from "./RealName";

const SIZES = [3, 2, 4, 5];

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
        <LastDays />
      </CardContent>
    </Card>
  );
};

const isSolvedAlone = ({ id, steps }) =>
  steps.some((step) => getProgress().aloneSteps.includes(`${id}/${step.id}`));

// Says what is left, as a step that is only read gets a tick by itself.
const describeLesson = (lesson, doneSteps) => {
  const numLeft = countExercisesLeft(lesson, doneSteps);
  return [
    app.stepsDone(countDoneSteps([lesson], doneSteps), lesson.steps.length),
    ...(numLeft > 0 ? [app.exercisesLeft(numLeft)] : []),
  ].join(" · ");
};

const Level = ({
  title,
  realName,
  lessons,
  nextLesson,
  doneSteps,
  isOpen,
  onOpenStep,
}) => {
  const numDone = lessons.filter((lesson) =>
    isLessonDone(lesson, doneSteps)
  ).length;
  return (
    <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <div>
          <Typography>{title}</Typography>
          <RealName>{realName}</RealName>
          <Typography variant="body2" color="text.secondary">
            {app.lessonsDone(numDone, lessons.length)}
          </Typography>
        </div>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <LessonPath
          lessons={lessons.map((lesson) => ({
            id: lesson.id,
            title: lessonTexts[lesson.id].title,
            realName: getLessonName(lesson.id),
            details: describeLesson(lesson, doneSteps),
            isDone: isLessonDone(lesson, doneSteps),
            isAlone: isSolvedAlone(lesson),
            isNext: lesson === nextLesson,
            part: countDoneSteps([lesson], doneSteps) / lesson.steps.length,
          }))}
          onSelect={(id) =>
            onOpenStep(
              getNextStep(
                lessons.find((lesson) => lesson.id === id),
                doneSteps
              )
            )
          }
        />
      </AccordionDetails>
    </Accordion>
  );
};

const PuzzleCard = ({ size, openLevel, nextLesson, doneSteps, onOpenStep }) => {
  const lessons = LESSONS.filter(({ level }) =>
    PUZZLE_LEVELS[size].includes(level)
  );
  const needed = lessons.filter((lesson) => !isExtra(lesson));
  const percentage = Math.round(
    (100 * countDoneSteps(needed, doneSteps)) /
      needed.flatMap(({ steps }) => steps).length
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
          realName={getLevelName(level)}
          lessons={lessons.filter((lesson) => lesson.level === level)}
          doneSteps={doneSteps}
          nextLesson={nextLesson}
          isOpen={level === openLevel}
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
  const lastLesson =
    STEPS.find(({ key }) => key === lastStep)?.lesson ?? STEPS[0].lesson;
  const nextLesson = findNextLesson(lastLesson, doneSteps);

  return (
    <>
      <ContinueCard lastStep={lastStep} onOpenStep={onOpenStep} />
      <ReviewCard onStart={() => onOpenScreen("review")} />
      {SIZES.map((size) => (
        <PuzzleCard
          key={size}
          size={size}
          openLevel={(nextLesson ?? lastLesson).level}
          nextLesson={nextLesson}
          doneSteps={doneSteps}
          onOpenStep={onOpenStep}
        />
      ))}
    </>
  );
};

export default LearnTab;
