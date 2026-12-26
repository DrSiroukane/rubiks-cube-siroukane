import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
} from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import CubeMessage from "./CubeMessage";
import { StyledCorner } from "./Screen.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/words";
import {
  getNextTurnMode,
  getTurnMode,
  getTurnModes,
  saveTurnMode,
  subscribeToTurnMode,
} from "./turnModes";

// Sets what a swipe turns, and says why when a swipe turns nothing.
const SetTurnMode = ({ mode, hint, message, onClose }) => {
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

// Beside the cube, where the thumb is that swipes.
const TurnModeButton = ({ cubeSize, mode, hints, onChoose }) => {
  const [message, setMessage] = useState(null);
  const names = cubeSize > 3 ? ui.bigTurnModes : ui.turnModes;
  const label = ui.turnMode(names[mode]);

  const chooseNext = (event) => {
    const next = getNextTurnMode(mode, getTurnModes(cubeSize));
    onChoose(next);
    setMessage(names[next]);
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <>
      <StyledCorner data-at="start">
        <IconButton
          color="inherit"
          size="large"
          aria-label={label}
          title={label}
          onClick={chooseNext}
        >
          {ICONS[mode]}
        </IconButton>
      </StyledCorner>
      <SetTurnMode
        mode={mode}
        hint={hints[mode]}
        message={message}
        onClose={() => setMessage(null)}
      />
    </>
  );
};

// For the free cube, where the browser remembers the choice.
export const FreeTurnMode = ({ cubeSize }) => {
  const saved = useSyncExternalStore(subscribeToTurnMode, getTurnMode);
  const modes = getTurnModes(cubeSize);
  return (
    <TurnModeButton
      cubeSize={cubeSize}
      mode={modes.includes(saved) ? saved : modes[0]}
      hints={ui.lockedHints}
      onChoose={saveTurnMode}
    />
  );
};

// For exercises, which start with what they need. Another choice lasts until the next
// lesson. startMode: what they need. canChoose: only when it is the user's turn.
export const PracticeTurnMode = ({ cubeSize, startMode, canChoose }) => {
  const [chosen, setChosen] = useState(startMode);
  // A 2x2 has no middle, and a pyramid neither.
  if (!canChoose || !(cubeSize >= 3)) {
    return <SetTurnMode mode={startMode} hint={ui.middleNotNeeded} />;
  }
  return (
    <TurnModeButton
      cubeSize={cubeSize}
      mode={chosen}
      hints={{ ...ui.lockedHints, faces: ui.middleNotNeeded }}
      onChoose={setChosen}
    />
  );
};
