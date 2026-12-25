import { Typography } from "@mui/material";
import { StyledMemory, StyledPart, StyledTimes } from "./MovePlayer.styles";
import { getMemoryTask, recall } from "./lessons/memory";
import { ui } from "./lessons/words";
import { writeMoves } from "./wideLetters";

// The places of the moves of an algorithm, which fill in as the learner makes them.
// solution: all its moves. isInTitle: the title of the step already has its name.
const MemoryRow = ({ solution, playerState, isDone, isInTitle }) => {
  const { notations, position } = playerState;
  const { id, times, parts } = getMemoryTask(solution);
  const { numRight, isWrong } = recall(solution, notations.slice(0, position));

  const numPlaces = parts.at(-1).start + parts.at(-1).notations.length;

  const renderPlace = (notation, index) => {
    const isFilled = index < numRight;
    const isNext = index === numRight && !isDone;
    return (
      <span
        key={index}
        data-place={
          isFilled ? "filled" : isNext && isWrong ? "wrong" : isNext && "next"
        }
      >
        {isFilled ? writeMoves(notation) : isNext ? (isWrong ? "✗" : "?") : ""}
      </span>
    );
  };

  return (
    <StyledMemory>
      {/* The words take the place of the name, as there is little room. */}
      <Typography component="div" aria-live="polite">
        {isWrong && !isDone ? (
          ui.memory.wrong
        ) : isInTitle && times === 1 ? null : (
          <>
            <bdi>{ui.algorithms[id]}</bdi>
            {times > 1 && <StyledTimes>×{times}</StyledTimes>}
          </>
        )}
      </Typography>
      <div
        dir="ltr"
        role="img"
        data-is-long={numPlaces > 11}
        aria-label={ui.memory.places(numRight, numPlaces)}
      >
        {parts.map(({ start, notations: moves, colour }) => {
          const places = moves.map((move, i) => renderPlace(move, start + i));
          if (moves.length === 1) return places;
          return (
            <StyledPart key={start} data-colour={colour}>
              {places}
            </StyledPart>
          );
        })}
      </div>
    </StyledMemory>
  );
};

export default MemoryRow;
