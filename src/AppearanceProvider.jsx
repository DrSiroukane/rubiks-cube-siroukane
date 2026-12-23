import { useEffect, useSyncExternalStore } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import {
  TEXT_SIZES,
  getAppearance,
  getShownTheme,
  subscribeToAppearance,
} from "./appearance";

const PALETTES = {
  dark: {
    mode: "dark",
    background: { default: "#000000", paper: "#1c1c1e" },
  },
  light: {
    mode: "light",
    background: { default: "#f1f4f9", paper: "#ffffff" },
    primary: { main: "#1565c0" },
    // The usual one is hard to read on a light background.
    success: { main: "#2e7d32", light: "#1b8f3a" },
  },
};

const makeTheme = (palette) =>
  createTheme({
    palette,
    shape: { borderRadius: 12 },
    typography: {
      // Roboto has no Arabic letters. These are on phones and computers already.
      fontFamily:
        "Roboto, 'Noto Sans Arabic', 'Segoe UI', Helvetica, Arial, sans-serif",
      button: { textTransform: "none" },
    },
  });

const MUI_THEMES = {
  dark: makeTheme(PALETTES.dark),
  light: makeTheme(PALETTES.light),
};

const AppearanceProvider = ({ children }) => {
  const theme = useSyncExternalStore(subscribeToAppearance, getShownTheme);
  const { textSize, hasSigns } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );

  useEffect(() => {
    const { documentElement } = document;
    documentElement.dataset.theme = theme;
    documentElement.dataset.textSize = textSize;
    documentElement.dataset.signs = hasSigns;
    documentElement.style.fontSize = `${TEXT_SIZES[textSize]}%`;
    // The bar of the browser on a phone.
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", PALETTES[theme].background.default);
  }, [theme, textSize, hasSigns]);

  return (
    <ThemeProvider theme={MUI_THEMES[theme]}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default AppearanceProvider;
