import { fireEvent } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { listenToTaps } from "./taps.js";

describe("listenToTaps", () => {
  let container, onTap, stop;

  beforeEach(() => {
    vi.useFakeTimers();
    container = document.createElement("div");
    document.body.append(container);
    container.getBoundingClientRect = () => ({
      left: 100,
      top: 0,
      width: 200,
      height: 400,
    });
    onTap = vi.fn();
    stop = listenToTaps({ container, onTap });
  });

  afterEach(() => {
    stop();
    container.remove();
    vi.useRealTimers();
  });

  const press = ({ to = 0, time = 100, ...down } = {}) => {
    const at = { clientX: 250, clientY: 100, isPrimary: true, button: 0 };
    fireEvent.pointerDown(container, { ...at, ...down });
    vi.advanceTimersByTime(time);
    fireEvent.pointerUp(document, { ...at, ...down, clientX: 250 + to });
  };

  it("tells where the tap was", () => {
    press();
    expect(onTap).toHaveBeenCalledExactlyOnceWith({ x: 0.5, y: 0.5 });
  });

  it("allows a finger to move a little", () => {
    press({ to: 5 });
    expect(onTap).toHaveBeenCalledOnce();
  });

  it("ignores a drag, a long press, a second finger and the right button", () => {
    press({ to: 40 });
    press({ time: 2000 });
    press({ isPrimary: false });
    press({ button: 2 });
    expect(onTap).not.toHaveBeenCalled();
  });

  it("stops listening", () => {
    stop();
    press();
    expect(onTap).not.toHaveBeenCalled();
  });
});
