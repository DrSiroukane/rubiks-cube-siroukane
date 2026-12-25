import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { app, getLanguage } from "../lessons/words";
import {
  backUp,
  bringBack,
  enterDrive,
  findBackups,
  getDriveState,
} from "./driveBackup";
import { prepareGoogle } from "./google";
import { writeTime } from "./writeTime";

const PRIVACY = `${import.meta.env.BASE_URL}privacy.html`;

const Explanation = () => {
  const { what, hidden, tap, privacy } = app.drive;
  return (
    <>
      {[what, hidden, tap].map((text) => (
        <Typography key={text}>{text}</Typography>
      ))}
      <Link href={`${PRIVACY}#${getLanguage()}`} target="_blank" rel="noopener">
        {privacy}
      </Link>
    </>
  );
};

const Backups = ({ backups, onSelect }) => {
  const words = app.drive;
  return (
    <>
      <Typography>{words.pick}</Typography>
      {backups.map(({ id, time, isFromHere, numSteps, numSolves }) => (
        <Button
          key={id}
          variant="outlined"
          sx={{ display: "block", textAlign: "start", textTransform: "none" }}
          onClick={() => onSelect(id)}
        >
          {[
            <strong key="time">{writeTime(time)}</strong>,
            isFromHere ? words.thisDevice : words.otherDevice,
            words.contents(numSteps, numSolves),
          ].map((line, index) => (
            <Typography
              key={index}
              component="span"
              variant="body2"
              sx={{ display: "block" }}
            >
              {line}
            </Typography>
          ))}
        </Button>
      ))}
    </>
  );
};

// First says what will happen, then opens the window of Google, and then shows the
// backups that are there. isBack: the user wants an older backup, and not a new one.
//
// It is only there while it is open, so it always starts from the beginning.
const DriveDialog = ({ isBack = false, onClose }) => {
  // stage: "start", "working", "found" or "done".
  const [{ stage, ...state }, setState] = useState({ stage: "start" });
  const words = app.drive;

  useEffect(() => {
    // If it fails, the button tries again and says so.
    prepareGoogle().catch(() => {});
  }, []);

  const run = async (work) => {
    try {
      await work();
    } catch (error) {
      setState({ stage: "start", error: error.reason ?? "failed" });
    }
  };

  const save = async (entry) => {
    setState({ stage: "working" });
    const isSaved = await backUp(entry);
    setState({ stage: "done", text: isSaved ? words.saved : words.nothing });
  };

  const start = () =>
    run(async () => {
      setState({ stage: "start" });
      const entry = await enterDrive();
      setState({ stage: "working" });
      const backups = await findBackups(entry);
      if (backups.length > 0) setState({ stage: "found", backups, entry });
      else if (isBack) setState({ stage: "start", error: "noBackup" });
      else await save(entry);
    });

  const select = (id) =>
    run(async () => {
      setState({ stage: "working" });
      await bringBack(state.entry, id);
      // The main page says that it is back.
      onClose();
    });

  const { isConnected } = getDriveState();
  const titles = {
    start: isBack ? words.bringBack : words.title,
    working: words.working,
    found: words.found,
    done: words.title,
  };

  return (
    <Dialog open fullWidth maxWidth="xs" onClose={onClose}>
      <DialogTitle>{titles[stage]}</DialogTitle>
      <DialogContent>
        <Stack spacing={1.5}>
          {stage === "start" && (
            <>
              {isBack ? (
                <Typography>{words.sameAccount}</Typography>
              ) : (
                <Explanation />
              )}
              {state.error && (
                <Alert severity="info" role="status">
                  {words.errors[state.error]}
                </Alert>
              )}
            </>
          )}
          {stage === "working" && <LinearProgress aria-label={words.working} />}
          {stage === "found" && (
            <Backups backups={state.backups} onSelect={select} />
          )}
          {stage === "done" && (
            <Alert severity="success" role="status">
              {state.text}
            </Alert>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        {stage === "start" && (
          <>
            <Button onClick={onClose}>{words.notNow}</Button>
            {/* It stays there, as the window of Google can get lost behind this one. */}
            <Button variant="contained" onClick={start}>
              {isConnected ? words.goOn : words.choose}
            </Button>
          </>
        )}
        {stage === "found" &&
          (isBack ? (
            <Button onClick={onClose}>{words.notNow}</Button>
          ) : (
            <Button onClick={() => run(() => save(state.entry))}>
              {words.notNow}
            </Button>
          ))}
        {stage === "done" && (
          <Button variant="contained" onClick={onClose}>
            {app.backup.understood}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default DriveDialog;
