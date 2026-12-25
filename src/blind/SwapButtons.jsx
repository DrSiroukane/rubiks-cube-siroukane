import { Button } from "@mui/material";
import { StyledRow } from "../Screen.styles";
import { useThreeAppActions } from "../context";
import {
  BIG_CORNER_REPAIR,
  BIG_HALF_REPAIR,
  M2_REPAIR,
  ODD_REPAIR,
} from "../lessons/algorithms";
import { BLIND_WAYS } from "../lessons/blindSolver";
import { StyledSmallRows } from "./Blind.styles";
import { getBlindWords } from "./blindWords";

// Whether no kind of piece ever has an odd number of letters. Then no repair is needed.
const isAlwaysEven = (count) =>
  [count]
    .flat()
    .every((counts) => Object.values(counts ?? {}).every((n) => n % 2 === 0));

// Each button makes a whole algorithm, so that the learner can think about the turns
// before and after it. count: how many letters the cubes of this step have.
const SwapButtons = ({ letterKind = "corners", count, disabled }) => {
  const threeAppActions = useThreeAppActions();
  const words = getBlindWords(letterKind);
  const swapCorners = {
    text: words.swapCorners,
    moves: BLIND_WAYS.corners.swap,
  };
  const buttons = {
    both: [
      { text: words.swapEdges, moves: BLIND_WAYS.edges.swap },
      { text: words.repair, moves: ODD_REPAIR, isRepair: true },
      swapCorners,
    ],
    // M2 is only one key.
    bothM2: [
      { text: words.repair, moves: M2_REPAIR, isRepair: true },
      swapCorners,
    ],
    big: [
      { text: words.repairHalves, moves: BIG_HALF_REPAIR, isRepair: true },
      swapCorners,
      { text: words.repairCorners, moves: BIG_CORNER_REPAIR, isRepair: true },
    ],
    huge: [
      { text: words.repairHalves, moves: BIG_HALF_REPAIR, isRepair: true },
      { text: words.repairMiddle, moves: M2_REPAIR, isRepair: true },
      swapCorners,
      { text: words.repairCorners, moves: BIG_CORNER_REPAIR, isRepair: true },
    ],
  }[letterKind] ?? [{ text: words.swap, moves: BLIND_WAYS[letterKind].swap }];
  const shown = isAlwaysEven(count)
    ? buttons.filter(({ isRepair }) => !isRepair)
    : buttons;
  return (
    <StyledSmallRows data-buttons={shown.length}>
      <StyledRow>
        {shown.map(({ text, moves }) => (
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
