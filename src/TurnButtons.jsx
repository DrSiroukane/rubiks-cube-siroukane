import { useState } from "react";
import CubeMessage from "./CubeMessage";
import { StyledMove, StyledTurnButtons } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import { widenTurn } from "./turnModes";
import { writeMoves } from "./wideLetters";

const BASIC_LAYERS = "UDLRFBxyz";
const FAST_LAYERS = "UDLRFByMrf";
const BIG_LAYERS = "UDLRFBrxyz";
// All that the computer uses on a 4x4.
const BIG_COMPUTER_LAYERS = "UDLRFBruf";

const getLayers = (cubeSize, hasFastLayers, isComputer) => {
  if (cubeSize > 3) return isComputer ? BIG_COMPUTER_LAYERS : BIG_LAYERS;
  return cubeSize === 3 && hasFastLayers ? FAST_LAYERS : BASIC_LAYERS;
};

const describeTurn = (notation) => {
  const [layer, suffix] = notation;
  const describe = suffix ? ui.counterClockwise : ui.clockwise;
  return describe(ui.layers[layer]);
};

// nextMove: of the solution that the user follows. A half turn is its key, twice. The
// other keys only say so, as one wrong key would be the end of the solution.
const TurnButtons = ({
  disabled = false,
  isNarrow = false,
  hasFastLayers = false,
  isComputer = false,
  cubeSize = 3,
  layers: chosenLayers = getLayers(cubeSize, hasFastLayers, isComputer),
  turnMode,
  nextMove,
}) => {
  const threeAppActions = useThreeAppActions();
  // A set, as some of the fast layers are wide already.
  const layers = new Set(
    [...chosenLayers].map((layer) => widenTurn(layer, turnMode))
  );
  const [isWarning, setIsWarning] = useState(false);
  const notations = [...layers].flatMap((layer) => [layer, `${layer}'`]);

  const nextKey = nextMove?.replace("2", "");
  const hasNext = notations.includes(nextKey);

  const press = (notation) => {
    const isWrong = hasNext && notation !== nextKey;
    setIsWarning(isWrong);
    if (!isWrong) threeAppActions.turn(notation);
  };

  return (
    <>
      <StyledTurnButtons
        role="group"
        dir="ltr"
        aria-label={ui.turnTheCube}
        data-has-next={hasNext}
        data-narrow={isNarrow}
      >
        {notations.map((notation) => (
          <StyledMove
            key={notation}
            type="button"
            aria-label={ui.turn(writeMoves(notation))}
            title={describeTurn(notation)}
            data-next={notation === nextKey}
            disabled={disabled}
            onClick={() => press(notation)}
          >
            {writeMoves(notation)}
          </StyledMove>
        ))}
      </StyledTurnButtons>
      <CubeMessage
        isOpen={isWarning && hasNext}
        message={hasNext ? ui.turnKeys.wrong(writeMoves(nextMove)) : null}
        onClose={() => setIsWarning(false)}
      />
    </>
  );
};

export default TurnButtons;
