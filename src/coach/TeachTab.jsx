import { useSyncExternalStore } from "react";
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
  List,
  Typography,
} from "@mui/material";
import {
  StyledCardButtons,
  StyledCardColumn,
  StyledCards,
  StyledPuzzleHeader,
} from "../home/Home.styles";
import PuzzleIcon from "../home/PuzzleIcon";
import StepRow from "../home/StepRow";
import { getPuzzleName } from "../home/puzzleName";
import { PUZZLES } from "../lessons/lessons";
import { coach, sheet } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { WIDE, useIsWide } from "../wide";
import { StyledTips } from "./Coach.styles";
import { getCoaching, subscribeToCoaching } from "./coaching";
import { SESSIONS, countMinutes } from "./sessions";

// On a phone, everything is in one column.
const AFTER_TIPS = { order: 1, [WIDE]: { order: 0 } };

const SessionsCard = ({ puzzle, lastSession, onOpenScreen }) => (
  <Card sx={AFTER_TIPS}>
    <StyledPuzzleHeader>
      <PuzzleIcon puzzle={puzzle} />
      <Typography variant="h6" component="h2">
        {getPuzzleName(puzzle)}
      </Typography>
    </StyledPuzzleHeader>
    <List disablePadding>
      {SESSIONS.filter((session) => session.puzzle === puzzle).map(
        (session, index) => (
          <StepRow
            key={session.id}
            title={`${index + 1}. ${coach.sessions[session.id].title}`}
            details={[
              coach.minutes(countMinutes(session)),
              ...(session.id === lastSession ? [coach.wasHere] : []),
            ].join(" · ")}
            onClick={() => onOpenScreen(`session-${session.id}`)}
          />
        )
      )}
    </List>
    <StyledCardButtons>
      <Button
        fullWidth
        startIcon={<SheetIcon />}
        sx={{ minHeight: 48 }}
        onClick={() => onOpenScreen(`sheet${puzzle}`)}
      >
        {sheet.open}
      </Button>
    </StyledCardButtons>
  </Card>
);

// The first page of a coach: what to do with a class, and nothing about own progress.
const TeachTab = ({ onOpenScreen }) => {
  const { session } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const isWide = useIsWide();
  const { before, more } = coach;

  const showSessions = (puzzle) => (
    <SessionsCard
      puzzle={puzzle}
      lastSession={session}
      onOpenScreen={onOpenScreen}
    />
  );

  return (
    <>
      <Typography color="text.secondary">{coach.intro}</Typography>
      <StyledCards data-kind="tools">
        {showSessions(3)}
        <StyledCardColumn>
          <StyledTips>
            <Accordion
              defaultExpanded={!session}
              disableGutters
              sx={{ borderRadius: 1 }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6" component="h2">
                  {before.title}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <ul>
                  {before.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </AccordionDetails>
            </Accordion>
          </StyledTips>
          {showSessions(2)}
          {showSessions(PYRAMID)}
          <Card sx={AFTER_TIPS}>
            <CardContent sx={{ pb: 0 }}>
              <Typography variant="h6" component="h2">
                {more.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isWide ? more.text : coach.needsBigScreen}
              </Typography>
            </CardContent>
            {isWide &&
              PUZZLES.map((puzzle) => (
                <Button
                  key={puzzle}
                  sx={{ minHeight: 44, mx: 1 }}
                  onClick={() => onOpenScreen(`coach${puzzle}`)}
                >
                  {getPuzzleName(puzzle)}
                </Button>
              ))}
            <StyledCardButtons>
              <Button
                fullWidth
                sx={{ minHeight: 48 }}
                onClick={() => onOpenScreen("timer")}
              >
                {more.timer}
              </Button>
            </StyledCardButtons>
          </Card>
        </StyledCardColumn>
      </StyledCards>
    </>
  );
};

export default TeachTab;
