import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMovePlayer } from "./movePlayer.js";

const TOTAL = 4;

describe("createMovePlayer", () => {
  let animations;
  let showPosition;
  let onFinished;
  let player;

  const finishMove = () => animations.at(-1).onDone();

  const getAnimated = () =>
    animations.map(({ index, direction }) => [index, direction]);

  beforeEach(() => {
    animations = [];
    showPosition = vi.fn();
    onFinished = vi.fn();
    player = createMovePlayer({
      animateMove: (index, direction, onDone) => {
        const animation = { index, direction, onDone, cancel: vi.fn() };
        animations.push(animation);
        return animation.cancel;
      },
      showPosition,
      onFinished,
    });
    player.load(TOTAL);
  });

  it("steps forward one move and stops", () => {
    player.stepForward();
    finishMove();
    expect(getAnimated()).toEqual([[0, 1]]);
    expect(player.getState()).toMatchObject({
      position: 1,
      currentIndex: 1,
      direction: 0,
      isPlaying: false,
    });
  });

  it("steps back by reversing the previous move", () => {
    player.seek(2);
    player.stepBack();
    expect(player.getState()).toMatchObject({ currentIndex: 1, direction: -1 });
    finishMove();
    expect(getAnimated()).toEqual([[1, -1]]);
    expect(player.getState().position).toBe(1);
  });

  it("does not go past either end", () => {
    player.stepBack();
    expect(player.getState().canStepBack).toBe(false);
    player.seek(TOTAL);
    player.stepForward();
    expect(player.getState().canStepForward).toBe(false);
    expect(animations).toHaveLength(0);
  });

  it("remembers steps requested during an animation", () => {
    player.stepForward();
    player.stepForward();
    player.stepForward();
    player.stepBack();
    finishMove();
    finishMove();
    expect(getAnimated()).toEqual([
      [0, 1],
      [1, 1],
    ]);
    expect(player.getState()).toMatchObject({ position: 2, direction: 0 });
  });

  it("plays to the end", () => {
    player.play();
    for (let i = 0; i < TOTAL; i++) {
      expect(player.getState().isPlaying).toBe(true);
      expect(onFinished).not.toHaveBeenCalled();
      finishMove();
    }
    expect(animations).toHaveLength(TOTAL);
    expect(player.getState()).toMatchObject({
      position: TOTAL,
      isPlaying: false,
    });
    expect(onFinished).toHaveBeenCalledTimes(1);
  });

  it("finishes the current move when paused", () => {
    player.play();
    player.pause();
    expect(player.getState()).toMatchObject({ isPlaying: false, direction: 1 });
    finishMove();
    expect(animations).toHaveLength(1);
    expect(player.getState().position).toBe(1);
    expect(onFinished).not.toHaveBeenCalled();
  });

  it("undoes the current move when stepping back while playing", () => {
    player.play();
    finishMove();
    player.stepBack();
    finishMove();
    finishMove();
    expect(getAnimated()).toEqual([
      [0, 1],
      [1, 1],
      [1, -1],
    ]);
    expect(player.getState()).toMatchObject({ position: 1, direction: 0 });
  });

  it("cancels the current move when seeking", () => {
    player.play();
    player.seek(3);
    expect(animations[0].cancel).toHaveBeenCalledTimes(1);
    expect(showPosition).toHaveBeenCalledExactlyOnceWith(3);
    expect(player.getState()).toMatchObject({
      position: 3,
      direction: 0,
      isPlaying: false,
    });
  });

  it("replaces the moves after the current one", () => {
    player.play();
    player.replaceNext(2);
    expect(player.getState()).toMatchObject({ total: 2, isPlaying: false });
    finishMove();
    finishMove();
    expect(getAnimated()).toEqual([
      [0, 1],
      [1, 1],
    ]);
    expect(player.getState()).toMatchObject({ position: 2, direction: 0 });
  });

  it("starts again when other moves are loaded", () => {
    player.play();
    player.load(2);
    expect(animations[0].cancel).toHaveBeenCalledTimes(1);
    expect(player.getState()).toMatchObject({
      total: 2,
      position: 0,
      isPlaying: false,
    });
  });
});
