import { useState, useSyncExternalStore } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import license from "../../LICENSE.md?raw";
import Version from "../Version";
import { app, ui } from "../lessons/words";
import {
  LESSONS,
  LEVELS,
  countDoneSteps,
  getCubeSize,
  isExtra,
} from "../lessons/lessons";
import {
  clearProgress,
  getProgress,
  subscribeToProgress,
} from "../lessons/progress";
import { clearReviews } from "../trainer/reviews";
import {
  clearTrainerResults,
  getTrainerState,
  subscribeToTrainer,
} from "../trainer/trainerResults";
import { clearSolves, hasSolves, subscribeToTimer } from "../timer/timerSolves";
import BackupCard from "./BackupCard";
import InstallCard from "./InstallCard";
import OfflineCard from "./OfflineCard";
import ShowAllButton from "./ShowAllButton";
import { StyledLicense } from "./Home.styles";
import {
  clearPracticeDays,
  getPracticeDays,
  subscribeToPracticeDays,
} from "./practiceDays";

const SIZES = [3, 2, 4, 5];

const PartProgress = ({ title, lessons, doneSteps }) => {
  const numSteps = lessons.flatMap(({ steps }) => steps).length;
  const numDone = countDoneSteps(lessons, doneSteps);
  return (
    <>
      <Typography sx={{ mt: 1.5 }}>{title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
        {app.stepsDone(numDone, numSteps)}
      </Typography>
      <LinearProgress
        variant="determinate"
        value={(100 * numDone) / numSteps}
        aria-label={title}
      />
    </>
  );
};

const confirmAndClearProgress = () => {
  if (!window.confirm(ui.confirmClear)) return;
  clearProgress();
  clearPracticeDays();
  clearTrainerResults();
  clearReviews();
  clearSolves();
};

const MeTab = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const { results } = useSyncExternalStore(subscribeToTrainer, getTrainerState);
  const isTimed = useSyncExternalStore(subscribeToTimer, hasSolves);
  const { count } = useSyncExternalStore(
    subscribeToPracticeDays,
    getPracticeDays
  );
  const isEmpty =
    count === 0 &&
    doneSteps.length === 0 &&
    Object.keys(results).length === 0 &&
    !isTimed;

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h6" component="h2">
            {app.yourProgress}
          </Typography>
          {isOpen
            ? LEVELS.map((level) => (
                <PartProgress
                  key={level}
                  title={ui.levels[level]}
                  lessons={LESSONS.filter((lesson) => lesson.level === level)}
                  doneSteps={doneSteps}
                />
              ))
            : SIZES.map((size) => (
                <PartProgress
                  key={size}
                  title={app.puzzle(size)}
                  // The same as on the Learn tab.
                  lessons={LESSONS.filter(
                    (lesson) => getCubeSize(lesson) === size && !isExtra(lesson)
                  )}
                  doneSteps={doneSteps}
                />
              ))}
          <Box sx={{ mt: 1 }}>
            <ShowAllButton
              label={app.showAllLevels}
              isOpen={isOpen}
              onToggle={() => setIsOpen(!isOpen)}
            />
          </Box>
          <Button
            color="error"
            sx={{ mt: 1, minHeight: 44 }}
            disabled={isEmpty}
            onClick={confirmAndClearProgress}
          >
            {ui.clearProgress}
          </Button>
        </CardContent>
      </Card>
      <BackupCard isEmpty={isEmpty} />
      <OfflineCard />
      <InstallCard hasProgress={!isEmpty} />
      <Card>
        <CardContent>
          <Typography variant="h6" component="h2">
            {app.about}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {app.credits}
          </Typography>
          <Version />
          <StyledLicense>
            <summary>{app.license}</summary>
            <pre>{license}</pre>
          </StyledLicense>
        </CardContent>
      </Card>
    </>
  );
};

export default MeTab;
