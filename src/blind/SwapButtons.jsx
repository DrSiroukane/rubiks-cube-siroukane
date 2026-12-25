import { Button } from "@mui/material";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import { ODD_REPAIR } from "../lessons/algorithms";
import { BLIND_WAYS } from "../lessons/blindSolver";
import { StyledSmallRows } from "./Blind.styles";
import { getBlindWords } from "./blindWords";

// Each button makes a whole algorithm, so that the learner can think about the turns
// before and after it.
const SwapButtons = ({ letterKind = "corners", disabled }) => {
  const threeAppActions = useThreeAppActions();
  const words = getBlindWords(letterKind);
  const buttons =
    letterKind === "both"
      ? [
          { text: words.swapEdges, moves: BLIND_WAYS.edges.swap },
          { text: words.repair, moves: ODD_REPAIR },
          { text: words.swapCorners, moves: BLIND_WAYS.corners.swap },
        ]
      : [{ text: words.swap, moves: BLIND_WAYS[letterKind].swap }];
  return (
    <StyledSmallRows>
      <StyledRow>
        {buttons.map(({ text, moves }) => (
          <Button
            key={text}
            size="small"
            variant="outlined"
            disabled={disabled}
            onClick={() =>
              moves.split(" ").forEach((move) => threeAppActions.turn(move))
            }
          >
            {text}
          </Button>
        ))}
      </StyledRow>
    </StyledSmallRows>
  );
};

export default SwapButtons;
