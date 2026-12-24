import { useEffect, useState, useSyncExternalStore } from "react";
import { Alert, Button, Snackbar, Stack } from "@mui/material";
import { downloadBackup } from "./home/backup";
import {
  hasUnsaved,
  saveAgain,
  subscribeToUnsaved,
} from "./lessons/savedState";
import { app } from "./lessons/words";

// Tells once, on any screen, that the browser could not save something. Nothing is lost
// until the page is closed, and a file keeps it for longer.
const UnsavedNotice = () => {
  const isUnsaved = useSyncExternalStore(subscribeToUnsaved, hasUnsaved);
  const [isClosed, setIsClosed] = useState(false);
  const words = app.backup;

  // The user may come back after making some space.
  useEffect(() => {
    if (!isUnsaved) return;
    const onReturn = () => !document.hidden && saveAgain();
    document.addEventListener("visibilitychange", onReturn);
    return () => {
      document.removeEventListener("visibilitychange", onReturn);
      setIsClosed(false);
    };
  }, [isUnsaved]);

  return (
    <Snackbar
      open={isUnsaved && !isClosed}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert severity="info" role="status" elevation={6}>
        {words.unsaved}
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          <Button variant="contained" onClick={downloadBackup}>
            {words.save}
          </Button>
          <Button onClick={() => setIsClosed(true)}>{words.understood}</Button>
        </Stack>
      </Alert>
    </Snackbar>
  );
};

export default UnsavedNotice;
