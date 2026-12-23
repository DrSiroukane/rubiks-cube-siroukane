import { useState, useSyncExternalStore } from "react";
import {
  Lightbulb as OnIcon,
  LightbulbOutlined as OffIcon,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
import CubeMessage from "./CubeMessage";
import { ui } from "./lessons/words";
import { hasFocus, subscribeToWatching, toggleFocus } from "./watching";

// Shows what matters now.
const LightButton = ({ isOn, label, message, onToggle }) => {
  const [isMessageShown, setIsMessageShown] = useState(false);

  const toggle = (event) => {
    onToggle();
    setIsMessageShown(true);
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <>
      <IconButton
        color={isOn ? "warning" : "inherit"}
        size="large"
        aria-label={label}
        aria-pressed={isOn}
        title={label}
        onClick={toggle}
      >
        {isOn ? <OnIcon /> : <OffIcon />}
      </IconButton>
      <CubeMessage
        isOpen={isMessageShown}
        message={message}
        onClose={() => setIsMessageShown(false)}
      />
    </>
  );
};

// While the app makes the moves: the pieces and the arrows. The browser remembers this.
export const FocusButton = () => {
  const isOn = useSyncExternalStore(subscribeToWatching, hasFocus);
  return (
    <LightButton
      isOn={isOn}
      label={ui.focus.label}
      message={isOn ? ui.focus.on : ui.focus.off}
      onToggle={toggleFocus}
    />
  );
};

// While it is the user's turn. Each exercise starts without it.
export const HintButton = ({ isOn, onToggle }) => (
  <LightButton
    isOn={isOn}
    label={ui.hint.label}
    message={isOn ? ui.hint.on : ui.hint.off}
    onToggle={onToggle}
  />
);
