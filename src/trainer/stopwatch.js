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

export const formatTime = (milliseconds, digits = 1) => {
  const parts = Math.floor(milliseconds / 10 ** (3 - digits));
  const partsPerSecond = 10 ** digits;
  const minutes = Math.floor(parts / (60 * partsPerSecond));
  const seconds = ((parts % (60 * partsPerSecond)) / partsPerSecond).toFixed(
    digits
  );
  return minutes > 0
    ? `${minutes}:${seconds.padStart(3 + digits, "0")}`
    : seconds;
};
