import { Snackbar } from "@mui/material";
import { LOW } from "./Screen.styles";

// Long enough to read it.
const getShownTime = (message) => Math.max(3000, 70 * (message?.length ?? 0));

// Between the top bar and the cube, which must stay in sight.
const ABOVE_CUBE = {
  "&.MuiSnackbar-root": { top: "calc(3.5rem + env(safe-area-inset-top))" },
  [LOW]: {
    "&.MuiSnackbar-root": {
      top: "calc(0.5rem + env(safe-area-inset-top))",
      left: "calc(0.5rem + env(safe-area-inset-left))",
      // Not over the panel.
      maxWidth: "calc(100% - 29rem)",
      transform: "none",
    },
  },
  "& .MuiSnackbarContent-root": { minWidth: 0, flexGrow: 0, py: 0, px: 1.5 },
};

// A few words about the cube that disappear by themselves.
const CubeMessage = ({ isOpen, message, onClose }) => (
  <Snackbar
    open={isOpen}
    message={message}
    autoHideDuration={getShownTime(message)}
    anchorOrigin={{ vertical: "top", horizontal: "center" }}
    sx={ABOVE_CUBE}
    // It must not get in the way of the next swipe.
    style={{ pointerEvents: "none" }}
    onClose={(_event, reason) => {
      // The next swipe starts with a touch, and must not hide it at once.
      if (reason !== "clickaway") onClose();
    }}
  />
);

export default CubeMessage;
