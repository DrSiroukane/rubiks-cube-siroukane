// All the words of the faster 4x4 lessons. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks.

// Why the solver makes each part. The centres are like in enBig.js, and the end
// like in Level 2.
export const makeYauExplanations = (nameColours, explainCentre) => ({
  yauWhiteLeft: () =>
    "Hold white on the left and yellow on the right. Now `r` does no harm to them.",
  yauPair: ({ piece }) =>
    `Join the two halves of the ${nameColours(piece)} edge. The other centres are still open, so \`r\` can bring them together.`,
  yauPlace: ({ piece, isFirst }) =>
    `The ${nameColours(piece)} edge is complete. Put it next to the white centre${isFirst ? "" : ", where it fits to the other white edges"}.`,
  yauCentre: ({ isTurned, ...note }) =>
    `${explainCentre(note)}${isTurned ? " When another side comes to the top, `L` keeps the gap in the white edges on top." : ""}`,
  yauMatchWhite: () =>
    "All four white edges are there. Turn the bottom until they match their centres.",
  yauPairLast: ({ piece, isLeft }) =>
    `The last white edge is ${nameColours(piece)}. Bring one half up on the edge ${isLeft ? "on the right" : "on the left"}, and the other down on the edge ${isLeft ? "on the left" : "on the right"}. Then join them with \`${isLeft ? "u L' U' L u'" : "u' R U R' u"}\`.`,
  yauPlaceLast: ({ piece }) =>
    `Send the ${nameColours(piece)} edge down into the gap. Now the white cross is finished.`,
  yauJoin: ({ pieces, isLeft }) =>
    `Join the ${nameColours(pieces[0])} edge with \`${isLeft ? "u L' U' L u'" : "u' R U R' u"}\`.${
      {
        2: " The edge that comes down fits too, so this pairs two edges.",
        3: " Everything fits, so this pairs three edges.",
      }[pieces.length] ?? ""
    }`,
  yauLastTwo: ({ isOver }) =>
    `Only two edges are left, so there is no free one to exchange. ${
      isOver
        ? "One half is up and the other is down, so turn the right edge over with `R U R' F R' F' R`. Then pair both"
        : "Pair both"
    } with \`u' R U R' F R' F' R u\`.`,
  yauAngle: () =>
    "The yellow edges make an L. Hold it at the back and on the left, then do `F U R U' R' F'`. It is the L of the 3x3 without a wide turn.",
  yauDot: () =>
    "No edge is yellow on top. Do `F R U R' U' F'`, turn the top twice, and do `F U R U' R' F'`.",
  yauTShape: () =>
    "The two yellow corners are on the right, and the others face front and back. Do `L F R' F' L' F R F'`, which needs no wide turn.",
  yauBowTie: () =>
    "The two yellow corners are diagonal. Hold the cube so that yellow faces you in front on the right, then do `F' L F R' F' L' F R`.",
  yauSwap: () =>
    "The corners are right, but the edges cannot be: two of them are swapped, which cannot happen on a 3x3. Do `r2 F2 U2 r2 R2 U2 F2 r2`, and then the last edges.",
});

