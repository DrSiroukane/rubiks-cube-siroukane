// The English words of the lessons about a pyramid, which belong to en.js.
import { getShownLetter } from "../pyramid/pyramidColours.js";
import { quiz as quizOfCube } from "./enQuestions.js";

const colours = { D: "yellow", F: "green", L: "red", R: "blue" };

const nameColours = (piece) =>
  [...piece].map((letter) => colours[getShownLetter(letter)]).join(" and ");

const KINDS = {
  4: "That is a tip: it sits at the very end of a corner.",
  3: "That is a centre: it has 3 stickers, just below a tip.",
  2: "That is an edge: it has 2 stickers.",
};

const sayKind = ({ count }) => KINDS[count];

const cornerQuestion = {
  ask: ({ letter }) => `Tap the corner that \`${letter}\` turns.`,
  right: ({ letter }) => `Right! \`${letter}\` turns that corner.`,
  wrong:
    "Not that one. `U` is on top (up), `L` on the left, `R` on the right, and `B` at the back.",
};

export const pyramidQuestions = {
  pyraTip: {
    ask: "Tap a tip.",
    right: "Right! A tip is the smallest piece, and it can turn alone.",
    wrong: sayKind,
  },
  pyraCentre: {
    ask: "Tap a centre.",
    right: "Right! A centre is just below a tip, and it has 3 stickers.",
    wrong: sayKind,
  },
  pyraEdge: {
    ask: "Tap an edge.",
    right: "Right! An edge has 2 stickers.",
    wrong: sayKind,
  },
  pyraFrontCorner: cornerQuestion,
  pyraFarCorner: cornerQuestion,
};

const PUT_EDGE = ({ piece }) =>
  `The gap is below in front, for the ${nameColours(piece)} edge. Turn the top until its ${colours[getShownLetter(piece.replace("D", ""))]} sticker faces you.`;

