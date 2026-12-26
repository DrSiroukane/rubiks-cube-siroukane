import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import { app } from "./lessons/words";

// While a screen is on its way. The browser may remember that a file did not come, so
// only loading the page again helps then.
const LoadingScreen = ({ hasFailed }) => (
  <Stack
    role="status"
    spacing={2}
    sx={{
      minHeight: "100dvh",
      p: 3,
      boxSizing: "border-box",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }}
  >
    {hasFailed ? (
      <>
        <Typography>{app.loading.failed}</Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>
          {app.loading.again}
        </Button>
      </>
    ) : (
      <CircularProgress aria-label={app.loading.title} />
    )}
  </Stack>
);

export default LoadingScreen;
