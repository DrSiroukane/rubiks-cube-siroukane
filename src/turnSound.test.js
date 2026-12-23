import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { chooseSound } from "./appearance";

let started;

// jsdom has no sound.
const makeAudioContext = () => {
  const param = () => ({
    value: 0,
    setValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  });
  const makeNode = () => ({
    connect: (next) => next,
    start: () => started.push("start"),
    stop: vi.fn(),
    gain: param(),
    frequency: param(),
    playbackRate: param(),
  });
  return class {
    sampleRate = 1000;
    currentTime = 0;
    state = "running";
    destination = {};
    createBuffer = (_channels, length) => ({
      getChannelData: () => new Float32Array(length),
    });
    createGain = makeNode;
    createBiquadFilter = makeNode;
    createBufferSource = makeNode;
    createOscillator = makeNode;
  };
};

const load = async () => {
  vi.resetModules();
  return import("./turnSound");
};

beforeEach(() => {
  started = [];
  window.localStorage.clear();
  vi.stubGlobal("AudioContext", makeAudioContext());
});

afterEach(() => vi.unstubAllGlobals());

it("clicks", async () => {
  const { playTurnSound } = await load();
  playTurnSound();
  expect(started).toHaveLength(2);
});

it("is silent if that is chosen", async () => {
  const { playTurnSound } = await load();
  chooseSound(false);
  playTurnSound();
  expect(started).toEqual([]);
});

it("is silent while moves are repeated by themselves", async () => {
  const { playTurnSound, setQuiet } = await load();
  setQuiet(true);
  playTurnSound();
  expect(started).toEqual([]);
  setQuiet(false);
  playTurnSound();
  expect(started).toHaveLength(2);
});

it("does without a browser that has no sound", async () => {
  vi.stubGlobal("AudioContext", undefined);
  const { playTurnSound } = await load();
  expect(playTurnSound).not.toThrow();
});
