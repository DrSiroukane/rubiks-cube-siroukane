// Whether everything is on the device, so that the app opens without internet.
let isReady = false;
const listeners = new Set();

export const isOfflineReady = () => isReady;

export const subscribeToOffline = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const keepForOffline = async () => {
  // Not every browser has it, and none without https.
  const { serviceWorker } = navigator;
  if (!serviceWorker) return;
  try {
    await serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
    // Then all the files are there.
    await serviceWorker.ready;
    isReady = true;
    listeners.forEach((listener) => listener());
  } catch (error) {
    // The app works without it, as long as there is internet.
    console.warn("Failed to keep the app for offline use:", error);
  }
};
