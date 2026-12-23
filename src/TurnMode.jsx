import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
} from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import CubeMessage from "./CubeMessage";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import {
  chooseNextTurnMode,
  getTurnMode,
  getTurnModes,
  subscribeToTurnMode,
} from "./turnModes";

// Sets what a swipe turns, and says why when a swipe turns nothing.
export const TurnMode = ({ mode, hint, message, onClose }) => {
  const threeAppActions = useThreeAppActions();
  const [isHintShown, setIsHintShown] = useState(false);

  useEffect(() => {
    threeAppActions.setTurnMode(mode);
  }, [threeAppActions, mode]);

  useEffect(() => {
    const showHint = () => setIsHintShown(true);
    threeAppActions.addLockedSwipeListener(showHint);
    return () => threeAppActions.removeLockedSwipeListener(showHint);
  }, [threeAppActions]);

  const close = () => {
    setIsHintShown(false);
    onClose?.();
  };

  return (
    <CubeMessage
      key={message ?? hint}
      isOpen={Boolean(message || (hint && isHintShown))}
      message={message ?? hint}
      onClose={close}
    />
  );
};

const ICONS = {
  faces: <LockIcon />,
  layers: <LockOpenIcon />,
  // As wide as an icon, so that nothing moves.
  wide: (
    <Typography component="span" sx={{ width: 24, fontWeight: 700 }}>
      Rw
    </Typography>
  ),
};

// For the free cube, where the user can choose at any moment.
export const TurnModeButton = ({ cubeSize }) => {
  const saved = useSyncExternalStore(subscribeToTurnMode, getTurnMode);
  const [message, setMessage] = useState(null);
  const modes = getTurnModes(cubeSize);
  const mode = modes.includes(saved) ? saved : modes[0];
  const names = cubeSize > 3 ? ui.bigTurnModes : ui.turnModes;
  const label = ui.turnMode(names[mode]);

  const chooseNext = (event) => {
    chooseNextTurnMode(modes);
    setMessage(names[getTurnMode()]);
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <>
      <IconButton
        color="inherit"
        size="large"
        aria-label={label}
        title={label}
        onClick={chooseNext}
      >
        {ICONS[mode]}
      </IconButton>
      <TurnMode
        mode={mode}
        hint={ui.lockedHints[mode]}
        message={message}
        onClose={() => setMessage(null)}
      />
    </>
  );
};
