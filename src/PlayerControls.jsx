import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
  SkipNext as SkipNextIcon,
  SkipPrevious as SkipPreviousIcon,
} from "@mui/icons-material";
import { Button, IconButton } from "@mui/material";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import { SPEEDS, saveWatchingSpeed } from "./watching";

const getSpeedIndex = (animationSpeed) =>
  SPEEDS.findLastIndex(({ value }) => value >= animationSpeed);

// Goes from slow to fast, and then starts again.
const SpeedButton = ({ animationSpeed, onChange }) => {
  const index = getSpeedIndex(animationSpeed);
  const label = ui.speeds[(SPEEDS[index] ?? SPEEDS[0]).id];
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
      <div dir="ltr">
        <IconButton
          aria-label={ui.restart}
          disabled={!canStepBack}
          onClick={onRestart ?? (() => threeAppActions.seek(0))}
        >
          <ReplayIcon />
        </IconButton>
        <IconButton
          aria-label={ui.previousMove}
          disabled={!canStepBack}
          onClick={threeAppActions.stepBack}
        >
          <SkipPreviousIcon />
        </IconButton>
        {!isYourTurn && (
          <IconButton
            aria-label={isPlaying ? ui.pause : ui.play}
            disabled={!isPlaying && !canStepForward}
            onClick={isPlaying ? threeAppActions.pause : threeAppActions.play}
          >
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>
        )}
        <IconButton
          aria-label={ui.nextMove}
          disabled={!canStepForward}
          onClick={threeAppActions.stepForward}
        >
          <SkipNextIcon />
        </IconButton>
      </div>
      {!isYourTurn && (
        <SpeedButton
          animationSpeed={animationSpeed}
          onChange={(speed) => {
            saveWatchingSpeed(speed);
            threeAppActions.setAnimationSpeed(speed);
          }}
        />
      )}
    </>
  );
};

export default PlayerControls;
