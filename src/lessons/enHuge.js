// All the words of the 5x5 lessons. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks.

// Why the 5x5 solver makes each part of a solution. The centres have the same
// words as on a 4x4, and the rest is like on a 3x3.
export const makeHugeExplanations = (nameColours) => ({
  hugeJoin: ({ piece, count, isUp, isOver }) =>
    [
      `Bring the middle of the ${nameColours(piece)} edge to the front on the right, and one of its outer parts to the front on the left.`,
      ...(isOver
        ? [
            "They show the same colour in front, so turn the right edge over with `R U R' F R' F' R`.",
          ]
        : []),
      `The outer part is ${isUp ? "up, so `u' R U R' u`" : "down, so `d R U R' d'`"} joins them.`,
      ...(count === 3 ? ["Now this edge is complete."] : []),
    ].join(" "),
  hugeExchange: ({ isOver }) =>
    `Bring two edges that are not finished to the front.${isOver ? " Turn the right one over with `R U R' F R' F' R`." : ""} Then \`u' R U R' F R' F' R u\` exchanges two outer parts: the upper one on the left and the lower one on the right.`,
  hugeFlip: () =>
    "Both outer parts of this edge are the wrong way round. Hold it in front, on top, and do `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
});

export const hugeLessons = {
  hugeMeet: {
    title: "Meet the 5x5",
    steps: {
      pieces: {
        title: "What is new",
        text: [
          "The 8 corners are the same as ever. Each edge has three parts: a middle and two outer parts. Each centre has nine pieces.",
          "One thing is easier than on a 4x4: the piece in the middle of each face never leaves its place. So you always know which colour a centre must get, like on a 3x3.",
          "It helps a lot if you did the 4x4 lessons first.",
        ],
      },
      moves: {
        title: "The layers",
        text: [
          "`r` turns the right two layers and `l` the left two, like on a 4x4. `M` is only the layer in the middle, and it goes the same way as `L`.",
          "With a finger or the mouse, start on the middle layer to turn it alone. The layer next to a face takes that face along.",
        ],
        notes: [
          "`r` turns two layers, like `R`.",
          "`r'` turns them back.",
          "`l'` turns the left two layers up in front.",
          "`l` turns them back.",
          "`M'` turns the middle layer up in front.",
          "`M` turns it back.",
        ],
      },
      plan: {
        title: "The plan: make it a 3x3",
        text: [
          "1. Build the six centres.",
          "2. Join the three parts of every edge.",
          "3. Turn only the outer layers, and solve it like a 3x3.",
          "At the end nothing strange can happen, as every edge has a real middle. The one special case of the 5x5 comes earlier, at the very last edge.",
        ],
      },
    },
  },
  hugeFirst: {
    title: "1. White and yellow centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Build the white centre around the white middle piece, and then the yellow one on the other side.",
          "Hold the centre that you build on top. There are two kinds of pieces: at the corners of the centre, and at its sides. They never change places with each other.",
          "As on the 4x4, this way is called reduction.",
        ],
      },
      three: {
        title: "Three at once",
        text: [
          "`r U2 r'`",
          "This is the same as on a 4x4. Here three yellow pieces stand in a row in front, to the right of the middle. The free row on top is on the left.",
          "Up, turn the top twice, and back. White stays complete, below.",
        ],
        notes: [
          "Bring the three pieces up.",
          "Turn the top twice. Now they are on the left, where `r` cannot reach them.",
          "Come back. Yellow is complete.",
        ],
      },
      two: {
        title: "Two at once",
        text: [
          "`r U r'`",
          "With a quarter turn, only the lower two of the three pieces stay on top. They go to the front row, on the left.",
          "The two that they replace were in the back row, on the left. So turn the top until the free places are there.",
        ],
        notes: [
          "Bring the pieces up.",
          "A quarter turn of the top.",
          "Come back. Two pieces changed places with two others.",
        ],
      },
      corner: {
        title: "One corner piece",
        text: [
          "`r U l' U' r' U l`",
          "At the end single pieces are missing. For a corner piece, turn the front until it is at the bottom on the right. And turn the top until the wrong piece is in front on the right.",
          "The right side goes up and comes back, and the left side does the same. In between, the top turns to and fro.",
        ],
        notes: [
          "The right side goes up, then the left side.",
          "The right side comes back.",
          "The left side comes back too. Only one piece on top is new.",
        ],
      },
      side: {
        title: "One side piece",
        text: [
          "`r U M' U' r' U M`",
          "These are the same moves, but with the middle layer in place of the left side.",
          "Here the piece must be right of the middle in front. And the wrong piece on top is right of the middle too.",
        ],
        notes: [
          "The right side goes up, then the middle.",
          "The right side comes back.",
          "The middle comes back too. Both centres are complete.",
        ],
      },
      practice: {
        title: "Practise: finish yellow",
        text: [
          "White is complete, below. Three in a row: `r U2 r'`. Two: `r U r'`. One corner piece: `r U l' U' r' U l`. One side piece: `r U M' U' r' U M`.",
        ],
      },
      mixed: {
        title: "Practise: both centres",
        text: [
          "This cube is fully scrambled. Turn the face with the white middle piece up, and build white first. You may break everything else.",
          "Then turn the cube over with `x2`, and build yellow. Start with as many pieces at once as you can.",
        ],
      },
    },
  },
  hugeSides: {
    title: "2. The other four centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now the green, orange, blue and red centres. You do not have to remember their order: the middle pieces show you.",
        ],
      },
      hold: {
        title: "White on the left",
        text: [
          "Hold white on the left and yellow on the right. Then `r`, `l` and `M` cannot break them.",
          "Build the first centre on top. Then use `x` to bring the next one up. All four moves from the last lesson keep every other centre complete.",
        ],
        notes: [
          "Turn the cube, so that white is on the left.",
          "Three pieces change places with three others.",
        ],
      },
      lastTwo: {
        title: "The last two centres",
        text: [
          "Hold one of them on top and the other in front. Every piece that goes up sends a wrong one down, so both get complete together.",
          "Here one corner piece and one side piece have to change places.",
        ],
        notes: [
          "The corner pieces: `r U l' U' r' U l`.",
          "The side pieces: `r U M' U' r' U M`.",
        ],
      },
      practice: {
        title: "Practise: the last pieces",
        text: [
          "Start with `z`, so that white is on the left. Then hold a centre that is not finished on top, and look for its missing pieces in front, below and at the back.",
        ],
      },
      mixed: {
        title: "Practise: all four",
        text: [
          "White and yellow are complete. Build the other four centres, one after the other.",
        ],
      },
    },
  },
  hugeEdges: {
    title: "3. Nine edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Each edge has a middle and two outer parts with the same two colours. Join the parts until nine of the twelve edges are complete.",
          "As on a 4x4, turning a single face never breaks a centre or an edge.",
        ],
      },
      upper: {
        title: "The part is up",
        text: [
          "`u' R U R' u`",
          "On the right is the middle of the red and yellow edge. On the left, in the upper half, is one of its outer parts. In front they show different colours, and that is right.",
          "The joined parts go away to the top, on the left. The edge at the top on the right takes their place, so it should be one that is not finished.",
        ],
        notes: [
          "The outer part comes to the right, next to its middle.",
          "Put the edge away on top. Another one takes its place.",
          "Turn back, and the centres are complete again.",
        ],
      },
      lower: {
        title: "The part is down",
        text: [
          "`d R U R' d'`",
          "Here the outer part on the left is in the lower half. So turn the lower two layers: `d` brings it to the right.",
          "This time the joined parts end up on top, in front. The edge at the top at the back takes their place.",
        ],
        notes: [
          "The outer part comes to the right, next to its middle.",
          "Put the edge away on top.",
          "Turn back.",
        ],
      },
      over: {
        title: "The same colour in front",
        text: [
          "`R U R' F R' F' R`",
          "If both parts show the same colour in front, they do not fit yet. Turn the right edge over first, with the moves that you know from the 4x4.",
        ],
        notes: [
          "Turn the right edge over. Now the colours in front are different.",
          "Join them.",
        ],
      },
      practice: {
        title: "Practise: a few edges",
        text: [
          "Some edges are complete here. Bring a middle to the right and its outer part to the left. Is it up? `u' R U R' u`. Is it down? `d R U R' d'`.",
          "Before that, turn the top so that no finished edge gets lost.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "All the centres are complete. Join the parts until nine edges are done. Take your time: nobody is fast here at first.",
        ],
      },
    },
  },
  hugeLast: {
    title: "4. The last three edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "With three edges left there is often no free edge to put on top. So now we exchange parts between two edges, until all twelve are complete.",
        ],
      },
      exchange: {
        title: "Exchange two outer parts",
        text: [
          "`u' R U R' F R' F' R u`",
          "You know this one from the 4x4. It exchanges the upper part on the left and the lower part on the right. The rest of the right edge turns over.",
          "Here the upper part on the left is green and orange. The lower part on the right is green and red. So both edges get complete.",
        ],
        notes: [
          "Turn the upper two layers.",
          "These moves turn the edge on the right over.",
          "Now it is back in its place, upside down.",
          "Turn back. Everything fits.",
        ],
      },
      look: {
        title: "One edge is left",
        text: [
          "All the edges are complete but one: here the outer parts in front show yellow, and the middle shows green.",
          "No face turn can help, and exchanging parts neither. This happens in half of all solves, and there is one algorithm for it.",
        ],
      },
      flip: {
        title: "Turn the outer parts over",
        text: [
          "`r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`",
          "Hold the edge in front, on top. This is the long algorithm of the 4x4 with a single `M` more, after the first `r'`.",
        ],
        notes: [
          "Start on the right, and turn the whole cube with `x`.",
          "Twice right, then back. The `M` is new: the middle comes along.",
          "The only time that the left side turns.",
          "Right and back again.",
          "One last time, and the edge is complete.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Two edges left: hold them in front, and do `u' R U R' F R' F' R u`. Only one: `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "All edges but two are complete. If exchanging parts does not help at once, turn one of the edges over and try again.",
        ],
      },
    },
  },
  hugeRest: {
    title: "5. Now it is a 3x3",
    steps: {
      goal: {
        title: "You know the rest",
        text: [
          "All the centres and edges are complete. From now on turn only single faces, and solve it like a 3x3.",
          "The two special cases of the 4x4 cannot come up here.",
        ],
      },
      mixed: {
        title: "Practise: solve it like a 3x3",
        text: [
          "Finish the cube. If you need help, the app uses the beginner method of the 3x3 lessons.",
        ],
      },
    },
  },
  hugeSolve: {
    title: "Your first 5x5 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "Here is a scrambled 5x5. A first solve can take an hour, so do not hurry. The app remembers what you learned, but not this cube.",
          "The buttons show the moves that you need for the stage that you are in. For all other moves, swipe on the cube or drag with the mouse.",
        ],
      },
    },
  },
};
