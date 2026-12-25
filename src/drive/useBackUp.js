import { useState } from "react";
import { app } from "../lessons/words";
import { backUp, enterDrive } from "./driveBackup";

// Makes a backup after a tap, and says how it went.
export const useBackUp = () => {
  const [state, setState] = useState({ isWorking: false, message: null });

  const start = async () => {
    const { drive } = app;
    setState({ isWorking: false, message: null });
    try {
      // The button stays, as the window of Google can get lost behind this one.
      const entry = await enterDrive();
      setState({ isWorking: true, message: null });
      const isSaved = await backUp(entry);
      const text = isSaved ? drive.saved : drive.nothing;
      setState({ isWorking: false, message: { severity: "success", text } });
    } catch (error) {
      const text = drive.errors[error.reason ?? "failed"];
      setState({ isWorking: false, message: { severity: "info", text } });
    }
  };

  return { ...state, start };
};
