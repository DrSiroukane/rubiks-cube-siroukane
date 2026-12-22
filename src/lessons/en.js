// All the words of the lessons. To add a language, translate this file.
// Moves go between backticks.

export const ui = {
  lesson: "Lesson",
  levels: ["Level 0: Know the cube", "Level 1: Your first solve"],
  step: (number, total) => `Step ${number} of ${total}`,
  steps: "Steps",
  goToStep: (number, title) => `Go to step ${number}: ${title}`,
  done: "Done",
  clearProgress: "Clear progress",
  confirmClear: "Remove all the ticks? This cannot be undone.",
  back: "Back",
  next: "Next",
  yourTurn: "Your turn",
  makeTheseMoves: "Make these moves:",
  wellDone: "Well done!",
  tryAnother: "Try another",
  showMoves: "Show me the moves",
  showFromHere: "Show me from here",
  tryMyself: "Let me try",
  stages: "Stages",
  goToStage: (title) => `Go to stage ${title}`,
  method: "Method",
  methods: { beginner: "Beginner", computer: "Computer" },
};

// Named after the faces where the colours belong.
const colours = {
  U: "yellow",
  D: "white",
  L: "red",
  R: "orange",
  F: "green",
  B: "blue",
};

const nameColours = (piece) => {
  const names = [...piece].map((letter) => colours[letter]);
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
};

const getSideColour = (piece) => colours[piece.replace("D", "")];

// Why the solver makes each part of a solution.
export const explanations = {
  whiteBelow: () => "Hold the cube with white below and yellow on top.",

  lift: ({ piece }) =>
    `The ${nameColours(piece)} edge is in the middle layer. Make room on top if you need to, then lift it next to the yellow centre.`,
  liftTwice: ({ piece }) =>
    `The ${nameColours(piece)} edge is at the bottom. Make room on top if you need to, then turn its face twice.`,
  flip: ({ piece }) =>
    `The white sticker of the ${nameColours(piece)} edge faces the side. Move the edge to the middle layer first, then lift it.`,
  lower: ({ piece }) =>
    `Bring the ${getSideColour(piece)} petal above the ${getSideColour(piece)} centre. Then turn that face twice to send it down.`,

  aboveCorner: ({ piece }) =>
    `Bring the ${nameColours(piece)} corner above its place, in front on the right.`,
  insertCorner: ({ count }) =>
    ({
      1: "White faces right: do `R U R' U'` once.",
      3: "White faces up: do `R U R' U'` three times.",
      5: "White faces you: do `R U R' U'` five times. A shortcut is `U R U' R'`, which does the same.",
    })[count],
  takeOutCorner: ({ piece }) =>
    `No white corner is on top. The ${nameColours(piece)} corner is stuck below, so \`R U R' U'\` takes it out.`,

  matchEdge: ({ piece }) =>
    `Bring the side colour of the ${nameColours(piece)} edge above its own centre, and hold that side in front.`,
  edgeRight: () =>
    "The colour on top of the edge belongs on the right: `U R U' R' U' F' U F`.",
  edgeLeft: () =>
    "The colour on top of the edge belongs on the left: `U' L' U L U F U' F'`.",
  takeOutEdge: ({ piece }) =>
    `Every edge left on top has yellow. The ${nameColours(piece)} edge is stuck in the middle layer, so put another edge in its place to take it out.`,

  line: () =>
    "The yellow edges make a line. Hold it from left to right, then do `F R U R' U' F'` once.",
  angle: () =>
    "The yellow edges make an L. Hold it at the back and on the left, then do `F R U R' U' F'` twice.",
  dot: () =>
    "No edge is yellow on top yet. Do `F R U R' U' F'` in any position to get an L.",

  neighbours: () =>
    "Turn the top until two edges next to each other match. Hold them at the back and on the right, then do `R U R' U R U2 R'`.",
  opposite: () =>
    "Only edges opposite each other match. Do `R U R' U R U2 R'` once, and then two edges next to each other will match.",
  matchTop: () => "Turn the top until all the edges match their centres.",

  cornerPlaced: () =>
    "Hold a corner that is in its place in front on the right. Then `U R U' L' U R' U' L` moves the other three.",
  noCornerPlaced: () =>
    "No corner is in its place yet. Do `U R U' L' U R' U' L` in any position, and then one will be.",

  twist: ({ count }) =>
    count === 2
      ? "Turn only the top to bring a twisted corner to the front on the right. Its yellow sticker faces right: do `R' D' R D` twice."
      : "Turn only the top to bring a twisted corner to the front on the right. Its yellow sticker faces you: do `R' D' R D` four times.",
  lastTurn: () => "Every corner is right. Turn the top until it matches.",
};

