import { useEffect, useSyncExternalStore } from "react";
import { Refresh as RefreshIcon } from "@mui/icons-material";
import { Button, IconButton, Snackbar } from "@mui/material";
import { app } from "../lessons/words";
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
        // Above the tabs.
        "&.MuiSnackbar-root": {
          bottom: "calc(4.5rem + env(safe-area-inset-bottom))",
        },
      }}
    />
  );
};
