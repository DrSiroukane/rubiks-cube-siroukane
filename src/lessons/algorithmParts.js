// Splits algorithms into parts that are easy to remember, the way cubers write them:
// F (R U R' U') F'. Some have a name, and what is made several times is only shown
// once, with the number of times.
import { invertAlgorithm } from "../logic/moves3x3.js";
import {
  CORNER_CYCLE,
  CORNER_SWAP,
  CORNER_TWIST,
  MIDDLE_LEFT,
  MIDDLE_RIGHT,
  REPEATED,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_EDGE,
  YELLOW_FACE,
} from "./algorithms.js";
import { STEPS } from "./lessons.js";

const LEFT_HAND = "L' U' L U";

// Short ones that come back in many algorithms. Each has its own colour.
const TRIGGERS = {
  [REPEATED]: "rightHand",
  [LEFT_HAND]: "leftHand",
  "R' F R F'": "hammer",
  [CORNER_TWIST]: "lift",
};

// The names are in en.js, under the same ids.
const NAMED = [
  {
    id: "cornerSwap",
    moves: CORNER_SWAP,
    parts: ["R U' R' U'", "R U R' F'", REPEATED, "R' F R"],
  },
  { id: "sandwich", moves: YELLOW_CROSS, parts: ["F", REPEATED, "F'"] },
  { id: "bigSandwich", moves: WIDE_YELLOW_CROSS, parts: ["f", REPEATED, "f'"] },
  { id: "edgeRight", moves: MIDDLE_RIGHT, parts: ["U R U' R'", "U' F' U F"] },
  { id: "edgeLeft", moves: MIDDLE_LEFT, parts: ["U' L' U L", "U F U' F'"] },
  { id: "sune", moves: YELLOW_EDGE, parts: ["R U R' U", "R U2 R'"] },
  {
    id: "antisune",
    moves: YELLOW_FACE.antisune,
    parts: ["R U2 R' U'", "R U' R'"],
  },
  { id: "niklas", moves: CORNER_CYCLE, parts: ["U R U' L'", "U R' U' L"] },
  { id: "rightHand", moves: REPEATED, parts: [REPEATED] },
  { id: "leftHand", moves: LEFT_HAND, parts: [LEFT_HAND] },
  { id: "lift", moves: CORNER_TWIST, parts: [CORNER_TWIST] },
];

const MIN_LENGTH = 6;
// More would not fit in one row.
const MAX_IN_BRACKETS = 5;

const split = (moves) => moves.split(" ").filter(Boolean);

const byLength = (one, other) =>
  split(other.moves).length - split(one.moves).length;

// The lessons already teach the longer algorithms in parts.
let savedKnown = null;
const getKnown = () =>
  (savedKnown ??= [
    ...NAMED,
    ...STEPS.filter(({ moves }) => moves?.length > 1)
      // The words leave out the last turn of the top.
      .flatMap(({ moves }) => [moves, moves.slice(0, -1)])
      .map((parts) => ({ moves: parts.join(" "), parts }))
      .filter(({ moves }) => split(moves).length >= MIN_LENGTH),
  ].sort(byLength));

const startsWith = (notations, start, moves) =>
  split(moves).every((notation, i) => notations[start + i] === notation);

const makeItem = (start, moves, more) => {
  const notations = split(moves);
  return { start, notations, times: 1, colour: TRIGGERS[moves], ...more };
};

const getEnd = ({ start, notations, times }) =>
  start + notations.length * times;

// Two in a row with the same moves are one that is made twice.
const joinRepeated = (items) =>
  items.reduce((joined, item) => {
    const last = joined.at(-1);
    if (
      item.notations.length === 1 ||
      last?.notations.join() !== item.notations.join()
    ) {
      return [...joined, item];
    }
    return [...joined.slice(0, -1), { ...last, times: last.times + 1 }];
  }, []);

const splitWith = (known, notations, offset, splitRest) => {
  const items = [];
  for (let start = 0; start < notations.length;) {
    const found = known.find(({ moves }) =>
      startsWith(notations, start, moves)
    );
    items.push(
      ...(found
        ? splitRest(found, offset + start)
        : [makeItem(offset + start, notations[start])])
    );
    start += found ? split(found.moves).length : 1;
  }
  return items;
};

const TRIGGER_LIST = Object.keys(TRIGGERS).map((moves) => ({ moves }));

const splitByTriggers = (moves, offset) =>
  splitWith(TRIGGER_LIST, split(moves), offset, (found, start) => [
    makeItem(start, found.moves),
  ]);

// A long group can be an algorithm that was taught in parts. Then it keeps those.
const splitLong = (moves, start) => {
  const known = getKnown().find(
    (each) => each.moves === moves && each.parts.length > 1
  );
  return known
    ? splitGroups(known.parts, start)
    : splitByTriggers(moves, start);
};

const splitGroups = (groups, offset = 0) => {
  let start = offset;
  return groups.flatMap((moves) => {
    const items =
      split(moves).length > MAX_IN_BRACKETS
        ? splitLong(moves, start)
        : [makeItem(start, moves)];
    start += split(moves).length;
    return items;
  });
};

// Two parts that are made and then undone, one with one move and one with three. What
// prepares them is undone at the end.
const PAIR_LENGTH = 8;
const MAX_BEFORE = 3;

