import { StyledMove, StyledTurnButtons } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { LAYERS } from "./layers";

const NOTATIONS = [..."UDLRFBxyz"].flatMap((layer) => [layer, `${layer}'`]);

const describeTurn = (notation) => {
  const [layer, suffix] = notation;
  return `${LAYERS[layer]}, ${suffix ? "counter-clockwise" : "clockwise"}`;
};

const TurnButtons = ({ disabled = false, isNarrow = false }) => {
  const threeAppActions = useThreeAppActions();

  return (
    <StyledTurnButtons
      role="group"
      aria-label="Turn the cube"
      data-narrow={isNarrow}
    >
      {NOTATIONS.map((notation) => (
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
