import { useEffect } from "react";

// Keeps the screen of a phone on, as the hands are busy with a real cube.
export const useWakeLock = (isNeeded) => {
  useEffect(() => {
    if (!isNeeded || !navigator.wakeLock) return;
    let isCurrent = true;
    let lock = null;

    const request = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const newLock = await navigator.wakeLock.request("screen");
        if (isCurrent) lock = newLock;
        else await newLock.release();
      } catch {
        // For example when the battery is low. The app also works without.
      }
    };

    request();
    // The phone takes the lock away when the app is in the background.
    document.addEventListener("visibilitychange", request);
    return () => {
      isCurrent = false;
      document.removeEventListener("visibilitychange", request);
      lock?.release().catch(() => {});
    };
  }, [isNeeded]);
};
