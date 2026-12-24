// Puts the site on the home screen, where it opens in its own window. It needs
// public/manifest.webmanifest.
//
// Chrome and Edge say when that is possible, and then a button can ask for it. On an
// iPhone or iPad only the user can do it, from the menu of the browser.
let request = null;
let wasInstalled = false;
const listeners = new Set();

const change = () => listeners.forEach((listener) => listener());

export const subscribeToInstall = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// The browser says it only once, soon after the start.
export const listenForInstall = () => {
  // Without preventDefault, the browser can still suggest it too.
  window.addEventListener("beforeinstallprompt", (event) => {
    request = event;
    wasInstalled = false;
    change();
  });
  window.addEventListener("appinstalled", () => {
    request = null;
    wasInstalled = true;
    change();
  });
};

// Whether this is the window of the installed app.
export const isInOwnWindow = () =>
  window.navigator.standalone === true ||
  Boolean(window.matchMedia?.("(display-mode: standalone)").matches);

const isAppleTouch = () => {
  const { userAgent, maxTouchPoints } = window.navigator;
  // An iPad says that it is a Mac, but no Mac has a touch screen.
  return (
    /iPhone|iPad|iPod/.test(userAgent) ||
    (/Macintosh/.test(userAgent) && maxTouchPoints > 1)
  );
};

// "button", "byHand", or null if it is not possible or already done.
export const getWayToInstall = () => {
  if (wasInstalled || isInOwnWindow()) return null;
  if (request) return "button";
  return isAppleTouch() ? "byHand" : null;
};

export const askToInstall = async () => {
  const asked = request;
  // It works only once.
  request = null;
  try {
    await asked.prompt();
    await asked.userChoice;
  } catch (error) {
    console.warn("Failed to install the app:", error);
  }
  change();
};
