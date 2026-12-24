import { own } from "../lessons/words";
import { StyledHold } from "./HoldFrame.styles";
import { getNeighbours } from "./facelets";
import { getPaint } from "./paint";

// Around one side: the colours of the centres next to it, to hold the real cube the same
// way. A 2x2 has no centres, so it has no side here.
const HoldFrame = ({ side, children }) => {
  const { top, ...others } = side ? getNeighbours(side) : {};
  return (
    <StyledHold dir="ltr">
      {children}
      {side && (
        <b data-at="top" dir="auto" style={getPaint(top)}>
          {own.onTop[top]}
        </b>
      )}
      {Object.entries(others).map(([place, colour]) => (
        <i key={place} data-at={place} style={getPaint(colour)} />
      ))}
    </StyledHold>
  );
};

export default HoldFrame;
