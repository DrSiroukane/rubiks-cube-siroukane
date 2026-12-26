import { useEffect } from "react";
import { Button, TextField, Typography } from "@mui/material";
import KeysHelp from "./KeysHelp";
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
import TurnKeysButton from "./TurnKeysButton";
import { useThreeAppActions } from "./context";
import { prepareHugeInBackground } from "./lessons/hugeInBackground";
import { own, timer, ui } from "./lessons/words";
import { usePieceFocus } from "./pieceFocus";
import { PYRAMID } from "./pyramid/pyramidMoves";
import { getPlayerStatus } from "./playerStatus";
import { METHODS, chooseSolveMethod } from "./solveMethods";
import { useSolvingKeys } from "./turnKeys";
import { usePlayer } from "./usePlayer";
import { useFrontLabel } from "./useFrontLabel";
import { useWakeLock } from "./useWakeLock";
import { useHasMouse } from "./wide";
import RealCubeCheck from "./own/RealCubeCheck";
import { useRealCube } from "./own/useRealCube";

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
// isReplay: it is a mix of the timer, which the user may want to do again.
const MovePlayer = ({
  isOwnCube = false,
  isReplay = false,
  onChangeColours,
}) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const isSolving = settings.scrambleEnabled;
  const { cubeSize } = settings;
  const isPyramid = cubeSize === PYRAMID;
  const { hasSolution, notations, currentIndex } = playerState;
  const keys = useSolvingKeys(hasSolution);
  const realCube = useRealCube({ isOn: isOwnCube, cubeSize, playerState });
  usePieceFocus({
    cubeSize,
    playerState,
    isPlain: realCube.isAsking,
    isSolving: true,
  });
  const hasMouse = useHasMouse();
  const isLong = cubeSize === 5 && settings.solveMethod === "computer";
  useEffect(() => {
    if (isLong) prepareHugeInBackground();
  }, [isLong]);
  useWakeLock(isOwnCube || isReplay);
  useFrontLabel(isOwnCube || isReplay || settings.solveMethod === "beginner");

  if (realCube.isAsking) {
    return (
      <RealCubeCheck
        realCube={realCube}
        playerState={playerState}
        cubeSize={cubeSize}
        onChangeColours={onChangeColours}
      />
    );
  }

  return (
    <StyledPanel>
      <StyledWords>
        <Typography
          variant="subtitle1"
          aria-live="polite"
          sx={{ textAlign: "center" }}
        >
          {getPlayerStatus(playerState, isSolving, hasMouse)}
        </Typography>
        {isSolving && isLong && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            {ui.status.solvingLong}
          </Typography>
        )}
        {isOwnCube && playerState.isSolved && (
          <Typography sx={{ textAlign: "center" }}>
            {isPyramid ? own.pyramid.finished : own.finished}
          </Typography>
        )}
        {isReplay && hasSolution && playerState.position === 0 && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            {isPyramid ? timer.pyramid.replay : timer.times.replay}
          </Typography>
        )}
        {playerState.solutionParts.length > 0 && (
          <SolutionGuide playerState={playerState} />
        )}
        {!hasSolution && <KeysHelp hasTurns isPyramid={isPyramid} />}
      </StyledWords>
      <StyledControls>
        <MoveList playerState={playerState} isTall={!keys.isOpen} />
        <StyledRow>
          <PlayerControls
            playerState={playerState}
            animationSpeed={settings.animationSpeed}
          >
            <TurnKeysButton keys={keys} />
          </PlayerControls>
          {/* Away from the moves of the solution, to not take one for the other. */}
          {keys.isOpen && (
            <TurnButtons
              disabled={isSolving}
              cubeSize={settings.cubeSize}
              hasFastLayers={["fast", "full"].includes(settings.solveMethod)}
              isComputer={settings.solveMethod === "computer"}
              turnMode={settings.turnMode}
              nextMove={hasSolution ? notations[currentIndex] : undefined}
            />
          )}
          <StyledRow as="span" style={{ width: "auto", rowGap: "0.75rem" }}>
            {isOwnCube && (
              <Button onClick={onChangeColours}>{own.changeColours}</Button>
            )}
            {!isOwnCube && !isReplay && (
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
                onChange={(method) => {
                  realCube.keepConfirmed();
                  chooseSolveMethod(cubeSize, method);
                  threeAppActions.setSolveMethod(method);
                }}
              />
            )}
          </StyledRow>
        </StyledRow>
      </StyledControls>
    </StyledPanel>
  );
};

export default MovePlayer;
