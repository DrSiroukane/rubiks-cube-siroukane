import {
  Keyboard as KeyboardIcon,
  KeyboardHide as KeyboardHideIcon,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { ui } from "./lessons/words";

// Opens and closes the keys that turn the cube.
const TurnKeysButton = ({ keys: { isOpen, toggle }, disabled = false }) => {
  const label = isOpen ? ui.turnKeys.hide : ui.turnKeys.show;

  const click = (event) => {
    toggle();
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <IconButton
      aria-label={label}
      title={label}
      aria-expanded={isOpen}
      disabled={disabled}
      onClick={click}
    >
      {isOpen ? <KeyboardHideIcon /> : <KeyboardIcon />}
    </IconButton>
  );
};

export default TurnKeysButton;
