import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
  SkipNext as SkipNextIcon,
  SkipPrevious as SkipPreviousIcon,
} from "@mui/icons-material";
import { IconButton, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useThreeAppActions } from "./context";

const SPEEDS = [
  { label: "Slow", value: 1200 },
  { label: "Normal", value: 400 },
  { label: "Fast", value: 150 },
];

const PlayerControls = ({
  playerState: { isPlaying, canStepBack, canStepForward },
  animationSpeed,
  onRestart,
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
        <IconButton
          aria-label={isPlaying ? "Pause" : "Play"}
          disabled={!isPlaying && !canStepForward}
          onClick={isPlaying ? threeAppActions.pause : threeAppActions.play}
        >
          {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>
        <IconButton
          aria-label="Next move"
          disabled={!canStepForward}
          onClick={threeAppActions.stepForward}
        >
          <SkipNextIcon />
        </IconButton>
      </div>
      <ToggleButtonGroup
        aria-label="Speed"
        size="small"
        exclusive
        value={animationSpeed}
        onChange={(_event, value) => {
          if (value !== null) threeAppActions.setAnimationSpeed(value);
        }}
      >
        {SPEEDS.map(({ label, value }) => (
          <ToggleButton key={value} value={value}>
            {label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </>
  );
};

export default PlayerControls;
