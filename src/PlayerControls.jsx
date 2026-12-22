import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
  SkipNext as SkipNextIcon,
  SkipPrevious as SkipPreviousIcon,
} from "@mui/icons-material";
import { Button, IconButton } from "@mui/material";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/en";

const SPEEDS = [
  { label: "Slow", value: 1200 },
  { label: "Normal", value: 400 },
  { label: "Fast", value: 150 },
];

const getSpeedIndex = (animationSpeed) =>
  SPEEDS.findLastIndex(({ value }) => value >= animationSpeed);

// Goes from slow to fast, and then starts again.
const SpeedButton = ({ animationSpeed, onChange }) => {
  const index = getSpeedIndex(animationSpeed);
  const label = SPEEDS[index]?.label ?? SPEEDS[0].label;
  return (
    <Button
      color="inherit"
      size="small"
      aria-label={ui.speed(label)}
      title={ui.speed(label)}
      sx={{ width: "4.5rem" }}
      onClick={() => onChange(SPEEDS[(index + 1) % SPEEDS.length].value)}
    >
      {label}
    </Button>
  );
};

const PlayerControls = ({
  playerState: { isPlaying, canStepBack, canStepForward },
  animationSpeed,
  onRestart,
  isYourTurn = false,
}) => {
  const threeAppActions = useThreeAppActions();

  return (
    <>
      <div>
        <IconButton
          aria-label="Restart"
          disabled={!canStepBack}
          onClick={onRestart ?? (() => threeAppActions.seek(0))}
        >
          <ReplayIcon />
        </IconButton>
        <IconButton
          aria-label="Previous move"
          disabled={!canStepBack}
          onClick={threeAppActions.stepBack}
        >
          <SkipPreviousIcon />
        </IconButton>
        {!isYourTurn && (
          <IconButton
            aria-label={isPlaying ? "Pause" : "Play"}
            disabled={!isPlaying && !canStepForward}
            onClick={isPlaying ? threeAppActions.pause : threeAppActions.play}
          >
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>
        )}
        <IconButton
          aria-label="Next move"
          disabled={!canStepForward}
          onClick={threeAppActions.stepForward}
        >
          <SkipNextIcon />
        </IconButton>
      </div>
      {!isYourTurn && (
        <SpeedButton
          animationSpeed={animationSpeed}
          onChange={threeAppActions.setAnimationSpeed}
        />
      )}
    </>
  );
};

export default PlayerControls;
