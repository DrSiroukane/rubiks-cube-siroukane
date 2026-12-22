// Counts milliseconds, but not while it is paused.
export const createStopwatch = (now = () => performance.now()) => {
  let counted = 0;
  let startedAt = now();

  const getTime = () => counted + (startedAt === null ? 0 : now() - startedAt);

  return {
    getTime,
    pause: () => {
      counted = getTime();
      startedAt = null;
    },
    resume: () => {
      startedAt ??= now();
    },
  };
};

export const formatTime = (milliseconds) => {
  const tenths = Math.floor(milliseconds / 100);
  const minutes = Math.floor(tenths / 600);
  const seconds = ((tenths % 600) / 10).toFixed(1);
  return minutes > 0 ? `${minutes}:${seconds.padStart(4, "0")}` : seconds;
};
