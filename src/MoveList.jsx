import { useEffect, useRef } from "react";
import { StyledMove, StyledMoveList } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";
import { getGroupIndex, getGroupRange } from "./lessons/moveGroups";
import { ui } from "./lessons/words";

// Only the current part, as a beginner solution has too many moves to show.
const getShownRange = (playerState) => {
  const groups = playerState.solutionParts.map(({ moves }) => moves);
  return groups.length > 0
    ? getGroupRange(
        groups,
        getGroupIndex(groups, playerState),
        playerState.notations
      )
    : { start: 0, end: playerState.notations.length };
};

const MoveList = ({ playerState, isOneRow = false, onUse }) => {
  const { notations, currentIndex } = playerState;
  const threeAppActions = useThreeAppActions();
  const currentMoveRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    if (currentMoveRef.current) {
      currentMoveRef.current.scrollIntoView?.({
        block: "nearest",
        inline: "center",
      });
    } else if (listRef.current) {
      // After the last move, so show that one.
      listRef.current.scrollTop = listRef.current.scrollHeight;
      listRef.current.scrollLeft = listRef.current.scrollWidth;
    }
  }, [currentIndex]);

  if (notations.length === 0) return null;

  const { start, end } = getShownRange(playerState);

  return (
    <StyledMoveList
      ref={listRef}
      dir="ltr"
      aria-label={ui.moves}
      data-one-row={isOneRow}
      onClickCapture={onUse}
    >
      {notations.slice(start, end).map((notation, offset) => {
        const index = start + offset;
        return (
          <li key={index}>
            <StyledMove
              type="button"
              ref={index === currentIndex ? currentMoveRef : null}
              aria-label={ui.goToMove(index + 1, notation)}
              aria-current={index === currentIndex ? "step" : undefined}
              data-done={index < currentIndex}
              onClick={() => threeAppActions.seek(index)}
            >
              {notation}
            </StyledMove>
          </li>
        );
      })}
    </StyledMoveList>
  );
};

export default MoveList;
