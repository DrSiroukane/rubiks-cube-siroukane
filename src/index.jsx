import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./appearance.css";
import App from "./App";
import AppearanceProvider from "./AppearanceProvider";
import LanguageProvider from "./LanguageProvider";
import { listenForInstall } from "./home/install";
import { keepForOffline } from "./offline/offline";
import { preloadScreens } from "./screens";
import { acceptChallengeOfLink } from "./timer/challenge";

listenForInstall();
acceptChallengeOfLink();

const root = createRoot(document.getElementById("react-container"));
root.render(
  <React.StrictMode>
    <AppearanceProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </AppearanceProvider>
  </React.StrictMode>
);

// Later, so that the first visit is not slower.
const loadTheRest = async () => {
  await preloadScreens();
  if (import.meta.env.PROD) await keepForOffline();
};
window.addEventListener("load", loadTheRest, { once: true });
