// All the words of the 2x2 lessons. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks.

const NAMES = { 2: "Two", 3: "Three", 4: "All four" };

const turnedOver = (isFlipped) =>
  isFlipped ? "The finished layer is on top, so turn the cube over. " : "";

// Why the 2x2 solver makes each part of a solution.
export const makeMiniExplanations = (nameColours) => ({
  miniFirst: ({ piece }) =>
    `Start with the ${nameColours(piece)} corner. Hold it with white below, and build the rest around it.`,
  miniAbove: ({ piece }) =>
    `Bring the ${nameColours(piece)} corner above its final place, in front on the right. There its colours match the white corners next to it.`,

  miniOnePlaced: () =>
    "Turn the top until only one corner is in its final place, and hold that one in front on the right. Then `U R U' L' U R' U' L` moves the other three.",
  miniNonePlaced: () =>
    "You never get only one corner in its final place, however you turn the top. Do `U R U' L' U R' U' L` in any position, and then you will.",
  miniAllPlaced: () =>
    "Turn the top, and all four corners are in their final places.",

  miniMoreWhite: ({ count }) =>
    `${NAMES[count]} white stickers are below after this.`,
  miniTakeOut: () =>
    "A white corner is already below, but its white sticker faces the side. Take it out first.",
  miniWhiteUp: () =>
    "The next white sticker faces up, so it cannot go straight down. Make it face a side first.",

  miniHeadlights: () =>
    "Two corners are yellow on top, and the other two show yellow on the same side: hold that side on the left. Then do `F R U R' U' F'`.",
  miniOneSide: () =>
    "No corner is yellow on top, and one side has two yellow stickers: hold it on the left. Do `F R U R' U' R U R' U' F'`.",
  miniTShape: () =>
    "The two yellow corners are on the right, and the others face front and back. Do `R U R' U' R' F R F'`.",
  miniBowTie: () =>
    "The two yellow corners are diagonal. Hold the cube so that yellow faces you in front on the right, then do `F' R U R' U' R' F R`.",
  miniTwoSides: () =>
    "No corner is yellow on top, and yellow faces you twice and faces back twice. Do `R2 U2 R U2 R2`.",

  mini_noPairs: () => "No side has a pair, above or below: `R2 F2 R2`.",
  mini_pairAbove: ({ isFlipped }) =>
    `${isFlipped ? "Turn the cube over, so that the layer with the pair is on top. " : ""}One layer has a pair and the other has none. Hold the pair in front on top, then do \`R U' R F2 R' U R'\`.`,
  mini_twoPairs: () =>
    "Both layers have a pair. Turn the top until one is above the other, and hold them in front. Then do `R2 U' B2 U2 R2 U' R2`.",
  mini_onePair: ({ isFlipped }) =>
    `${turnedOver(isFlipped)}The top has one pair: hold it on the left. Then do \`R U R' U' R' F R2 U' R' U' R U R' F'\`.`,
  mini_noPair: ({ isFlipped }) =>
    `${turnedOver(isFlipped)}The top has no pair. Do \`F R U' R' U' R U R' F' R U R' U' R' F R F'\` from any side.`,
  miniLastTurn: () => "Turn the top until all the sides match.",
});

