import { useEffect, useState } from "react";
import { playBeeps } from "../turnSound";
import { countBeeps, formatInspection } from "./inspection";

// Counts down, and beeps when a judge would call out the time, as the user looks at
// the cube and not at the screen.
const InspectionTime = ({ timer }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let before = timer.getInspection();
    const intervalId = setInterval(() => {
      const now = timer.getInspection();
      const beeps = countBeeps(before, now);
      if (beeps > 0) playBeeps(beeps);
      before = now;
      setTime(now);
    }, 50);
    return () => clearInterval(intervalId);
  }, [timer]);

  return formatInspection(time);
};

export default InspectionTime;
