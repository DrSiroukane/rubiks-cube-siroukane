// Where to look at the cube from all sides before the moves go on. On the last layer,
// what to do often depends on the back, which cannot be seen from the front.
import { getGroupRange } from "./moveGroups.js";
import { SOLVED } from "./lessons.js";
import { getStage } from "./stages.js";

const doSidesMatter = (stageId) =>
  Boolean(stageId) && stageId !== SOLVED && getStage(stageId).sidesMatter;

const getGroupsToLookAt = (step, parts) => {
  // In a solution, once for each stage.
  if (parts) {
    const stageIds = parts.map(({ stage }) => stage);
    return [...new Set(stageIds)]
      .filter(doSidesMatter)
      .map((stageId) => stageIds.indexOf(stageId));
  }
  if (step.isDemo || !doSidesMatter(step.goal)) return [];
  return step.lookRound ?? [0];
};

// For an exercise, before the user starts. Those that begin with an earlier stage
// have the last layer much later, when the user is already turning.
export const findLookPositionsOfPractice = ({ mixedStage, goal, isMemory }) =>
  !isMemory && doSidesMatter(mixedStage ?? goal) ? [0] : [];

// The positions in the list of moves, for a step or for the solution of a case.
export const findLookPositions = (step, { solution, parts }) => {
  if (!solution) return [];
  const groups = parts?.map(({ moves }) => moves) ?? step.moves ?? [solution];
  const notations = groups.join(" ").split(" ").filter(Boolean);
  return getGroupsToLookAt(step, parts).map(
    (index) => getGroupRange(groups, index, notations).start
  );
};
