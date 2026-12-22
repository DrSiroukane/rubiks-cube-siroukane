const countQuarterTurns = (notations) =>
  notations.reduce(
    (count, notation) => count + (notation.endsWith("2") ? 2 : 1),
    0
  );

// Everything here counts quarter turns instead of moves, as the user may make a
// half turn in two steps.

// Where each group ends, e.g. [3, 4] for ["R U2", "F"].
const getGroupEnds = (groups) => {
  let end = 0;
  return groups.map((group) => (end += countQuarterTurns(group.split(" "))));
};

const getPositionAfter = (notations, numQuarterTurns) => {
  let count = 0;
  const index = notations.findIndex((notation) => {
    if (count >= numQuarterTurns) return true;
    count += countQuarterTurns([notation]);
    return false;
  });
  return index < 0 ? notations.length : index;
};

// Which group the current move belongs to.
export const getGroupIndex = (groups, { notations, currentIndex }) => {
  const numDone = countQuarterTurns(notations.slice(0, currentIndex));
  const index = getGroupEnds(groups).findIndex((end) => numDone < end);
  return index < 0 ? groups.length - 1 : index;
};

// The positions in the list of moves where a group starts and ends.
export const getGroupRange = (groups, groupIndex, notations) => {
  const ends = getGroupEnds(groups);
  return {
    start: getPositionAfter(notations, ends[groupIndex - 1] ?? 0),
    end: getPositionAfter(notations, ends[groupIndex]),
  };
};
