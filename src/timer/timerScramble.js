import { formatSingmaster, generateFaceTurnScramble } from "../logic/notation";
import { makeRandomScramble } from "../logic/solver";

const NUM_TURNS = 25;

// Many random turns are nearly as good, for when the solver cannot be loaded.
export const makeTimerScramble = async () => {
  try {
    return await makeRandomScramble();
  } catch (error) {
    console.error("Failed to make a random scramble:", error);
    return formatSingmaster(generateFaceTurnScramble(NUM_TURNS));
  }
};
