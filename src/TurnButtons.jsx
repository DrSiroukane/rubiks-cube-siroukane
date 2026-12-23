import { StyledMove, StyledTurnButtons } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import { widenTurn } from "./turnModes";

const BASIC_LAYERS = "UDLRFBxyz";
const FAST_LAYERS = "UDLRFByMrf";
const BIG_LAYERS = "UDLRFBrxyz";

const getLayers = (cubeSize, hasFastLayers) => {
  if (cubeSize > 3) return BIG_LAYERS;
  return cubeSize === 3 && hasFastLayers ? FAST_LAYERS : BASIC_LAYERS;
};

const describeTurn = (notation) => {
  const [layer, suffix] = notation;
  const describe = suffix ? ui.counterClockwise : ui.clockwise;
  return describe(ui.layers[layer]);
};

const TurnButtons = ({
  disabled = false,
  isNarrow = false,
  isOptional = false,
  hasFastLayers = false,
  cubeSize = 3,
  layers: chosenLayers = getLayers(cubeSize, hasFastLayers),
  turnMode,
}) => {
  const threeAppActions = useThreeAppActions();
  // A set, as some of the fast layers are wide already.
  const layers = new Set(
    [...chosenLayers].map((layer) => widenTurn(layer, turnMode))
  );
  const notations = [...layers].flatMap((layer) => [layer, `${layer}'`]);

  return (
    <StyledTurnButtons
      role="group"
      dir="ltr"
      aria-label={ui.turnTheCube}
      data-narrow={isNarrow}
      data-optional={isOptional}
    >
      {notations.map((notation) => (
        <StyledMove
          key={notation}
          type="button"
          aria-label={ui.turn(notation)}
          title={describeTurn(notation)}
          disabled={disabled}
          onClick={() => threeAppActions.turn(notation)}
        >
          {notation}
        </StyledMove>
      ))}
    </StyledTurnButtons>
  );
};

export default TurnButtons;
