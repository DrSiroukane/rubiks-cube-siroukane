import { useState, useSyncExternalStore } from "react";
import {
  Lightbulb as OnIcon,
  LightbulbOutlined as OffIcon,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
import CubeMessage from "./CubeMessage";
import { ui } from "./lessons/words";
import { getWatching, subscribeToWatching, toggleFocus } from "./watching";

// Shows what matters now.
const LightButton = ({ isOn, disabled, label, message, onClick }) => {
  const [isMessageShown, setIsMessageShown] = useState(false);

  const click = (event) => {
    onClick();
    setIsMessageShown(true);
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <>
      <IconButton
        color={isOn ? "warning" : "inherit"}
        size="large"
        disabled={disabled}
        aria-label={label}
        aria-pressed={isOn}
        title={label}
        onClick={click}
      >
        {isOn ? <OnIcon /> : <OffIcon />}
      </IconButton>
      {message && (
        <CubeMessage
          isOpen={isMessageShown}
          message={message}
          onClose={() => setIsMessageShown(false)}
        />
      )}
    </>
  );
};

// While the app makes the moves: the pieces and the arrows, or only the pieces if the
// user chose that in the settings. The browser remembers this.
export const FocusButton = () => {
  const { hasFocus, hasArrows } = useSyncExternalStore(
    subscribeToWatching,
    getWatching
  );
  const { label, on } = hasArrows ? ui.focus : ui.focus.onlyPieces;
  return (
    <LightButton
      isOn={hasFocus}
      label={label}
      message={hasFocus ? on : ui.focus.off}
      onClick={toggleFocus}
    />
  );
};

const getHintLabel = (isOn, nextMove, onlyMoves) => {
  if (!isOn && !onlyMoves) return ui.hint.label;
  return nextMove ? ui.hint.offLabel : ui.hint.moveLabel;
};

// While it is the user's turn: first the pieces, then an arrow for the next move,
// and then nothing. Each exercise starts without it.
// onlyMoves: the arrow comes at once, as it is clear what to do but not how.
export const HintButton = ({
  isOn,
  disabled,
  nextMove,
  onlyMoves = false,
  onChange,
  onShowMove,
}) => {
  const [message, setMessage] = useState("off");
  const { on, off, move, back } = ui.hint;
  const messages = {
    on,
    off,
    // It goes away with the arrow.
    move: nextMove && (nextMove.isBack ? back : move)(nextMove.notation),
  };

  const goOn = () => {
    if ((isOn || onlyMoves) && !nextMove) {
      setMessage("move");
      onChange(true);
      onShowMove();
    } else {
      setMessage(isOn ? "off" : "on");
      onChange(!isOn);
    }
  };

  return (
    <LightButton
      isOn={isOn}
      disabled={disabled}
      label={getHintLabel(isOn, nextMove, onlyMoves)}
      message={messages[message]}
      onClick={goOn}
    />
  );
};
