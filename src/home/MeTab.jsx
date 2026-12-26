import { useState, useSyncExternalStore } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import CoachSwitch from "../coach/CoachSwitch";
import { getCoaching, subscribeToCoaching } from "../coach/coaching";
import license from "../../LICENSE.md?raw";
import Version from "../Version";
import { app, ui } from "../lessons/words";
import {
  LESSONS,
  LEVELS,
  PUZZLES,
  countDoneSteps,
  getPuzzle,
  isExtra,
} from "../lessons/lessons";
import {
  clearProgress,
  getProgress,
  subscribeToProgress,
} from "../lessons/progress";
import DriveCard from "../drive/DriveCard";
import { clearReviews } from "../trainer/reviews";
import { clearTrainerResults } from "../trainer/trainerResults";
import { clearSolves } from "../timer/timerSolves";
import BackupCard from "./BackupCard";
import InstallCard from "./InstallCard";
import OfflineCard from "./OfflineCard";
import ShowAllButton from "./ShowAllButton";
import { StyledCardColumn, StyledCards, StyledLicense } from "./Home.styles";
import { hasProgress, subscribeToAll } from "./backup";
import { getPuzzleName } from "./puzzleName";
import { clearPracticeDays } from "./practiceDays";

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

const MeTab = ({ onSelectTab }) => {
  const { isCoach } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const [isOpen, setIsOpen] = useState(false);
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const isEmpty = !useSyncExternalStore(subscribeToAll, hasProgress);

  return (
    <StyledCards data-kind="tools">
      {isCoach ? (
        <CoachSwitch isCoach onSwitch={onSelectTab} />
      ) : (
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
              : PUZZLES.map((puzzle) => (
                  <PartProgress
                    key={puzzle}
                    title={getPuzzleName(puzzle)}
                    // The same as on the Learn tab.
                    lessons={LESSONS.filter(
                      (lesson) =>
                        getPuzzle(lesson) === puzzle && !isExtra(lesson)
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
              // The app also remembers a step that was opened, but not done.
              disabled={isEmpty && !lastStep}
              onClick={confirmAndClearProgress}
            >
              {ui.clearProgress}
            </Button>
          </CardContent>
        </Card>
      )}
      <StyledCardColumn>
        {!isCoach && (
          <>
            <DriveCard isEmpty={isEmpty} />
            <BackupCard isEmpty={isEmpty} />
          </>
        )}
        <OfflineCard />
        <InstallCard hasProgress={!isEmpty} />
        {!isCoach && <CoachSwitch onSwitch={onSelectTab} />}
        <Card>
          <CardContent>
            <Typography variant="h6" component="h2">
              {app.about}
            </Typography>
            <Typography>{app.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {app.credits}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
              {app.trademark}
            </Typography>
            <Version />
            <StyledLicense>
              <summary>{app.license}</summary>
              <pre>{license}</pre>
            </StyledLicense>
          </CardContent>
        </Card>
      </StyledCardColumn>
    </StyledCards>
  );
};

export default MeTab;