export const lessons = {
  meet: {
    title: "Meet the cube",
    steps: {
      faces: {
        title: "Six faces, six colours",
        text: [
          "The goal is simple: each face must have a single colour. Every face can turn on its own.",
          "Drag the cube to look around it. In these lessons white is always below and yellow on top.",
        ],
      },
      centres: {
        title: "Centres never move",
        text: [
          "Play the moves and watch the centres. They only spin in place.",
          "So the centre tells you the colour of its face. White is always opposite yellow, green opposite blue, and orange opposite red.",
        ],
        notes: [
          "The orange centre stays on the right.",
          "The yellow centre stays on top.",
          "The green centre stays in front.",
          "The red centre stays on the left.",
        ],
      },
      edges: {
        title: "Edges have two colours",
        text: [
          "There are 12 edges. Each one belongs between the two centres of its colours, and nowhere else.",
          "An edge can be in the right place but flipped. Then it is not solved yet.",
        ],
      },
      corners: {
        title: "Corners have three colours",
        text: [
          "There are 8 corners. Each one belongs where the faces of its three colours meet.",
          "Corners stay corners and edges stay edges. They never swap places with each other.",
        ],
      },
      layers: {
        title: "Solve layers, not faces",
        text: [
          "You are looking from below. The white face is finished, but look at the sides: their colours do not match the centres.",
          "This is the most common beginner mistake. We solve the cube layer by layer, so the sides must match too.",
        ],
        notes: [
          "Turn the bottom back and the sides match. That is a solved layer.",
        ],
      },
    },
  },
  moves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "One letter for each face",
        text: [
          "A letter means: turn that face a quarter turn clockwise.",
          "Clockwise is what you would see if you looked straight at that face. That is why `L` and `R` seem to go in opposite directions.",
        ],
        notes: [
          "`R` is the right face.",
          "`L` is the left face.",
          "`U` is the top face (up).",
          "`D` is the bottom face (down).",
          "`F` is the front face.",
          "`B` is the back face.",
        ],
      },
      amounts: {
        title: "The other way, and twice",
        text: [
          "A `'` after the letter means counter-clockwise. A `2` means a half turn, so the direction does not matter.",
        ],
        notes: [
          "`R`: clockwise.",
          "`R'`: counter-clockwise. It undoes `R`.",
          "`R2`: a half turn.",
          "`U`: clockwise.",
          "`U'`: counter-clockwise.",
          "`U2`: a half turn.",
        ],
      },
      holding: {
        title: "Turn the whole cube",
        text: [
          "Small letters `x`, `y` and `z` turn the whole cube in your hands. Nothing gets mixed up.",
          "You will mostly use `y`: it brings another side to the front and keeps white below.",
        ],
        notes: [
          "`y` turns the cube like `U`.",
          "`y'` turns it back.",
          "`x` turns the cube like `R`.",
          "`x'` turns it back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Make the moves below, from left to right. If you get them right, the cube is solved.",
          "Use the buttons, or the letters on your keyboard with Shift for `'`. For a `2`, turn twice. Made a mistake? Go back one move.",
        ],
      },
    },
  },
  cross: {
    title: "1. White cross",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "We start with the four white edges. They make a white cross around the white centre.",
          "Each edge must also match the centre on its side. Drag the cube up to see the cross below. The grey pieces do not matter yet.",
        ],
      },
      daisy: {
        title: "The trick: a daisy first",
        text: [
          "It is easier to first put the four white edges around the yellow centre, on top. It looks like a daisy.",
          "For the daisy, only the white stickers matter. The order of the petals does not.",
        ],
      },
      lift: {
        title: "Lift an edge to the top",
        text: [
          "Look for a white edge in the middle layer. Turn the face next to it so that it goes up, with white on top.",
          "Is there already a petal in that place? Turn the top first to make room.",
          "If the edge is in the bottom layer with white facing down, turn its face twice.",
        ],
        notes: [
          "The white sticker is in front, on the right. `R` lifts it to the top.",
        ],
      },
      flip: {
        title: "Fix a flipped edge",
        text: [
          "Sometimes the edge is in the top or bottom layer, but its white sticker faces the side.",
          "Turn that face once to bring the edge to the middle layer. Then lift it as before.",
        ],
        notes: [
          "`F` moves the edge to the middle layer.",
          "`R` lifts it, and now white is on top.",
        ],
      },
      lower: {
        title: "From the daisy to the cross",
        text: [
          "Look at the side colour of a petal. Turn the top until that colour is above its own centre.",
          "Then turn that face twice, and the edge goes down to the white side. Do the same for all four.",
        ],
        notes: [
          "Turn the top until orange is above orange. Then `R2` sends it down.",
          "Bring blue above blue, then `B2`.",
          "Bring green above green, then `F2`.",
          "Bring red above red, then `L2`. That makes the cross!",
        ],
      },
      practice: {
        title: "Practise: finish the cross",
        text: [
          "Some petals are still on top. Match each one with its centre, then turn that face twice.",
        ],
      },
      mixed: {
        title: "Practise: the whole cross",
        text: [
          "This cube is fully mixed. Make the daisy, then the cross. Take your time and look for one white edge at a time.",
        ],
      },
    },
  },
  corners: {
    title: "2. White corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now we add the four white corners. This finishes the first layer.",
          "Each corner has white and two other colours. Both must match the centres on the sides.",
        ],
      },
      find: {
        title: "Put the corner above its place",
        text: [
          "Find a corner with white in the top layer. Look at its other two colours: it belongs between those two centres.",
          "Turn the top until the corner is above that place. Then hold the cube so that it is in front, on the right.",
          "Here it is the green and orange corner, so it goes between green and orange.",
        ],
      },
      once: {
        title: "Four moves to remember",
        text: [
          "`R U R' U'` is the most useful sequence on the cube. Repeat it until the corner is in place with white below.",
          "If white faces right, once is enough.",
        ],
        notes: [
          "`R` brings the empty place up.",
          "`U` puts the corner in it.",
          "`R'` brings the corner down.",
          "`U'` puts the top back.",
        ],
      },
      threeTimes: {
        title: "White on top: three times",
        text: [
          "If the white sticker faces up, you need the same four moves three times.",
          "Do not worry about counting. Repeat the moves until the corner is right.",
        ],
        notes: ["The first time.", "The second time.", "The third time: done."],
      },
      fiveTimes: {
        title: "White in front: five times",
        text: [
          "If the white sticker faces you, repeat the moves five times. There are shorter ways, but this one needs nothing new.",
          "No white corner on top? Then one is stuck below in the wrong place. Hold it in front on the right and do `R U R' U'` once to take it out.",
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
          "One corner is missing. Turn the top until it is above its place, in front on the right. Then repeat `R U R' U'`.",
        ],
      },
      mixed: {
        title: "Practise: the whole layer",
        text: [
          "The cross is done. Place all the white corners. Use `y` to bring the next place to the front.",
          "Always finish the four moves before you turn the cube, or the cross will break.",
        ],
      },
    },
  },
  middle: {
    title: "3. Middle layer",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Four edges finish the middle layer. They are the edges without yellow.",
        ],
      },
      find: {
        title: "Left or right?",
        text: [
          "Find an edge on top without yellow. Turn the top until its side colour matches the centre below it, and hold that side in front.",
          "Now look at the colour on top of the edge. If that centre is on the right, the edge goes right. If it is on the left, it goes left.",
          "Here green matches green and the top is orange. Orange is on the right, so it goes right.",
        ],
      },
      right: {
        title: "To the right",
        text: [
          "`U R U' R' U' F' U F`",
          "It starts by moving the edge away from where it has to go. The white corner comes out for a moment and goes back in with the edge.",
        ],
        notes: [
          "Move the edge away, and take the white corner out.",
          "Put the corner and the edge in together.",
        ],
      },
      left: {
        title: "To the left",
        text: [
          "`U' L' U L U F U' F'`",
          "This is the mirror image: left instead of right, and every turn the other way.",
        ],
        notes: [
          "Move the edge away, and take the white corner out.",
          "Put the corner and the edge in together.",
        ],
      },
      practice: {
        title: "Practise: one edge",
        text: [
          "Match the side colour first. Then decide: left or right?",
          "Right: `U R U' R' U' F' U F`. Left: `U' L' U L U F U' F'`.",
        ],
      },
      mixed: {
        title: "Practise: the whole layer",
        text: [
          "Place all four edges.",
          "If every edge on top has yellow, one is stuck in the middle layer. Put any edge in its place to take it out.",
        ],
      },
    },
  },
  yellowCross: {
    title: "4. Yellow cross",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now the top layer. First we make a yellow cross.",
          "Only the yellow stickers on the top edges matter. The sides do not have to match yet.",
        ],
      },
      line: {
        title: "A line",
        text: [
          "`F R U R' U' F'`",
          "Look only at the yellow edges on top. If they make a line, hold it from left to right and do this once.",
          "You already know the middle part.",
        ],
        notes: [
          "Turn the front.",
          "The four moves that you know.",
          "Turn the front back.",
        ],
      },
      angle: {
        title: "An L shape",
        text: [
          "If two yellow edges make an L, hold them at the back and on the left. Then do the same moves twice.",
        ],
        notes: [
          "The first time makes a line.",
          "The second time makes the cross.",
        ],
      },
      dot: {
        title: "Only the centre",
        text: [
          "If no edge is yellow on top, do the moves once in any position. You get an L.",
          "Hold the L at the back and on the left, and continue as before.",
        ],
        notes: [
          "This makes an L, in front and on the right.",
          "Turn the top so that the L is at the back and on the left.",
          "The L becomes a line.",
          "The line becomes a cross.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Is it a line, an L or only the centre? Hold it the right way, then use `F R U R' U' F'`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The first two layers are done. Make the yellow cross with `F R U R' U' F'`.",
        ],
      },
    },
  },
  yellowEdges: {
    title: "5. Match the yellow edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "The yellow edges must match the centres on their sides. Then only the corners are left.",
        ],
      },
      neighbours: {
        title: "Two edges next to each other",
        text: [
          "`R U R' U R U2 R'`",
          "Turn the top until exactly two edges match their centres. Hold those two at the back and on the right.",
          "The moves swap the other two. Then turn the top until everything matches.",
        ],
        notes: [
          "Swap the edges in front and on the left.",
          "Turn the top to match the sides.",
        ],
      },
      opposite: {
        title: "Two edges opposite each other",
        text: [
          "If the two matching edges face each other, do the moves once in that position. Then two edges next to each other will match.",
        ],
        notes: [
          "Do the moves once.",
          "Turn the top until two edges match.",
          "Hold them at the back and on the right.",
          "Do the moves again.",
          "Turn the top to match the sides.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the top until two edges match. Hold them at the back and on the right, then use `R U R' U R U2 R'`.",
          "All four can match at once. Then this stage is already done.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "The yellow cross is done. Match its edges with `R U R' U R U2 R'`.",
        ],
      },
    },
  },
  placeCorners: {
    title: "6. Place the yellow corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now each yellow corner goes to its own place: between the three centres of its colours.",
          "It may still be twisted. We fix that in the last stage.",
        ],
      },
      cycle: {
        title: "Move three corners",
        text: [
          "`U R U' L' U R' U' L`",
          "Find a corner that is already in its place, even if it is twisted. Hold it in front on the right.",
          "The other three corners change places, and that one stays.",
        ],
        notes: ["The corner in front on the right stays where it is."],
      },
      twice: {
        title: "Sometimes twice",
        text: [
          "If the corners are not all in place after the first time, do the moves again with the same corner in front on the right.",
          "If no corner is in its place, do the moves once in any position. Then one will be.",
        ],
        notes: [
          "The first time: they are not all in place yet.",
          "The second time puts every corner in its place.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Find the corner that is in its place and hold it in front on the right. Then use `U R U' L' U R' U' L`.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "All the edges are done. Put the corners in their places with `U R U' L' U R' U' L`.",
        ],
      },
    },
  },
  twistCorners: {
    title: "7. Twist the yellow corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only a few corners are still twisted. Turn yellow to the top on each of them, and the cube is solved.",
        ],
      },
      warning: {
        title: "Read this first!",
        text: [
          "During this stage the cube will look broken. That is normal, and it repairs itself at the end.",
          "Many people give up here for that reason. Follow these three rules and it works every time.",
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
          "Two rounds, and yellow is on top. The rest looks broken: keep going.",
          "Turn only the top, to bring the next twisted corner.",
          "This one needs four rounds. The lower layers are repaired.",
          "Turn the top back. Solved!",
        ],
      },
      three: {
        title: "Three twisted corners",
        text: [
          "It works the same way with more corners. Fix one, turn the top, fix the next one.",
        ],
        notes: [
          "The first corner.",
          "Bring the next one.",
          "The second corner.",
          "Bring the next one.",
          "The third corner. Everything comes back together.",
          "Turn the top until it matches.",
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
          "Every corner is in its place, but some are twisted. Finish the cube!",
        ],
      },
    },
  },
  solve: {
    title: "Your first solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "You know every stage now. Here is a mixed cube: solve it from start to finish.",
          "The list shows which stages are done. A tick can go away in the middle of a sequence and come back at the end.",
        ],
      },
    },
  },
};
