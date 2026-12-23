import { ThreeSixty as OtherSideIcon } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { StyledCorner } from "./Screen.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";

// Shows the left side instead of the right one, or the other way round.
const SideButton = () => {
  const threeAppActions = useThreeAppActions();

  const click = (event) => {
    threeAppActions.lookFromOtherSide();
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <StyledCorner>
      <IconButton
        color="inherit"
        size="large"
        aria-label={ui.otherSide}
        title={ui.otherSide}
        onClick={click}
      >
        <OtherSideIcon />
      </IconButton>
    </StyledCorner>
  );
};

export default SideButton;
