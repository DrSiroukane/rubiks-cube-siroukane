import { Button, TextField, Typography } from "@mui/material";
import MoveList from "./MoveList";
import PlayerControls from "./PlayerControls";
import {
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "./Screen.styles";
import SolutionGuide from "./SolutionGuide";
import TurnButtons from "./TurnButtons";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/en";
import { getPlayerStatus } from "./playerStatus";
import { usePlayer } from "./usePlayer";

const MethodPicker = ({ value, disabled, onChange }) => (
  <TextField
    id="method"
    select
    size="small"
    label={ui.method}
    disabled={disabled}
    value={value}
    onChange={(event) => {
      onChange(event.target.value);
      // Let the keyboard turn the cube again.
      event.target.blur();
    }}
    slotProps={{ select: { native: true } }}
  >
    {Object.entries(ui.methods).map(([method, label]) => (
      <option key={method} value={method}>
        {label}
      </option>
    ))}
  </TextField>
);

const MovePlayer = () => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const isSolving = settings.scrambleEnabled;

  return (
    <StyledPanel>
      <StyledWords>
        <Typography
          variant="subtitle1"
          aria-live="polite"
          sx={{ textAlign: "center" }}
        >
          {getPlayerStatus(playerState, isSolving)}
        </Typography>
        {playerState.solutionParts.length > 0 && (
          <SolutionGuide playerState={playerState} />
        )}
      </StyledWords>
      <StyledControls>
        <MoveList playerState={playerState} />
        <TurnButtons
          disabled={isSolving}
          isOptional={playerState.hasSolution && playerState.canStepForward}
          hasFastLayers={["fast", "full"].includes(settings.solveMethod)}
          turnMode={settings.turnMode}
        />
        <StyledRow>
          <PlayerControls
            playerState={playerState}
            animationSpeed={settings.animationSpeed}
          />
          <StyledRow as="span" style={{ width: "auto" }}>
            <Button
              variant="contained"
              disabled={isSolving}
              onClick={() => threeAppActions.setScrambleEnabled(true)}
            >
              Scramble
            </Button>
            <Button
              variant="outlined"
              disabled={
                isSolving || playerState.isSolved || playerState.hasSolution
              }
              onClick={threeAppActions.solve}
            >
              Solve
            </Button>
            <MethodPicker
              value={settings.solveMethod}
              disabled={isSolving}
              onChange={threeAppActions.setSolveMethod}
            />
          </StyledRow>
        </StyledRow>
      </StyledControls>
    </StyledPanel>
  );
};

export default MovePlayer;