export const pyramidExplanations = {
  pyraTip: () =>
    "This tip does not match the centre below it. One turn is enough. Its small letter turns only the tip.",
  pyraCentre: () =>
    "The yellow sticker of this centre is not below yet. Turn its corner once.",
  pyraFromLeft: (note) =>
    `${PUT_EDGE(note)} The edge is on the left: \`R U' R'\`.`,
  pyraFromRight: (note) =>
    `${PUT_EDGE(note)} The edge is on the right: \`L' U L\`.`,
  pyraOut: ({ piece }) =>
    `The ${nameColours(piece)} edge is already below, but not the right way. Hold it in front and do \`R U' R'\`: it comes to the top.`,
  pyraMatch: () =>
    "Turn the top until the colours of the top centre match the sides below.",
  pyraCycle: () =>
    "No edge on top is in its final place. `R U R' U R U R'` moves all three round, and then they are.",
  pyraCycleTwice: () =>
    "No edge on top is in its final place. Do `R U R' U R U R'` and look again. This time it takes the moves twice.",
  pyraFlipTwo: () =>
    "Two edges are flipped. Hold them on the left and on the right of the front, with the finished edge at the back. Then do `R' L R L' U L' U' L`.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Answer by tapping the pyramid. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

export const pyramidLessons = {
  pyraMeet: {
    title: "Meet the pyramid",
    steps: {
      shape: {
        title: "Four sides, four colours",
        text: [
          "This is the Pyraminx: a cousin of the cube with only 4 sides. Each side gets one colour: green, red, blue and yellow.",
          "It looks harder than a cube, but it is much easier. Many children learn it in one afternoon.",
          "Have a real one? Take it in your hand and compare.",
        ],
      },
      tips: {
        title: "The 4 tips",
        text: [
          "Now only the tips have their colours. Every corner ends in one.",
          "A tip turns alone and does not move anything else. So the tips are never a problem: one turn, and they are right.",
        ],
      },
      centres: {
        title: "The 4 centres",
        text: [
          "Just below each tip is a centre, with 3 stickers. It turns on the spot, but it never goes to another corner.",
          "So the centres show you which colours belong together there.",
        ],
      },
      edges: {
        title: "The 6 edges",
        text: [
          "Between the corners are the edges, with 2 stickers each. There are only 6.",
          "They are the only pieces that travel. Solving the pyramid means: bring 6 edges to their final places.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "In these lessons yellow is always below, like the floor. Green is in front of you, red on the left and blue on the right.",
          "On some pyramids the colours are in other places. That changes nothing: choose one side to be below, and it takes the place of yellow.",
        ],
      },
      quiz,
    },
  },
  pyraMoves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "One letter for each corner",
        text: [
          "A letter turns a corner: its tip, its centre and the 3 edges around it.",
          "Look straight at the tip of that corner. The letter alone turns it clockwise, like the hands of a clock. With a `'` it turns the other way.",
        ],
        notes: [
          "`U` is the top corner (up). `U'` turns it back.",
          "`L` is the left corner. `L'` turns it back.",
          "`R` is the right corner. `R'` turns it back.",
          "`B` is the corner at the back. `B'` turns it back.",
        ],
      },
      three: {
        title: "Three times is all the way round",
        text: [
          "A corner has only 3 positions. After three turns the same way, everything is as it was.",
          "So two turns one way are the same as one turn the other way. That is why you never need more than one.",
        ],
        notes: ["Once.", "Twice: one turn is missing.", "Three times: solved."],
      },
      small: {
        title: "Small letters: only the tip",
        text: [
          "A small letter turns only the tip of that corner. Nothing else moves.",
        ],
        notes: [
          "`u` turns the top tip, and `u'` turns it back.",
          "`l` turns the left tip.",
          "`r` turns the right tip.",
          "Compare: the big `R` turns the whole corner.",
        ],
      },
      quiz,
      whole: {
        title: "Turn the whole pyramid",
        text: [
          "`y` turns the whole pyramid in your hands. Nothing gets mixed up: it only brings another side to the front, and yellow stays below.",
        ],
        notes: [
          "`y` turns the pyramid like `U`. Blue comes to the front.",
          "`y'` turns it back.",
        ],
      },
      practice: {
        title: "Your first turn",
        text: [
          "This pyramid is one move away from solved. Find the corner or the tip that does not match, and turn it.",
          "Swipe on it, or drag with the mouse: on a tip only the tip turns, and below it the whole corner. Or use the buttons.",
          "Turned the wrong way? Turn on in the same direction, and it is right.",
        ],
      },
    },
  },
  pyraTips: {
    title: "1. Tips and centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "First the easy pieces. Every tip matches the centre below it, and the 3 lower centres show yellow at the bottom.",
          "Each of them needs one turn at most. The grey edges do not matter yet.",
        ],
      },
      tips: {
        title: "Turn the tips",
        text: [
          "Look at a tip and at the centre below it. On each side, both must have the same colour.",
          "If not, turn the tip once. If it still does not match, turn it once more.",
        ],
        notes: [
          "`u'`: the top tip matches.",
          "`l`: the left tip matches.",
          "`r`: the right tip matches.",
        ],
      },
      centres: {
        title: "Yellow to the bottom",
        text: [
          "Now the 3 corners below: left, right and back. Each centre there has one yellow sticker.",
          "Do you see that yellow on a side? Then turn the corner until it is at the bottom.",
          "The top centre has no yellow. We turn that one later.",
        ],
        notes: [
          "`L'` brings the yellow of the left centre to the bottom.",
          "`R` does it on the right.",
          "`B` does it at the back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the tips until they match, and the 3 lower centres until their yellow is at the bottom. Small letters turn only a tip.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "This pyramid is fully scrambled. Do the same: first the tips, then the 3 lower corners.",
        ],
      },
    },
  },
  pyraBottom: {
    title: "2. The yellow side",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "You are looking from below. The whole yellow side is finished, and the colours around it match too.",
          "The centres are right already, so only 3 yellow edges are missing.",
        ],
      },
      find: {
        title: "Which edge goes there?",
        text: [
          "Look at the gap below in front. The centres on its left and on its right are green, so it needs the yellow and green edge.",
          "Here that edge is on top, on the left of the front. Its green sticker faces you, and its yellow one faces left.",
        ],
      },
      fromLeft: {
        title: "From the left: three moves",
        text: [
          "The green sticker faces you, and the edge is on the left. Then do `R U' R'`.",
        ],
        notes: [
          "`R` opens the gap: the right corner turns up.",
          "`U'` brings the edge to it.",
          "`R'` takes the edge down. Done!",
        ],
      },
      fromRight: {
        title: "From the right: the mirror image",
        text: [
          "The green sticker faces you, and the edge is on the right. Then do `L' U L`.",
        ],
        notes: [
          "`L'` opens the gap: the left corner turns up.",
          "`U` brings the edge to it.",
          "`L` takes the edge down. Done!",
        ],
      },
      turnFirst: {
        title: "Yellow faces you? Turn the top",
        text: [
          "It is the right edge, but its yellow sticker faces you. Or it is at the back, where you do not see it from the front.",
          "Turn the top until the green sticker faces you. That always works. Then the edge is on the left or on the right, and you know the moves.",
        ],
        notes: [
          "`U'` brings the edge to the right, and now green faces you.",
          "`L' U L`, as before.",
        ],
      },
      stuck: {
        title: "Already below, but wrong?",
        text: [
          "Sometimes a yellow edge is already below, but flipped or in the wrong place. Hold it in front and do `R U' R'`. That brings it to the top.",
          "Then put it in like any other edge.",
        ],
        notes: [
          "This edge is in its final place, but flipped. `R U' R'` takes it out.",
          "Turn the top until green faces you.",
          "The edge is on the right: `L' U L`.",
        ],
      },
      practice: {
        title: "Practise: one edge",
        text: [
          "One yellow edge is missing. Is the gap not in front? Turn the whole pyramid with `y`.",
          "Turn the top until the colour of the front faces you on that edge. On the left: `R U' R'`. On the right: `L' U L`.",
        ],
      },
      mixed: {
        title: "Practise: the whole yellow side",
        text: [
          "Tips and centres are done. Put in the 3 yellow edges, one after the other. Bring the next gap to the front with `y`.",
        ],
      },
    },
  },
  pyraPlaces: {
    title: "3. The last three edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only 3 edges are left, all of them on top. Now each one goes to its final place: between the two sides that have its colours.",
          "An edge may still be flipped. We fix that in the last stage.",
        ],
      },
      match: {
        title: "First turn the top right",
        text: [
          "Look at the top centre. Turn the top until its colours match the sides below.",
          "Then look at the 3 edges. Either all of them are in their final places, or none of them.",
        ],
        notes: ["Now green is above green, red above red and blue above blue."],
      },
      once: {
        title: "Seven moves that go round",
        text: [
          "No edge is in its final place? Then do `R U R' U R U R'`. The 3 edges move round, and everything else stays.",
          "It does not matter which side is in front, as long as yellow is below.",
        ],
        notes: [
          "`R U R'`: the edges leave their places.",
          "`U` turns the top on.",
          "`R U R'` again. The 3 edges are in their final places.",
        ],
      },
      twice: {
        title: "Still not? Once more",
        text: [
          "The edges only move round in one direction. If they have to go the other way, do the same moves twice.",
          "You do not have to know it before: do them once and look again.",
        ],
        notes: [
          "Once: still no edge is in its final place.",
          "The second time: now all of them are.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the top until its centre matches. Then do `R U R' U R U R'` once or twice.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "The yellow side is done. Bring the 3 last edges to their final places. Some of them may stay flipped.",
        ],
      },
    },
  },
  pyraFlip: {
    title: "4. Two flipped edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All the edges are in their final places. Now either the pyramid is solved, or exactly 2 edges are flipped. It is never only one.",
        ],
      },
      moves: {
        title: "Eight moves to flip both",
        text: [
          "Hold the two flipped edges on the left and on the right of the front. The finished edge is at the back.",
          "Then do `R' L R L' U L' U' L`.",
        ],
        notes: [
          "`R' L R L'`: right, left, right back, left back.",
          "`U L' U' L`: top, left, top back, left back. Solved!",
        ],
      },
      holding: {
        title: "Hold it the right way first",
        text: [
          "Here a finished edge is in front. Turn the whole pyramid until that edge is at the back.",
          "Then both flipped edges are in front of you, one on each side.",
        ],
        notes: [
          "`y` brings the finished edge to the back.",
          "Now the first four moves.",
          "And the last four. Solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the pyramid with `y` until the finished edge is at the back. Then do `R' L R L' U L' U' L`.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "Every edge is in its final place, but 2 are flipped. Look from all sides first, and then finish the pyramid!",
        ],
      },
    },
  },
  pyraSolve: {
    title: "Your first whole solve",
    steps: {
      full: {
        title: "Solve the whole pyramid",
        text: [
          "You know every stage now. Here is a scrambled pyramid: solve it from start to finish.",
          "The list shows which stages are done. A tick can go away in the middle of a sequence and come back at the end.",
          "Have a real one? Scramble it, and do the same in your hands.",
        ],
      },
    },
  },
};

