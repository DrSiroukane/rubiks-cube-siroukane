import { StyledMove, StyledTurnButtons } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { LAYERS, WIDE_LAYERS } from "./layers";

const BASIC_LAYERS = "UDLRFBxyz";
const FAST_LAYERS = "UDLRFByMrf";

const describeTurn = (notation) => {
  const [layer, suffix] = notation;
  return `${LAYERS[layer] ?? WIDE_LAYERS[layer]}, ${suffix ? "counter-clockwise" : "clockwise"}`;
};

const TurnButtons = ({
  disabled = false,
  isNarrow = false,
  isOptional = false,
  hasFastLayers = false,
}) => {
  const threeAppActions = useThreeAppActions();
  const notations = [...(hasFastLayers ? FAST_LAYERS : BASIC_LAYERS)].flatMap(
    (layer) => [layer, `${layer}'`]
  );

  return (
    <StyledTurnButtons
      role="group"
      aria-label="Turn the cube"
      data-narrow={isNarrow}
      data-optional={isOptional}
    >
      {notations.map((notation) => (
        <StyledMove
          key={notation}
          type="button"
          aria-label={`Turn ${notation}`}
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
