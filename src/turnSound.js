// A soft click at the end of each turn, like a real cube. It is made here, so there is
// no file to load. The settings can switch it off.
import { getAppearance } from "./appearance";

// In seconds, and in Hertz.
const LENGTH = 0.05;
const CLICK = 2300;
const BODY = 210;

const VOLUME = 0.22;

let context = null;
let noise = null;
let isQuiet = false;

// While the app repeats a few moves over and over, the sound would only disturb.
export const setQuiet = (quiet) => {
  isQuiet = quiet;
};

const makeNoise = () => {
  const length = Math.ceil(LENGTH * context.sampleRate);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const values = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    // Loud at first, and gone at the end.
    values[i] = (2 * Math.random() - 1) * (1 - i / length) ** 4;
  }
  return buffer;
};

const fadeOut = (volume, start) => {
  const gain = context.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + LENGTH);
  gain.connect(context.destination);
  return gain;
};

const play = () => {
  const start = context.currentTime;

  const click = context.createBufferSource();
  click.buffer = noise;
  // Never twice exactly the same.
  click.playbackRate.value = 0.9 + 0.2 * Math.random();
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = CLICK;
  click.connect(filter).connect(fadeOut(VOLUME, start));
  click.start(start);

  const body = context.createOscillator();
  body.frequency.value = BODY;
  body.connect(fadeOut(VOLUME / 3, start));
  body.start(start);
  body.stop(start + LENGTH);
};

export const playTurnSound = () => {
  if (isQuiet || !getAppearance().hasSound) return;
  const { AudioContext } = window;
  // Browsers only allow it after a tap, and not every one has it.
  if (!AudioContext || navigator.userActivation?.hasBeenActive === false)
    return;
  try {
    context ??= new AudioContext();
    noise ??= makeNoise();
    if (context.state === "suspended") context.resume();
    play();
  } catch (error) {
    console.warn("No sound:", error);
  }
};
