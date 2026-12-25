import { useEffect, useState, useSyncExternalStore } from "react";
import { Alert, Button, Snackbar, Stack } from "@mui/material";
import { app } from "../lessons/words";
import {
  answerOffer,
  closeWelcome,
  getDriveState,
  getNotice,
  postpone,
  subscribeToNotice,
} from "./driveBackup";
import { isNewVersionOut, subscribeToNewVersion } from "../offline/newVersion";
import DriveDialog from "./DriveDialog";
import { prepareGoogle } from "./google";
import { useBackUp } from "./useBackUp";

const TIME_TO_READ = 5000;

const Due = ({ isWorking, message, start }) => {
  const words = app.drive;

  useEffect(() => {
    prepareGoogle().catch(() => {});
  }, []);

  return (
    <>
      {message?.text ?? words.due[getDriveState().every]}
      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
        <Button variant="contained" disabled={isWorking} onClick={start}>
          {isWorking ? words.working : words.now}
        </Button>
        <Button onClick={postpone}>{words.later}</Button>
      </Stack>
    </>
  );
};

// On the main pages only: nobody wants to hear about a backup in the middle of a solve.
const DriveNotice = () => {
  const notice = useSyncExternalStore(subscribeToNotice, getNotice);
  const backUp = useBackUp();
  const [isOpen, setIsOpen] = useState(false);
  const [readMessage, setReadMessage] = useState(null);
  const words = app.drive;

  // One message at a time.
  const isOut = useSyncExternalStore(subscribeToNewVersion, isNewVersionOut);

  const { message } = backUp;
  const isSaved =
    notice === null &&
    message?.severity === "success" &&
    message !== readMessage;

  return (
    <>
      <Snackbar
        open={!isOut && ((notice !== null && !isOpen) || isSaved)}
        autoHideDuration={isSaved ? TIME_TO_READ : null}
        onClose={(_event, reason) =>
          reason === "timeout" && setReadMessage(message)
        }
        sx={{
          // Above the tabs.
          "&.MuiSnackbar-root": {
            bottom: "calc(4.5rem + env(safe-area-inset-bottom))",
          },
        }}
      >
        <Alert
          severity={isSaved || notice === "back" ? "success" : "info"}
          role="status"
          elevation={6}
          sx={{ width: "100%" }}
        >
          {isSaved && message.text}
          {notice === "back" && (
            <>
              {app.backup.isBack}
              <Stack direction="row" sx={{ mt: 1 }}>
                <Button variant="contained" onClick={closeWelcome}>
                  {app.backup.understood}
                </Button>
              </Stack>
            </>
          )}
          {notice === "due" && <Due {...backUp} />}
          {notice === "offer" && (
            <>
              {words.offer.text}
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Button variant="contained" onClick={() => setIsOpen(true)}>
                  {words.offer.yes}
                </Button>
                <Button onClick={answerOffer}>{words.offer.no}</Button>
              </Stack>
            </>
          )}
        </Alert>
      </Snackbar>
      {isOpen && (
        <DriveDialog
          onClose={() => {
            // It is asked once. The Me tab keeps the button.
            answerOffer();
            setIsOpen(false);
          }}
        />
      )}
    </>
  );
};

export default DriveNotice;
