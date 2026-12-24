import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { app } from "../lessons/words";
import { askToInstall, getWayToInstall, subscribeToInstall } from "./install";

// hasProgress: an installed app on an iPhone does not have what was done in the browser.
const InstallCard = ({ hasProgress }) => {
  const way = useSyncExternalStore(subscribeToInstall, getWayToInstall);
  if (!way) return null;
  const words = app.install;
  const texts = [
    words.why,
    way === "byHand" && words.byHand,
    way === "byHand" && hasProgress && words.takeProgress,
  ].filter(Boolean);
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {words.title}
        </Typography>
        {texts.map((text) => (
          <Typography
            key={text}
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1 }}
          >
            {text}
          </Typography>
        ))}
        {way === "button" && (
          <Button
            variant="contained"
            fullWidth
            sx={{ minHeight: 48, mt: 0.5 }}
            onClick={askToInstall}
          >
            {words.button}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default InstallCard;
