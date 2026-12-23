import { useSyncExternalStore } from "react";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Typography,
} from "@mui/material";
import { lessons as lessonTexts, trainer } from "../lessons/en";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import CaseIcon from "./CaseIcon";
import { formatTime } from "./stopwatch";
import {
  MAX_LEVEL,
  TRAINER_CASES,
  TRAINER_GROUPS,
  getDefaultCases,
} from "./trainerCases";
import {
  chooseCases,
  getTrainerState,
  subscribeToTrainer,
} from "./trainerResults";

const describeResult = (result) =>
  result
    ? [
        trainer.level(result.level, MAX_LEVEL),
        ...(result.best === null
          ? []
          : [trainer.best(formatTime(result.best))]),
      ].join(" · ")
    : trainer.notSolvedYet;

const CaseRow = ({ trainerCase, isChosen, result, onToggle }) => {
  const labelId = `case-${trainerCase.id}`;
  return (
    <ListItem disablePadding>
      <ListItemButton onClick={onToggle}>
        <ListItemIcon sx={{ mr: 2 }}>
          <CaseIcon trainerCase={trainerCase} />
        </ListItemIcon>
        <ListItemText
          id={labelId}
          primary={trainer.cases[trainerCase.id]}
          secondary={describeResult(result)}
        />
        <Checkbox
          edge="end"
          disableRipple
          tabIndex={-1}
          checked={isChosen}
          slotProps={{ input: { "aria-labelledby": labelId } }}
        />
      </ListItemButton>
    </ListItem>
  );
};

const GroupHeader = ({ title, isChosen, onToggle }) => (
  <ListSubheader
    disableSticky
    sx={{ display: "flex", justifyContent: "space-between" }}
  >
    {title}
    <Button
      size="small"
      aria-label={
        isChosen ? trainer.chooseNone(title) : trainer.chooseAll(title)
      }
      onClick={() => onToggle(!isChosen)}
    >
      {isChosen ? trainer.none : trainer.all}
    </Button>
  </ListSubheader>
);

const TrainerCard = ({ onStart }) => {
  const { chosenCases, results } = useSyncExternalStore(
    subscribeToTrainer,
    getTrainerState
  );
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const chosen = chosenCases ?? getDefaultCases(doneSteps);

  // Reads the saved cases again, as two quick taps can come before a render.
  const toggle = (id) => {
    const current = getTrainerState().chosenCases ?? getDefaultCases(doneSteps);
    chooseCases(
      current.includes(id)
        ? current.filter((other) => other !== id)
        : [...current, id]
    );
  };

  const toggleGroup = (cases, isChosen) => {
    const current = getTrainerState().chosenCases ?? getDefaultCases(doneSteps);
    const ids = cases.map(({ id }) => id);
    const others = current.filter((id) => !ids.includes(id));
    chooseCases(isChosen ? [...others, ...ids] : others);
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {trainer.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {trainer.intro}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          disabled={chosen.length === 0}
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {trainer.start}
        </Button>
      </CardContent>
      <Accordion
        disableGutters
        elevation={0}
        slotProps={{ transition: { unmountOnExit: true } }}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <div>
            <Typography>{trainer.chooseCases}</Typography>
            <Typography variant="body2" color="text.secondary">
              {trainer.chosen(chosen.length, TRAINER_CASES.length)}
            </Typography>
          </div>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          {TRAINER_GROUPS.map(({ lessonId, cases }) => (
            <List
              key={lessonId}
              disablePadding
              subheader={
                <GroupHeader
                  title={lessonTexts[lessonId].title}
                  isChosen={cases.every(({ id }) => chosen.includes(id))}
                  onToggle={(isChosen) => toggleGroup(cases, isChosen)}
                />
              }
            >
              {cases.map((trainerCase) => (
                <CaseRow
                  key={trainerCase.id}
                  trainerCase={trainerCase}
                  isChosen={chosen.includes(trainerCase.id)}
                  result={results[trainerCase.id]}
                  onToggle={() => toggle(trainerCase.id)}
                />
              ))}
            </List>
          ))}
        </AccordionDetails>
      </Accordion>
    </Card>
  );
};

export default TrainerCard;
