import { useEffect, useRef, useState } from "react";
import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
  SkipNext as SkipNextIcon,
  SkipPrevious as SkipPreviousIcon,
} from "@mui/icons-material";
import {
  Button,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  StyledButtonGroup,
  StyledMove,
  StyledMoveList,
  StyledMovePlayer,
  StyledMovePlayerControls,
  StyledTurnButtons,
} from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";

const SPEEDS = [
  { label: "Slow", value: 1200 },
  { label: "Normal", value: 400 },
  { label: "Fast", value: 150 },
];

const LAYERS = {
  U: "Top face",
  D: "Bottom face",
  L: "Left face",
  R: "Right face",
  F: "Front face",
  B: "Back face",
  M: "Middle layer, between left and right",
  E: "Middle layer, between top and bottom",
  S: "Middle layer, between front and back",
  x: "Whole cube, like R",
  y: "Whole cube, like U",
  z: "Whole cube, like F",
};

const BUTTON_LAYERS = [..."UDLRFBxyz"];

const LAYERS_BY_KEY = Object.fromEntries(
  Object.keys(LAYERS).map((layer) => [layer.toLowerCase(), layer])
);

const describeTurn = (notation) => {
  const [layer, suffix] = notation;
  return `${LAYERS[layer]}, ${suffix ? "counter-clockwise" : "clockwise"}`;
};

const getStatus = (
  {
    total,
    position,
    direction,
    currentIndex,
    notations,
    hasSolution,
    isSolved,
  },
  isSolving
) => {
  if (isSolving) return "Finding a solution…";
  if (total === 0) return "Scramble the cube, or turn a face";
  if (direction < 0) {
    return `Undoing move ${currentIndex + 1} of ${total}: ${notations[currentIndex]}`;
  }
  if (direction > 0) {
    return `Move ${currentIndex + 1} of ${total}: ${notations[currentIndex]}`;
  }
  if (position === total) {
    if (hasSolution) return `Solved in ${total} moves`;
    if (isSolved) return "Solved!";
    return `Your moves: ${total}`;
  }
  return `Next move ${position + 1} of ${total}: ${notations[position]}`;
};

const MovePlayer = () => {
  const threeAppActions = useThreeAppActions();
  const [settings, setSettings] = useState(threeAppActions.getSettings);
  const [playerState, setPlayerState] = useState(
    threeAppActions.getPlayerState
  );
  const currentMoveRef = useRef(null);

  const { total, isPlaying, currentIndex, canStepBack, canStepForward } =
    playerState;

  useEffect(() => {
    threeAppActions.addSettingsChangedListener(setSettings);
    threeAppActions.addPlayerChangedListener(setPlayerState);
    return () => {
      threeAppActions.removeSettingsChangedListener(setSettings);
      threeAppActions.removePlayerChangedListener(setPlayerState);
    };
  }, [threeAppActions]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const layer = LAYERS_BY_KEY[e.key.toLowerCase()];
      if (layer)
        return threeAppActions.turn(`${layer}${e.shiftKey ? "'" : ""}`);
      if (e.shiftKey) return;
      switch (e.key) {
        case "ArrowLeft":
          return threeAppActions.stepBack();
        case "ArrowRight":
          return threeAppActions.stepForward();
        case " ":
          // A focused button already reacts to the space bar.
          if (e.target.closest?.("button")) return;
          e.preventDefault();
          return threeAppActions.getPlayerState().isPlaying
            ? threeAppActions.pause()
            : threeAppActions.play();
        default:
          return;
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [threeAppActions]);

  useEffect(() => {
    currentMoveRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [currentIndex]);

  return (
    <StyledMovePlayer>
      <Typography variant="subtitle1" aria-live="polite">
        {getStatus(playerState, settings.scrambleEnabled)}
      </Typography>
      {total > 0 && (
        <StyledMoveList aria-label="Moves">
          {playerState.notations.map((notation, index) => (
            <li key={index}>
              <StyledMove
                type="button"
                ref={index === currentIndex ? currentMoveRef : null}
                aria-label={`Go to move ${index + 1}: ${notation}`}
                aria-current={index === currentIndex ? "step" : undefined}
                data-done={index < currentIndex}
                onClick={() => threeAppActions.seek(index)}
              >
                {notation}
              </StyledMove>
            </li>
          ))}
        </StyledMoveList>
      )}
      <StyledTurnButtons role="group" aria-label="Turn the cube">
        {BUTTON_LAYERS.flatMap((layer) => [layer, `${layer}'`]).map(
          (notation) => (
            <StyledMove
              key={notation}
              type="button"
              aria-label={`Turn ${notation}`}
              title={describeTurn(notation)}
              disabled={settings.scrambleEnabled}
              onClick={() => threeAppActions.turn(notation)}
            >
              {notation}
            </StyledMove>
          )
        )}
      </StyledTurnButtons>
      <StyledMovePlayerControls>
        <StyledButtonGroup>
          <Button
            variant="contained"
            size="small"
            disabled={settings.scrambleEnabled}
            onClick={() => threeAppActions.setScrambleEnabled(true)}
          >
            Scramble
          </Button>
          <Button
            variant="outlined"
            size="small"
            disabled={
              settings.scrambleEnabled ||
              playerState.isSolved ||
              playerState.hasSolution
            }
            onClick={threeAppActions.solve}
          >
            Solve
          </Button>
        </StyledButtonGroup>
        <div>
          <IconButton
            aria-label="Restart"
            disabled={!canStepBack}
            onClick={() => threeAppActions.seek(0)}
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
          value={settings.animationSpeed}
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
      </StyledMovePlayerControls>
    </StyledMovePlayer>
  );
};

export default MovePlayer;
