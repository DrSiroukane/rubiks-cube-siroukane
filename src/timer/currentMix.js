// The mix that waits on the timer. Somebody who looks at another page in between has
// the cube in their hands already, so it must still be there when they come back.
const mixes = {};

export const getMix = (cubeSize) => mixes[cubeSize] ?? null;

export const keepMix = (cubeSize, scramble) => {
  mixes[cubeSize] = scramble;
};