const splitPair = (notations) => {
  const numBefore = (notations.length - PAIR_LENGTH) / 2;
  if (!Number.isInteger(numBefore) || numBefore < 0 || numBefore > MAX_BEFORE) {
    return null;
  }
  const before = notations.slice(0, numBefore);
  const both = notations.slice(numBefore, numBefore + PAIR_LENGTH / 2);
  const undo = (moves) => invertAlgorithm(moves.join(" "));
  for (const length of [1, 3]) {
    const parts = [both.slice(0, length), both.slice(length)];
    const groups = [
      ...before,
      ...parts.map((part) => part.join(" ")),
      ...parts.map(undo),
      ...split(before.length > 0 ? undo(before) : ""),
    ];
    if (groups.join(" ") === notations.join(" ")) return splitGroups(groups);
  }
  return null;
};

// The parts of one algorithm: [{ start, notations, times, colour }]. A single move is
// a part too.
export const splitAlgorithm = (moves) => {
  const pair = splitPair(split(moves));
  if (pair) return pair;
  const known = getKnown().filter((each) => split(each.moves).length > 4);
  const items = splitWith(known, split(moves), 0, (found, start) =>
    splitGroups(found.parts, start)
  );
  // What is not known can still have known parts.
  const loose = items.every(({ notations }) => notations.length === 1);
  return joinRepeated(loose ? splitByTriggers(moves, 0) : items);
};

const isHolding = (notation) => /^[Uxyz]/.test(notation);

// Only if there is nothing else than algorithms with a name, and turns to hold the
// cube right for them.
const splitByName = (groups) => {
  const notations = split(groups.join(" "));
  // The words are about one group, so do not join two that are not the same.
  const starts = new Map();
  let position = 0;
  groups.forEach((group, index) => {
    starts.set(position, index);
    position += split(group).length;
  });
  const canGoOn = (start, moves) => {
    const index = starts.get(start);
    return (
      index === undefined ||
      (groups[index] === moves && groups[index - 1] === moves)
    );
  };

  const items = [];
  for (let start = 0; start < notations.length;) {
    const named = NAMED.find(({ moves }) =>
      startsWith(notations, start, moves)
    );
    if (!named && !isHolding(notations[start])) return null;
    if (named) {
      const { id, moves, parts } = named;
      const { length } = split(moves);
      let times = 1;
      while (
        startsWith(notations, start + times * length, moves) &&
        canGoOn(start + times * length, moves)
      ) {
        times++;
      }
      items.push(
        makeItem(start, moves, { id, times, parts: splitGroups(parts, start) })
      );
    } else {
      items.push(makeItem(start, notations[start]));
    }
    start = getEnd(items.at(-1));
  }
  return items.some(({ id }) => id) ? items : null;
};

// The parts of the moves that are watched. groups: as the lesson explains them, or
// only one. An item with an id has a name, and its own parts for the first time.
export const splitWatchedMoves = (groups) =>
  splitByName(groups) ??
  (groups.length > 1
    ? joinRepeated(splitGroups(groups))
    : splitAlgorithm(groups[0]));

// The names that were shown in some steps, so that a learner knows them.
export const findNames = (steps) => [
  ...new Set(
    steps
      .filter(({ moves }) => moves)
      .flatMap(({ moves }) => splitByName(moves) ?? [])
      .flatMap(({ id }) => id ?? [])
  ),
];

// Learners make a half turn with two quarter turns. Returns where the moves end, or
// null if they are not here. isWhole: false if the last ones may still be missing.
const matchMade = (notations, start, moves, isWhole = true) => {
  let position = start;
  for (const wanted of split(moves)) {
    if (position >= notations.length) return isWhole ? null : position;
    const made = notations[position];
    if (made === wanted) {
      position++;
      continue;
    }
    if (!wanted.endsWith("2")) return null;
    const [layer] = wanted;
    if (made !== layer && made !== `${layer}'`) return null;
    const isHalf = !isWhole && position + 1 === notations.length;
    if (!isHalf && notations[position + 1] !== made) return null;
    position += isHalf ? 1 : 2;
  }
  return position;
};

// The moves that a learner made: [{ start, end, id, times, lastStart }] for what has one
// of these names, and [{ start, end, isStarted }] for the others. isStarted: these are
// the first moves of one more time.
export const splitMadeMoves = (notations, names) => {
  const known = NAMED.filter(({ id }) => names.includes(id));
  const items = [];
  for (let start = 0; start < notations.length;) {
    const last = items.at(-1);
    const named = known.find(
      ({ moves }) => matchMade(notations, start, moves) !== null
    );
    if (named) {
      const { id, moves } = named;
      const end = matchMade(notations, start, moves);
      if (last?.id === id) {
        Object.assign(last, { end, times: last.times + 1, lastStart: start });
      } else {
        items.push({ start, end, id, times: 1, lastStart: start });
      }
      start = end;
      continue;
    }
    const again = known.find(({ id }) => id === last?.id);
    const isStarted =
      Boolean(again) &&
      matchMade(notations, start, again.moves, false) === notations.length;
    const end = isStarted ? notations.length : start + 1;
    items.push({ start, end, isStarted });
    start = end;
  }
  return items;
};

// Which of its times an item is in: 0 before the first one.
export const getRound = (item, currentIndex) => {
  const { start, notations, times } = item;
  if (currentIndex < start) return 0;
  const round = Math.floor((currentIndex - start) / notations.length) + 1;
  return Math.min(times, round);
};

export const isInItem = (item, index) =>
  index >= item.start && index < getEnd(item);
