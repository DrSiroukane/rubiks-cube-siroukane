import { useState, useSyncExternalStore } from "react";
import {
  ChevronRight as ChevronRightIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import {
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { timer } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import BringForm from "./BringForm";
import CubeNet from "./CubeNet";
import TimerSheet from "./TimerSheet";
import { readTime, readTurns } from "./readTurns";
import {
  chooseInspection,
  getHasInspection,
  subscribeToTimer,
} from "./timerSolves";
import { formatResult } from "./timerStats";

const SubmitButton = (props) => (
  <Button
    fullWidth
    type="submit"
    size="large"
    variant="contained"
    sx={{ minHeight: 48 }}
    {...props}
  />
);

const describeWrong = (part, cubeSize) =>
  cubeSize === PYRAMID
    ? timer.pyramid.wrongMove(part)
    : timer.extras.mix.wrong(part, cubeSize > 3);

const MixForm = ({ cubeSize, onUse }) => {
  const words = timer.extras.mix;
  const [text, setText] = useState("");
  const { turns, wrong } = readTurns(text, cubeSize);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (turns) onUse(turns);
      }}
    >
      <Typography variant="body2">
        {cubeSize === PYRAMID
          ? timer.pyramid.useScramble
          : words.help(cubeSize)}
      </Typography>
      <TextField
        autoFocus
        fullWidth
        multiline
        minRows={2}
        label={words.label}
        value={text}
        error={Boolean(wrong)}
        helperText={wrong ? describeWrong(wrong, cubeSize) : " "}
        onChange={(event) => setText(event.target.value)}
        slotProps={{
          htmlInput: {
            dir: "ltr",
            autoCapitalize: "off",
            autoCorrect: "off",
            spellCheck: false,
          },
        }}
      />
      <div data-picture>
        {!wrong && <CubeNet cubeSize={cubeSize} scramble={turns} />}
      </div>
      <SubmitButton disabled={!turns}>{words.use}</SubmitButton>
    </form>
  );
};

const TimeForm = ({ hasMix, onAdd }) => {
  const words = timer.extras.time;
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [isThisMix, setIsThisMix] = useState(hasMix);
  const time = readTime(minutes, seconds);
  const isWrong = time === null && (minutes + seconds).trim() !== "";

  const renderField = (label, value, onChange, props) => (
    <TextField
      label={label}
      value={value}
      error={isWrong}
      onChange={(event) => onChange(event.target.value)}
      slotProps={{ htmlInput: { inputMode: "decimal", dir: "ltr" } }}
      {...props}
    />
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (time !== null) onAdd(time, isThisMix);
      }}
    >
      <Typography variant="body2">{words.help}</Typography>
      <div data-fields>
        {renderField(words.minutes, minutes, setMinutes)}
        {renderField(words.seconds, seconds, setSeconds, { autoFocus: true })}
      </div>
      <Typography variant="body2" role="status" color="text.secondary">
        {isWrong ? words.wrong : words.result(formatResult(time))}
      </Typography>
      {hasMix && (
        <FormControlLabel
          label={words.thisMix}
          control={
            <Checkbox
              checked={isThisMix}
              onChange={(event) => setIsThisMix(event.target.checked)}
            />
          }
        />
      )}
      <SubmitButton disabled={time === null}>{words.add}</SubmitButton>
    </form>
  );
};

const ROW = { px: 0, minHeight: 64 };

const InspectionSwitch = () => {
  const hasInspection = useSyncExternalStore(
    subscribeToTimer,
    getHasInspection
  );
  const { title, details } = timer.inspection;
  return (
    <ListItemButton component="label" sx={ROW}>
      <ListItemText primary={title} secondary={details} />
      <Switch
        edge="end"
        checked={hasInspection}
        onChange={(event) => chooseInspection(event.target.checked)}
        slotProps={{ input: { "aria-label": title } }}
      />
    </ListItemButton>
  );
};

// What is not needed for every solve. canSend: there is a solve to challenge a friend.
const Extras = ({
  cubeSize,
  hasMix,
  canSend,
  onUseMix,
  onAdd,
  onSend,
  onOpenTimes,
}) => {
  const words = timer.extras;
  const [form, setForm] = useState(null);

  if (form === "mix") return <MixForm cubeSize={cubeSize} onUse={onUseMix} />;
  if (form === "time") return <TimeForm hasMix={hasMix} onAdd={onAdd} />;

  if (form === "bring") return <BringForm onSee={onOpenTimes} />;

  const rows = [
    { id: "mix", onClick: () => setForm("mix") },
    { id: "time", onClick: () => setForm("time") },
    { id: "bring", onClick: () => setForm("bring") },
    { id: "challenge", onClick: onSend, disabled: !canSend },
  ];
  return (
    <List disablePadding>
      <InspectionSwitch />
      {rows.map(({ id, ...props }) => (
        <ListItemButton key={id} {...props} sx={ROW}>
          <ListItemText
            primary={words[id].title}
            secondary={
              props.disabled ? words.challenge.nothingYet : words[id].details
            }
          />
          {id !== "challenge" && (
            <ChevronRightIcon
              sx={{ '[dir="rtl"] &': { transform: "scaleX(-1)" } }}
            />
          )}
        </ListItemButton>
      ))}
    </List>
  );
};

const MoreSheet = ({ isOpen, onClose, ...props }) => (
  <TimerSheet label={timer.extras.title} isOpen={isOpen} onClose={onClose}>
    <header>
      <Typography variant="h6" component="h2">
        {timer.extras.title}
      </Typography>
      <IconButton aria-label={timer.times.close} onClick={onClose}>
        <CloseIcon />
      </IconButton>
    </header>
    <Extras {...props} />
  </TimerSheet>
);

export default MoreSheet;
