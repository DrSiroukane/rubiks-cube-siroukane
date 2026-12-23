// The English words of the questions, which belong to en.js. The wrong answers get
// how many stickers the tapped piece has, to say what it is.
import { getHour } from "./clock.js";

export const quiz = {
  title: "Can you find it?",
  text: [
    "Answer by tapping the cube. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

const KINDS = {
  1: "That is a centre: it has 1 sticker.",
  2: "That is an edge: it has 2 stickers.",
  3: "That is a corner: it has 3 stickers.",
};

const MEANINGS = {
  R: "right",
  L: "left",
  U: "up",
  D: "down",
  F: "front",
  B: "back",
};

const sayHour = (move) => `12 goes to ${getHour(move)}`;

const WRONG_HOUR =
  "Not there. A letter alone: 12 goes to 3. With a `'` it goes to 9, and with a `2` to 6.";

const sayKind = ({ count }) => KINDS[count];

export const makeQuestions = (nameColours) => {
  const betweenCentres = ({ piece }) =>
    `Not there. Its colours are ${nameColours(piece)}. Find the centres with those colours: its final place is between them.`;

  return {
    corner: {
      ask: "Tap a corner.",
      right: "Right! A corner has 3 stickers.",
      wrong: sayKind,
    },
    edge: {
      ask: "Tap an edge.",
      right: "Right! An edge has 2 stickers.",
      wrong: sayKind,
    },
    centre: {
      ask: "Tap a centre.",
      right:
        "Right! A centre has 1 sticker, and it never goes to another place.",
      wrong: sayKind,
    },
    topLayer: {
      ask: "Tap a piece of the top layer.",
      right: "Right! The top layer is the one with the yellow centre.",
      wrong:
        "That piece is lower. Find the yellow centre, and tap a piece next to it.",
    },
    edgePlace: {
      ask: ({ piece }) =>
        `The ${nameColours(piece)} edge lights up. Where is it when the cube is solved? Tap that place.`,
      right:
        "Right! Its final place is between the two centres of its colours.",
      wrong: betweenCentres,
    },
    letter: {
      ask: ({ letter }) =>
        `Tap the face that \`${letter}\` turns. If you cannot see it, drag the cube.`,
      right: ({ letter }) =>
        `Right! \`${letter}\` is short for ${MEANINGS[letter]}.`,
      wrong: ({ letter }) =>
        `Not that face. \`${letter}\` is short for ${MEANINGS[letter]}.`,
    },
    clock: {
      ask: ({ move }) =>
        `Where does 12 go with \`${move}\`? Tap that number on the cube.`,
      right: ({ move }) => `Right! With \`${move}\`, ${sayHour(move)}.`,
      wrong: WRONG_HOUR,
    },
    hiddenClock: {
      ask: ({ move, letter }) =>
        `Now without numbers. Imagine the clock on the \`${letter}\` face, with 12 at the top. Tap the edge where 12 goes with \`${move}\`.`,
      right: ({ move }) => `Right! With \`${move}\`, ${sayHour(move)}.`,
      wrong: ({ letter }) => `${WRONG_HOUR} Look straight at \`${letter}\`.`,
    },
    whiteEdge: {
      ask: "Tap an edge with white on it.",
      right: "Right! That is one of the four white edges.",
      wrong: ({ count }) =>
        count === 2
          ? "That is an edge, but it has no white."
          : `${KINDS[count]} Look for white on an edge.`,
    },
    flippedPetal: {
      ask: "One white edge in the top layer is flipped. Tap it.",
      right: "Right! Its white sticker faces the side. It should be on top.",
      wrong:
        "Not that one. Look for an edge in the top layer with white on its side, not on top.",
    },
    petal: {
      ask: "Look at the side colours of the white edges on top. One is already above its own centre. Tap it.",
      right:
        "Right! Its side colour matches the centre below it. Now that face can turn twice.",
      wrong:
        "Not that one. Compare the side colour of each white edge with the centre below it. Drag the cube to see all four.",
    },
    whiteCorner: {
      ask: "Tap a white corner in the top layer.",
      right: "Right! You can put that corner in its final place.",
      wrong: ({ count }) =>
        count === 3
          ? "That corner has no white, or it is not in the top layer."
          : `${KINDS[count]} Look for white on a corner.`,
    },
    cornerPlace: {
      ask: ({ piece }) =>
        `The ${nameColours(piece)} corner lights up. Where is it when the cube is solved? Tap that place.`,
      right:
        "Right! In its final place, white is below, and the other two colours match the centres on the sides.",
      wrong:
        "Not there. When the cube is solved, white is below. Look at the other two colours, and find the place between those two centres.",
    },
    noYellow: {
      ask: "Tap an edge in the top layer without yellow.",
      right: "Right! Its final place is in the middle layer.",
      wrong:
        "Not that one. Look at the edges in the top layer. Both stickers count: the one on top and the one on the side.",
    },
    middlePlace: {
      ask: ({ piece }) =>
        `The ${nameColours(piece)} edge lights up. Where is it when the cube is solved? Tap that place.`,
      right:
        "Right! Its final place is in the middle layer, between its two centres.",
      wrong: betweenCentres,
    },
    matchingEdge: {
      ask: "Tap an edge in the top layer that matches the centre below it.",
      right: "Right! Its side colour is the same as that centre.",
      wrong:
        "Not that one. Compare the side colour of each edge on top with the centre below it.",
    },
    placedCorner: {
      ask: "One yellow corner is already in its final place. Tap it.",
      right: "Right! It is between the centres of its colours.",
      wrong:
        "Not that one. The three colours of the corner must be those of the three faces around it, even if it is twisted.",
    },
    twistedCorner: {
      ask: "Tap a corner that is still twisted.",
      right: "Right! Its yellow sticker is not on top.",
      wrong:
        "Not that one. Look at the corners on top: on a twisted one, yellow faces the side.",
    },
    workingCorner: {
      ask: "Where do you hold a twisted corner for `R' D' R D`? Tap that place.",
      right:
        "Right! On top, in front on the right. For the next corner, you turn only the top.",
      wrong: "Not there. It is in the top layer, near your right hand.",
    },
  };
};