// Typing in the colours of a real pyramid. The rest is the same as for a cube.
export const ownPyramid = {
  sideTitle: (number, side) => `Side ${number} of 4: ${side}`,
  howToHold: {
    F: "The centres are the pieces just below the tips. One of them has no yellow: hold that corner on top. Any side can be the front, but remember it.",
    R: "Turn the whole pyramid to the left, so that its right side faces you. The top stays on top.",
    L: "Turn it to the left again. The top stays on top.",
    D: "Go back to the front. Then tip the bottom towards you, so that one corner points down.",
  },
  confirmClear: "Remove all the colours of this pyramid?",
  solveNow: "Compare it with your pyramid, and then solve it.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} is there ${count} times, but it must be ${needed} times. Compare each side with your pyramid again.`,
    noSuchPiece:
      "The marked stickers have colours that are never together like this on one piece. Compare them with your pyramid again.",
    twice:
      "Two of the marked pieces have the same colours, but there is only one of each piece. Compare them with your pyramid again.",
    flippedEdge:
      "All the pieces are there, but one edge is the wrong way round, and no turn can do that. Compare the edges with your pyramid again. If they are right, somebody has taken the pyramid apart. Take out any edge, turn it round, and correct its colours here.",
    swappedPieces:
      "All the pieces are there, but two edges have changed places, and no turn can do that. Compare each side with your pyramid again. If all is right, somebody has taken the pyramid apart. Take out any two edges, swap them, and correct their colours here.",
  },
  finished: "This pyramid is solved. To solve another one, change the colours.",
  check: {
    title: "Does yours look like this?",
    holdMiniAtStart:
      "Hold your pyramid like this one. The corner on top is the one without yellow just below its tip. Then turn it until the front is the same.",
    holdMini: "Hold your pyramid the same way as this one.",
    look: "Compare all the sides that you see. The button beside the pyramid shows the others.",
    broken:
      "It looks scrambled now. That is normal here, and it comes back at the end. But yours must look the same.",
    different: "It looks different",
    endTitle: "Is yours solved too?",
    solved: "Yes, solved!",
    help: "Look at it again like this. Is it the same now? If you stopped in the middle, look at the last moves again.",
    nowSame: "Now it is the same",
    lostTitle: "Then we start from your pyramid",
    lostWithoutCentres:
      "That does not matter. Type in all the colours again, and the app finds the way from there.",
  },
};
