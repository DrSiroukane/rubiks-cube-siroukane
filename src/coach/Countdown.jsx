import { Button } from "@mui/material";
import { coach } from "../lessons/words";
import { StyledCountdown } from "./Coach.styles";
import { formatLeft } from "./useCountdown";

// The time that everybody has to try, big enough for the whole room.
const Countdown = ({ countdown }) => {
  const { left, isRunning, isOver, toggle, add } = countdown;
  const words = coach.clock;
  return (
    <StyledCountdown data-is-over={isOver}>
      <p role="timer" aria-label={words.label}>
        {formatLeft(left)}
      </p>
      {isOver && <p role="status">{words.over}</p>}
      <div>
        <Button
          aria-label={words.less}
          title={words.less}
          onClick={() => add(-1)}
        >
          −1
        </Button>
        <Button variant="outlined" disabled={isOver} onClick={toggle}>
          {isRunning ? words.pause : words.start}
        </Button>
        <Button
          aria-label={words.more}
          title={words.more}
          onClick={() => add(1)}
        >
          +1
        </Button>
      </div>
      <small>{coach.helpOthers}</small>
    </StyledCountdown>
  );
};

export default Countdown;
