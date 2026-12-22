const countQuarterTurns = (notations) =>
  notations.reduce(
    (count, notation) => count + (notation.endsWith("2") ? 2 : 1),
    0
  );

// Which group the current move belongs to. This counts quarter turns, as the
// user may make a half turn in two steps.
export const getGroupIndex = (groups, { notations, currentIndex }) => {
  let remaining = countQuarterTurns(notations.slice(0, currentIndex));
  const index = groups.findIndex((group) => {
    remaining -= countQuarterTurns(group.split(" "));
    return remaining < 0;
  });
  return index < 0 ? groups.length - 1 : index;
};
