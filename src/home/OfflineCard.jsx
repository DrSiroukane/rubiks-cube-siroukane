import { useSyncExternalStore } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { app } from "../lessons/words";
import { isInOwnWindow } from "./install";
import { isOfflineReady, subscribeToOffline } from "../offline/offline";

// Only when it is true: not before everything is on the device.
const OfflineCard = () => {
  const isReady = useSyncExternalStore(subscribeToOffline, isOfflineReady);
  if (!isReady) return null;
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {app.offline.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {isInOwnWindow() ? app.offline.inOwnWindow : app.offline.text}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default OfflineCard;
