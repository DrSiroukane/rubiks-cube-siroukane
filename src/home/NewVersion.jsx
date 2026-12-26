import { useEffect, useSyncExternalStore } from "react";
import { Refresh as RefreshIcon } from "@mui/icons-material";
import { Button, IconButton, Snackbar } from "@mui/material";
import { app } from "../lessons/words";
import { ABOVE_TABS } from "../wide";
import {
  isNewVersionOut,
  lookForNewVersion,
  openNewestVersion,
  subscribeToNewVersion,
} from "../offline/newVersion";

export const RefreshButton = () => (
  <IconButton
    color="inherit"
    aria-label={app.refresh}
    title={app.refresh}
    onClick={openNewestVersion}
  >
    <RefreshIcon />
  </IconButton>
);

// Only on the main pages, as loading the page again would lose the cube of a screen.
export const NewVersionNotice = () => {
  const isOut = useSyncExternalStore(subscribeToNewVersion, isNewVersionOut);

  useEffect(() => {
    const look = () => {
      if (!document.hidden) lookForNewVersion();
    };
    look();
    document.addEventListener("visibilitychange", look);
    return () => document.removeEventListener("visibilitychange", look);
  }, []);

  return (
    <Snackbar
      open={isOut}
      message={app.newVersion.text}
      action={
        <Button size="small" variant="contained" onClick={openNewestVersion}>
          {app.newVersion.open}
        </Button>
      }
      sx={{
        "&.MuiSnackbar-root": ABOVE_TABS,
      }}
    />
  );
};
