// All the words of the 4x4 lessons. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks.

const COUNTS = [
  "None",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
];

// Why the 4x4 solver makes each part of a solution. The rest is like on a 3x3.
export const makeBigExplanations = (nameColours, nameColour) => ({
  bigCentre: ({ colour, count, numCentres }) =>
    count === numCentres
      ? `Now the ${nameColour(colour)} centre is complete, on top.`
      : `${COUNTS[count]} of the ${COUNTS[numCentres].toLowerCase()} ${nameColour(colour)} centre pieces ${count === 1 ? "is" : "are"} on top after this.`,
  bigPair: ({ pieces, isOver }) =>
    `Bring the halves of the ${nameColours(pieces[0])} edge to the front, one on the left and one on the right. ${
      isOver
        ? "One is up and the other is down, so turn the right one over with `R U R' F R' F' R`. Then pair them"
        : "Both are in the upper half, so pair them"
    } with \`u' R U R' F R' F' R u\`.${pieces.length > 1 ? " Another edge gets paired too." : ""}`,
  bigFlip: () =>
    "An odd number of yellow edges is on top. That cannot happen on a 3x3: one edge is flipped. Hold it in front and do `r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`.",
  bigSwap: () =>
    "The corners cannot be placed: two pieces are swapped, which cannot happen on a 3x3. Do `r2 F2 U2 r2 R2 U2 F2 r2`. Then match the yellow edges again.",
});

