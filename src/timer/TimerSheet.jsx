import { Drawer } from "@mui/material";
import { useIsWide } from "../wide";
import { StyledSheet } from "./Times.styles";

// Comes from below on a phone, and from the side where the page can stay in sight.
const TimerSheet = ({ label, isOpen, onClose, children }) => {
  const isWide = useIsWide();
  return (
    <Drawer
      anchor={isWide ? "right" : "bottom"}
      open={isOpen}
      onClose={onClose}
      slotProps={{
        paper: {
          role: "dialog",
          "aria-label": label,
          sx: isWide
            ? { width: "26rem" }
            : {
                maxWidth: "40rem",
                mx: "auto",
                borderRadius: "1.5rem 1.5rem 0 0",
              },
        },
      }}
    >
      {isOpen && <StyledSheet>{children}</StyledSheet>}
    </Drawer>
  );
};

export default TimerSheet;
