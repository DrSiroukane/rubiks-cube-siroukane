// All the words of the faster 5x5 lessons. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks.

const describeEdges = (names) =>
  names.length === 1
    ? `the ${names[0]} edge is complete`
    : `${names.length === 3 ? "three" : "two"} edges are complete: ${names.join(", ")}`;

const LAST_FOUR = {
  frontToRight:
    "Hold the finished side at the back. The edge in front belongs on the right",
  frontToLeft:
    "Hold the finished side at the back. The edge in front belongs on the left",
  opposite: "Every edge belongs on the opposite side",
  neighbours:
    "Every edge changes places with a neighbour. Hold the cube so that the edge in front belongs on the left",
};

// Why the solver makes each part. Many of them have the same words as on a 4x4.
export const makeHugeYauExplanations = (nameColours) => ({
  hugeYauPair: ({ piece, count }) =>
    count === 3
      ? `Bring the part that is missing to the ${nameColours(piece)} edge.`
      : `Join two parts of the ${nameColours(piece)} edge. The other centres are still open, so \`r\` and \`M\` may turn as much as you like.`,
  hugeYauJoinWhite: ({ piece, count, algorithm }) =>
    `The last white edge is ${nameColours(piece)}. Join ${count === 3 ? "all of it" : "two of its parts"} with \`${algorithm}\`.`,
  hugeYauSplit: ({ piece, algorithm }) =>
    `All three parts of the ${nameColours(piece)} edge are in one place, but they do not fit. Take them apart with \`${algorithm}\`.`,
  hugeYauJoin: ({ isOver, algorithm, joined }) => {
    const complete = joined.filter(({ count }) => count === 3);
    const names = complete.map(({ piece }) => nameColours(piece));
    return [
      isOver
        ? `The parts show the same colour in front, so turn the right edge over with \`R U R' F R' F' R\`. Then join them with \`${algorithm}\`.`
        : `Join the parts with \`${algorithm}\`.`,
      names.length > 0
        ? `Now ${describeEdges(names)}.`
        : `Now two parts of the ${nameColours(joined[0].piece)} edge are together.`,
    ].join(" ");
  },
  hugeYauHelp: () =>
    "No part fits right now. These moves bring the parts of the open edges to other places, and then one does.",
  hugeYauFlip: () =>
    "Two outer parts are swapped, and exchanging parts never changes that. Hold an edge that is not finished in front, on top, and do `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`. After this, exchanging is enough.",
  hugeYauLastFour: ({ name, algorithm }) =>
    `${LAST_FOUR[name]}: \`${algorithm}\`. It does the same as in Level 2, without \`M\`.`,
});