export const miniLessons = {
  miniMeet: {
    title: "Meet the 2x2",
    steps: {
      onlyCorners: {
        title: "Only corners",
        text: [
          "A 2x2 is a 3x3 without the edges and the centres. All its 8 pieces are corners, with three stickers each. The letters `R`, `U` and `F` still work too.",
          "Without centres, nothing tells you the colour of a face. So the corners tell you: they only have to match each other.",
          "White is still opposite yellow, green opposite blue, and orange opposite red.",
        ],
      },
      halves: {
        title: "Two halves",
        text: [
          "Turning one half does the same as turning the other half the other way. You only hold the cube differently at the end.",
          "That is why `R`, `U` and `F` are almost all you need.",
        ],
        notes: [
          "The right half turns, and the cube is scrambled.",
          "The left half follows. Nothing is scrambled: you only turned the whole cube.",
        ],
      },
    },
  },
  miniLayer: {
    title: "1. White layer",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "First we make the white layer. All four white stickers face down, and the colours around the side match too.",
          "Pick any white corner and hold it with white below. It is always right, because there is no centre that says no. The other three go next to it.",
        ],
      },
      neighbour: {
        title: "Which corner goes next?",
        text: [
          "Look at the empty slot below, in front on the right. The corner on its left shows green in front, and the one behind it shows orange on the right.",
          "So you need the white corner with green and orange. That slot is its final place, and here the corner is right above it.",
          "Is it somewhere else on top? Turn the top until it is above that slot.",
        ],
      },
      once: {
        title: "Four moves to remember",
        text: [
          "`R U R' U'`: repeat these moves until the corner is in its final place with white below.",
          "If white faces right, once is enough.",
        ],
        notes: [
          "`R` brings the empty slot up.",
          "`U` puts the corner in it.",
          "`R'` brings the corner down.",
          "`U'` puts the top back.",
        ],
      },
      threeTimes: {
        title: "White on top: three times",
        text: [
          "If the white sticker faces up, do the same four moves three times.",
        ],
        notes: ["The first time.", "The second time.", "The third time: done."],
      },
      fiveTimes: {
        title: "White in front: five times",
        text: [
          "If the white sticker faces you, repeat the moves five times.",
          "Is a white corner stuck below in the wrong place? Hold it in front on the right and do `R U R' U'` once to take it out.",
        ],
        notes: [
          "The first time.",
          "The second time.",
          "The third time.",
          "The fourth time.",
          "The fifth time: done.",
        ],
      },
      practice: {
        title: "Practise: one corner",
        text: [
          "One corner is missing. Turn the top until it is above its final place, in front on the right. Then repeat `R U R' U'`.",
        ],
      },
      mixed: {
        title: "Practise: the whole layer",
        text: [
          "This cube is fully scrambled. Start with any white corner and hold it with white below. Use `y` to bring the next empty slot to the front.",
        ],
      },
    },
  },
  miniPlaces: {
    title: "2. Place the yellow corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Each yellow corner goes above the white corner with the same two side colours. It may still be twisted. We fix that in the last stage.",
          "On a 3x3 the edges are in the right place by now. Here the top can be turned the wrong way, so you first have to turn it right.",
        ],
      },
      one: {
        title: "Find only one",
        text: [
          "`U R U' L' U R' U' L`",
          "Turn the top until only one corner is in its final place, even if it is twisted. Two is not what you want: turn on.",
          "Hold that corner in front on the right. The moves change the other three. If they are not all right after that, do it again.",
        ],
        notes: [
          "Two corners were in their final places. After this turn it is only one, in front on the right.",
          "The other three change places, and now all four are right.",
        ],
      },
      none: {
        title: "Never only one?",
        text: [
          "Sometimes you turn the top all the way round, and you see two corners in their final places or none, but never one.",
          "Then do the moves once in any position, and look again.",
        ],
        notes: [
          "Do the moves in any position.",
          "Now one corner is in its final place, in front on the left. Bring it to the right.",
          "The same moves again, and all four are right.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the top until only one corner is in its final place, and hold it in front on the right. Then use `U R U' L' U R' U' L`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The white layer is done. Put the yellow corners in their final places with `U R U' L' U R' U' L`.",
        ],
      },
    },
  },
  miniTwist: {
    title: "3. Twist the yellow corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Turn yellow to the top on each corner, and the cube is solved. It works exactly like the last stage of the 3x3.",
        ],
      },
      warning: {
        title: "Read this first!",
        text: [
          "During this stage the white layer will look broken. That is normal, and it repairs itself at the end.",
          "1. Hold the cube the same way from start to finish.",
          "2. Always finish the four moves `R' D' R D`, even if yellow is already on top.",
          "3. To get the next corner, turn only the top.",
        ],
      },
      two: {
        title: "Two twisted corners",
        text: [
          "Hold a twisted corner in front on the right. Repeat `R' D' R D` until its yellow sticker is on top.",
          "You need two rounds if yellow faces right, and four if it faces you.",
        ],
        notes: [
          "Two rounds, and yellow is on top. The white layer looks broken: keep going.",
          "Turn only the top, to bring the next twisted corner.",
          "This one needs four rounds. The white layer is repaired.",
          "Turn the top back. Solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Bring a twisted corner to the front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Every corner is in its final place, but some are twisted. Finish the cube!",
        ],
      },
    },
  },
  miniSolve: {
    title: "Your first 2x2 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "Here is a scrambled 2x2: solve it from start to finish. The list shows which stages are done.",
          "A tick can go away in the middle of a sequence and come back at the end.",
        ],
      },
    },
  },
  miniFace: {
    title: "1. White face",
    steps: {
      goal: {
        title: "A quicker plan",
        text: [
          "The beginner way takes about 85 moves. With this plan it is about 25: first white below, then yellow on top, and at the end all the sides in one go.",
          "It is called the Ortega method, and it is a popular way to solve a 2x2 fast.",
        ],
      },
      sides: {
        title: "The sides do not matter",
        text: [
          "You are looking from below. This is good enough: four white stickers, with sides that do not match.",
          "So you do not look for one special corner. Any white corner may go to any place, and that saves a lot of moves.",
          "Start with the face that has the most white stickers already, and hold it below.",
        ],
      },
      together: {
        title: "Two at once from the top",
        text: [
          "Two white stickers next to each other on top? One half turn brings both down.",
        ],
        notes: ["Two white stickers go down together."],
      },
      front: {
        title: "Two at once from the front",
        text: [
          "Two white stickers above each other in front, on the right? A quarter turn is enough.",
        ],
        notes: ["Both go from the front to the bottom."],
      },
      last: {
        title: "The last corner",
        text: [
          "Turn the top until the last white corner is above the empty slot, in front on the right.",
          "White faces right: `R U R'`. White faces you: `F' U' F`.",
          "White on top: do `R U2 R'` first, and white will face a side.",
        ],
        notes: [
          "`R` brings the empty slot up.",
          "`U` puts the corner in it.",
          "`R'` brings it down, with white below.",
        ],
      },
      stuck: {
        title: "White below, but on the side",
        text: [
          "Sometimes the last corner is already below, but white faces the side. Take it out and put it back in.",
        ],
        notes: [
          "Take the corner out.",
          "Turn it above the empty slot again.",
          "Now white faces right, so `R U R'` puts it in.",
        ],
      },
      practice: {
        title: "Practise: the last moves",
        text: [
          "Bring the white stickers down that are still missing. Look for two that can go together.",
        ],
      },
      mixed: {
        title: "Practise: the whole face",
        text: [
          "This cube is fully scrambled. Find the face with the most white, hold it below, and add the rest.",
          "Later, try to plan every move before you begin. It is almost never more than five.",
        ],
      },
    },
  },
  miniTop: {
    title: "2. Yellow face",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now all four yellow stickers go to the top. Only yellow matters here, so the sides stay dark.",
          "There are seven cases. Two of them are the same as on the 3x3, and the others are made from moves that you know.",
        ],
      },
      sune: {
        title: "One yellow corner: Sune",
        text: [
          "`R U R' U R U2 R'`",
          "One corner is yellow on top: hold it in front on the left. If yellow faces you in front on the right, this is the one.",
        ],
        notes: ["Up, turn, down, turn.", "Up, turn twice, down."],
      },
      antisune: {
        title: "One yellow corner: Antisune",
        text: [
          "`R U2 R' U' R U' R'`",
          "It is the Sune backwards. Hold the yellow corner at the back on the right. On the corner in front on the right, yellow faces right.",
        ],
        notes: ["Up, turn twice, down, turn.", "Up, turn, down."],
      },
      headlights: {
        title: "Two at the side: headlights",
        text: [
          "`F R U R' U' F'`",
          "Two corners are yellow on top. The other two show yellow on the same side, like the lights of a car. Hold the lights on the left.",
        ],
        notes: [
          "Turn the front.",
          "The four moves that you know.",
          "Turn the front back.",
        ],
      },
      oneSide: {
        title: "Lights, but no yellow on top",
        text: [
          "`F R U R' U' R U R' U' F'`",
          "No corner is yellow on top, and only one side has two yellow stickers. Hold it on the left as well. Now do the four moves twice.",
        ],
        notes: [
          "Turn the front.",
          "The four moves.",
          "The four moves again.",
          "Turn the front back.",
        ],
      },
      tShape: {
        title: "Front and back: T",
        text: [
          "`R U R' U' R' F R F'`",
          "The two yellow corners are on the right. On the left, yellow faces you in front and faces back behind.",
        ],
        notes: ["The four moves.", "The front opens and closes around `R`."],
      },
      bowTie: {
        title: "Two in a diagonal: bow tie",
        text: [
          "`F' R U R' U' R' F R`",
          "The two yellow corners are across from each other. Hold the cube so that yellow faces you in front on the right.",
          "It is the T with its last move at the start.",
        ],
        notes: [
          "The last move of the T comes first.",
          "The four moves.",
          "The rest of the T.",
        ],
      },
      twoSides: {
        title: "Two sides with lights",
        text: [
          "`R2 U2 R U2 R2`",
          "No corner is yellow on top, and two sides have two yellow stickers. Hold them in front and at the back.",
        ],
        notes: [
          "Two half turns.",
          "One quarter turn in the middle.",
          "The half turns again, backwards.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "First count the yellow corners on top: one, two or none. Then look at the sides, turn the top until it fits, and do the moves.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["White is below. Turn the whole top yellow with one algorithm."],
      },
    },
  },
  miniEnds: {
    title: "3. All the sides",
    steps: {
      goal: {
        title: "Both layers in one go",
        text: [
          "White is below and yellow on top. Only the sides are left, and one algorithm finishes both layers together.",
          "There are only five cases, and the hardest-looking one is the shortest.",
        ],
      },
      look: {
        title: "Count the pairs",
        text: [
          "A pair is two corners in the same layer that show the same colour on one side. A layer has one pair, no pair, or it is finished.",
          "Look at the top layer: here the pair is in front. Then look at the bottom layer: here it has no pair.",
          "In a layer without a pair, every side shows two opposite colours, like green and blue.",
        ],
      },
      noPairs: {
        title: "No pair in both layers",
        text: ["`R2 F2 R2`", "Hold it however you like. Three moves!"],
        notes: ["One half turn.", "The other half turn.", "The first again."],
      },
      pairAbove: {
        title: "A pair in only one layer",
        text: [
          "`R U' R F2 R' U R'`",
          "One layer has a pair and the other has none. Hold the layer with the pair on top, with the pair in front.",
          "Is the pair in the white layer? Turn the cube over. The moves do not care which colour is on top.",
        ],
        notes: [
          "Open the right side.",
          "The front turns twice.",
          "The first part backwards.",
        ],
      },
      twoPairs: {
        title: "A pair in both layers",
        text: [
          "`R2 U' B2 U2 R2 U' R2`",
          "You will see this case the most. Turn the top until the two pairs are above each other, and hold both in front. The colours do not have to match.",
        ],
        notes: [
          "Half turns take both layers apart.",
          "Turn the top twice.",
          "Put everything back.",
        ],
      },
      onePair: {
        title: "One layer done, one pair",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "Hold the finished layer below and the pair on the left. It is the same as for the corners of the 3x3.",
        ],
        notes: [
          "The four moves that you know.",
          "Turn the front while a corner is out of the way.",
          "Bring the corner to the other side.",
          "Put everything back.",
        ],
      },
      noPair: {
        title: "One layer done, no pair",
        text: [
          "`F R U' R' U' R U R' F' R U R' U' R' F R F'`",
          "Hold the finished layer below. The side does not matter. This one is also from the 3x3, and it is rare here.",
        ],
        notes: [
          "Turn the front and start.",
          "Close the first half.",
          "The four moves that you know.",
          "The end of the T.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Count the pairs in each layer, hold the cube the right way and finish it. At the end, turn the top until the sides match.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Both faces are done. Finish all the sides with one algorithm and one last turn.",
        ],
      },
    },
  },
  miniSolveFaster: {
    title: "Your faster 2x2 solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "White below, yellow on top, then the sides. Try to see the next case while you still finish the one before.",
          "Your moves and your longest pause are shown below. About 25 moves is very good.",
        ],
      },
    },
  },
};
