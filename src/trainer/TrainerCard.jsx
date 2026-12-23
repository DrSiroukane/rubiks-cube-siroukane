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
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { app, lessons as lessonTexts, trainer } from "../lessons/en";
import { getProgress, subscribeToProgress } from "../lessons/progress";
import CaseIcon from "./CaseIcon";
import { formatTime } from "./stopwatch";
import { MAX_LEVEL, TRAINER_GROUPS, TRAINER_SIZES } from "./trainerCases";
import {
  chooseCases,
  chooseCubeSize,
  getChosenCases,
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
  const { cubeSize, results } = useSyncExternalStore(
    subscribeToTrainer,
    getTrainerState
  );
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const chosen = getChosenCases(doneSteps);
  const groups = TRAINER_GROUPS.filter((group) => group.cubeSize === cubeSize);

  // Reads the saved cases again, as two quick taps can come before a render.
  const toggle = (id) => {
    const current = getChosenCases(doneSteps);
    chooseCases(
      current.includes(id)
        ? current.filter((other) => other !== id)
        : [...current, id]
    );
  };

  const toggleGroup = (cases, isChosen) => {
    const current = getChosenCases(doneSteps);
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
        <ToggleButtonGroup
          exclusive
          fullWidth
          size="small"
          color="primary"
          value={cubeSize}
          aria-label={trainer.whichCube}
          sx={{ mb: 1.5 }}
          onChange={(_event, size) => size && chooseCubeSize(size)}
        >
          {TRAINER_SIZES.map((size) => (
            <ToggleButton
              key={size}
              value={size}
              sx={{ minHeight: 44, textTransform: "none" }}
            >
              {app.puzzle(size)}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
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
              {trainer.chosen(
                chosen.length,
                groups.flatMap(({ cases }) => cases).length
              )}
            </Typography>
          </div>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0 }}>
          {groups.map(({ lessonId, cases }) => (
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
