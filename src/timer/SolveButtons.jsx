import { Button } from "@mui/material";
import { timer as texts } from "../lessons/words";
import { togglePenalty } from "./timerSolves";
import { DNF, PLUS_TWO } from "./timerStats";

// To correct a solve that is already in the list.
const SolveButtons = ({ solve, label, onDelete }) => {
  const renderPenalty = (penalty, text) => (
    <Button
      variant={solve.penalty === penalty ? "contained" : "text"}
      aria-pressed={solve.penalty === penalty}
      onClick={() => togglePenalty(solve, penalty)}
    >
      {text}
    </Button>
  );

  return (
    <div role="group" aria-label={label}>
      {renderPenalty(PLUS_TWO, texts.plusTwo)}
      {renderPenalty(DNF, texts.notSolved)}
      <Button color="error" onClick={onDelete}>
        {texts.delete}
      </Button>
    </div>
  );
};

export default SolveButtons;
