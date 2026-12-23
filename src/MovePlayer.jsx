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
import { own, ui } from "./lessons/words";
import { usePieceFocus } from "./pieceFocus";
import { getPlayerStatus } from "./playerStatus";
import { usePlayer } from "./usePlayer";

const METHODS = {
  2: ["beginner", "fast", "computer"],
  3: ["beginner", "fast", "full", "computer"],
  4: ["beginner", "fast"],
  5: ["beginner", "fast"],
};

const MethodPicker = ({ cubeSize, value, disabled, onChange }) => (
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
    {METHODS[cubeSize].map((method) => (
      <option key={method} value={method}>
        {ui.methods[method]}
      </option>
    ))}
  </TextField>
);

// isOwnCube: the user typed in its colours, so the app must not mix it.
const MovePlayer = ({ isOwnCube = false, onChangeColours }) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const isSolving = settings.scrambleEnabled;
  usePieceFocus({ cubeSize: settings.cubeSize, playerState });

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
        {isOwnCube && playerState.hasSolution && playerState.position === 0 && (
          <Typography sx={{ textAlign: "center" }}>
            {own.holdToSolve[settings.cubeSize === 2 ? "mini" : "normal"]}
          </Typography>
        )}
        {playerState.solutionParts.length > 0 && (
          <SolutionGuide playerState={playerState} />
        )}
      </StyledWords>
      <StyledControls>
        <MoveList playerState={playerState} />
        <TurnButtons
          disabled={isSolving}
          isOptional={playerState.hasSolution && playerState.canStepForward}
          cubeSize={settings.cubeSize}
          hasFastLayers={["fast", "full"].includes(settings.solveMethod)}
          turnMode={settings.turnMode}
        />
        <StyledRow>
          <PlayerControls
            playerState={playerState}
            animationSpeed={settings.animationSpeed}
          />
          <StyledRow as="span" style={{ width: "auto", rowGap: "0.75rem" }}>
            {isOwnCube ? (
              <Button onClick={onChangeColours}>{own.changeColours}</Button>
            ) : (
              <Button
                variant="contained"
                disabled={isSolving}
                onClick={() => threeAppActions.setScrambleEnabled(true)}
              >
                {ui.scramble}
              </Button>
            )}
            <Button
              variant="outlined"
              disabled={
                isSolving || playerState.isSolved || playerState.hasSolution
              }
              onClick={threeAppActions.solve}
            >
              {ui.solve}
            </Button>
            {METHODS[settings.cubeSize].length > 1 && (
              <MethodPicker
                cubeSize={settings.cubeSize}
                value={settings.solveMethod}
                disabled={isSolving}
                onChange={threeAppActions.setSolveMethod}
              />
            )}
          </StyledRow>
        </StyledRow>
      </StyledControls>
    </StyledPanel>
  );
};

export default MovePlayer;
