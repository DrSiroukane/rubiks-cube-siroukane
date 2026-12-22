import {
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import MoveList from "./MoveList";
import {
  StyledButtonGroup,
  StyledMovePlayer,
  StyledMovePlayerControls,
} from "./MovePlayer.styles";
import PlayerControls from "./PlayerControls";
import SolutionGuide from "./SolutionGuide";
import TurnButtons from "./TurnButtons";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/en";
import { getPlayerStatus } from "./playerStatus";
import { usePlayer } from "./usePlayer";

const MovePlayer = () => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const isSolving = settings.scrambleEnabled;

  return (
    <StyledMovePlayer>
      <Typography variant="subtitle1" aria-live="polite">
        {getPlayerStatus(playerState, isSolving)}
      </Typography>
      {playerState.solutionParts.length > 0 && (
        <SolutionGuide playerState={playerState} />
      )}
      <MoveList playerState={playerState} />
      <TurnButtons
        disabled={isSolving}
        hasFastLayers={settings.solveMethod === "fast"}
      />
      <StyledMovePlayerControls>
        <StyledButtonGroup>
          <Button
            variant="contained"
            size="small"
            disabled={isSolving}
            onClick={() => threeAppActions.setScrambleEnabled(true)}
          >
            Scramble
          </Button>
          <Button
            variant="outlined"
            size="small"
            disabled={
              isSolving || playerState.isSolved || playerState.hasSolution
            }
            onClick={threeAppActions.solve}
          >
            Solve
          </Button>
        </StyledButtonGroup>
        <PlayerControls
          playerState={playerState}
          animationSpeed={settings.animationSpeed}
        />
        <ToggleButtonGroup
          aria-label={ui.method}
          size="small"
          exclusive
          disabled={isSolving}
          value={settings.solveMethod}
          onChange={(_event, value) => {
            if (value !== null) threeAppActions.setSolveMethod(value);
          }}
        >
          {Object.entries(ui.methods).map(([method, label]) => (
            <ToggleButton key={method} value={method}>
              {label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </StyledMovePlayerControls>
    </StyledMovePlayer>
  );
};

export default MovePlayer;
