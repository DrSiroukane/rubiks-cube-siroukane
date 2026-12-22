import { useEffect, useRef } from "react";
import { StyledMove, StyledMoveList } from "./MovePlayer.styles";
import { useThreeAppActions } from "./context";

const MoveList = ({ playerState: { notations, currentIndex } }) => {
  const threeAppActions = useThreeAppActions();
  const currentMoveRef = useRef(null);

  useEffect(() => {
    currentMoveRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [currentIndex]);

  if (notations.length === 0) return null;

  return (
    <StyledMoveList aria-label="Moves">
      {notations.map((notation, index) => (
        <li key={index}>
          <StyledMove
            type="button"
            ref={index === currentIndex ? currentMoveRef : null}
            aria-label={`Go to move ${index + 1}: ${notation}`}
            aria-current={index === currentIndex ? "step" : undefined}
            data-done={index < currentIndex}
            onClick={() => threeAppActions.seek(index)}
          >
            {notation}
          </StyledMove>
        </li>
      ))}
    </StyledMoveList>
  );
};

export default MoveList;
