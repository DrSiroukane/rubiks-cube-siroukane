import { useState, useSyncExternalStore } from "react";
import {
  Close as CloseIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import {
  Drawer,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import {
  TEXT_SIZES,
  THEMES,
  chooseSigns,
  chooseSound,
  chooseTextSize,
  chooseTheme,
  getAppearance,
  subscribeToAppearance,
} from "../appearance";
import { app } from "../lessons/words";
import { getPaint } from "../own/paint";
import { SignOfButton } from "../signs/Sign";
import { SIGNS } from "../signs/shapes";
import { playTurnSound } from "../turnSound";
import {
  chooseDimColours,
  getWatching,
  subscribeToWatching,
} from "../watching";
import {
  WIDE_LETTERS,
  chooseWideLetters,
  getWideLetters,
  subscribeToWideLetters,
} from "../wideLetters";
import { useIsWide } from "../wide";
import { StyledSettings, StyledSignSample } from "./Home.styles";

const Choice = ({ title, options, names, value, onChange }) => (
  <div>
    <Typography component="h3" variant="body1" sx={{ mb: 0.75 }}>
      {title}
    </Typography>
    <ToggleButtonGroup
      exclusive
      fullWidth
      color="primary"
      value={value}
      aria-label={title}
      // Nothing if the current one is tapped again.
      onChange={(_event, option) => option && onChange(option)}
    >
      {options.map((option) => (
        <ToggleButton
          key={option}
          value={option}
          sx={{ minHeight: 48, textTransform: "none", lineHeight: 1.2 }}
        >
          {names[option]}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  </div>
);

// What it changes can be seen at once behind it.
const AppearanceButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, textSize, hasSigns, hasSound } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );
  const { hasDimColours } = useSyncExternalStore(
    subscribeToWatching,
    getWatching
  );
  const wideLetters = useSyncExternalStore(
    subscribeToWideLetters,
    getWideLetters
  );
  const words = app.settings;
  const isWide = useIsWide();

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={words.title}
        title={words.title}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <SettingsIcon />
      </IconButton>
      <Drawer
        // At the side of a wide screen, so that the page stays in sight.
        anchor={isWide ? "right" : "bottom"}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": words.title,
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
        <StyledSettings>
          <header>
            <Typography variant="h6" component="h2">
              {words.title}
            </Typography>
            <IconButton
              color="inherit"
              aria-label={words.close}
              onClick={() => setIsOpen(false)}
            >
              <CloseIcon />
            </IconButton>
          </header>
          <Choice
            title={words.colours}
            options={THEMES}
            names={words.themes}
            value={theme}
            onChange={chooseTheme}
          />
          <Typography variant="body2" color="text.secondary">
            {words.system}
          </Typography>
          <Choice
            title={words.textSize}
            options={Object.keys(TEXT_SIZES)}
            names={words.textSizes}
            value={textSize}
            onChange={chooseTextSize}
          />
          <Choice
            title={words.signs}
            options={["off", "on"]}
            names={words.offOn}
            value={hasSigns ? "on" : "off"}
            onChange={(option) => chooseSigns(option === "on")}
          />
          <StyledSignSample aria-hidden="true">
            {Object.keys(SIGNS).map((letter) => (
              <span key={letter} style={getPaint(letter)}>
                <SignOfButton letter={letter} />
              </span>
            ))}
          </StyledSignSample>
          <Choice
            title={words.sound}
            options={["off", "on"]}
            names={words.offOn}
            value={hasSound ? "on" : "off"}
            onChange={(option) => {
              chooseSound(option === "on");
              // To hear what it is like.
              playTurnSound();
            }}
          />
          <Choice
            title={words.wideLetters}
            options={Object.keys(WIDE_LETTERS)}
            names={WIDE_LETTERS}
            value={wideLetters}
            onChange={chooseWideLetters}
          />
          <Choice
            title={words.others}
            options={["grey", "dim"]}
            names={words.othersLooks}
            value={hasDimColours ? "dim" : "grey"}
            onChange={(option) => chooseDimColours(option === "dim")}
          />
          <Typography variant="body2" color="text.secondary">
            {words.othersWhileSolving}
          </Typography>
        </StyledSettings>
      </Drawer>
    </>
  );
};

export default AppearanceButton;
