// Tells a tap from a drag, which looks around the cube.
const MAX_DISTANCE = 10;
const MAX_TIME = 700;

// Calls onTap with where it was, from -1 to 1 with y up, like three.js.
export const listenToTaps = ({ container, onTap }) => {
  let start = null;

  const onPointerDown = ({ isPrimary, button, clientX, clientY }) => {
    // A second finger zooms.
    start =
      isPrimary && button === 0
        ? { x: clientX, y: clientY, time: Date.now() }
        : null;
  };

  const onPointerUp = ({ isPrimary, clientX, clientY }) => {
    if (!start || !isPrimary) return;
    const { x, y, time } = start;
    start = null;
    if (Math.hypot(clientX - x, clientY - y) > MAX_DISTANCE) return;
    if (Date.now() - time > MAX_TIME) return;
    const { left, top, width, height } = container.getBoundingClientRect();
    onTap({
      x: ((clientX - left) / width) * 2 - 1,
      y: 1 - ((clientY - top) / height) * 2,
    });
  };

  const onPointerCancel = () => {
    start = null;
  };

  container.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("pointerup", onPointerUp);
  document.addEventListener("pointercancel", onPointerCancel);

  return () => {
    container.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("pointerup", onPointerUp);
    document.removeEventListener("pointercancel", onPointerCancel);
  };
};