export const hugeYauLessons = {
  hugeYauMeet: {
    title: "A faster plan",
    steps: {
      idea: {
        title: "The way of the 4x4",
        text: [
          "The faster way of the 4x4 works here too: three white edges come before the other centres. You need about 340 moves instead of 430. It has the same name too: the Yau method.",
          "It helps a lot if you know the faster 4x4 lessons and Level 2 of the 3x3. Then only a few things here are new.",
        ],
      },
      plan: {
        title: "The whole plan",
        text: [
          "1. The white and the yellow centre, as in your first solve.",
          "2. Three white edges, next to the white centre.",
          "3. The other four centres.",
          "4. The last white edge. Now the white cross is finished.",
          "5. Six more edges, often two or three with one join.",
          "6. The last two edges.",
          "7. Finish it like a fast 3x3.",
        ],
      },
    },
  },
  hugeYauThree: {
    title: "2. Three white edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Hold white on the left and yellow on the right. Three of the four white edges get complete, and go around the white centre.",
          "They must follow each other as on a solved cube: with green in front, red is on top, blue at the back and orange below.",
        ],
      },
      middle: {
        title: "Two layers that help",
        text: [
          "Start with the outer part that is on the left, next to the white side. It stays where it is.",
          "`M` brings the middle to it, and `r` brings the other outer part. Here both of them are in front, below.",
        ],
        notes: [
          "The middle comes up.",
          "The other outer part comes up too, and the edge is complete.",
          "The front puts it next to the white centre.",
        ],
      },
      turnFirst: {
        title: "Two parts at once",
        text: [
          "`M` and `r` reach four places: in front and at the back, on top and below.",
          "Here two parts are together on top, on the right side. They have to go to the back first. Then both layers can bring them.",
        ],
        notes: [
          "Turn the top. The two parts are at the back now.",
          "Both layers turn twice, and the edge is complete.",
          "Put it next to the white centre.",
        ],
      },
      practice: {
        title: "Practise: two edges",
        text: [
          "White is on the left, and two white edges are missing. Join one with `M` and `r`, put it next to the white centre, and then do the other one. Three are enough.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The white and the yellow centre are complete. Use `z` to bring white to the left. Then join three white edges, one after the other.",
        ],
      },
    },
  },
  hugeYauSides: {
    title: "3. The other centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now build the four centres that are left. Keep the empty place of the white edges on top, on the left. Then turning the top does no harm.",
          "To work on another side, do `x L` or `x' L'`, as on the 4x4. The gap stays on top.",
        ],
      },
      corner: {
        title: "One corner piece, a new way",
        text: [
          "`r U r' U r U2 r'`",
          "The way that you know also turns `l`, and that takes the white edges along. This one is the Sune with `r`.",
          "The piece is in front, at the top on the right of its centre. The wrong piece on top is in front on the right.",
        ],
        notes: [
          "Up, turn the top, and back.",
          "Again, but turn the top twice. Only one piece on top is new.",
        ],
      },
      side: {
        title: "One side piece",
        text: [
          "`r U M' U' r' U M`",
          "This one stays the same, as `M` does not touch the white edges. For three or two pieces at once, `r U2 r'` and `r U r'` also work as before.",
        ],
        notes: [
          "The right side goes up, then the middle.",
          "The right side comes back.",
          "The middle comes back too.",
        ],
      },
      practice: {
        title: "Practise: the last pieces",
        text: [
          "White is on the left and the gap is on top. Three in a row: `r U2 r'`. Two: `r U r'`. One corner piece: `r U r' U r U2 r'`. One side piece: `r U M' U' r' U M`.",
        ],
      },
      mixed: {
        title: "Practise: all four",
        text: [
          "Hold white on the left with `z`, and turn `L` until the gap is on top. Then build the four centres. The middle pieces show you which colour goes where.",
        ],
      },
    },
  },
  hugeYauCross: {
    title: "4. The last white edge",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All the centres are complete, so from now on `r` and `M` stay still. Only one white edge is missing.",
          "Hold white below, with the gap in front. Join the edge with the short moves that you know: `u' R U R' u` if the outer part is up on the left, and `d R U R' d'` if it is down.",
        ],
      },
      left: {
        title: "The same from the left",
        text: [
          "`d' L' U' L d`",
          "Here the outer part is on the right, in the lower half. The middle is on the left. So do it like in a mirror.",
          "If the outer part on the right is up, it is `u L' U' L u'`.",
        ],
        notes: [
          "The outer part comes to the left, and the edge is complete.",
          "It goes up, where `d` cannot take it apart.",
          "Turn back. The centres are complete again.",
          "The edge is above the gap already. Send it down.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Bring the middle to the front on one side, and the outer part to the front on the other side. Join them, turn the edge above the gap, and send it down.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Three white edges are in place. Join the parts of the last one, and finish the white cross.",
        ],
      },
    },
  },
  hugeYauEdges: {
    title: "5. Six more edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Eight edges are left. Join their parts until only two of them are open.",
          "Turning a side breaks the white cross for a moment. So always turn it back, as in `R U R'`.",
        ],
      },
      left: {
        title: "Choose the shorter side",
        text: [
          "`u L' U' L u'`",
          "You can join on the right or on the left. Look where the middle is: it stays there, and the outer part comes to it.",
          "Here the middle of the yellow and orange edge is on the left. Its outer part is on the right, up.",
        ],
        notes: [
          "The outer part comes to the middle.",
          "The finished edge goes up, and another one comes down.",
          "Turn back.",
        ],
      },
      choose: {
        title: "Three edges with one join",
        text: [
          "The edge that comes down gets parts too. If you choose it well, one join completes two or three edges.",
          "Look at what stays behind here: two green and red parts on the left, and one green and orange part on the right. The edge at the back on top has all the parts that they need.",
        ],
        notes: [
          "Bring that edge to the right.",
          "Now `u' R U R' u` completes three edges.",
        ],
      },
      practice: {
        title: "Practise: the last joins",
        text: [
          "Find a middle and its outer part. Is the part on the left? `u' R U R' u` or `d R U R' d'`. On the right? `u L' U' L u'` or `d' L' U' L d`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The white cross and the centres are complete. Join parts until only two edges are open. If two parts show the same colour in front, turn the right edge over with `R U R' F R' F' R`.",
        ],
      },
    },
  },
  hugeYauLast: {
    title: "6. The last two edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Two edges are open, or only one. You know both algorithms from your first solve, and they keep the white cross.",
          "Two edges: hold them in front and exchange parts with `u' R U R' F R' F' R u`. If that does not finish them, turn the right one over with `R U R' F R' F' R` and try again.",
        ],
      },
      swapped: {
        title: "When no exchange helps",
        text: [
          "Each of the two edges has one part of the other, and both of these parts are up. An exchange always takes one that is up and one that is down, so it cannot help.",
          "In half of all solves two parts are swapped like this. First do the long algorithm with one of these edges, and then exchange.",
        ],
        notes: [
          "Bring the right edge to the top, in front.",
          "The first half of the long algorithm.",
          "The second half. The outer parts of this edge are turned over.",
          "Bring it back to the right.",
          "Now one exchange completes both.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Exchange parts: `u' R U R' F R' F' R u`. Turn the outer parts over, with the edge in front on top: `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Only the last two edges are open. Try an exchange first. If one or two parts are always wrong, they are swapped.",
        ],
      },
    },
  },
  hugeYauRest: {
    title: "7. A fast 3x3 finish",
    steps: {
      goal: {
        title: "You know the rest",
        text: [
          "Everything is joined and the white cross is finished. Go on with the pairs of Level 2, and then the last layer.",
          "As on the 4x4, the app shows ways without wide turns for the yellow cross and the yellow face. No surprise can come at the end.",
        ],
      },
      lastEdges: {
        title: "Without the middle layer",
        text: [
          "`R U' R U R U R U' R' U' R2`",
          "On a 5x5, `M` is only one thin layer, so the moves of Level 2 do not work here. This does the same with single faces.",
          "The finished side is at the back, and the edge in front belongs on the right.",
        ],
        notes: [
          "Start on the right. The top goes back first.",
          "Three times the right side in the same direction, with the top in between.",
          "And back again.",
        ],
      },
      others: {
        title: "The other three",
        text: [
          "The edge in front belongs on the left: `R2 U R U R' U' R' U' R' U R'`",
          "All of them belong on the opposite side: `R2 U2 R U2 R2 U2 R2 U2 R U2 R2`",
          "Neighbours change places: `R' U' R U' R U R U' R' U R U R2 U' R' U2`",
          "Start with the first two. With them you can solve the others too, if you do two of them.",
        ],
      },
      practice: {
        title: "Practise: the last edges",
        text: [
          "Everything else is solved. Hold the finished side at the back, if there is one. If you forgot the moves, use “Show me”.",
        ],
      },
      mixed: {
        title: "Practise: finish it fast",
        text: [
          "The white cross is finished and all edges are complete. Solve the rest as fast as you can.",
        ],
      },
    },
  },
  hugeYauSolve: {
    title: "Your faster 5x5 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "Here is a scrambled 5x5. Do the stages one after the other, and look for the next pieces while you turn.",
          "Below you see how many moves you made, and your longest pause.",
        ],
      },
    },
  },
};