export const bigLessons = {
  bigMeet: {
    title: "Meet the 4x4",
    steps: {
      pieces: {
        title: "What is new",
        text: [
          "The 8 corners are the same as on a 3x3. But every edge now has two halves, and every centre has four pieces.",
          "There is no piece in the middle of a face that stays where it is. So you have to build the centres yourself.",
          "You should know how to solve a 3x3 first. Everything else is in these lessons.",
        ],
      },
      wide: {
        title: "Turn two layers",
        text: [
          "Some turns take two layers together: `r` is the right two layers, and `u` the upper two. They have two names, r or Rw, and u or Uw. Choose the one that you like in the settings.",
          "With a finger or the mouse, start on an inner layer: it takes the outer one along. Start on an outer layer to turn only that one.",
        ],
        notes: [
          "`r` turns the right half, like `R`.",
          "`r'` turns it back.",
          "`u` turns the upper half, like `U`.",
          "`u'` turns it back.",
        ],
      },
      plan: {
        title: "The plan: make it a 3x3",
        text: [
          "1. Build the six centres.",
          "2. Join the two halves of every edge.",
          "3. Now it looks like a 3x3 with big centres and long edges. Turn only the outer layers, and solve it like one.",
          "Two things can go wrong at the end that never happen on a 3x3. Cubers call them parity, and there is one algorithm for each.",
        ],
      },
    },
  },
  bigFirst: {
    title: "1. White and yellow centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "First we build the white centre, and then the yellow one on the opposite side.",
          "Only the colours count. All white centre pieces are the same, so any of them may go anywhere in the white centre.",
          "Cubers call this way reduction: you first make the big cube as simple as a 3x3.",
        ],
      },
      lift: {
        title: "Bring two up at once",
        text: [
          "Build the white centre on top. Here half of it is done, on the left.",
          "The other two white pieces are in front, one above the other in the right half. `r` brings them up together.",
        ],
        notes: ["The right half goes up, and white is complete."],
      },
      turnFirst: {
        title: "Next to each other",
        text: [
          "Here the two white pieces in front are next to each other. Then `r` would take only one of them along.",
          "So turn the front first, until they are above each other in the right half.",
        ],
        notes: [
          "Turn the front, and the pieces stand above each other on the right.",
          "Bring them up.",
        ],
      },
      opposite: {
        title: "Yellow, without losing white",
        text: [
          "`r U2 r'`",
          "Now white is below and must stay complete. But `r` also takes half of the white centre away.",
          "The trick is to go up, turn the top, and come back. Before you start, turn the top until the half that is free is on the left.",
        ],
        notes: [
          "Bring two yellow pieces up. The other two go to the back, and white comes apart for a moment.",
          "Turn the top twice. Now the new pieces are on the left, where `r` cannot reach them.",
          "Come back. White is complete again, and so is yellow.",
        ],
      },
      single: {
        title: "Only one is missing",
        text: [
          "It works in the same way with a single piece. Turn the top only once, and one piece changes places.",
          "Before you start, turn the top until the free place is at the back on the left. And turn the front until the piece is at the bottom on the right.",
        ],
        notes: [
          "Bring the last yellow piece up.",
          "A quarter turn of the top.",
          "Come back. Both centres are complete.",
        ],
      },
      practice: {
        title: "Practise: finish yellow",
        text: [
          "White is complete, below. Bring the yellow pieces up with `r U2 r'` or `r U r'`.",
          "Are they on another side? Use `y` to bring that side to the front.",
        ],
      },
      mixed: {
        title: "Practise: both centres",
        text: [
          "This cube is fully scrambled. Find the face with the most white pieces, hold it on top, and add the others.",
          "Then turn the cube over with `x2`, and build yellow on top.",
        ],
      },
    },
  },
  bigSides: {
    title: "2. The other four centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Four centres are left: green, orange, blue and red. White and yellow stay complete from now on.",
        ],
      },
      order: {
        title: "The right order",
        text: [
          "On a 3x3 the centres are always in the right place. Here you decide, so remember the order.",
          "With white below and green in front, orange is on the right, blue at the back and red on the left.",
          "If you forget it, look at a corner: it shows which colours belong next to each other.",
        ],
      },
      hold: {
        title: "White on the left",
        text: [
          "Hold white on the left and yellow on the right. Now `r` only spins the yellow centre, and that does no harm.",
          "The four open centres are on top, in front, below and at the back. Use the same moves as before, and `x` to bring the next one to the top.",
        ],
        notes: [
          "Turn the cube, so that white is on the left.",
          "Up, turn the top twice, and back. Two pieces change places.",
        ],
      },
      single: {
        title: "The last two centres",
        text: [
          "The first centre is easy, and the second one goes next to it in the right order.",
          "At the end two centres next to each other are left. Hold one on top and the other in front. Every piece that you bring up sends one back, so both get complete together.",
        ],
        notes: ["One piece from the front and one from the top change places."],
      },
      practice: {
        title: "Practise: the last pieces",
        text: [
          "Start with `z`, so that white is on the left. Hold an open centre on top and use `r U2 r'` or `r U r'`.",
        ],
      },
      mixed: {
        title: "Practise: all four",
        text: [
          "White and yellow are complete. Build the other four centres in the right order: green, orange, blue, red.",
        ],
      },
    },
  },
  bigEdges: {
    title: "3. Pair the edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "There are 24 half edges, and always two of them have the same two colours. Now we join them. Cubers call the halves wings, and this stage edge pairing.",
          "Turning a single face never breaks a centre or a pair. So you can turn the faces as much as you like to bring two halves together.",
        ],
      },
      halves: {
        title: "Find two halves",
        text: [
          "Look at the front. On the left edge, the upper half is green and orange. On the right edge, the upper half is green and orange too. Drag the cube to see the left side.",
          "This is what you want: one half on the left, the other on the right, and both up. Turn the faces until you have that.",
        ],
      },
      pair: {
        title: "One algorithm for every edge",
        text: [
          "`u' R U R' F R' F' R u`",
          "It always takes the upper half on the left to the edge on the right. Nothing else comes apart, as long as the left and the right edge are not paired yet.",
          "The last two edges get paired together, like here.",
        ],
        notes: [
          "Turn the upper half. The centres come apart, but only for a moment.",
          "These moves turn the edge on the right over.",
          "Now it is back in its place, upside down.",
          "Turn the upper half back. Everything fits.",
        ],
      },
      over: {
        title: "One up, one down",
        text: [
          "`R U R' F R' F' R`",
          "Here one green and orange half is up on the left, but the other is down on the right. So first turn the right edge over.",
          "You already know these moves: they are the middle of the algorithm.",
        ],
        notes: [
          "Turn the right edge over. Now both halves are up.",
          "Pair them.",
        ],
      },
      practice: {
        title: "Practise: the last edges",
        text: [
          "Bring the two halves to the front, both up. Then do `u' R U R' F R' F' R u`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "All the centres are complete. Pair the edges, one after the other. Use only faces and `y` to bring the halves to the front.",
        ],
      },
    },
  },
  bigRest: {
    title: "4. Now it is a 3x3",
    steps: {
      goal: {
        title: "You know the rest",
        text: [
          "The centres are complete and the edges are paired. From now on turn only single faces, and the cube works like a 3x3.",
          "Solve it with the method that you know: the white cross, the corners, the middle layer, and the yellow top.",
        ],
      },
      mixed: {
        title: "Practise: solve it like a 3x3",
        text: [
          "Everything is paired. Finish the cube. If you need help, the app uses the beginner method of the 3x3 lessons.",
        ],
      },
    },
  },
  bigFlip: {
    title: "5. One edge is flipped",
    steps: {
      look: {
        title: "Three yellow edges?",
        text: [
          "You reach the yellow cross, and one or three edges are yellow on top. On a 3x3 it is always none, two or four.",
          "Here the edge in front is upside down. You did nothing wrong: it happens in half of all solves, and you cannot see it while you pair the edges. Cubers call it OLL parity.",
        ],
      },
      moves: {
        title: "Turn one edge over",
        text: [
          "`r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`",
          "Hold the flipped edge in front, on top. If only one edge is yellow, hold any other one in front.",
          "It looks long, but every second move is `U2`. The lower layers come back at the end.",
        ],
        notes: [
          "Start on the right, and turn the whole cube with `x`.",
          "Twice right, then back.",
          "The only time that the left side turns.",
          "Right and back again.",
          "One last time, and the edge is turned over.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the top until the flipped edge is in front. Then do `r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
    },
  },
  bigSwap: {
    title: "6. Two edges are swapped",
    steps: {
      look: {
        title: "Almost solved",
        text: [
          "Everything is right, but two edges have changed places: in front and at the back. On a 3x3 this is impossible.",
          "With the beginner method you notice it a little earlier: you place the yellow corners, and exactly two are right. Or none is right, even after you did the moves once.",
          "This also happens in half of all solves. Cubers call it PLL parity.",
        ],
      },
      moves: {
        title: "Swap them",
        text: [
          "`r2 F2 U2 r2 R2 U2 F2 r2`",
          "These moves swap the edges in front and at the back on top. They are the same forwards and backwards.",
          "If you did not get to the end yet, do them anyway. Then match the yellow edges again, and go on.",
        ],
        notes: [
          "Two layers turn twice.",
          "The front, then the top.",
          "The inner layer alone: two layers there, and the outer one back.",
          "The top, then the front.",
          "Two layers again. Solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the cube or the top until one of the two edges is in front. Then do `r2 F2 U2 r2 R2 U2 F2 r2`.",
        ],
      },
    },
  },
  bigSolve: {
    title: "Your first 4x4 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "Here is a scrambled 4x4. Take your time: a first solve can take half an hour. The app remembers what you learned, but not this cube.",
          "The buttons show the moves that you need for the stage that you are in. For all other moves, swipe on the cube or drag with the mouse.",
        ],
      },
    },
  },
};
