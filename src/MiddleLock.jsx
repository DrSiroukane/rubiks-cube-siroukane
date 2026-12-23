import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
} from "@mui/icons-material";
import { IconButton, Snackbar } from "@mui/material";
import { LOW } from "./Screen.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./lessons/en";
import {
  isMiddleLocked,
  subscribeToMiddleLock,
  toggleMiddleLock,
} from "./middleLockState";

const HINT_TIME = 3000;

// Between the top bar and the cube, which must stay in sight.
const ABOVE_CUBE = {
  "&.MuiSnackbar-root": { top: "calc(3.5rem + env(safe-area-inset-top))" },
  [LOW]: {
    "&.MuiSnackbar-root": {
      top: "calc(0.5rem + env(safe-area-inset-top))",
      left: "calc(0.5rem + env(safe-area-inset-left))",
      transform: "none",
    },
  },
  "& .MuiSnackbarContent-root": { minWidth: 0, flexGrow: 0, py: 0, px: 1.5 },
};

// Locks the middle layers for swipes, and says so when someone tries.
export const MiddleLock = ({ isLocked, hint, message, onClose }) => {
  const threeAppActions = useThreeAppActions();
  const [isHintShown, setIsHintShown] = useState(false);

  useEffect(() => {
    threeAppActions.setMiddleLocked(isLocked);
  }, [threeAppActions, isLocked]);

  useEffect(() => {
    const showHint = () => setIsHintShown(true);
    threeAppActions.addLockedSwipeListener(showHint);
    return () => threeAppActions.removeLockedSwipeListener(showHint);
  }, [threeAppActions]);

  const close = (_event, reason) => {
    // The next swipe starts with a touch, and must not hide it at once.
    if (reason === "clickaway") return;
    setIsHintShown(false);
    onClose?.();
  };

  return (
    <Snackbar
      key={message ?? hint}
      open={Boolean(message) || (isLocked && isHintShown)}
      message={message ?? hint}
      autoHideDuration={HINT_TIME}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      sx={ABOVE_CUBE}
      // It must not get in the way of the next swipe.
      style={{ pointerEvents: "none" }}
      onClose={close}
    />
  );
};

// For the free cube, where the user can choose at any moment.
export const MiddleLockButton = () => {
  const isLocked = useSyncExternalStore(subscribeToMiddleLock, isMiddleLocked);
  const [message, setMessage] = useState(null);

  const toggle = (event) => {
    toggleMiddleLock();
    setMessage(isMiddleLocked() ? ui.middleLocked : ui.middleUnlocked);
    // Let the keyboard turn the cube again.
    event.currentTarget.blur();
  };

  return (
    <>
      <IconButton
        color="inherit"
        size="large"
        aria-label={ui.lockMiddle}
        aria-pressed={isLocked}
        title={ui.lockMiddle}
        onClick={toggle}
      >
        {isLocked ? <LockIcon /> : <LockOpenIcon />}
      </IconButton>
      <MiddleLock
        isLocked={isLocked}
        hint={ui.middleLockedHint}
        message={message}
        onClose={() => setMessage(null)}
      />
    </>
  );
};
