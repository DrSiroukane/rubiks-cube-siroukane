import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60;

const findLeft = (endsAt) =>
  Math.max(0, Math.ceil((endsAt - Date.now()) / SECOND));

// How long everybody has to try. It goes on while the coach looks at another slide.
// round: changes when there is another task, which has a clock of its own.
export const useCountdown = (round, minutes) => {
  const [clock, setClock] = useState(null);
  const current =
    clock && clock.round === round
      ? clock
      : { round, left: minutes * MINUTE, endsAt: null };
  const { left, endsAt } = current;
  const isRunning = endsAt !== null;

  useEffect(() => {
    if (endsAt === null) return;
    const timer = setInterval(() => {
      const nowLeft = findLeft(endsAt);
      setClock({ round, left: nowLeft, endsAt: nowLeft > 0 ? endsAt : null });
    }, SECOND / 4);
    return () => clearInterval(timer);
  }, [round, endsAt]);

  const toggle = () => {
    if (left === 0) return;
    setClock({
      round,
      left,
      endsAt: isRunning ? null : Date.now() + left * SECOND,
    });
  };

  const add = (more) => {
    const nextLeft = Math.max(MINUTE, left + more * MINUTE);
    setClock({
      round,
      left: nextLeft,
      endsAt: isRunning ? Date.now() + nextLeft * SECOND : null,
    });
  };

  return { left, isRunning, isOver: left === 0, toggle, add };
};

export const formatLeft = (left) =>
  `${Math.floor(left / MINUTE)}:${String(left % MINUTE).padStart(2, "0")}`;
