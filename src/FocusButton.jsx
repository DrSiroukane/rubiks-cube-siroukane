import { useState, useSyncExternalStore } from "react";
import {
  Lightbulb as OnIcon,
  LightbulbOutlined as OffIcon,
} from "@mui/icons-material";
import { IconButton, ListSubheader, Menu, MenuItem } from "@mui/material";
import CubeMessage from "./CubeMessage";
import { ui } from "./lessons/words";
import {
  LIGHTS,
  chooseLight,
  getWatching,
  subscribeToWatching,
} from "./watching";
import { writeMoves } from "./wideLetters";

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

// While the app makes the moves: the pieces, the arrows, both or nothing. The browser
// remembers what the user chose.
export const FocusButton = () => {
  const { light } = useSyncExternalStore(subscribeToWatching, getWatching);
  const [button, setButton] = useState(null);
  const isOn = light !== "off";
  const { title, lights } = ui.focus;

  const choose = (choice) => {
    chooseLight(choice);
    setButton(null);
  };

  return (
    <>
      <IconButton
        color={isOn ? "warning" : "inherit"}
        size="large"
        aria-label={title}
        aria-haspopup="menu"
        aria-expanded={Boolean(button)}
        title={title}
        onClick={(event) => setButton(event.currentTarget)}
      >
        {isOn ? <OnIcon /> : <OffIcon />}
      </IconButton>
      <Menu
        anchorEl={button}
        open={Boolean(button)}
        onClose={() => setButton(null)}
        // Let the keyboard turn the cube again.
        disableRestoreFocus
        slotProps={{ list: { "aria-label": title } }}
      >
        <ListSubheader sx={{ maxWidth: "16rem", py: 1, lineHeight: 1.4 }}>
          {title}
        </ListSubheader>
        {LIGHTS.map((choice) => (
          <MenuItem
            key={choice}
            role="menuitemradio"
            aria-checked={choice === light}
            selected={choice === light}
            sx={{ minHeight: 48 }}
            onClick={() => choose(choice)}
          >
            {lights[choice]}
          </MenuItem>
        ))}
      </Menu>
    </>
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
    move:
      nextMove &&
      (nextMove.isBack ? back : move)(writeMoves(nextMove.notation)),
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
