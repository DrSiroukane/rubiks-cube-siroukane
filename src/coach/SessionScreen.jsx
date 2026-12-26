import { useEffect } from "react";
import {
  Description as SheetIcon,
  Slideshow as PresentIcon,
} from "@mui/icons-material";
import { Button, Card, CardContent, Typography } from "@mui/material";
import LessonText from "../LessonText";
import TopBar from "../TopBar";
import { coach, lessons as lessonTexts, sheet } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { useIsWide } from "../wide";
import { StyledSession } from "./Coach.styles";
import { saveSession } from "./coaching";
import { SESSIONS } from "./sessions";

const Round = ({ puzzle, round, words, number, total, onPresent }) => (
  <Card component="section">
    <CardContent>
      <Typography variant="body2" color="text.secondary">
        {coach.part(number, total)}
      </Typography>
      <Typography variant="h6" component="h2">
        {words.title}
      </Typography>
      <h3>{`${coach.show} · ${coach.minutes(round.showMinutes)}`}</h3>
      <ol>
        {round.show.map(({ key, id, lesson }) => (
          <li key={key}>{lessonTexts[lesson.id].steps[id].title}</li>
        ))}
      </ol>
      {onPresent && (
        <Button
          variant="contained"
          startIcon={<PresentIcon />}
          sx={{ mt: 1.5, minHeight: 48 }}
          onClick={onPresent}
        >
          {coach.showButton}
        </Button>
      )}
      <h3>{`${coach.tryIt} · ${coach.minutes(round.tryMinutes)}`}</h3>
      <p>
        <LessonText>{words.task}</LessonText>
      </p>
      <h3>{puzzle === PYRAMID ? coach.checkPyramid : coach.check}</h3>
      <ul>
        {words.checks.map((check) => (
          <li key={check}>
            <LessonText>{check}</LessonText>
          </li>
        ))}
      </ul>
      <h3>{coach.help}</h3>
      <p>
        <LessonText>{words.help}</LessonText>
      </p>
    </CardContent>
  </Card>
);

// The plan of a session. The coach reads it before, or holds it on a phone while the big
// screen shows the lesson.
const SessionScreen = ({ session, onBack, onOpenScreen, onOpenNext }) => {
  const isWide = useIsWide();
  const words = coach.sessions[session.id];
  const next = SESSIONS[SESSIONS.indexOf(session) + 1];

  useEffect(() => {
    saveSession(session.id);
    window.scrollTo?.(0, 0);
  }, [session]);

  return (
    <StyledSession>
      <TopBar title={words.title} onBack={onBack} />
      <main>
        <p>
          <strong>{coach.atTheEnd}:</strong> {words.goal}
        </p>
        {!isWide && (
          <Typography variant="body2" color="text.secondary">
            {coach.needsBigScreen}
          </Typography>
        )}
        {session.rounds.map((round, index) => (
          <Round
            key={words.rounds[index].title}
            puzzle={session.puzzle}
            round={round}
            words={words.rounds[index]}
            number={index + 1}
            total={session.rounds.length}
            onPresent={
              isWide && (() => onOpenScreen(`present-${session.id}-${index}`))
            }
          />
        ))}
        <Button
          startIcon={<SheetIcon />}
          sx={{ minHeight: 48 }}
          onClick={() => onOpenScreen(`sheet${session.puzzle}`)}
        >
          {sheet.open}
        </Button>
        {next?.puzzle === session.puzzle && (
          <Button
            variant="outlined"
            sx={{ minHeight: 48 }}
            onClick={() => onOpenNext(`session-${next.id}`)}
          >
            {`${coach.nextSession}: ${coach.sessions[next.id].title}`}
          </Button>
        )}
      </main>
    </StyledSession>
  );
};

export default SessionScreen;
