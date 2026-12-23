// Steps forwards and backwards through a list of moves.
//
// This only keeps track of the position in the list. The host does the rest:
// - animateMove(index, direction, onDone) animates a move (direction 1) or its
//   reverse (direction -1), calls onDone at the end, and returns a function
//   that cancels the animation.
// - showPosition(position) shows the cube as it is after that many moves.
export const createMovePlayer = ({
  animateMove,
  showPosition,
  onChange = () => {},
  onFinished = () => {},
}) => {
  let total = 0;
  let position = 0;
  let target = 0;
  let direction = 0; // 0 when no move is being animated
  let isPlaying = false;
  let cancelAnimation = null;

  // Where the cube will be if nothing else is requested. While playing, that is
  // the end of the current move, so that stepping interrupts the playback.
  const getRestingPosition = () => (isPlaying ? position + direction : target);

  const getState = () => ({
    total,
    position,
    isPlaying,
    direction,
    // The move being animated or, at rest, the one that comes next.
    currentIndex: direction < 0 ? position - 1 : position,
    canStepBack: getRestingPosition() > 0,
    canStepForward: getRestingPosition() < total,
  });

  const notify = () => onChange(getState());

  const run = () => {
    if (direction !== 0) return;
    if (position === target) {
      const hasFinished = isPlaying;
      isPlaying = false;
      notify();
      if (hasFinished) onFinished();
      return;
    }
    direction = Math.sign(target - position);
    const index = direction > 0 ? position : position - 1;
    cancelAnimation = animateMove(index, direction, () => {
      position += direction;
      direction = 0;
      cancelAnimation = null;
      run();
    });
    notify();
  };

  const cancel = () => {
    cancelAnimation?.();
    cancelAnimation = null;
    direction = 0;
    isPlaying = false;
    target = position;
  };

  const goTo = (newTarget, newIsPlaying) => {
    target = Math.max(0, Math.min(total, newTarget));
    isPlaying = newIsPlaying;
    if (direction !== 0) {
      notify();
    } else {
      run();
    }
  };

  const load = (newTotal) => {
    cancel();
    total = newTotal;
    position = 0;
    target = 0;
    notify();
  };

  // Replaces the moves after the resting position, then makes the first new one.
  const replaceNext = (newTotal) => {
    const newTarget = getRestingPosition() + 1;
    total = newTotal;
    goTo(newTarget, false);
  };

  // Jumps straight to a position, without animating the moves in between.
  const seek = (newPosition) => {
    cancel();
    position = Math.max(0, Math.min(total, newPosition));
    target = position;
    showPosition(position);
    notify();
  };

  return {
    getState,
    getRestingPosition,
    load,
    replaceNext,
    seek,
    cancel,
    play: (end = total) => goTo(end, true),
    pause: () => goTo(getRestingPosition(), false),
    stepForward: () => goTo(getRestingPosition() + 1, false),
    stepBack: () => goTo(getRestingPosition() - 1, false),
  };
};
