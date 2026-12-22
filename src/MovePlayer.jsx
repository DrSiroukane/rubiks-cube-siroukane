import { Button, Typography } from "@mui/material";
import MoveList from "./MoveList";
import {
  StyledButtonGroup,
  StyledMovePlayer,
  StyledMovePlayerControls,
} from "./MovePlayer.styles";
import PlayerControls from "./PlayerControls";
import TurnButtons from "./TurnButtons";
import { useThreeAppActions } from "./context";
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
      <MoveList playerState={playerState} />
      <TurnButtons disabled={isSolving} />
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
      </StyledMovePlayerControls>
    </StyledMovePlayer>
  );
};

export default MovePlayer;
