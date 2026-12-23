import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import FullscreenButton from "./FullscreenButton";
import { StyledTopBar } from "./Screen.styles";
import { app } from "./lessons/words";

const TopBar = ({ title, onBack, actions, children }) => (
  <StyledTopBar>
    <IconButton
      color="inherit"
      size="large"
      aria-label={app.backToMenu}
      onClick={onBack}
    >
      <ArrowBackIcon sx={{ '[dir="rtl"] &': { transform: "scaleX(-1)" } }} />
    </IconButton>
    <div>
      {title && (
        <Typography variant="h6" component="h1" noWrap>
          {title}
        </Typography>
      )}
      {!title && children}
    </div>
    {title && children}
    {actions}
    <FullscreenButton />
  </StyledTopBar>
);

export default TopBar;
