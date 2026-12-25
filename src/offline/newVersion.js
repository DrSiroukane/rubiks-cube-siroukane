// Finds out if the site has a newer version than the page that is open. An installed app
// can stay open for days, and has no button of the browser to load the page again.
let isOut = false;
let lastTime = -Infinity;
const listeners = new Set();

const MIN_WAIT = 60_000;

export const isNewVersionOut = () => isOut;

export const subscribeToNewVersion = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Its name changes with everything that is in the app.
const getOwnScript = () =>
  document
    .querySelector('script[type="module"][src*="/assets/"]')
    ?.getAttribute("src");

export const lookForNewVersion = async (now = Date.now()) => {
  const script = getOwnScript();
  if (!script || isOut || now - lastTime < MIN_WAIT) return;
  lastTime = now;
  try {
    // Not a page that the browser still has.
    const response = await fetch(import.meta.env.BASE_URL, {
      cache: "no-cache",
    });
    const page = response.ok ? await response.text() : "";
    // Some networks answer with a page of their own, such as to log in.
    if (!page.includes("react-container") || page.includes(script)) return;
    isOut = true;
    listeners.forEach((listener) => listener());
  } catch {
    // There is no internet.
  }
};

// The service worker gives the newest page, or the one on the device without internet.
export const openNewestVersion = () => window.location.reload();
