import { useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import {
  Description as SheetIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";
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
import { prefersLessMotion } from "../lessMotion";
import { startCoaching } from "../coach/coaching";
import {
  app,
  coach,
  lessons as lessonTexts,
  sheet,
  ui,
} from "../lessons/words";
import {
  BLIND_PUZZLES,
  LESSONS,
  PUZZLES,
  PUZZLE_LEVELS,
  STEPS,
  countDoneSteps,
  countExercisesLeft,
  findNextLesson,
  getNextStep,
  getPuzzle,
  isExtra,
  isLessonDone,
} from "../lessons/lessons";
import { getLessonName, getLevelName } from "../lessons/realNames";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import UsedBefore from "../drive/UsedBefore";
import { SHEET_PUZZLES } from "../sheet/sheets";
import ReviewCard from "../trainer/ReviewCard";
import { useIsDesktop, useIsWide } from "../wide";
import {
  StyledCardButtons,
  StyledCardColumn,
  StyledCards,
  StyledContinue,
  StyledCurrentLesson,
  StyledFirstChoices,
  StyledPartHeader,
  StyledPuzzleHeader,
  StyledPuzzles,
} from "./Home.styles";
import { hasProgress, subscribeToAll } from "./backup";
import LessonPath from "./LessonPath";
import LevelList from "./LevelList";
import LastDays from "./LastDays";
import PuzzleIcon from "./PuzzleIcon";
import { getPuzzleName } from "./puzzleName";
import RealName from "./RealName";
import ShowAllButton from "./ShowAllButton";

const FIRST_FASTER_STEP = STEPS.find(({ lesson }) => lesson.level === 2);

// For somebody who has never been here: what this is, and where to go.
const FirstCard = ({ onOpenStep, onOpenOwnCube, onTeach }) => (
  <Card>
    <StyledContinue>
      <PuzzleIcon puzzle={3} />
      <CardContent>
        <Typography variant="overline">{app.name}</Typography>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
          {app.firstVisit.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
          {app.firstVisit.text}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={() => onOpenStep(STEPS[0])}
        >
          {app.start}
        </Button>
        <StyledFirstChoices>
          <Button onClick={onOpenOwnCube}>{app.firstVisit.mixed}</Button>
          <Button onClick={() => onOpenStep(FIRST_FASTER_STEP)}>
            {app.firstVisit.known}
          </Button>
          <Button onClick={onTeach}>{coach.iTeach}</Button>
        </StyledFirstChoices>
      </CardContent>
    </StyledContinue>
  </Card>
);

const ContinueCard = ({ lastStep, onOpenStep }) => {
  const step = STEPS.find(({ key }) => key === lastStep);
  const { lesson, id, number } = step ?? STEPS[0];
  const text = lessonTexts[lesson.id];
  return (
    <Card>
      <StyledContinue>
        <PuzzleIcon puzzle={getPuzzle(lesson)} />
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
      </StyledContinue>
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

const LevelTitle = ({ level, children }) => (
  <div>
    <Typography>{ui.levels[level]}</Typography>
    <RealName>{getLevelName(level)}</RealName>
    {children}
  </div>
);

// lessons: all of the level. shown: those of them that are on the path.
const Path = ({
  lessons,
  shown = lessons,
  nextLesson,
  doneSteps,
  onOpenStep,
}) => (
  <LessonPath
    lessons={shown.map((lesson) => ({
      id: lesson.id,
      number: lessons.indexOf(lesson) + 1,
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
);

const countDoneLessons = (lessons, doneSteps) =>
  lessons.filter((lesson) => isLessonDone(lesson, doneSteps)).length;

const Level = ({ level, isOpen, ...props }) => {
  const { lessons, doneSteps } = props;
  const numDone = countDoneLessons(lessons, doneSteps);
  return (
    <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <LevelTitle level={level}>
          <Typography variant="body2" color="text.secondary">
            {app.lessonsDone(numDone, lessons.length)}
          </Typography>
        </LevelTitle>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <Path {...props} />
      </AccordionDetails>
    </Accordion>
  );
};

const NORMAL_PUZZLES = PUZZLES.filter(
  (puzzle) => !BLIND_PUZZLES.includes(puzzle)
);

// Puzzles that need what another one teaches. They are not locked, as some people know
// it already.
const LEVELS_BEFORE = {
  blind3: PUZZLE_LEVELS.blind2,
  // Up to M2.
  blind4: [15, 16, 17, 18],
  blind5: PUZZLE_LEVELS.blind4,
};

const areLevelsDone = (levels, doneSteps) =>
  LESSONS.filter(({ level }) => levels.includes(level)).every((lesson) =>
    isLessonDone(lesson, doneSteps)
  );

// Shows only the lesson to go on with, until the user wants to see all of them.
const PuzzleCard = ({
  puzzle,
  lastLesson,
  nextLesson,
  doneSteps,
  isOpen,
  onToggle,
  onOpenStep,
  onOpenSheet,
}) => {
  const cardRef = useRef(null);
  const isWide = useIsWide();
  const isDesktop = useIsDesktop();
  const levelsBefore = LEVELS_BEFORE[puzzle];
  const lessons = LESSONS.filter(({ level }) =>
    PUZZLE_LEVELS[puzzle].includes(level)
  );
  const needed = lessons.filter((lesson) => !isExtra(lesson));
  const percentage = Math.round(
    (100 * countDoneSteps(needed, doneSteps)) /
      needed.flatMap(({ steps }) => steps).length
  );
  // Of another puzzle than the last lesson, it is the first one that is not done.
  const current = lessons.includes(lastLesson)
    ? nextLesson
    : findNextLesson(lessons[0], doneSteps);
  const getPathOf = (level) => ({
    lessons: lessons.filter((lesson) => lesson.level === level),
    nextLesson,
    doneSteps,
    onOpenStep,
  });
  // On a wide screen, an open card goes to another place.
  const toggle = () => {
    flushSync(onToggle);
    if (!isWide) return;
    cardRef.current.scrollIntoView?.({
      block: isOpen ? "nearest" : "start",
      behavior: prefersLessMotion() ? "auto" : "smooth",
    });
  };
  return (
    <Card
      ref={cardRef}
      data-wide={isOpen}
      sx={{ display: "flex", flexDirection: "column", scrollMargin: "1.5rem" }}
    >
      <StyledPuzzleHeader>
        <PuzzleIcon puzzle={puzzle} />
        <div>
          <Typography
            variant="h6"
            component={BLIND_PUZZLES.includes(puzzle) ? "h3" : "h2"}
          >
            {getPuzzleName(puzzle)}
          </Typography>
          {levelsBefore && !areLevelsDone(levelsBefore, doneSteps) && (
            <Typography variant="body2" color="text.secondary">
              {app.puzzleBefore[puzzle]}
            </Typography>
          )}
          <LinearProgress
            variant="determinate"
            value={percentage}
            aria-label={getPuzzleName(puzzle)}
          />
        </div>
        <Typography>{percentage}%</Typography>
      </StyledPuzzleHeader>
      {!isOpen && current && (
        <StyledCurrentLesson>
          <LevelTitle level={current.level} />
          <Path {...getPathOf(current.level)} shown={[current]} />
        </StyledCurrentLesson>
      )}
      {isOpen && isDesktop && (
        <LevelList
          levels={PUZZLE_LEVELS[puzzle].map((level) => {
            const ofLevel = getPathOf(level).lessons;
            return {
              level,
              realName: getLevelName(level),
              details: app.lessonsDone(
                countDoneLessons(ofLevel, doneSteps),
                ofLevel.length
              ),
            };
          })}
          firstLevel={current?.level}
        >
          {(level) => <Path {...getPathOf(level)} />}
        </LevelList>
      )}
      {isOpen &&
        !isDesktop &&
        PUZZLE_LEVELS[puzzle].map((level) => (
          <Level
            key={level}
            level={level}
            isOpen={level === current?.level}
            {...getPathOf(level)}
          />
        ))}
      <StyledCardButtons>
        <ShowAllButton
          label={app.showAllLessons(lessons.length)}
          isOpen={isOpen}
          onToggle={toggle}
        />
        {SHEET_PUZZLES.includes(puzzle) && (
          <Button
            fullWidth
            startIcon={<SheetIcon />}
            sx={{ minHeight: 48 }}
            onClick={onOpenSheet}
          >
            {sheet.open}
          </Button>
        )}
      </StyledCardButtons>
    </Card>
  );
};

const LearnTab = ({ onOpenScreen, onOpenStep, onSelectTab }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLesson =
    STEPS.find(({ key }) => key === lastStep)?.lesson ?? STEPS[0].lesson;
  const nextLesson = findNextLesson(lastLesson, doneSteps);
  // Also nothing from the timer or the trainer.
  const isEmpty = !useSyncExternalStore(subscribeToAll, hasProgress);
  const isFirstVisit = isEmpty && !lastStep;

  const [openPuzzles, setOpenPuzzles] = useState([]);
  const isWide = useIsWide();
  // On a wide screen, only one card of a section is open, and it comes first.
  const toggle = (puzzle, section) =>
    setOpenPuzzles(
      openPuzzles.includes(puzzle)
        ? openPuzzles.filter((other) => other !== puzzle)
        : [
            ...openPuzzles.filter(
              (other) => !isWide || !section.includes(other)
            ),
            puzzle,
          ]
    );
  const sortCards = (section) =>
    isWide
      ? [
          ...section.filter((puzzle) => openPuzzles.includes(puzzle)),
          ...section.filter((puzzle) => !openPuzzles.includes(puzzle)),
        ]
      : section;

  const showCard = (puzzle, _, section) => (
    <PuzzleCard
      key={puzzle}
      puzzle={puzzle}
      lastLesson={lastLesson}
      nextLesson={nextLesson}
      doneSteps={doneSteps}
      isOpen={openPuzzles.includes(puzzle)}
      onToggle={() => toggle(puzzle, section)}
      onOpenStep={onOpenStep}
      onOpenSheet={() => onOpenScreen(`sheet${puzzle}`)}
    />
  );

  return (
    <>
      <StyledCards data-kind="start">
        {isFirstVisit ? (
          <FirstCard
            onOpenStep={onOpenStep}
            onOpenOwnCube={() => onOpenScreen("own")}
            onTeach={() => {
              startCoaching();
              onSelectTab("teach");
            }}
          />
        ) : (
          <ContinueCard lastStep={lastStep} onOpenStep={onOpenStep} />
        )}
        <StyledCardColumn>
          <UsedBefore />
          <ReviewCard onStart={() => onOpenScreen("review")} />
        </StyledCardColumn>
      </StyledCards>
      <StyledPuzzles>{sortCards(NORMAL_PUZZLES).map(showCard)}</StyledPuzzles>
      <StyledPartHeader>
        <Typography variant="h6" component="h2">
          {app.blindfolded}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {app.blindfoldedFor}
        </Typography>
      </StyledPartHeader>
      <StyledPuzzles>{sortCards(BLIND_PUZZLES).map(showCard)}</StyledPuzzles>
    </>
  );
};

export default LearnTab;
