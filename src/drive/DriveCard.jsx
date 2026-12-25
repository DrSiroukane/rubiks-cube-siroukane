import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { app } from "../lessons/words";
import { isDriveOn } from "./clientId";
import {
  CHOICES,
  chooseInterval,
  disconnect,
  getDriveState,
  subscribeToDrive,
} from "./driveBackup";
import DriveDialog from "./DriveDialog";
import { prepareGoogle } from "./google";
import { useBackUp } from "./useBackUp";
import { writeTime } from "./writeTime";

const Connected = ({ isEmpty, onBringBack }) => {
  const { email, every, lastTime } = useSyncExternalStore(
    subscribeToDrive,
    getDriveState
  );
  const { isWorking, message, start } = useBackUp();
  const words = app.drive;

  useEffect(() => {
    prepareGoogle().catch(() => {});
  }, []);

  return (
    <Stack spacing={1.5}>
      <div>
        {email && (
          <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
            {words.account} <bdi>{email}</bdi>
          </Typography>
        )}
        <Typography variant="body2">
          {lastTime === null ? words.none : words.last(writeTime(lastTime))}
        </Typography>
      </div>
      <Button
        variant="contained"
        sx={{ minHeight: 48 }}
        disabled={isEmpty || isWorking}
        onClick={start}
      >
        {isWorking ? words.working : words.now}
      </Button>
      {message && (
        <Alert severity={message.severity} role="status">
          {message.text}
        </Alert>
      )}
      <div>
        <Typography component="h3" variant="body1" sx={{ mb: 0.75 }}>
          {words.howOften}
        </Typography>
        <ToggleButtonGroup
          exclusive
          fullWidth
          color="primary"
          value={every}
          aria-label={words.howOften}
          onChange={(_event, choice) => choice && chooseInterval(choice)}
        >
          {CHOICES.map((choice) => (
            <ToggleButton
              key={choice}
              value={choice}
              sx={{ minHeight: 48, px: 0.5, textTransform: "none" }}
            >
              {words.every[choice]}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </div>
      <Button variant="outlined" sx={{ minHeight: 48 }} onClick={onBringBack}>
        {words.bringBack}
      </Button>
      <Button
        sx={{ minHeight: 44 }}
        onClick={() => window.confirm(words.confirmDisconnect) && disconnect()}
      >
        {words.disconnect}
      </Button>
    </Stack>
  );
};

const DriveCard = ({ isEmpty }) => {
  const { isConnected } = useSyncExternalStore(subscribeToDrive, getDriveState);
  // "new", "back" or closed.
  const [dialog, setDialog] = useState(null);
  const words = app.drive;
  if (!isDriveOn()) return null;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {words.title}
        </Typography>
        {isConnected ? (
          <Connected isEmpty={isEmpty} onBringBack={() => setDialog("back")} />
        ) : (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              {words.why}
            </Typography>
            <Button
              fullWidth
              variant="contained"
              sx={{ minHeight: 48 }}
              onClick={() => setDialog("new")}
            >
              {words.connect}
            </Button>
          </>
        )}
        {dialog && (
          <DriveDialog
            isBack={dialog === "back"}
            onClose={() => setDialog(null)}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default DriveCard;