export const yauLessons = {
  yauMeet: {
    title: "A faster plan",
    steps: {
      idea: {
        title: "White edges come first",
        text: [
          "You can solve a 4x4 now. This way needs about 200 moves instead of 340. Robert Yau found it, and most fast solvers use it. So it is called the Yau method.",
          "After the white and the yellow centre, join three white edges at once. The other centres are still open, so you can turn `r` as much as you like. Later that is not so easy.",
        ],
      },
      plan: {
        title: "The whole plan",
        text: [
          "1. The white and the yellow centre, as before.",
          "2. Three white edges, next to the white centre.",
          "3. The other four centres.",
          "4. The last white edge. Now the white cross is finished.",
          "5. The other eight edges, often two at a time.",
          "6. Finish it like a fast 3x3. You should know Level 2 for that.",
        ],
      },
    },
  },
  yauThree: {
    title: "2. Three white edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Hold white on the left and yellow on the right. Three of the four white edges get joined, and go around the white centre.",
          "Which three does not matter. One place stays empty, and that is on purpose.",
        ],
      },
      pair: {
        title: "Join two halves",
        text: [
          "Both halves of the white and green edge are in front: the left half is on top, and the right half is below.",
          "`r` moves only right halves. So it brings the one below up to the other one.",
        ],
        notes: [
          "The right half comes up, and the edge is complete.",
          "The front puts it next to the white centre.",
        ],
      },
      turnFirst: {
        title: "Bring a half to the right place",
        text: [
          "`r` reaches four places: in front and at the back, on top and below. A half that is somewhere else has to go there first.",
          "Here one half is on top on the right side. The other one is in front, below.",
        ],
        notes: [
          "Turn the top. Now the half is at the back, where `r` takes it along.",
          "`r2` brings it down to the front, and the edge is complete.",
          "Put it next to the white centre.",
        ],
      },
      order: {
        title: "The right order",
        text: [
          "The white edges must follow each other as on a solved cube. With white on the left and green in front, red is on top, blue at the back and orange below.",
          "They only have to fit to each other, because the centres next to them come later. So turn the white side until the right place is in front.",
        ],
        notes: [
          "Join the white and red edge.",
          "Turn the white side, and the empty place comes to the front.",
          "Put the edge in.",
          "Turn the white side back. Red comes after green.",
        ],
      },
      practice: {
        title: "Practise: two edges",
        text: [
          "White is on the left, and two white edges are missing. Join one with `r`, put it next to the white centre, and then do the other one. Three are enough.",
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
  yauSides: {
    title: "3. The other centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now build the four centres that are left. You know how: up, turn the top, and back.",
          "What is new are the three white edges, which must stay.",
        ],
      },
      gap: {
        title: "Keep the gap on top",
        text: [
          "`r U2 r'`",
          "Turning the top moves the edge on top on the left. So keep the empty place there, and nothing gets lost.",
          "The only moves that you need are `r` and `U`.",
        ],
        notes: ["Two pieces change places, and the white edges do not notice."],
      },
      bring: {
        title: "Turn to another side",
        text: [
          "`x L`",
          "`x` brings the front to the top. The white side comes along, but `L` turns it back, so that the gap is on top again.",
          "Here the two red pieces in front are next to each other, and `r` would take only one. You cannot turn the front, because a white edge is there. So bring it to the top, and turn it there.",
        ],
        notes: [
          "The front comes to the top, and the gap stays where it was.",
          "Turn the two pieces.",
          "Go back in the same way.",
          "Now `r` takes both of them.",
        ],
      },
      practice: {
        title: "Practise: the last pieces",
        text: [
          "White is on the left and the gap is on top. Use only `r` and `U`, and `x L` or `x' L'` for the other sides.",
        ],
      },
      mixed: {
        title: "Practise: all four",
        text: [
          "Hold white on the left with `z`, and turn `L` until the gap is on top. Then build the four centres in the right order.",
          "The centres must follow each other like the white edges: green, orange, blue, red.",
        ],
      },
    },
  },
  yauCross: {
    title: "4. The last white edge",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All the centres are complete, so `r` may not turn on its own any more. Only one white edge is missing.",
          "Hold white below from now on, with the gap in front.",
        ],
      },
      join: {
        title: "Five moves to join an edge",
        text: [
          "`u' R U R' u`",
          "One half of the white and green edge is on the left edge, in the upper half. The other is on the right edge, in the lower half.",
          "This is much shorter than `u' R U R' F R' F' R u`. It works as long as other edges are not paired yet.",
        ],
        notes: [
          "The upper half comes to the right, and both halves meet.",
          "The finished edge goes up, where `u` cannot take it apart.",
          "Turn back. The centres are complete again.",
          "Bring the edge to the front, and send it down into the gap.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Bring one half to the left in front, up, and the other to the right in front, down. Or the other way round: then `u L' U' L u'` does the same from the left.",
          "Then turn the finished edge above the gap, and send it down.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Three white edges are in place. Find the two halves of the last one, join them, and finish the white cross.",
        ],
      },
    },
  },
  yauEdges: {
    title: "5. Two edges at a time",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Eight edges are left, and the white cross is finished. The same five moves pair them, and often two at once.",
          "Turning a side breaks the cross for a moment. So always turn it back, as in `R U R'`.",
        ],
      },
      join: {
        title: "Join and put away",
        text: [
          "`u' R U R' u`",
          "Left in front, the upper half is yellow and red. Right in front, the lower half is yellow and red too.",
          "Another edge comes down to where the finished one was. It must not be paired yet, because `u` takes it apart.",
        ],
        notes: [
          "The two halves meet on the right.",
          "The finished edge goes up, and another one comes down.",
          "Turn back.",
        ],
      },
      left: {
        title: "The same from the left",
        text: [
          "`u L' U' L u'`",
          "Here the yellow and orange halves are the other way round: up on the right, and down on the left. So do it like in a mirror.",
        ],
        notes: [
          "The upper half comes to the left.",
          "Up with the finished edge, and another one comes down.",
          "Turn back.",
        ],
      },
      choose: {
        title: "Two for one",
        text: [
          "The edge that comes down is the one on top on the right. If you choose it well, it gets paired too.",
          "Look at the two halves that stay behind. On the left it is green and red, down. On the right it is green and orange, up. The edge at the back on top has exactly these two halves.",
        ],
        notes: [
          "Bring that edge to the right.",
          "Now the same moves pair everything that is left.",
        ],
      },
      lastTwo: {
        title: "The last two edges",
        text: [
          "`u' R U R' F R' F' R u`",
          "With only two edges left, there is none to exchange. Use the algorithm from your first solve. It keeps the white cross too.",
        ],
        notes: ["Both edges get paired together."],
      },
      practice: {
        title: "Practise: the last edges",
        text: [
          "The halves are in front already, or you only need to turn the top, a side, or the whole cube with `y`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The white cross and the centres are complete. Pair the other eight edges. Four or five times the five moves are enough.",
        ],
      },
    },
  },
  yauRest: {
    title: "6. A fast 3x3 finish",
    steps: {
      goal: {
        title: "You know the rest",
        text: [
          "Everything is paired and the white cross is finished. Go on with the pairs of Level 2, and then the last layer.",
        ],
      },
      single: {
        title: "Without wide turns",
        text: [
          "`F U R U' R' F'`",
          "On the 3x3, `f` turns two of three layers. Here it would have to be three of four, which is hard to do. So this is the L of the yellow cross with single layers.",
          "Hold the L at the back and on the left. The app shows short ways without wide turns for the yellow face too.",
        ],
        notes: [
          "Open the front.",
          "The four moves, starting with the top.",
          "Close the front.",
        ],
      },
      wrong: {
        title: "The two surprises",
        text: [
          "One flipped edge shows up at the yellow cross, as before:",
          "`r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`",
          "Two swapped edges show up at the very end. When the corners are right and the edges do not fit any case that you know, do `r2 F2 U2 r2 R2 U2 F2 r2`. Then it is one of the four cases of Level 2, or solved.",
          "For the last edges, `M` turns both inner layers together.",
        ],
      },
      mixed: {
        title: "Practise: finish it fast",
        text: [
          "The white cross is finished and all edges are paired. Solve the rest as fast as you can.",
        ],
      },
    },
  },
  yauSolve: {
    title: "Your faster 4x4 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "Here is a scrambled 4x4. Do the stages one after the other, and look for the next pieces while you turn.",
          "Below you see how many moves you made, and your longest pause.",
        ],
      },
    },
  },
};
