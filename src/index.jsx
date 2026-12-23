import React from "react";
import { createRoot } from "react-dom/client";
import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from "@mui/material";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import App from "./App";
import LanguageProvider from "./LanguageProvider";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#000000", paper: "#1c1c1e" },
  },
  shape: { borderRadius: 12 },
  typography: {
    // Roboto has no Arabic letters. These are on phones and computers already.
    fontFamily:
      "Roboto, 'Noto Sans Arabic', 'Segoe UI', Helvetica, Arial, sans-serif",
    button: { textTransform: "none" },
  },
});

const root = createRoot(document.getElementById("react-container"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);
