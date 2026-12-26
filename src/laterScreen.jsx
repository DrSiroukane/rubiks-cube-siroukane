// The big screens are not in the first file of the app, so that a first visit starts
// sooner. They come right after the home screen, usually before anybody opens one.
import { useEffect, useSyncExternalStore } from "react";
import LoadingScreen from "./LoadingScreen";

// load: gives the module of the screen. The result is a component like any other, which
// shows the screen at once if it is already there.
export const makeLaterScreen = (load) => {
  let current = { Screen: null, hasFailed: false };
  let loading = null;
  const listeners = new Set();

  const update = (next) => {
    current = next;
    listeners.forEach((listener) => listener());
  };

  const preload = () => {
    loading ??= load().then(
      (module) => update({ Screen: module.default, hasFailed: false }),
      (error) => {
        console.error("Failed to load a screen:", error);
        loading = null;
        update({ Screen: null, hasFailed: true });
      }
    );
    return loading;
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const LaterScreen = (props) => {
    const { Screen, hasFailed } = useSyncExternalStore(
      subscribe,
      () => current
    );
    useEffect(() => {
      preload();
    }, []);
    return Screen ? (
      <Screen {...props} />
    ) : (
      <LoadingScreen hasFailed={hasFailed} />
    );
  };
  LaterScreen.preload = preload;
  return LaterScreen;
};
