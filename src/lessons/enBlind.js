// All the words about solving blindfolded. They belong to en.js. To add a language,
// translate this file too. Moves go between backticks, and the letters of the stickers
// between braces.

export const blindUi = {
  map: "Letters",
  mapTitle: "The letters of a solved cube",
  mapText:
    "Each side starts at its top left and goes round like a clock. Yellow is on top and green is in front.",
  close: "Close",

  keys: "Letters to write",
  key: (letter) => `Write ${letter}`,
  written: (letters) => `Your letters: ${letters}`,
  remove: "Remove the last letter",
  showLetter: "Show the next letter",
  check: "Check my letters",
  lookAgain: "Look again",
  watch: "Watch the cube get solved",
  swap: "Make the whole swap",
  cover: "Cover the cube",
  start: "Write the letters",
  hide: "Hide the letters",

  // Along the cube.
  first: (place) =>
    `Look at the sticker at {${place}}. Where does it belong? Write that letter.`,
  next: (place) =>
    `Right. Now look at the sticker at {${place}}. Where does that one belong?`,
  notThere: (place) =>
    `Not there. The colour of the sticker at {${place}} is the side where it belongs. The other two colours of its corner tell you the place.`,
  readAgain: "Not that one. Read the letter on the corner that lights up.",
  newLoop:
    "The buffer is here, but other corners are still wrong. Write a letter of any wrong corner.",
  alreadyRight: "That corner is already right. Choose one that is still wrong.",
  allRight: "All right! With these letters, the cube gets solved.",
  withHelp:
    "Done, with a little help. For the tick, try another cube on your own.",

  // From memory.
  look: "Follow the letters and remember them. Drag the cube to see every side. Then cover it.",
  fromMemory: "The cube is covered. Write your letters from memory.",
  solved: "You did it! With your letters, the cube gets solved.",
  wrongLetter: (number, wrong, right) =>
    `Letter ${number} is not right. You wrote {${wrong}}, but that sticker belongs at {${right}}.`,
  wrongLoop: (number) =>
    `Letter ${number} is not right. The buffer was at home there, so a letter of a wrong corner had to come next.`,
  tooMany: (number) =>
    `The cube was already solved before letter ${number}. Leave out what comes after that.`,
  missing: "Right so far, but some letters are missing at the end.",

  lookAtLetters:
    "Remember these letters. Make a word from every two of them. Then hide them.",
  remembered: "Now write them from memory.",
  allRemembered: "You remembered all of them!",
  wrongMemory: (number) => `Letter ${number} is another one. Look again.`,
  missingMemory: "Right so far, but there were more. Look again.",

  lookAndTurn:
    "Remember your letters. Then cover the cube, and turn it without seeing it.",

  // 3-style: two letters at once.
  writeTwo: "Write the two letters of a word.",
  samePiece: {
    corners:
      "Both letters belong to the same corner. Solve them the old way, one after the other.",
    m2: "Both letters belong to the same edge. Solve them with M2, one after the other.",
  },
  watchPair: "Watch it on the cube",
  otherPair: "Other letters",

  // What is different for the edges.
  edges: {
    mapText:
      "Each side starts at the middle of its top and goes round like a clock. Yellow is on top and green is in front.",
    notThere: (place) =>
      `Not there. The colour of the sticker at {${place}} is the side where it belongs. The other colour of its edge tells you the place.`,
    readAgain: "Not that one. Read the letter on the edge that lights up.",
    newLoop:
      "The buffer is here, but other edges are still wrong. Write a letter of any wrong edge.",
    alreadyRight: "That edge is already right. Choose one that is still wrong.",
    allRight: "All right! With these letters, the edges get solved.",
    solved: "You did it! With your letters, the edges get solved.",
    wrongLoop: (number) =>
      `Letter ${number} is not right. The buffer was at home there, so a letter of a wrong edge had to come next.`,
    tooMany: (number) =>
      `The edges were already solved before letter ${number}. Leave out what comes after that.`,
    watch: "Watch the edges get solved",
  },

  // What is different for the wings of a 4x4.
  halves: {
    mapText:
      "Each side goes round like a clock. Every edge has one letter on each of its sides, always on the second half. Yellow is on top and green is in front.",
    notThere: (place) =>
      `Not there. The colour of the sticker at {${place}} is the side where it belongs. The other colour of its wing tells you the edge.`,
    readAgain: "Not that one. Read the letter on the wing that lights up.",
    newLoop:
      "The buffer is here, but others are still wrong. Write the letter of any wrong wing.",
    alreadyRight: "That wing is already right. Choose one that is still wrong.",
    allRight: "All right! With these letters, the wings get solved.",
    solved: "You did it! With your letters, the wings get solved.",
    wrongLoop: (number) =>
      `Letter ${number} is not right. The buffer was at home there, so the letter of a wrong one had to come next.`,
    tooMany: (number) =>
      `The wings were already solved before letter ${number}. Leave out what comes after that.`,
    watch: "Watch the wings get solved",
  },

  // What is different for the centres of a 4x4.
  centres: {
    mapText:
      "The four centre pieces of a side have the letters of its four corners. Each side starts at its top left and goes round like a clock. Yellow is on top and green is in front.",
    first: (place) =>
      `Look at the colour at {${place}}. On which side does it belong? Write the letter of a place there that has another colour.`,
    next: (place) =>
      `Right. Now look at the colour at {${place}}. Write a letter of that side where this colour is still missing.`,
    notThere: (place) =>
      `Not there. The colour at {${place}} tells you the side. On that side, choose a place that has another colour.`,
    readAgain:
      "Not that one. Look at the colour of the piece that lights up. It belongs on that side, at a place that has another colour.",
    newLoop:
      "The buffer is yellow, but other places are still wrong. Write the letter of any wrong place, first one on top.",
    alreadyRight:
      "Not that one. Choose a place that has a wrong colour, but not yellow.",
    allRight: "All right! With these letters, the centres get solved.",
    solved: "You did it! With your letters, the centres get solved.",
    wrongLetter: (number, wrong, right) =>
      `Letter ${number} is not right. You wrote {${wrong}}, but that piece could go to {${right}}, for example.`,
    wrongLoop: (number) =>
      `Letter ${number} is not right. The buffer was yellow there, so the letter of a wrong place had to come next, but not of one with yellow.`,
    tooMany: (number) =>
      `The centres were already solved before letter ${number}. Leave out what comes after that.`,
    watch: "Watch the centres get solved",
  },

  // What is different for the corners of a 3x3, which also has edges.
  corners: {
    allRight: "All right! With these letters, the corners get solved.",
    solved: "You did it! With your letters, the corners get solved.",
    tooMany: (number) =>
      `The corners were already solved before letter ${number}. Leave out what comes after that.`,
    watch: "Watch the corners get solved",
  },

  // For a whole 3x3.
  both: {
    mapText:
      "The corners start at the top left of each side, and the edges in the middle of its top. Both go round like a clock.",
    kinds: { edges: "Edges", corners: "Corners" },
    look: "Follow the corners first, and then the edges. Remember both. Then cover the cube.",
    edges: "The cube is covered. First write the letters of the edges.",
    corners: "Now write the letters of the corners.",
    goTo: { halves: "Now the wings", corners: "Now the corners" },
    solvedOdd: (count) =>
      `You did it! Letters for the edges: ${count}. An odd number, so the parity algorithm comes too.`,
    solvedEven: (count) =>
      `You did it! Letters for the edges: ${count}. An even number, so there is no parity.`,
    swapEdges: "Swap edges",
    repair: "Parity",
    swapCorners: "Swap corners",
  },

  // And for a whole 4x4.
  big: {
    mapText:
      "Corners, wings and centres have the same letters. Those of each kind go round the side like a clock.",
    kinds: { centres: "Centres", halves: "Wings", corners: "Corners" },
    look: "Follow the corners first, then the wings, and then the centres. Remember all three. Then cover the cube.",
    centres: "The cube is covered. First write the letters of the centres.",
    halves: "Now write the letters of the wings.",
    solvedCounts: (halves, corners) =>
      `You did it! Letters for the wings: ${halves}. Letters for the corners: ${corners}. After an odd number comes the parity algorithm.`,
    repairHalves: "Parity: wings",
    repairCorners: "Parity: corners",
  },

  // For the edge centres of a 5x5, on top of the words for the centres.
  edgeCentres: {
    mapText:
      "The four edge centres of a side have the letters of its four edges. Each side starts in the middle at its top and goes round like a clock. Yellow is on top and green is in front.",
    allRight: "All right! With these letters, the edge centres get solved.",
    solved: "You did it! With your letters, the edge centres get solved.",
    tooMany: (number) =>
      `The edge centres were already solved before letter ${number}. Leave out what comes after that.`,
    watch: "Watch the edge centres get solved",
  },

  // And for a whole 5x5.
  huge: {
    mapText:
      "Every kind of piece has the same letters: corners, middle edges, wings, corner centres and edge centres. Those of each kind go round the side like a clock.",
    kinds: {
      centres: "Corner centres",
      edgeCentres: "Edge centres",
      halves: "Wings",
      edges: "Middle edges",
      corners: "Corners",
    },
    look: "Follow the corners, the middle edges, the wings, the edge centres and the corner centres. Remember all five. Then cover the cube.",
    centres:
      "The cube is covered. First write the letters of the corner centres.",
    edgeCentres: "Now write the letters of the edge centres.",
    halves: "Now write the letters of the wings.",
    edges: "Now write the letters of the middle edges.",
    goTo: {
      edgeCentres: "Now the edge centres",
      halves: "Now the wings",
      edges: "Now the middle edges",
      corners: "Now the corners",
    },
    solvedCounts: (halves, corners) =>
      `You did it! Letters for the wings: ${halves}. Letters for the corners: ${corners}. After an odd number comes the parity algorithm.`,
    repairHalves: "Parity: wings",
    repairMiddle: "Parity: middle",
    repairCorners: "Parity: corners",
  },
};

// Why a letter is not solved together with another one.
const REASONS = {
  alone: "One letter is left, so it goes the old way.",
  aloneEdge: "One letter is left, so it goes with M2.",
  sameCorner: "Both letters belong to the same corner, so they go the old way.",
  sameEdge: "Both letters belong to the same edge, so they go with M2.",
};

export const blindExplanations = {
  oddLetters: ({ count }) =>
    `Letters for the edges: ${count}. That is an odd number, so the parity algorithm comes now, before the corners.`,
  holdForLetters: () =>
    "Turn the whole cube back first, with yellow on top and green in front. The letters only fit when you hold it like that.",
  // With M2, for the edges that are in the middle layer.
  middleLetter: ({ letter, moved, reason }) =>
    [
      REASONS[reason],
      moved
        ? `{${letter}} is the second letter of a word, so the middle layer is turned over. Make the moves of {${moved}}.`
        : `{${letter}} is in the middle layer, so it has moves of its own.`,
    ]
      .filter(Boolean)
      .join(" "),
  // On a 4x4, for the wings that are in the right inner layer.
  innerLetter: ({ letter, moved }) =>
    moved
      ? `{${letter}} is the second letter of a word, so the inner layer is turned over. Make the moves of {${moved}}.`
      : `{${letter}} is in the right inner layer, so it has moves of its own.`,
  // And for the two centre pieces next to the buffer.
  topLetter: ({ letter, moved }) =>
    moved
      ? `{${letter}} is the second letter of a word, so the top is turned half around. Make the moves of {${moved}}.`
      : `{${letter}} is on top next to the buffer, so it has moves of its own.`,
  lastTurn: () =>
    "The number of letters was odd, so the top is still turned half around. One more `U2` brings it back.",
  halfRepair: () =>
    "The wings had an odd number of letters. So `2R2` turns the inner layer back, and the rest of the parity algorithm exchanges the last two wings.",
  cornerRepair: () =>
    "The corners had an odd number of letters, so two edges on top are still exchanged. This parity algorithm puts them right.",
  turnedMiddle: () =>
    "The edges had an odd number of letters, so the middle layer is still turned over. The parity algorithm comes now, before the corners.",
  lostTurn: () =>
    "One of your turns did not go back, so one more exchange is needed. These moves put the last edges right.",
  // Two corners at once: 3-style.
  letterPair: ({ letters: [one, other], before, turn, fetch, isTurnFirst }) =>
    [
      `{${one}} and {${other}}:`,
      before ? `\`${before}\` is the setup. Then` : "",
      isTurnFirst
        ? `the turn \`${turn}\`, the fetch \`${fetch}\`,`
        : `the fetch \`${fetch}\`, the turn \`${turn}\`,`,
      before ? "and undo all three." : "and undo both.",
    ]
      .filter(Boolean)
      .join(" "),
  blindLetter: ({ letter, moves, move, isFirst, reason }) =>
    [
      REASONS[reason],
      isFirst
        ? "The buffer is at home, so this letter begins a new cycle."
        : "",
      moves
        ? `{${letter}}: \`${moves}\` brings that place to the swap spot. Then comes the swap, and \`${move}\` goes back.`
        : `{${letter}} is already at the swap spot, so only the swap is needed.`,
    ]
      .filter(Boolean)
      .join(" "),
};

export const makeBlindQuestions = (nameColours) => ({
  stickerLetter: {
    ask: ({ letter }) =>
      `Tap the sticker {${letter}}. If you cannot see it, drag the cube.`,
    right: ({ letter }) => `Right! That is {${letter}}.`,
    wrong:
      "Not that one. Now you see which letter it is. Each side starts at its top left and goes round like a clock.",
  },
  belongs: {
    ask: ({ piece }) =>
      `The ${nameColours(piece)} corner lights up. Look at its sticker with the {?}. Tap the place where that sticker belongs.`,
    right: ({ letter }) => `Right! It belongs at {${letter}}.`,
    wrong:
      "Not there. The colour of the sticker is the side where it belongs. The other two colours tell you which corner of that side.",
  },
  edgeLetter: {
    ask: ({ letter }) =>
      `Tap the edge sticker {${letter}}. If you cannot see it, drag the cube.`,
    right: ({ letter }) => `Right! That is {${letter}}.`,
    wrong:
      "Not that one. Now you see which letter it is. Each side starts at the middle of its top and goes round like a clock.",
  },
  edgeBelongs: {
    ask: ({ piece }) =>
      `The ${nameColours(piece)} edge lights up. Look at its sticker with the {?}. Tap the place where that sticker belongs.`,
    right: ({ letter }) => `Right! It belongs at {${letter}}.`,
    wrong:
      "Not there. Find the centre with the colour of the sticker: that is the side. The place is next to the centre with the other colour.",
  },
  halfLetter: {
    ask: ({ letter }) =>
      `Tap the wing sticker {${letter}}. If you cannot see it, drag the cube.`,
    right: ({ letter }) => `Right! That is {${letter}}.`,
    wrong:
      "Not that one. Now you see which letter it is. Go round the side like a clock: the letter is always on the second half of an edge.",
  },
  halfBelongs: {
    ask: ({ piece }) =>
      `A ${nameColours(piece)} wing lights up. Look at its sticker with the {?}. Tap the wing where that sticker belongs.`,
    right: ({ letter }) => `Right! It belongs at {${letter}}.`,
    wrong:
      "Not there. The colour of the sticker is the side, and the other colour is the edge. Going round that side like a clock, it is the second half of the edge.",
  },
  centreLetter: {
    ask: ({ letter }) =>
      `Tap the centre piece {${letter}}. If you cannot see it, drag the cube.`,
    right: ({ letter }) => `Right! That is {${letter}}.`,
    wrong:
      "Not that one. Now you see which letter it is. The four centre pieces of a side start at the top left and go round like a clock.",
  },
  centreBelongs: {
    ask: () =>
      "A centre piece lights up. Tap a place where it can go: on the side of its colour, where another colour is now.",
    right: () => "Right! That place still needs this colour.",
    wrong:
      "Not there. The corners show you which side has this colour. A place that already has it needs nothing more.",
  },
  edgeCentreLetter: {
    ask: ({ letter }) =>
      `Tap the edge centre {${letter}}. If you cannot see it, drag the cube.`,
    right: ({ letter }) => `Right! That is {${letter}}.`,
    wrong:
      "Not that one. Now you see which letter it is. The four edge centres of a side start in the middle at the top and go round like a clock.",
  },
  edgeCentreBelongs: {
    ask: () =>
      "An edge centre lights up. Tap a place where it can go: an edge centre on the side of its colour, where another colour is now.",
    right: () => "Right! That place still needs this colour.",
    wrong:
      "Not there. The fixed piece in the middle shows you which side has this colour. It has to be a place next to an edge, with another colour.",
  },
});

export const blindLessons = {
  blindMeet: {
    title: "How can that work?",
    steps: {
      idea: {
        title: "Solving without looking",
        text: [
          "You look at a scrambled cube and remember a few letters. Then you close your eyes and solve it. You do not need a special memory for that.",
          "The trick: you solve one piece at a time, always with the same algorithm. It leaves all the other pieces alone. So you always know what the cube looks like, without seeing it.",
          "You should already be able to solve a cube with your eyes open. We begin with a 2x2, as it only has corners. The corners of a 3x3 work in the same way.",
        ],
      },
      watch: {
        title: "Two letters, two corners",
        text: [
          "Press play. This cube needs only two letters: {C} and {O}. Each of them solves one corner.",
          "You do not have to understand the moves yet. Only watch how the other corners are always the same again at the end of a letter.",
        ],
        notes: [
          "{C}: one corner goes to its final place.",
          "{O}: the next corner goes to its place, and the cube is solved.",
        ],
      },
      plan: {
        title: "What you will learn",
        text: [
          "First, every sticker gets a letter, and you learn to follow the letters.",
          "Second, you learn what to turn for each letter.",
          "Third, you learn to remember letters. Then you do it all with the cube covered. A first solve can take 10 minutes or more, and that is fine.",
        ],
      },
    },
  },
  blindNames: {
    title: "A letter for each sticker",
    steps: {
      hold: {
        title: "Always hold it the same way",
        text: [
          "Hold the cube with the white, blue and red corner below, at the back on the left. White faces down. Here it is the only one with colours.",
          "A 2x2 has no centres, so this corner tells you where all the colours belong: white below and yellow on top, blue at the back and green in front, red on the left and orange on the right.",
        ],
      },
      top: {
        title: "The top: A to D",
        text: [
          "Look down on the top. Start at the corner at the back on the left, and go round like a clock: {A}, {B}, {C}, {D}.",
          "These are the letters that cubers everywhere use. They call them Speffz. They are not moves: moves look like `R` or `U'`.",
        ],
      },
      sides: {
        title: "Left, front and right",
        text: [
          "Every side works like the top. Look straight at it, start at its top left, and go round like a clock.",
          "The left side has {E} to {H}, the front has {I} to {L}, and the right side has {M} to {P}.",
        ],
      },
      others: {
        title: "Back and bottom",
        text: [
          "The back has {Q} to {T}. Look at it as if you stood behind the cube.",
          "The bottom has {U} to {X}. Look at it from below, with green at the top: {U} and {V} are next to green.",
        ],
      },
      corner: {
        title: "Three letters on every corner",
        text: [
          "A corner has three stickers, so it has three letters. The corner at the back on the left has {A}, {E} and {R}. The one in front on the right has {C}, {M} and {J}.",
          "You do not have to know them all by heart. The button “Letters” at the top always shows you all of them.",
        ],
      },
      quiz: {
        title: "Can you find the letter?",
        text: [
          "The letters are hidden. Answer by tapping the cube, and drag it to see the other sides. A wrong answer does no harm.",
        ],
      },
    },
  },
  blindFollow: {
    title: "Follow the letters",
    steps: {
      home: {
        title: "Where does a sticker belong?",
        text: [
          "A letter is the place of a sticker on the solved cube. When the cube turns, the sticker goes somewhere else, but it still belongs at its letter.",
          "Without letters on the cube, the colours tell you. A yellow sticker belongs on top. If its corner also has green and orange, it belongs in front on the right. That is {C}.",
        ],
        notes: [
          "The right side turns, and {C} is not on top any more.",
          "It still belongs on top, in front on the right.",
        ],
      },
      quiz: {
        title: "Where does it belong?",
        text: [
          "One sticker has a question mark. Its own colour tells you the side. The other two colours of its corner tell you the place on that side.",
        ],
      },
      chain: {
        title: "From one letter to the next",
        text: [
          "Begin at {A}, on top at the back on the left. Cubers call the piece where you begin the buffer. The sticker there belongs at {M}. Your first letter is {M}.",
          "Now go to that place, in front on the right. The sticker at that spot belongs at {I}. That is your second letter.",
          "Go on like this until you find a sticker of the corner {A}, {E}, {R}. Then you are back at the buffer. The letters here are {M}, {I}, {T}.",
        ],
      },
      guided: {
        title: "Write them yourself",
        text: [
          "One corner lights up, and one of its stickers has its letter. Write that letter. Then the light goes to the place with that letter, and there you read the next one.",
          "{A}, {E} and {R} are not on the keys. They belong to the buffer, and there you stop.",
        ],
      },
      colours: {
        title: "Without letters",
        text: [
          "Now only the colours help you, like on a real cube. Begin at {A} again. The button “Letters” shows you the places if you need them.",
        ],
      },
    },
  },
  blindSwap: {
    title: "The swap",
    steps: {
      goal: {
        title: "Two corners change places",
        text: [
          "One algorithm is enough for all the corners. It swaps the sticker at {A} with the one at {P}, and leaves the other corners alone. We call it the swap.",
          "The corner with {A} is the buffer: every corner passes through there. {P} is the swap spot. It is on the right side, below in front.",
          "Cubers call this way Old Pochmann, after Stefan Pochmann, who showed it to everyone.",
        ],
      },
      moves: {
        title: "The moves of the swap",
        text: [
          "Maybe you know it already: on the 3x3, Level 2 has a long algorithm for the last corners, `F R U' R' U' R U R' F' R U R' U' R' F R F'`. The swap is the same without the first and the last move.",
          "Learn it in four parts, and make it slowly a few times on a real cube too.",
        ],
        notes: [
          "`R U' R' U'`: the right hand, but the first turn of the top goes the other way.",
          "`R U R' F'`: this part ends with the front.",
          "`R U R' U'`: the right hand, which you know.",
          "`R' F R`: the front comes back between two turns of the right side.",
        ],
      },
      memory: {
        title: "From memory: the swap",
        text: [
          "Later you make it with your eyes closed, so make it now without reading the moves.",
          "The places below fill in with every right move. Stuck? The light bulb shows the next one.",
        ],
      },
    },
  },
  blindCorners: {
    title: "One letter, one corner",
    steps: {
      one: {
        title: "There, swap, and back",
        text: [
          "The swap only works at {P}. So bring the place of your letter to {P} first, make the swap, and go back the same way. Cubers call the moves to get there the setup.",
          "This is the letter {M}. The corner at {A} belongs there.",
        ],
        notes: [
          "`R'` brings the place of {M} to the swap spot.",
          "The swap puts the right corner in.",
          "`R` goes back, and that corner is solved.",
        ],
      },
      two: {
        title: "Two turns there, two turns back",
        text: [
          "Some letters need two turns. This is {D}: `F R'` brings its place to the swap spot.",
          "Go back in the opposite order, each turn the other way: first `R`, then `F'`. It is like taking off your shoes before your socks.",
        ],
        notes: [
          "`F` and `R'` bring the place of {D} to the swap spot.",
          "The swap, as always.",
          "`R` and `F'` take everything back.",
        ],
      },
      rule: {
        title: "Only right, front and bottom",
        text: [
          "To go there, use only `R`, `F` and `D`. They never move the buffer with {A}, and it has to stay where it is.",
          "You do not need a list of turns to learn. Look at your letter and find out how it gets to {P}. One or two turns are always enough.",
        ],
        notes: [
          "`R` does not move {A}.",
          "`F` does not move it either.",
          "And `D` does not. All the other turns would.",
        ],
      },
      practice: {
        title: "Practise: one letter",
        text: [
          "Read the letter on the sticker in the place of {A}. Bring that place to {P}, make the swap, and go back.",
          "The button below makes the whole swap for you, so you can think about the turns before and after it.",
        ],
      },
    },
  },
  blindLoops: {
    title: "Back at the buffer too early",
    steps: {
      early: {
        title: "The buffer is at home",
        text: [
          "Here the buffer is right from the beginning: {A} is at its own place. But two other corners are swapped, so you are not done.",
          "Choose any corner that is still wrong, and write one of its letters, such as {C}. Follow the letters from there, as always. Cubers call that a new cycle.",
          "This time you stop when you come back to the corner where you began, and you write that last letter too. Here that makes {C}, {O}, {C}.",
        ],
      },
      again: {
        title: "Watch the cycle",
        text: [
          "The first letter takes the buffer away from its home. That is why its place is needed once more at the end.",
        ],
        notes: [
          "{C}: the buffer goes away, and the wrong corner comes to the place of the buffer.",
          "{O}: that corner goes to its final place.",
          "{C}: the last corner goes to its place, and the buffer is at home again.",
        ],
      },
      twisted: {
        title: "In the right place, but twisted",
        text: [
          "A corner can be in its final place with its colours on the wrong sides. The corner in front on the right is like that here, and the buffer too.",
          "It is a cycle with two letters. Write one letter of the twisted corner, such as {C}. The sticker at that spot belongs at {J}. So the letters are {C}, {J}, and both corners are right.",
        ],
      },
      write: {
        title: "Practise: more than one cycle",
        text: [
          "In these cubes you come back to the buffer too early. Then write a letter of any wrong corner, and go on until all of them are right.",
        ],
      },
    },
  },
  blindMemory: {
    title: "Remember the letters",
    steps: {
      words: {
        title: "Two letters make a word",
        text: [
          "Letters alone are hard to remember, and pictures are easy. So take two letters at a time, and make a word with them: {C} {T} is a cat, and {D} {G} is a dog.",
          "Then make one small story of the words: the cat sits on the dog. The sillier the picture, the better you remember it.",
          "In the beginning, you can also write the letters on paper, and only close your eyes for the turns. And if another way suits you better, use that one. Only the letters matter. Cubers call this part of a solve the memo.",
        ],
      },
      four: {
        title: "Practise: four letters",
        text: [
          "Look at the letters as long as you like. Then hide them, and write them from memory.",
        ],
      },
      eight: {
        title: "Practise: eight letters",
        text: ["That is as much as a whole 2x2 needs. Four words, one story."],
      },
    },
  },
  blindSolve: {
    title: "Your first blindfolded 2x2",
    steps: {
      short: {
        title: "A short one: four letters",
        text: [
          "Follow the letters, remember them, and cover the cube. Then write them from memory. The app makes the turns, and you see if the cube gets solved.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the cube is scrambled in any way. Think of the buffer: if you come back to it too early, begin again with a letter of a wrong corner.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "This is the real thing. Remember the four letters, cover the cube, and make the turns for each letter yourself. When it is solved, the colours come back.",
          "Go there, make the swap, and go back. After each letter, everything is as before, so think only of the next letter.",
        ],
      },
      real: {
        title: "With a real 2x2",
        text: [
          "Scramble your cube. Hold it with the white, blue and red corner below at the back on the left, with white facing down. It stays there until the end.",
          "Follow the letters and say your words twice in your head. Then close your eyes and begin. Go slowly: nobody is counting the seconds.",
          "Did it go wrong? That happens to everyone. Mostly it was a turn that did not go back. Try the same with your eyes open, letter by letter, and you will find it.",
          "A different colour in that corner is no problem either. What matters is that you always hold your cube in the same way.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "Now you know the letters, the swap and the stories. That is most of what a 3x3 needs.",
          "Go back to the menu. On the Learn tab, below this one, is the 3x3 blindfolded. The corners work as they do here, and only the edges are new.",
        ],
      },
    },
  },
  blindEdgeNames: {
    title: "Letters for the edges",
    steps: {
      hold: {
        title: "Now a 3x3",
        text: [
          "A 3x3 has corners, which you know from the 2x2, and also edges. In this level you solve only the edges, so the corners are grey.",
          "Hold it with the yellow centre on top and the green one in front. The centres never move, so they always tell you where a colour belongs.",
        ],
      },
      sides: {
        title: "The same letters",
        text: [
          "The edges have the letters {A} to {X} too. The sides come in the same order: top, left, front, right, back, bottom.",
          "Only the beginning is different: start at the edge in the middle of the top of each side, and go round like a clock. On top, {A} is at the back, {B} on the right, {C} in front and {D} on the left.",
        ],
      },
      two: {
        title: "Two letters on every edge",
        text: [
          "An edge has two stickers, so it has two letters. The edge on top in front has {C} and {I}. The one on top on the right has {B} and {M}.",
          "A corner and an edge can have the same letter. That is no problem, as you solve them one after the other.",
        ],
      },
      quiz: {
        title: "Can you find the letter?",
        text: [
          "The letters are hidden. Answer by tapping an edge, and drag the cube to see the other sides.",
        ],
      },
    },
  },
  blindEdgeFollow: {
    title: "Follow the edges",
    steps: {
      chain: {
        title: "The buffer is B",
        text: [
          "For the edges, you begin at {B}, on top on the right. The sticker there belongs at {J}. That is your first letter.",
          "Go to that place, in front on the right. The sticker there belongs at {C}. And the one at {C} belongs at {O}, on the right side below.",
          "At {O} you find a sticker of the buffer, which has {B} and {M}. So you stop. The letters are {J}, {C}, {O}.",
        ],
      },
      quiz: {
        title: "Where does it belong?",
        text: [
          "It is easier than with corners. The colour of the sticker tells you the side, and the other colour of the edge tells you the place.",
        ],
      },
      guided: {
        title: "Write them yourself",
        text: [
          "One edge lights up, and one of its stickers has its letter. Write it. Then the light goes to the place with that letter.",
          "{B} and {M} are not on the keys, as they belong to the buffer.",
        ],
      },
      colours: {
        title: "Without letters",
        text: ["Now only the colours help you. Begin at {B} again."],
      },
      flipped: {
        title: "In the right place, but flipped",
        text: [
          "An edge can be in its final place with its two colours the wrong way round. The edge on top in front is like that here, and the buffer too.",
          "You know this from the twisted corners: it is a cycle with two letters. Write one letter of the flipped edge, such as {C}. The sticker there belongs at {I}. So the letters are {C}, {I}.",
        ],
      },
      write: {
        title: "Practise: more than one cycle",
        text: [
          "Here you come back to the buffer too early. Then write a letter of any wrong edge, and go on until all of them are right. On a 3x3 that happens often.",
        ],
      },
    },
  },
  blindEdgeSwap: {
    title: "The swap for edges",
    steps: {
      goal: {
        title: "Two edges change places",
        text: [
          "The edges have a swap of their own. It swaps the sticker at {B} with the one at {D}. So {B} is the buffer, and {D}, on top on the left, is the swap spot.",
          "It also swaps the two corners on top on the right. Never mind: the next letter swaps them back. That is why the corners are grey in the exercises, and only the edges count.",
        ],
      },
      moves: {
        title: "The moves of the swap",
        text: [
          "Maybe you know them already: in Level 2 of the 3x3, this algorithm swaps the last two corners. Cubers call it the T perm.",
          "Learn it in four parts, and make it slowly a few times on a real cube too.",
        ],
        notes: [
          "`R U R' U'`: the right hand, which you know.",
          "`R' F R2`: the front turns once, between two turns of the right side.",
          "`U' R' U'`: the right side turns once, between two turns of the top.",
          "`R U R' F'`: it begins like the right hand and ends with the front.",
        ],
      },
      memory: {
        title: "From memory: the swap",
        text: [
          "You will make it many times with your eyes closed, so make it now without reading the moves. Stuck? The light bulb shows the next one.",
        ],
      },
    },
  },
  blindEdges: {
    title: "One letter, one edge",
    steps: {
      left: {
        title: "On the left side",
        text: [
          "It works as with the corners: bring the place of your letter to the swap spot, make the swap, and go back.",
          "Three letters only need the left side: {L} needs `L'`, {R} needs `L`, and {X} needs `L2`. And {D} is already there.",
        ],
        notes: [
          "`L'` brings the place of {L} to the swap spot.",
          "The swap puts the right edge in.",
          "`L` goes back, and that edge is solved.",
        ],
      },
      lower: {
        title: "In the middle layer",
        text: [
          "This is {J}, in front on the right. Turn the two lower layers together, until the edge is on the left side. That is `d2`. Then `L` brings it up.",
          "{F}, {H}, {J}, {N}, {P} and {T} all work like this. First `d`, `d'` or `d2`, and then `L` or `L'`.",
        ],
        notes: [
          "`d2` and `L` bring the place of {J} to the swap spot.",
          "The swap, as always.",
          "`L'` and `d2` take everything back.",
        ],
      },
      bottom: {
        title: "At the bottom",
        text: [
          "This is {V}. Turn the bottom until the edge is below on the left, which is the place of {X}. Then `L2` brings it up.",
          "{U} and {W} work in the same way: `D' L2` and `D L2`.",
        ],
        notes: [
          "`D2` and `L2` bring the place of {V} to the swap spot.",
          "The swap, as always.",
          "`L2` and `D2` take everything back.",
        ],
      },
      easy: {
        title: "Practise: one easy letter",
        text: [
          "Read the letter on the sticker in the place of {B}. Bring that place to {D}, make the swap, and go back.",
          "The button below makes the whole swap for you. The keys also have the turns of two layers, like `d`.",
        ],
      },
      far: {
        title: "Between left and right",
        text: [
          "This is {I}. The left side cannot reach it. But `l` turns the left side and the layer beside it together, and takes {I} to the place of {U}. You know the rest: `D' L2`.",
          "{A}, {C}, {I}, {K}, {Q} and {S} work like this: first `l`, `l'` or `l2`, until the sticker is at the bottom, and then as before.",
        ],
        notes: [
          "`l` takes {I} to the bottom, and `D' L2` brings it to the swap spot.",
          "The swap, as always.",
          "`L2 D l'` takes everything back.",
        ],
      },
      change: {
        title: "Three that need one turn more",
        text: [
          "This is {E}. It is already on the edge of the swap spot, but on its other sticker. One turn changes it into a letter that you know: `L'` takes {E} to the place of {H}. Then do what you do for {H}.",
          "In the same way, `L'` takes {G} to the place of {F}, and `D'` takes {O} to the place of {K}.",
        ],
        notes: [
          "`L'` makes it an {H}, and `d L'` is what you do for {H}.",
          "The swap, as always.",
          "`L d' L` takes everything back.",
        ],
      },
      rule: {
        title: "Only left and bottom",
        text: [
          "To go there, use only `L`, `l`, `D` and `d`. They never move the buffer at {B}, or the two corners beside it.",
          "So there is no list to learn. Look at your letter, and find out how it gets to {D}. If you forget to go back, everything after it is wrong, so say it in your head: there, swap, back.",
        ],
        notes: [
          "`L` does not move {B}.",
          "`l` does not move it either.",
          "`D` does not.",
          "And `d` does not.",
        ],
      },
      practice: {
        title: "Practise: any letter",
        text: [
          "Now it can be any letter. If it is a hard one, first change it into one that you know.",
        ],
      },
    },
  },
  blindEdgeSolve: {
    title: "All edges without looking",
    steps: {
      twelve: {
        title: "Practise: twelve letters",
        text: [
          "The edges of a 3x3 need about 12 letters. That sounds like a lot, but it is only six words, and two short stories of three words.",
          "Look at the letters as long as you like. Then hide them, and write them from memory.",
        ],
      },
      short: {
        title: "A short one: six letters",
        text: [
          "Follow the letters, remember them, and cover the cube. Then write them from memory, and see if the edges get solved.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the edges are scrambled in any way. Think of the buffer: if you come back to it too early, begin again with a letter of a wrong edge.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the four letters, cover the cube, and make the turns for each letter yourself. When the edges are solved, the colours come back.",
          "There, swap, back. After each letter, think only of the next one.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Scramble your cube. Hold it with yellow on top and green in front until the end. Follow the letters of the edges, and say your words twice in your head.",
          "Then close your eyes, and solve letter by letter. Take a short break after each word, so that you do not lose your place.",
          "Open your eyes: every edge now fits the centres. The corners are still scrambled, and that is right.",
          "Did it go wrong? Try the same with your eyes open, and look at the edges after each letter: one more has to be right.",
        ],
      },
    },
  },
  blindBigCorners: {
    title: "Corners on a 3x3",
    steps: {
      same: {
        title: "Almost nothing new",
        text: [
          "The corners of a 3x3 have the letters that you know from the 2x2. The buffer is {A}, the swap spot is {P}, and the turns for each letter are the same too.",
          "Now the edges are grey. Hold the cube with yellow on top and green in front. The centres always tell you where a colour belongs.",
        ],
      },
      far: {
        title: "The corner at the back below",
        text: [
          "On the 2x2, the corner below at the back on the left was always right. On a 3x3 it can be wrong like any other. So three letters are new: {H}, {S} and {X}.",
          "This is {X}: `D F'` brings its place to the swap spot. {H} needs `D2`, and {S} needs `D' R`.",
        ],
        notes: [
          "`D` and `F'` bring the place of {X} to the swap spot.",
          "The swap, as always.",
          "`F` and `D'` take everything back.",
        ],
      },
      practice: {
        title: "Practise: the new letters",
        text: [
          "Read the letter on the sticker in the place of {A}. Bring that place to {P}, make the swap, and go back.",
        ],
      },
      write: {
        title: "Practise: all the corners",
        text: [
          "Now the corners of a 3x3 are scrambled in any way. Begin at {A}, and follow them until all of them are right. That often takes 7 or 8 letters.",
        ],
      },
      edges: {
        title: "Two edges move too",
        text: [
          "This cube was solved, and then the swap was made once. {A} and {P} have changed places, as you know. But look at the top: the edge at the back and the one on the left have changed places too.",
          "A 2x2 has no edges, so you never saw that. The next letter puts these two edges back. But what if there is no next letter? That is the surprise of the next lesson.",
        ],
      },
    },
  },
  blindOdd: {
    title: "An odd number of letters",
    steps: {
      why: {
        title: "What is left over",
        text: [
          "Every swap takes two other pieces along. The swap for edges also exchanges two corners, and the swap for corners also exchanges two edges. The next letter puts them back.",
          "So after 2, 4 or 6 letters, all is well. After 1, 3 or 5 letters, one exchange is left over. On a solved cube, both of them together look like this: two corners and two edges are wrong.",
          "It helps you too: the edges and the corners have an odd number both, or an even number both. If yours do not, there is a mistake in your letters.",
        ],
      },
      moves: {
        title: "The parity algorithm",
        text: [
          "One algorithm puts these four pieces right. Cubers call this problem parity, so this is the parity algorithm.",
          "Did you do Level 3 of the 3x3? Then you know these moves as an R perm. Only the turns of the top at the beginning and at the end are different.",
        ],
        notes: [
          "`U'`: one turn of the top, to begin.",
          "`L U2 L' U2`: the left side goes there and back, with a half turn of the top after each.",
          "`L F'`: now the front joins in.",
          "`L' U' L U`: the left hand, which you know.",
          "`L F L2`: the front comes back between two turns of the left side.",
          "`U2`: a half turn of the top, to end.",
        ],
      },
      memory: {
        title: "From memory: the parity algorithm",
        text: [
          "About every second cube needs it, and your eyes will be closed. So make it now without reading the moves. Stuck? The light bulb shows the next one.",
        ],
      },
      watch: {
        title: "When does it come?",
        text: [
          "Always at the same moment: after the last edge, and before the first corner. So count the letters of the edges. With an odd number, do the parity algorithm. With an even number, go straight on to the corners.",
          "Here the edges need one letter, {L}, and the corners need one letter, {M}.",
        ],
        notes: [
          "{L}: the last edge goes to its place. But two corners on the right have changed places.",
          "The parity algorithm: these two corners are back, and now two edges on top are exchanged.",
          "{M}: the corner goes to its place, and its swap puts the two edges back. Solved!",
        ],
      },
      practice: {
        title: "Practise: edge, parity, corner",
        text: [
          "Only one letter for the edges, and one for the corners. Read the first on the sticker in the edge place {B}, and the second on the sticker in the corner place {A}.",
          "Go there, swap and go back with the edge. Then comes the parity algorithm, and then the corner. The buttons make the long algorithms for you.",
        ],
      },
    },
  },
  blindPlan: {
    title: "The plan",
    steps: {
      order: {
        title: "Which comes first?",
        text: [
          "You remember the corners first, and then the edges. But you solve them the other way round: first the edges, and then the corners.",
          "Why? You looked at the edges last, so they are still fresh in your head when you close your eyes. The corners have fewer letters, and they can wait.",
          "The whole plan: remember the corners, remember the edges, close your eyes. Solve the edges, do the parity algorithm if their number is odd, and solve the corners.",
        ],
      },
      watch: {
        title: "A whole cube with four letters",
        text: [
          "Here the edges need {L} and {V}. That is an even number, so there is no parity. The corners need {M} and {O}.",
        ],
        notes: [
          "{L}: the first edge goes to its place.",
          "{V}: the second one too. Now all the edges are right.",
          "{M}: now the corners. The first one goes to its place.",
          "{O}: the last corner goes to its place, and the cube is solved.",
        ],
      },
      stories: {
        title: "Two stories",
        text: [
          "A whole 3x3 needs about 20 letters. That is only ten words: four for the corners, and six for the edges.",
          "Let the two stories happen in two places that you know well, such as your kitchen and your street. Then they do not get mixed up.",
          "Say the words of the edges in your head again and again, until you close your eyes. In the beginning, you can still write everything on paper. Nobody learns this in one day.",
        ],
      },
      sixteen: {
        title: "Practise: sixteen letters",
        text: [
          "Eight words, or two stories of four words. Look at the letters as long as you like. Then hide them, and write them from memory.",
          "Is that too much for now? Go on with the next lesson, and come back later. It gets easier every time.",
        ],
      },
    },
  },
  blindWhole: {
    title: "Your first blindfolded 3x3",
    steps: {
      short: {
        title: "A short one",
        text: [
          "This cube needs 2 letters for the corners and 4 for the edges. Follow the corners from {A}, and then the edges from {B}.",
          "Cover the cube, and write both lists from memory. The edges come first, as when you solve.",
        ],
      },
      odd: {
        title: "With an odd number",
        text: [
          "Now the corners need 3 letters, and the edges need 5. So a parity algorithm comes after the edges. You do not write it: you only have to count.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the cube is scrambled in any way. That is about 20 letters, so take your time. If you come back to the buffer too early, begin again with a letter of a wrong one.",
          "If your letters are right here, you know all that a blindfolded solve needs.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the four letters, and cover the cube. Then solve the edges, do the parity algorithm if their number is odd, and solve the corners. When the whole cube is solved, the colours come back.",
          "The buttons make the long algorithms for you. With a real cube, your hands do that.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Scramble your cube. Hold it with yellow on top and green in front until the end. Follow the corners, then the edges, and count the letters of the edges.",
          "Say both stories twice in your head, and close your eyes. The edges, the parity algorithm if their number is odd, the corners. Take a breath after each letter.",
          "Did it go wrong? Look at what is left. If only two corners and two edges are wrong, the parity algorithm was missing. If almost everything is scrambled, one of your turns did not go back.",
          "Most first tries go wrong, and that is normal. But one day you open your eyes, and the cube is solved. You will not forget that moment.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "Have you solved a real 3x3 without looking? Well done! Very few people can do that.",
          "Now get quicker with what you know. One cube every day helps more than a new method. If two letters always make the same word for you, you remember them much faster.",
          "Are you curious? The next level, Faster edges, teaches M2, where the edges need fewer moves. After that comes 3-style, in the level Two corners at once: there, one algorithm solves two letters. You do not need them, but many cubers love them.",
        ],
      },
    },
  },
  blindFastMeet: {
    title: "One move instead of 14",
    steps: {
      why: {
        title: "Why another way?",
        text: [
          "Your swap for the edges has 14 moves, and a cube needs it about 12 times. There is a faster way, which cubers call M2. Its swap is only one move.",
          "You do not need it to solve a cube without looking. It is for later, when your solves work and you want them to be shorter.",
          "Most things stay the same: the letters, the stories, and there, swap, back. Nothing changes for the corners. Only the buffer and the swap spot of the edges are new.",
        ],
      },
      move: {
        title: "The new swap",
        text: [
          "`M2` is half a turn of the middle layer, the one between left and right. It exchanges {U}, below in front, with {A}, on top at the back. So {U} is the new buffer, and {A} is the new swap spot.",
          "Two other edges and four centres go along. Never mind: the next `M2` brings all of them back.",
        ],
        notes: [
          "`M2`: the edges at {U} and {A} have changed places. And look at the centres: they are turned over.",
        ],
      },
      guided: {
        title: "The buffer is U",
        text: [
          "Every sticker keeps its letter. But now you begin at the white and green edge, below in front. It has {U} and {K}, so these two are not on the keys. {U} is on the bottom, so drag the cube to see it.",
          "Read the letter on the edge that lights up, and write it. Then go to the place with that letter, as before.",
        ],
      },
      write: {
        title: "Practise: follow the edges",
        text: [
          "Now only the colours help you. Begin at {U}. If you come back to the buffer too early, go on with a letter of any wrong edge.",
        ],
      },
    },
  },
  blindFastSides: {
    title: "There, M2, back",
    steps: {
      right: {
        title: "Three letters on the right",
        text: [
          "This is {J}, in front on the right. Take the swap spot to it: `U` turns it to the right side, `R` puts the edge into it, and `U'` turns it back.",
          "{J}, {T} and {V} are all like this. Between `U` and `U'` comes `R`, `R'` or `R2`.",
        ],
        notes: [
          "`U R U'`: the swap spot goes to the right side, gets the place of {J}, and comes back.",
          "`M2` is the swap.",
          "`U R' U'` takes everything back.",
          "The last letter here is {A}. It is already at the swap spot, so it only needs `M2`.",
        ],
      },
      left: {
        title: "The same on the left",
        text: [
          "On the left, everything is mirrored. `U'` turns the swap spot to the left side, and `U` turns it back. This is {L}, which needs `L'` in between.",
          "{R} needs `L`, and {X} needs `L2`.",
        ],
        notes: [
          "`U' L' U`: the swap spot goes to the left side, gets the place of {L}, and comes back.",
          "`M2` is the swap.",
          "`U' L U` takes everything back.",
          "{A} again: only `M2`.",
        ],
      },
      back: {
        title: "With the back instead of the top",
        text: [
          "For the other stickers on the right and on the left, you turn the back instead of the top. This is {M}: `B'` turns the swap spot down to the right side, `R` puts the edge into it, and `B` turns it back.",
          "On the right, {M}, {O} and {P} need `R`, `R'` and `R2`. On the left, begin with `B`: {E}, {G} and {F} need `L'`, `L` and `L2`.",
        ],
        notes: [
          "`B' R B`: there, with the back.",
          "`M2` is the swap.",
          "`B' R' B` takes everything back.",
          "{A} again: only `M2`.",
        ],
      },
      easy: {
        title: "Practise: twelve letters",
        text: [
          "Read the letter on the sticker in the place of {U}. It is on the bottom, so drag the cube to see it. Then go there, make `M2`, and go back. The second letter is always {A} here, so end with one more `M2`.",
          "First ask yourself: is it on the right or on the left? And then: with the top or with the back?",
        ],
      },
      front: {
        title: "Two on top",
        text: [
          "This is {B}, on top on the right. `U'` alone would bring it to {A}. But it would also move the edge on top in front, which has to stay in the middle layer.",
          "So `F'` first takes that edge out of the way, and `F` puts it back: `F' U' F`. For {D}, on the left, it is `F U F'`.",
        ],
        notes: [
          "`F'` makes room, `U'` brings {B} to the swap spot, and `F` puts the front back.",
          "`M2` is the swap.",
          "`F' U F` takes everything back.",
          "{A} again: only `M2`.",
        ],
      },
      below: {
        title: "Two at the back",
        text: [
          "This is {H}, at the back on the left. `B'` alone would bring it to {A}. But it would also move the edge below at the back, which has to stay in the middle layer.",
          "So `D` first takes that edge out of the way, and `D'` puts it back: `D B' D'`. For {N}, on the right, it is `D' B D`.",
        ],
        notes: [
          "`D` makes room, `B'` brings {H} to the swap spot, and `D'` puts the bottom back.",
          "`M2` is the swap.",
          "`D B D'` takes everything back.",
          "{A} again: only `M2`.",
        ],
      },
      practice: {
        title: "Practise: sixteen letters",
        text: [
          "Now it can also be {B}, {D}, {H} or {N}. For these four, something has to make room first.",
        ],
      },
    },
  },
  blindFastMiddle: {
    title: "The middle layer",
    steps: {
      two: {
        title: "C and W",
        text: [
          "Two more edges are in the middle layer: on top in front, and below at the back. `M2` moves them too. So their four letters have moves of their own.",
          "Two of them are short. {C} is `U2 M'`, made twice. {W} is `M U2`, made twice.",
        ],
        notes: [
          "`U2 M'` for the first time.",
          "`U2 M'` again, and {C} is solved. The middle layer is turned over now, as after every letter.",
          "{A} again: only `M2`.",
        ],
      },
      long: {
        title: "I and S",
        text: [
          "{I} and {S} are the other stickers of the same two edges. They are the longest letters. But you know a part of them: `U R2 U'` comes twice, as with {V}.",
          "{S} is {I} backwards: `M2 D`, `U R2 U'`, `M'`, `U R2 U'`, `M D'`. Learn {I} first.",
        ],
        notes: [
          "`D M'`: the beginning.",
          "`U R2 U'`: as with {V}.",
          "`M`: the middle layer turns once.",
          "`U R2 U'` again.",
          "`D' M2`: the end, and {I} is solved.",
          "{A} again: only `M2`.",
        ],
      },
      trade: {
        title: "The second letter of a word",
        text: [
          "After one letter, the middle layer is turned over. So these two edges are each in the place of the other one. If {C} comes now, make the moves of {W}, and if {W} comes, make the moves of {C}. {I} and {S} trade in the same way.",
          "Your words make that easy. As the first letter of a word, {C} has its own moves. As the second letter, it has those of {W}. All the letters outside the middle layer never change.",
          "Here the word is {A} and {C}.",
        ],
        notes: [
          "{A} is the first letter: `M2`.",
          "{C} is the second letter. So these are the moves of {W}: `M U2`.",
          "`M U2` again, and both edges are solved.",
        ],
      },
      flipped: {
        title: "The last one: Q",
        text: [
          "{Q} is the other sticker of the swap spot. It has to leave and come back turned round. That takes five turns there and five back.",
          "Here the letters are {Q} and {J}. That was the last letter: now you know all of them.",
        ],
        notes: [
          "`U B' R U' B`: the edge leaves the swap spot, and comes back turned round.",
          "`M2` is the swap.",
          "`B' U R' B U'` takes everything back.",
          "Now {J}, which you know: `U R U'`.",
          "`M2` is the swap.",
          "`U R' U'`, and both edges are solved.",
        ],
      },
      practice: {
        title: "Practise: the middle layer",
        text: [
          "Follow both letters first, before you turn anything. Is the second one {C}, {W}, {I} or {S}? Then trade.",
        ],
      },
    },
  },
  blindFastSolve: {
    title: "All edges with M2",
    steps: {
      short: {
        title: "A short one: six letters",
        text: [
          "Follow the letters from {U}, remember them, and cover the cube. Then write them from memory.",
          "After that, watch how the cube gets solved. It is much shorter than before.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the edges are scrambled in any way. Only one thing is still made easy for you: the number of letters is always even. What to do with an odd number comes in the next lesson.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the four letters, cover the cube, and make the moves for each letter yourself. Tap the key `M` twice for `M2`.",
          "Think in words. With the second letter of a word, ask yourself: is it in the middle layer? Then trade.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Scramble your cube, and hold it with yellow on top and green in front until the end. Follow the edges from {U}, and count the letters. For now, choose a scramble with an even number.",
          "For `M2`, push the middle layer twice with a finger from behind. Is that hard? Turn the two right layers together by half a turn, and then only the right side by half a turn.",
          "Then close your eyes, and solve letter by letter. At the end, every edge fits the centres.",
          "Did it go wrong? Try the same with your eyes open. Mostly it was a letter of the middle layer that had to trade.",
        ],
      },
    },
  },
  blindFastWhole: {
    title: "A whole 3x3 with M2",
    steps: {
      watch: {
        title: "A shorter parity algorithm",
        text: [
          "After an odd number of letters for the edges, the middle layer is still turned over. The parity algorithm of M2 puts it right: `D' L2 D`, then `M2`, then `D' L2 D` again. That is only 7 moves.",
          "It comes at the same moment as before: after the last edge, and before the first corner. The corners stay as you know them.",
        ],
        notes: [
          "{J}: the last edge goes to its place. But the middle layer is turned over.",
          "The parity algorithm: the middle layer is right again, and now two edges on top are exchanged.",
          "{M}: the corner goes to its place, and its swap puts the two edges back. Solved!",
        ],
      },
      memory: {
        title: "From memory: the parity algorithm",
        text: [
          "The middle layer of this cube is turned over. Do the parity algorithm without reading the moves. Stuck? The light bulb shows the next one.",
        ],
      },
      practice: {
        title: "Practise: edge, parity, corner",
        text: [
          "Only one letter for the edges, and one for the corners. Read the first on the sticker in the edge place {U}, on the bottom, and the second on the sticker in the corner place {A}.",
          "First the edge with `M2`, then the parity algorithm, and then the corner. The buttons make the long algorithms for you.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the cube is scrambled in any way, and the number of letters can be odd too. Follow the corners from {A}, and then the edges from {U}.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the four letters, and cover the cube. Then solve the edges with `M2`, do the parity algorithm if their number is odd, and solve the corners. When the whole cube is solved, the colours come back.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Scramble your cube, and hold it with yellow on top and green in front until the end. Follow the corners from {A}, then the edges from {U}, and count the letters of the edges.",
          "Close your eyes: the edges, the parity algorithm if their number is odd, the corners.",
          "Did it go wrong? Look at the centres. If yellow is not on top any more, an `M2` or the parity algorithm was missing. If they are right, one of your turns did not go back.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "Now you know the way that many cubers use for years. Use it until you no longer have to think about the moves.",
          "Are you still curious? The next level, Two corners at once, teaches 3-style: one short algorithm solves two letters of the corners.",
        ],
      },
    },
  },
  blindPairMeet: {
    title: "Two letters at once",
    steps: {
      why: {
        title: "Nine moves for two letters",
        text: [
          "The old way takes up to 21 moves for every letter of the corners. There is a much shorter way: one small algorithm of about 9 moves solves two letters at once. Cubers call it 3-style.",
          "You do not need it to solve a cube without looking. But almost all of its algorithms come from one idea. So you do not learn them by heart: you learn to find them.",
          "The letters, the stories and the buffer stay as they are. Take your time with this level. It is the last big step of the corners.",
        ],
      },
      cycle: {
        title: "Three corners change places",
        text: [
          "Look at the sticker at {A}: it belongs at {C}. The sticker at {C} belongs at {G}, and the sticker at {G} belongs at {A}. So the letters are {C} and {G}.",
          "With the old way, you swap two corners for each letter. Now all three corners move on by one place, and everything else on the cube stays where it is.",
        ],
      },
      watch: {
        title: "The turn and the fetch",
        text: [
          "The algorithm for {C} and {G} only has two parts. The turn is one move: it takes the buffer from {A} to {C}. The fetch is three moves: it brings the corner from {G} up to {C}.",
          "Make both parts, and then undo both, in the same order. Everything comes back, except for our three corners. Cubers call this a commutator, the turn the interchange, and the fetch the insertion.",
        ],
        notes: [
          "The turn: `U2` takes the buffer to {C}, where it belongs.",
          "The fetch: `R' D R` brings the corner from {G} up to {C}. The buffer waits below.",
          "Undo the turn: `U2` takes the fetched corner to {A}, where it belongs.",
          "Undo the fetch: `R' D' R` puts the buffer back at {C}, and the last corner at {G}. Solved!",
        ],
      },
      first: {
        title: "Try it yourself",
        text: [
          "Make the moves that are written below. After each part, stop and look: which corner did it move, and where to?",
          "Do it a few times. Only one move in the middle of the fetch changes.",
        ],
      },
    },
  },
  blindPairTop: {
    title: "The first letter is on top",
    steps: {
      right: {
        title: "Fetch from the right",
        text: [
          "The first letter is {C}, so the turn is `U2`. The second letter tells you what to fetch. From the right side, the fetch is `R'`, then the bottom, then `R`.",
          "The bottom makes the difference: `D` brings {G}, `D'` brings {P}, and `D2` brings {S}. Here it is {S}.",
        ],
        notes: [
          "The turn: `U2` takes the buffer to {C}.",
          "The fetch: `R' D2 R` brings the corner from {S} up to {C}.",
          "Undo the turn.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      front: {
        title: "Fetch from the front",
        text: [
          "You can also come from the front side: `F`, then the bottom, then `F'`. `D` brings {K}, `D'` brings {T}, and `D2` brings {H}. Here it is {K}.",
        ],
        notes: [
          "The turn: `U2` takes the buffer to {C}.",
          "The fetch: `F D F'` brings the corner from {K} up to {C}.",
          "Undo the turn.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      corner: {
        title: "Practise: first C",
        text: [
          "The first letter is always {C} here. Read the second one on the sticker in the place {C}. Make the turn, and then ask yourself: do I fetch from the right or from the front?",
          "You do not need to remember a list. Try one, and look: did the right corner come up? If not, undo the fetch and try another one.",
        ],
      },
      others: {
        title: "First B or D",
        text: [
          "For {B} the turn is `U`, and for {D} it is `U'`: always the one that takes the buffer there. Then fetch to that place, from one of its two sides.",
          "To {B}, you fetch with `R` from the right or with `B'` from the back. To {D}, you fetch with `L` from the left or with `F'` from the front. This is {B} and {O}.",
        ],
        notes: [
          "The turn: `U` takes the buffer to {B}.",
          "The fetch: `R D R'` brings the corner from {O} up to {B}.",
          "Undo the turn: `U'`.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      home: {
        title: "Fetch to A",
        text: [
          "Two corners cannot come up to {C} in three moves: {L} and {O}. So fetch them to {A}. Then the fetch comes first, and the turn comes second.",
          "The turn now goes from the first letter to {A}: `U'` for {B}, `U2` for {C}, and `U` for {D}. You need this for {B} with {P} or {S}, and for {D} with {H} or {K}.",
        ],
        notes: [
          "The fetch: `B D' B'` brings the corner from {L} up to {A}. The buffer waits below.",
          "The turn: `U2` takes the corner from {C} to {A}.",
          "Undo the fetch: `B D B'` takes that corner down to {L}, where it belongs.",
          "Undo the turn: `U2` takes the buffer to {C}. Solved!",
        ],
      },
      practice: {
        title: "Practise: 24 pairs",
        text: [
          "Now the first letter can be {B}, {C} or {D}. Read both letters before you turn anything. If the second corner cannot come to the first letter, fetch it to {A}.",
        ],
      },
    },
  },
  blindPairBack: {
    title: "The other way round",
    steps: {
      turned: {
        title: "First G, then C",
        text: [
          "Now the letters are {G} and {C}. The same three corners change places, but the other way round. So make the same two parts in the other order: here, first the fetch and then the turn.",
          "That works for every pair. If you know {C} and {G}, you also know {G} and {C}.",
        ],
        notes: [
          "The fetch, as you know it: `R' D R`.",
          "The turn, as you know it: `U2`.",
          "Undo the fetch.",
          "Undo the turn, and all three are solved.",
        ],
      },
      practice: {
        title: "Practise: the top comes second",
        text: [
          "Here the second letter is {B}, {C} or {D}. Think of the pair the way round that you know. Which part comes first there? Now it comes second.",
        ],
      },
      both: {
        title: "Practise: both ways",
        text: [
          "Now the top letter can be the first one or the second one. Did it go the wrong way round? Then start again, with the other part first.",
        ],
      },
    },
  },
  blindPairSides: {
    title: "The left side and the back",
    steps: {
      nine: {
        title: "Nine letters near A",
        text: [
          "The top can take the buffer to {B}, {C} and {D}. But the left side and the back can take it along too. The left side takes it to {I} with `L`, to {U} with `L2`, and to {S} with `L'`.",
          "The back takes it to {H} with `B`, to {W} with `B2`, and to {N} with `B'`. So nine letters are only one turn away from {A}.",
          "Is one of your two letters among these nine? Then you know the turn, and the rest is a fetch.",
        ],
      },
      left: {
        title: "The turn is on the left",
        text: [
          "Before, the turn was on top, and the middle of the fetch was at the bottom. They are always on opposite sides. So if the turn is on the left, the middle of the fetch is on the right.",
          "This is {I} and {J}. The turn is `L`, and the fetch is `U' R' U`.",
        ],
        notes: [
          "The turn: `L` takes the buffer to {I}.",
          "The fetch: `U' R' U` brings the corner from {J} to {I}.",
          "Undo the turn: `L'`.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      back: {
        title: "The turn is at the back",
        text: [
          "If the turn is at the back, the middle of the fetch is in front. This is {N} and {D}. The turn is `B'`, and the fetch is `R' F R`.",
          "It is hard to see what happens at the back. Drag the cube a little while you learn it.",
        ],
        notes: [
          "The turn: `B'` takes the buffer to {N}.",
          "The fetch: `R' F R` brings the corner from {D} to {N}.",
          "Undo the turn: `B`.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      practice: {
        title: "Practise: left and back",
        text: [
          "Read both letters. Which one is near {A}? Take the turn that brings the buffer there. Then look for the fetch, with its middle on the opposite side.",
          "If the near letter is the second one, exchange the two parts. Stuck? The light bulb shows the next move.",
        ],
      },
    },
  },
  blindPairPrepare: {
    title: "When no letter is near A",
    steps: {
      between: {
        title: "From one letter to the other",
        text: [
          "{G} and {K} are both far from {A}. But one turn takes {G} to {K}: it is `D`. So that is the turn, and now you fetch the buffer.",
          "So always look at all three places: {A}, the first letter and the second letter. Is there one turn between any two of them?",
        ],
        notes: [
          "The turn: `D` takes the corner from {G} to {K}, where it belongs.",
          "The fetch: `R U2 R'` brings the buffer down to {K}.",
          "Undo the turn: `D'` takes the buffer to {G}, where it belongs.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      before: {
        title: "A setup move",
        text: [
          "Is there no such turn at all? Then make one setup move first, so that you get a pair that you know. `R`, `F` and `D` are the best ones, as they never move the buffer.",
          "Here the letters are {F} and {V}. `F` takes {F} to {C}, and {V} to {G}. So solve {C} and {G}, and undo the first move at the end.",
        ],
        notes: [
          "`F` is the setup move: now the letters are {C} and {G}.",
          "The turn: `U2`.",
          "The fetch: `R' D R`.",
          "Undo the turn.",
          "Undo the fetch.",
          "`F'` undoes the first move, and everything is solved.",
        ],
      },
      practice: {
        title: "Practise: with a setup move",
        text: [
          "Here one turn of `R`, `F` or `D` always gives you a pair with the top. Look where it takes both letters. At the end, do not forget to undo it.",
        ],
      },
      find: {
        title: "The moves for any two letters",
        text: [
          "Write any two letters, and you get their moves. Come back here when you solve a real cube and do not find a way.",
          "A few pairs need two or three setup moves. Leave those for the end, and solve them the old way until then.",
        ],
      },
    },
  },
  blindPairSolve: {
    title: "All corners, two by two",
    steps: {
      alone: {
        title: "When one letter is left",
        text: [
          "You solve the corners word by word: two letters, one algorithm. If their number is odd, one letter is left at the end. Solve that one the old way, with the swap.",
          "The cube even needs this. With an odd number, two edges on top are exchanged, and the old swap puts them back. Here the letters are {C}, {G} and {M}.",
        ],
        notes: [
          "{C} and {G} together, as you know them.",
          "{M} is alone, so it goes the old way: there, swap, back. The two edges are right again too.",
        ],
      },
      same: {
        title: "Two letters of one corner",
        text: [
          "Sometimes both letters of a word belong to the same corner. This is {C} and {J}: the corner is in its place, but twisted. These are not three corners, so there is no turn and no fetch.",
          "Solve both letters the old way, one after the other.",
        ],
        notes: [
          "{C} the old way: there, swap, back.",
          "{J} the old way, and the corner is right.",
        ],
      },
      short: {
        title: "A short one: four letters",
        text: [
          "Follow the corners from {A}, remember the letters, and cover the cube. Then write them from memory, and watch how two algorithms solve them.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now the corners are scrambled in any way. Follow them, remember the letters, and write them from memory. Then watch: how does each word get solved?",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Look at the four letters, and find the turn and the fetch for both words before you cover the cube. Then make them from memory.",
          "If you do not find a pair, solve its letters the old way. Both ways fit together.",
        ],
      },
    },
  },
  blindPairWhole: {
    title: "A whole 3x3 in pairs",
    steps: {
      watch: {
        title: "Everything together",
        text: [
          "First the edges with `M2`, and the parity algorithm if their number is odd. Then the corners, two by two. If one letter is left, it goes the old way.",
        ],
        notes: [
          "{J}: the only letter of the edges.",
          "The parity algorithm, because one is an odd number.",
          "{C} and {G} with one algorithm.",
          "{M} is left, so it goes the old way. The last two edges are right again too.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Follow the corners from {A}, and then the edges from {U}. Write both lists from memory. Then watch how short the part with the corners is now.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the letters, and cover the cube. First the edges, then the parity algorithm if their number is odd, and then the corners in pairs. When the whole cube is solved, the colours come back.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Do not wait until you know all the pairs. Solve the words that you know in the new way, and the others in the old way, letter by letter. Both fit together in one solve.",
          "While you remember the corners, already think of the turn and the fetch of each word. Then your hands know what to do when your eyes are closed.",
          "Did it go wrong? If exactly three corners are wrong, a pair went the wrong way round. If almost everything is scrambled, one part was not undone.",
        ],
      },
      daily: {
        title: "Five new pairs at a time",
        text: [
          "There are 378 pairs. Learn them slowly, by their first letter. On the Practise tab, there is a new card now: Pairs of letters. Choose one or two first letters there, and start.",
          "At most five pairs are new at a time. The hard ones come back more often, and the daily review reminds you of the others before you forget them.",
          "You do not have to learn what the app shows. If you find another way for a pair that you like better, take that one, and always use the same.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "Very few cubers know what you know now. Take months for the pairs, not days.",
          "The same idea works for the edges too: a turn, a fetch, and undo both. That is the next level.",
        ],
      },
    },
  },
  blindEdgePairMeet: {
    title: "Two edges at once",
    steps: {
      why: {
        title: "About 9 moves for two letters",
        text: [
          "With M2, most letters of the edges take 7 moves. Now one algorithm of about 9 moves solves two letters at once, as with the corners. Cubers call it 3-style for the edges.",
          "The idea is the same as before: a turn, a fetch, and then undo both. If that is new to you, begin with the level about two corners.",
          "The buffer is still {U}, as with M2. You do not need this level to solve a cube without looking. It is there to make your solves shorter.",
        ],
      },
      watch: {
        title: "The turn is M2",
        text: [
          "The letters are {A} and {J}. The turn is `M2`, as it takes the buffer from {U} to {A}. The fetch brings the edge from {J} to {A}.",
          "You know this fetch: `U R U'` are the moves that you make for {J} with M2. So if the first letter is {A}, you already know nearly all the fetches.",
        ],
        notes: [
          "The turn: `M2` takes the buffer to {A}, where it belongs.",
          "The fetch: `U R U'` brings the edge from {J} to {A}. The buffer waits on the right.",
          "Undo the turn: `M2` takes the fetched edge down to {U}, where it belongs.",
          "Undo the fetch: `U R' U'` puts the buffer back at {A}, and the last edge at {J}. Solved!",
        ],
      },
      first: {
        title: "Try it yourself",
        text: [
          "Make the moves that are written below. After each part, stop and look: which edge did it move, and where to?",
          "Do it a few times. Only one move in the middle of the fetch changes.",
        ],
      },
      practice: {
        title: "Practise: first A",
        text: [
          "The first letter is always {A} here, so you always begin with `M2`. The second letter is on the sticker in the place {A}.",
          "Fetch that edge with the moves that you make for its letter with M2. Then undo both parts.",
        ],
      },
      turned: {
        title: "First J, then A",
        text: [
          "Now the letters are {J} and {A}. Make the same two parts in the other order: first the fetch, and then the turn.",
          "Look at all the moves together: they are exactly the ones that you made with M2, letter by letter! So you have solved words with {A} at the end like this all the time.",
        ],
        notes: [
          "The fetch, as you know it: `U R U'`.",
          "The turn, as you know it: `M2`.",
          "Undo the fetch.",
          "Undo the turn, and all three are solved.",
        ],
      },
      both: {
        title: "Practise: both ways",
        text: [
          "Now {A} can be the first letter or the second one. If it is the first, begin with the turn. If it is the second, begin with the fetch.",
        ],
      },
    },
  },
  blindEdgePairMiddle: {
    title: "First I or S",
    steps: {
      three: {
        title: "Three letters in the middle layer",
        text: [
          "The middle layer can take the buffer to three places: to {A} with `M2`, to {I} with `M'`, and to {S} with `M`. {I} is in front, at the top. {S} is at the back, at the bottom.",
          "The second letter is on the left or on the right. So the fetch is made with the outer sides only, and the middle layer is the turn.",
        ],
      },
      front: {
        title: "Fetch to I",
        text: [
          "The turn is `M'`. This is {I} and {N}, and the fetch is `U' R' U`: the top takes the place {I} to the right side, `R'` puts the edge in, and the top brings it back.",
        ],
        notes: [
          "The turn: `M'` takes the buffer up to {I}.",
          "The fetch: `U' R' U` brings the edge from {N} to {I}.",
          "Undo the turn: `M` takes that edge down to {U}.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      frontRule: {
        title: "Which side for which letter",
        text: [
          "The top takes the place {I} to the side for {F}, {G} and {H} on the left, and for {N}, {O} and {P} on the right. The front does the same for {D}, {R} and {X} on the left, and for {B}, {T} and {V} on the right: `F R' F'` brings {B}.",
          "Four are left. For {E} and {M}, the top brings the edge itself, and `B` makes room first: `B U' B'`. For {J} and {L}, the front brings it, and `D` makes room: `D F' D'`.",
        ],
      },
      frontPractice: {
        title: "Practise: first I",
        text: [
          "The first letter is always {I} here, so you begin with `M'`. Then ask yourself: does the top or the front take the place {I} to the side?",
          "You do not need to remember a list. Try one, and look: did the right edge come? If not, undo the fetch and try another one.",
        ],
      },
      back: {
        title: "Fetch to S",
        text: [
          "Now the turn is `M`, and the buffer goes to {S}, at the back below. Everything is as with {I}, but the bottom does the work of the top, and the back does the work of the front.",
          "This is {S} and {N}, and the fetch is `D' R D`.",
        ],
        notes: [
          "The turn: `M` takes the buffer back to {S}.",
          "The fetch: `D' R D` brings the edge from {N} to {S}.",
          "Undo the turn: `M'` takes that edge to {U}.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      backRule: {
        title: "Which side for which letter",
        text: [
          "The bottom is for {E}, {F}, {H}, {M}, {N} and {P}, and the back is for {B}, {D}, {J}, {L}, {V} and {X}.",
          "Again, four are left. For {G} and {O}, the bottom brings the edge itself, and `F` makes room first: `F D F'` brings {O}. For {R} and {T}, the back brings it, and `U` makes room: `U B' U'` brings {T}.",
        ],
      },
      backPractice: {
        title: "Practise: first S",
        text: [
          "The first letter is always {S} here, so you begin with `M`. It is hard to see what happens at the back, so drag the cube a little.",
        ],
      },
      both: {
        title: "Practise: A, I and S",
        text: [
          "One of the two letters is {A}, {I} or {S}, and it can be the first one or the second one. It tells you the turn. If it is the second one, the fetch comes first.",
        ],
      },
    },
  },
  blindEdgePairOuter: {
    title: "The turn is in front or below",
    steps: {
      six: {
        title: "Six more letters near U",
        text: [
          "The front can take the buffer along too: to {F} with `F`, to {C} with `F2`, and to {P} with `F'`.",
          "The bottom takes it to {V} with `D`, to {W} with `D2`, and to {X} with `D'`. With {A}, {I} and {S}, nine letters are now only one turn away from {U}.",
          "Before, the middle layer was the turn. Here it is in the fetch instead.",
        ],
      },
      front: {
        title: "Through the middle layer",
        text: [
          "This is {C} and {G}. The turn is `F2`. The fetch has three steps: one side brings the edge into the middle layer, the middle layer takes it on, and the side goes back.",
          "So the fetch is `D M' D'`: `D` brings {G} to the front, and `M'` takes it up to {C}.",
        ],
        notes: [
          "The turn: `F2` takes the buffer up to {C}.",
          "The fetch: `D M' D'` brings the edge from {G} to {C}. The buffer waits on top, at the back.",
          "Undo the turn: `F2` takes that edge down to {U}.",
          "Undo the fetch, and all three are solved.",
        ],
      },
      home: {
        title: "Fetch to U",
        text: [
          "For {F} and {P}, fetch to {U}. Then the fetch comes first, and the turn goes from the first letter to {U}: it is `F'` for {F}, and `F` for {P}. This is {F} and {B}.",
          "The top brings {B}, {D}, {E} and {M}: `U` or `U'`, then the middle layer, then the top back. For {R}, {T} and {W} at the back, the middle layer goes first: `M B M'` brings {R}.",
        ],
        notes: [
          "The fetch: `U' M2 U` brings the edge from {B} to {U}. The buffer waits on top.",
          "The turn: `F'` takes the edge from {F} to {U}.",
          "Undo the fetch: `U' M2 U` takes that edge to {B}, where it belongs.",
          "Undo the turn: `F` takes the buffer to {F}. Solved!",
        ],
      },
      frontPractice: {
        title: "Practise: first C, F or P",
        text: [
          "The turn is in front here. Find the edge of the second letter, and ask yourself: which side brings it into the middle layer?",
          "For {C}, you can fetch to {C} or to {U}. If you fetch to {C}, the turn comes first. If you fetch to {U}, the fetch comes first.",
        ],
      },
      below: {
        title: "The turn is below",
        text: [
          "This is {X} and {M}. The turn is `D`, from {X} to {U}. The fetch comes first, and in it the middle layer moves first: `M' U M`.",
          "For {V} and {X}, that is how the top brings {E} and {M}. The back brings {H}, {N}, {R} and {T} in the way you know: `B` or `B'`, the middle layer, and the back again.",
        ],
        notes: [
          "The fetch: `M' U M` brings the edge from {M} to {U}. The buffer waits on top.",
          "The turn: `D` takes the edge from {X} to {U}.",
          "Undo the fetch: `M' U' M` takes that edge to {M}, where it belongs.",
          "Undo the turn: `D'` takes the buffer to {X}. Solved!",
        ],
      },
      belowPractice: {
        title: "Practise: first V, W or X",
        text: [
          "The turn is below here. For {W}, it is `D2`, and you can fetch to {W} or to {U}. Stuck? The light bulb shows the next move.",
        ],
      },
      both: {
        title: "Practise: all six, both ways",
        text: [
          "One of the letters is {C}, {F}, {P}, {V}, {W} or {X}, and it can be the first one or the second one. Did it go the wrong way round? Then start again, with the other part first.",
        ],
      },
    },
  },
  blindEdgePairPrepare: {
    title: "When no letter is near U",
    steps: {
      between: {
        title: "From one letter to the other",
        text: [
          "{M} and {O} are both far from {U}. But one turn takes {M} to {O}: it is `R2`. So that is the turn, and now you fetch the buffer.",
          "So always look at all three places: {U}, the first letter and the second letter. Is there one turn between any two of them?",
        ],
        notes: [
          "The fetch: `U M' U'` brings the buffer to {M}, where it belongs.",
          "The turn: `R2` takes it on to {O}, and the edge from {O} comes to {M}.",
          "Undo the fetch: `U M U'` takes that edge to {U}, where it belongs.",
          "Undo the turn: `R2` puts the buffer back at {M}, and the last edge at {O}. Solved!",
        ],
      },
      before: {
        title: "A setup move",
        text: [
          "Is there no such turn at all? Then make one setup move first, so that you get a pair that you know. `U`, `R` and `L` are the best ones, as they never move the buffer.",
          "Here the letters are {E} and {J}. `U'` takes {E} to {I}, and {J} stays where it is. So solve {I} and {J}, and undo the first move at the end.",
        ],
        notes: [
          "`U'` is the setup move: now the letters are {I} and {J}.",
          "The turn: `M'`.",
          "The fetch: `D F' D'`.",
          "Undo the turn.",
          "Undo the fetch.",
          "`U` undoes the first move, and everything is solved.",
        ],
      },
      practice: {
        title: "Practise: with a setup move",
        text: [
          "Here one turn of `U`, `R` or `L` always gives you a pair that you know. Look where it takes both letters: is one of them near {U} then? At the end, do not forget to undo it.",
        ],
      },
      find: {
        title: "The moves for any two letters",
        text: [
          "Write any two letters, and you get their moves. Come back here when you solve a real cube and do not find a way.",
          "For a few pairs, the moves look a little different, most of all when both letters are in the middle layer. Look those up here, or solve them with M2.",
        ],
      },
    },
  },
  blindEdgePairSolve: {
    title: "All edges, two by two",
    steps: {
      same: {
        title: "Two letters of one edge",
        text: [
          "Sometimes both letters of a word belong to the same edge. This is {J} and {P}: the edge is in its place, but flipped. These are not three edges, so there is no turn and no fetch.",
          "Solve both letters with M2, one after the other.",
        ],
        notes: [
          "{J} with M2: there, swap, back.",
          "{P} with M2, and the edge is right. The middle layer is right again too.",
        ],
      },
      short: {
        title: "A short one: four letters",
        text: [
          "Follow the edges from {U}, remember the letters, and cover the cube. Then write them from memory, and watch how two algorithms solve them.",
        ],
      },
      full: {
        title: "Any edges",
        text: [
          "Now the edges are scrambled in any way. Follow them, remember the letters, and write them from memory. Then watch: how does each word get solved?",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Look at the four letters, and find the turn and the fetch for both words before you cover the cube. Then make them from memory.",
          "If you do not find a pair, solve its letters with M2. Both ways fit together.",
        ],
      },
    },
  },
  blindEdgePairWhole: {
    title: "A whole 3x3, all in pairs",
    steps: {
      watch: {
        title: "Everything together",
        text: [
          "First the edges, two by two. If one letter is left, it goes with M2, and then comes the parity algorithm that you know. After that the corners, also two by two.",
        ],
        notes: [
          "{A} and {J} with one algorithm.",
          "{T} is left, so it goes with M2.",
          "The parity algorithm, because the edges had an odd number of letters.",
          "{C} and {G} with one algorithm.",
          "{M} is left, so it goes the old way. The last two edges are right again too.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Follow the corners from {A}, and then the edges from {U}. Write both lists from memory. Then watch: a whole cube now takes about 110 moves.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the letters, and cover the cube. First the edges in pairs, then the parity algorithm if their number is odd, and then the corners in pairs. When the whole cube is solved, the colours come back.",
        ],
      },
      real: {
        title: "With a real 3x3",
        text: [
          "Begin with the words that have {A} in them, as you know those from M2. Solve all the others letter by letter until you know them. Both ways fit together in one solve.",
          "While you remember the edges, already think of the turn and the fetch of each word.",
          "Did it go wrong? If exactly three edges are wrong, a pair went the wrong way round. If the centres are wrong too, a turn of the middle layer was not undone.",
        ],
      },
      daily: {
        title: "Five new pairs at a time",
        text: [
          "The edges have 440 pairs. On the Practise tab, there is a card for them now: Pairs of letters, edges. It begins with {A}. Go on with {I} and {S}, and only then take the other letters.",
          "At most five pairs are new at a time, and the daily review brings back the ones that you trained. If you train the corners too, choose fewer first letters on both cards.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "The fastest blindfolded solvers use exactly this method. You now know how all of it works, for the corners and for the edges.",
          "From here on, practice helps more than new lessons: a few pairs each day, and one real cube. First the pauses get shorter, and then the moves come by themselves.",
        ],
      },
    },
  },

  blindHalfMeet: {
    title: "A 4x4 without looking",
    steps: {
      plan: {
        title: "One kind after the other",
        text: [
          "A 4x4 has 24 centre pieces, 24 wings and 8 corners. A wing is one half of an edge. Without looking, you never join the halves. You solve one kind after the other, letter by letter, as on a 3x3.",
          "This level is about the wings, so the corners are grey, and the centres are already solved. Hold the cube with yellow on top and green in front.",
          "You need M2 for this, from the course for the 3x3 blindfolded. Nearly all of its moves come back here.",
        ],
      },
      one: {
        title: "One letter for each wing",
        text: [
          "A 3x3 has 12 edges with two letters each. A 4x4 has 24 wings, and each of them has only one letter. So these are the same letters again, from {A} to {X}.",
          "Look straight at a side, and go round it like a clock. The letter is always on the second half of an edge: on top on the right, then on the right below, then below on the left, then on the left on top.",
        ],
      },
      two: {
        title: "Two halves, two letters",
        text: [
          "These are the two halves of the edge on top at the back. The right one has {A}, on its yellow sticker. The left one has {Q}, on its blue sticker.",
          "Both have the same colours, but they are different pieces. {A} can never be in the place of {Q} without changing sides: there its yellow sticker is at the back. So the place always tells you which sticker to read.",
        ],
      },
      quiz: {
        title: "Can you find the letter?",
        text: [
          "The letters are hidden. Tap the wing with the letter, on the side where the letter is. Drag the cube to see the other sides.",
        ],
      },
    },
  },
  blindHalfFollow: {
    title: "Follow the wings",
    steps: {
      chain: {
        title: "The buffer is U, as with M2",
        text: [
          "{U} is on the bottom, in front, on the right half. Drag the cube to see it. The sticker there belongs at {J}. That is your first letter.",
          "Go to {J}. The sticker there belongs at {T}. The one at {T} belongs at {C}, and the one at {C} belongs at {M}.",
          "At {M} you find the buffer, which belongs at {U}. So you stop. The letters are {J}, {T}, {C}, {M}.",
        ],
      },
      quiz: {
        title: "Where does it belong?",
        text: [
          "It works like the edges of a 3x3. The colour of the sticker tells you the side, and the other colour tells you the edge. Then there is only one half with a letter on that side.",
        ],
      },
      guided: {
        title: "Write them yourself",
        text: [
          "A wing lights up and shows its letter. Write it. Then the light goes to the place with that letter.",
          "Only {U} is missing on the keys, as the buffer has just one letter now.",
        ],
      },
      write: {
        title: "Practise: two cycles",
        text: [
          "Now only the colours help you. Here you come back to the buffer too early. Then write the letter of any wrong wing. That cycle ends when the same letter comes again.",
        ],
      },
    },
  },
  blindHalfSwap: {
    title: "One inner layer alone",
    steps: {
      layer: {
        title: "A new move: 2R",
        text: [
          "`2R` turns only the second layer from the right, the one next to the right side. The right side itself stays. `2L` is the same on the left.",
          "On a real cube, turn the two right layers together, and then only the right side back: `r R'`.",
        ],
        notes: [
          "`2R`: the right inner layer goes up, like `R`.",
          "`2R'` takes it back.",
          "`2L`: the left inner layer goes down, like `L`.",
          "`2L'` takes it back.",
        ],
      },
      move: {
        title: "The swap: 2R2",
        text: [
          "`2R2` is half a turn of the right inner layer. It exchanges {U}, below in front, with {A}, on top at the back. So {U} is the buffer, and {A} is the swap spot, just as with M2.",
          "Two other wings and four centre pieces go along. The next `2R2` brings them back.",
        ],
        notes: [
          "`2R2`: the wings at {U} and {A} have changed places. The centres show that the inner layer is turned over.",
        ],
      },
      same: {
        title: "Twelve letters that you know",
        text: [
          "All the letters of the left and the right sides work as with M2. There, `2R2`, and back. Here you see {J} and then {L}.",
          "{J}, {T}, {V} and {L}, {R}, {X} go with the top. {M}, {O}, {P} and {E}, {G}, {F} go with the back.",
        ],
        notes: [
          "`U R U'` brings the place of {J} to the swap spot, as with M2.",
          "`2R2` is the swap.",
          "`U R' U'` takes everything back.",
          "`U' L' U` brings the place of {L} to the swap spot.",
          "`2R2` is the swap.",
          "`U' L U` takes everything back.",
        ],
      },
      easy: {
        title: "Practise: the twelve letters",
        text: [
          "Read the sticker at {U}, on the bottom. Go there, make `2R2`, and go back. The second letter is always {A} here, so end with one more `2R2`.",
          "The key `2R` turns the inner layer a quarter. Tap it twice for `2R2`.",
        ],
      },
      top: {
        title: "Two on top: B and D",
        text: [
          "These two have new moves. This is {B}, on top on the right: `R U R' U'`. You know these four moves well from the 3x3.",
          "{D} is the same with the left hand: `L' U' L U`.",
        ],
        notes: [
          "`R U R' U'` brings {B} to the swap spot.",
          "`2R2` is the swap.",
          "`U R U' R'` takes everything back.",
          "The last letter is {A}: only `2R2`.",
        ],
      },
      back: {
        title: "Two at the back: H and N",
        text: [
          "This is {H}, at the back on the left: `L B L' B'`. {N}, at the back on the right, is `R' B' R B`.",
          "It is the same idea as before, with the back in place of the top.",
        ],
        notes: [
          "`L B L' B'` brings {H} to the swap spot.",
          "`2R2` is the swap.",
          "`B L B' L'` takes everything back.",
          "{A} again: only `2R2`.",
        ],
      },
      practice: {
        title: "Practise: sixteen letters",
        text: [
          "Now {B}, {D}, {H} and {N} come too, and more often than the others.",
        ],
      },
    },
  },
  blindHalfInner: {
    title: "The inner layers",
    steps: {
      eight: {
        title: "Eight places are left",
        text: [
          "All the other letters are in the two inner layers. {U}, {A}, {I} and {S} are in the right one, which makes the swap. {Q}, {C}, {K} and {W} are in the left one.",
          "The left inner layer can turn without the right one. That makes its letters easier than {C} and {W} of M2.",
        ],
      },
      swapSpot: {
        title: "Next to the swap spot: Q",
        text: [
          "{Q} is the other half of the same edge as {A}. Its moves are those of {Q} with M2: `U B' R U' B`.",
        ],
        notes: [
          "`U B' R U' B` brings {Q} to the swap spot.",
          "`2R2` is the swap.",
          "`B' U R' B U'` takes everything back.",
          "{A} again: only `2R2`.",
        ],
      },
      left: {
        title: "C, K and W go by way of Q",
        text: [
          "One turn of the left inner layer brings each of them to the place of {Q}. Then go on as with {Q}.",
          "{C}, on top in front, needs `2L'`. {W}, below at the back, needs `2L`. {K}, below in front, needs `2L2`. This is {C}.",
        ],
        notes: [
          "`2L'` brings {C} to the place of {Q}.",
          "`U B' R U' B`: from here, the moves of {Q}.",
          "`2R2` is the swap.",
          "`B' U R' B U'` goes back to the place of {Q}.",
          "`2L` turns the left inner layer back.",
          "{A} again: only `2R2`.",
        ],
      },
      leftPractice: {
        title: "Practise: the left inner layer",
        text: [
          "Only {Q}, {C}, {K} and {W}. First ask yourself: which turn of `2L` brings it to {Q}?",
        ],
      },
      right: {
        title: "The last two: I and S",
        text: [
          "{I} and {S} are in the layer of the swap, so they have moves of their own. If you know {I} of M2, you know this one: make `2R` where `M'` was, and `2R'` where `M` was.",
          "{S} is {I} backwards: `2R2 D`, `U R2 U'`, `2R`, `U R2 U'`, `2R' D'`.",
        ],
        notes: [
          "`D 2R`: the beginning.",
          "`U R2 U'`: as with {V}.",
          "`2R'`: the inner layer turns once.",
          "`U R2 U'` again.",
          "`D' 2R2`: the end, and {I} is solved.",
          "{A} again: only `2R2`.",
        ],
      },
      trade: {
        title: "I and S trade",
        text: [
          "After one letter, the inner layer is turned over. So if {I} is the second letter of a word, make the moves of {S}. If {S} is the second letter, make the moves of {I}.",
          "Only these two trade. All the other letters are the same, first or second. Here the word is {A} and {I}.",
        ],
        notes: [
          "{A} is the first letter: `2R2`.",
          "{I} is the second letter. So these are the moves of {S}: `2R2 D`.",
          "`U R2 U'`: as with {V}.",
          "`2R`: the inner layer turns once.",
          "`U R2 U'` again.",
          "`2R' D'`: the end, and both wings are solved.",
        ],
      },
      practice: {
        title: "Practise: the inner layers",
        text: [
          "Follow both letters first, before you turn anything. Is the second one {I} or {S}? Then trade.",
        ],
      },
    },
  },
  blindHalfSolve: {
    title: "All the wings",
    steps: {
      short: {
        title: "A short one: eight letters",
        text: [
          "Follow the letters from {U}, make a word from every two of them, and cover the cube. Then write them from memory.",
          "After that, watch how the wings get solved.",
        ],
      },
      walk: {
        title: "A walk through your home",
        text: [
          "All the wings need about 22 letters. That is too much for one story. But there is an old trick for long lists: a walk that you know well. It is called a memory palace.",
          "Think of five places in your home, always in the same order. For example the bed, the window, the table, the kitchen and the front door.",
          "Make a small story from every four letters, and put it at one place: something odd happens on your bed, and something else at the window. Later you walk past the places again, and see the stories there.",
          "The next time, you use the same places with new stories. The new ones take the place of the old ones by themselves.",
        ],
      },
      many: {
        title: "Practise: twenty letters",
        text: [
          "Five places, with four letters each. Take as long as you like. If you forget one, only its place is missing, and all the others are still there.",
        ],
      },
      full: {
        title: "All 24 wings",
        text: [
          "Now all the wings are scrambled. Expect about 22 letters and more than one cycle. Take your walk with you.",
          "Only one thing is made easy for you: the number of letters is always even.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember the four letters, cover the cube, and make the moves for each letter yourself. Tap the key `2R` twice for `2R2`.",
          "With the second letter of a word, ask yourself: is it {I} or {S}? Then trade.",
        ],
      },
      real: {
        title: "With a real 4x4",
        text: [
          "Scramble your cube, and solve the six centres with your eyes open, as you know it. Hold it with yellow on top and green in front until the end.",
          "Follow the wings from {U}, and count the letters. Then close your eyes, and solve letter by letter. For `2R2`, make `r2 R2`: half a turn of the two right layers, and then of the right side alone.",
          "With an even number of letters, every wing is right at the end. After an odd number, two wings and four centre pieces are still wrong. That is no mistake: they need a parity algorithm, which belongs to a whole 4x4.",
          "Did it go wrong? Try the same with your eyes open first. Mostly a turn did not go back.",
        ],
      },
    },
  },
  blindCentreMeet: {
    title: "Letters for the centres",
    steps: {
      plan: {
        title: "The last new pieces",
        text: [
          "A 4x4 has four centre pieces on every side. They are the last new pieces that you need for a whole 4x4 without looking.",
          "This level is only about them. The edges are grey, and the corners are solved. So the corners show you the colour of each side: yellow on top, green in front.",
          "Centre pieces are the easiest ones. The four pieces of a side look the same, so it does not matter which of them goes where.",
        ],
      },
      one: {
        title: "The letters of the corners again",
        text: [
          "Look straight at a side. Its four centre pieces have the same letters as its four corners: they begin at the top left and go round like a clock.",
          "So on top there are {A}, {B}, {C} and {D}, and in front {I}, {J}, {K} and {L}.",
        ],
      },
      quiz: {
        title: "Can you find the letter?",
        text: [
          "The letters are hidden. Tap the centre piece with the letter. Drag the cube to see the other sides.",
        ],
      },
    },
  },
  blindCentreFollow: {
    title: "Follow the centres",
    steps: {
      chain: {
        title: "The buffer is A",
        text: [
          "{A} is on top, at the back on the left. The sticker there is red, so it belongs on the left side. There, only {E} is not red yet. That is your first letter.",
          "At {E} there is a green one. In front, only {J} is not green. At {J} there is an orange one, and on the right only {O} is wrong. At {O} there is a blue one, and at the back only {S} is wrong.",
          "At {S} you find a yellow one. It belongs on top, where the buffer is, and nothing else is wrong. So you stop. The letters are {E}, {J}, {O}, {S}.",
        ],
      },
      choose: {
        title: "You may choose",
        text: [
          "The sticker at {A} is red again. But now two places on the left are not red: {E} and {G}. Take the one that you like. Both ways lead to the end.",
          "Only one thing counts: never go to a place that already has its own colour. Here {F} and {H} are red, so they are done.",
        ],
      },
      yellow: {
        title: "When the buffer is yellow",
        text: [
          "Here the sticker at {A} is yellow, so it is at home already. But not everything is right yet. Then begin at any wrong place, first at one on top: {C} is green. So the letters are {C} and then {J}.",
          "At {J} there is a yellow one. The whole top is right now, but on the left {E} is still orange. So write {E}. The orange one belongs at {O}, and the red one there goes back to {E}. So you write {C}, {J}, {E}, {O}, {E}.",
          "Never begin at a place with a yellow sticker. You would only exchange yellow with yellow.",
        ],
      },
      quiz: {
        title: "Where can it go?",
        text: [
          "The colour of the sticker tells you the side. Look there for a place that has another colour. If there are several, all of them are right.",
        ],
      },
      guided: {
        title: "Write them yourself",
        text: [
          "A centre piece lights up. Look at its colour, and write a letter of that side where this colour is still missing. Then the light goes to that place.",
          "Only {A} is missing on the keys, as it is the buffer.",
        ],
      },
      write: {
        title: "Practise: two cycles",
        text: [
          "Now only the colours help you. Here the buffer is yellow too early. Then begin again at any wrong place, first on top.",
        ],
      },
    },
  },
  blindCentreSwap: {
    title: "The swap is U2",
    steps: {
      layers: {
        title: "More inner layers",
        text: [
          "You know `2R` and `2L` from the wings. Here you need the inner layer next to the top, to the bottom and to the front: `2U`, `2D` and `2F`. Each of them turns like the side next to it.",
          "On a real cube, turn two layers together, and then the outer one back. So `2U` is `u U'`.",
        ],
        notes: [
          "`2U`: the inner layer below the top, like `U`.",
          "`2U'` takes it back.",
          "`2D`: the inner layer above the bottom, like `D`.",
          "`2D'` takes it back.",
          "`2F`: the inner layer behind the front, like `F`.",
          "`2F'` takes it back.",
        ],
      },
      move: {
        title: "Half a turn of the top",
        text: [
          "The swap is as easy as it can be: `U2`. It exchanges {A} with {C}, on top in front on the right. So {C} is the swap spot.",
          "The whole top goes along, and {B} and {D} change places too. The next `U2` brings that back. After an odd number of letters, make one more `U2` at the very end.",
        ],
        notes: [
          "`U2`: {A} and {C} have changed places. The top is turned half around now, as you see at the corners.",
        ],
      },
      first: {
        title: "Three turns bring it up: E, I, M",
        text: [
          "This is {E}, the first letter of the left side. The swap spot goes down, takes the piece, and comes up again. Then comes `U2`, and everything goes back.",
          "The first letters of the sides all do it with `2R` and `2R'`. Only the turn in the middle is different: `2U` for {E}, `2U2` for {I} in front, `2U'` for {M} on the right.",
        ],
        notes: [
          "`2R`: the swap spot goes to the back, into the upper inner layer.",
          "`2U`: this layer brings the piece of {E} there.",
          "`2R'`: the swap spot comes up again, with the piece of {E} in it.",
          "`U2` is the swap.",
          "`2R 2U' 2R'` takes everything back.",
          "Only one letter, so one more `U2` at the end.",
        ],
      },
      third: {
        title: "The same below: G, O, S",
        text: [
          "The third letters are in the lower inner layer. So the swap spot goes down to the front with `2R'`, and the lower layer brings the piece: `2D` for {G}, `2D'` for {O}, `2D2` for {S}. This is {G}.",
        ],
        notes: [
          "`2R' 2D 2R`: the swap spot goes down, takes the piece of {G}, and comes up.",
          "`U2` is the swap.",
          "`2R' 2D' 2R` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      easy: {
        title: "Practise: six letters",
        text: [
          "Look at {A}. Its colour is the side. Find the wrong place there, bring it up, make `U2`, and go back.",
          "Every cube here has one letter, so end with one more `U2`.",
        ],
      },
      second: {
        title: "By way of the left: J, N, R",
        text: [
          "For the second letters, the swap spot goes to the left side with `2F'`. The upper layer brings the piece: `2U` for {J}, `2U2` for {N}, `2U'` for {R}. This is {J}.",
        ],
        notes: [
          "`2F' 2U 2F`: the swap spot goes to the left, takes the piece of {J}, and comes up.",
          "`U2` is the swap.",
          "`2F' 2U' 2F` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      fourth: {
        title: "By way of the right: H, L, T",
        text: [
          "For the fourth letters, the swap spot goes to the right side with `2F`. The lower layer brings the piece: `2D` for {L}, `2D2` for {H}, `2D'` for {T}. This is {L}.",
          "You do not have to learn a list. Look at the piece and ask: which turn takes the swap spot to its layer, and which turn brings the piece there?",
        ],
        notes: [
          "`2F 2D 2F'`: the swap spot goes to the right, takes the piece of {L}, and comes up.",
          "`U2` is the swap.",
          "`2F 2D' 2F'` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      practice: {
        title: "Practise: twelve letters",
        text: [
          "Now {J}, {N}, {R}, {H}, {L} and {T} come too, and more often than the others.",
        ],
      },
    },
  },
  blindCentreRest: {
    title: "The other letters",
    steps: {
      doors: {
        title: "Already in the way: Q, F, K, P",
        text: [
          "These four are exactly where the swap spot arrives. So there is one more turn: first the piece steps aside, then the swap spot goes there, the piece comes back into it, and both go up. This is {Q}.",
          "{Q} is `2U 2R 2U' 2R'`, {F} is `2U 2F' 2U' 2F`, {K} is `2D 2R' 2D' 2R`, and {P} is `2D 2F 2D' 2F'`. It is always the same rhythm: aside, down, back, up.",
        ],
        notes: [
          "`2U`: the piece of {Q} steps aside.",
          "`2R`: the swap spot goes to the back.",
          "`2U'`: the piece comes back, into the swap spot.",
          "`2R'`: both come up.",
          "`U2` is the swap.",
          "`2R 2U 2R' 2U'` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      doorPractice: {
        title: "Practise: aside, down, back, up",
        text: ["Only {Q}, {F}, {K} and {P}."],
      },
      below: {
        title: "The bottom: V, U, W, X",
        text: [
          "{V} is right below the swap spot. `2R2 D' 2R2 D 2R2` brings it up without touching the other yellow pieces.",
          "The others turn to the place of {V} first: `D` for {U}, `D'` for {W}, `D2` for {X}. Then make the same moves, and at the very end turn the bottom back.",
        ],
        notes: [
          "`2R2 D' 2R2 D 2R2` brings the piece of {V} to the swap spot.",
          "`U2` is the swap.",
          "`2R2 D' 2R2 D 2R2` takes everything back. They are the same moves again.",
          "One more `U2` at the end.",
        ],
      },
      belowPractice: {
        title: "Practise: the bottom",
        text: [
          "Only {V}, {U}, {W} and {X}. The piece of the buffer is white here. Which turn of the bottom brings the wrong place to {V}?",
        ],
      },
      top: {
        title: "The last two: B and D",
        text: [
          "{B} and {D} are on top, next to the buffer, so they have moves of their own. You only need them when the buffer is yellow and one of these two places is wrong. This is {B}, and then {J}.",
          "Learn {B} in pieces: in with `2F'`, then `U`, three turns, `U'`, the same three turns backwards, out with `2F`, and `U2`. For {D}, begin with `2R`: `2R U' 2F 2U 2F' U 2F 2U' 2F' 2R' U2`.",
        ],
        notes: [
          "`2F'`: the beginning.",
          "`U`: the top turns once.",
          "`2R' 2U' 2R`: three turns.",
          "`U'`: the top turns back.",
          "`2R' 2U 2R`: the three turns backwards.",
          "`2F` undoes the beginning.",
          "`U2`, and {B} is right.",
          "The next letter is {J}: `2F' 2U 2F`.",
          "`U2` is the swap.",
          "`2F' 2U' 2F` takes everything back. With two letters, the top is right at the end.",
        ],
      },
      topPractice: {
        title: "Practise: B or D first",
        text: [
          "The buffer is yellow. Look which place on top is wrong: {B} on the right at the back, or {D} on the left in front? After that comes one more letter that you know.",
        ],
      },
      trade: {
        title: "B and D trade",
        text: [
          "After one letter, the top is turned half around. So if {B} is the second letter of a word, make the moves of {D}. If {D} is the second letter, make the moves of {B}.",
          "It is the same rule as with {I} and {S} of the wings. Here the letters are {E}, {B}, {J}.",
        ],
        notes: [
          "{E} is the first letter, as always.",
          "{B} is the second letter. So these are the moves of {D}: `2R`.",
          "`U'`: the top turns once.",
          "`2F 2U 2F'`: three turns.",
          "`U`: the top turns back.",
          "`2F 2U' 2F'`: the three turns backwards.",
          "`2R'` undoes the beginning.",
          "`U2`, and {B} is right.",
          "{J} is the third letter, as always.",
          "Three letters are an odd number, so one more `U2`.",
        ],
      },
      practice: {
        title: "Practise: the other letters",
        text: [
          "One, two or three letters. Follow them first, before you turn anything. Is the second one {B} or {D}? Then trade. Is the number odd? Then end with `U2`.",
        ],
      },
    },
  },
  blindCentreSolve: {
    title: "All the centres",
    steps: {
      short: {
        title: "A short one: six letters",
        text: [
          "Follow the letters from {A}, make a word from every two of them, and cover the cube. Then write them from memory.",
          "You may have more than one good way. The app accepts all of them.",
        ],
      },
      full: {
        title: "All 24 centre pieces",
        text: [
          "Now all the centres are scrambled. Expect about 18 letters. Take your walk with you, with four letters at each place.",
          "Before you begin, look for places that already have the right colour. They need no letter.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember your letters, cover the cube, and make the moves for each letter yourself. Tap a key twice for half a turn.",
          "Count along. Is {B} or {D} the second letter of a word? Then trade. After an odd number, make one more `U2` at the end.",
        ],
      },
      real: {
        title: "With a real 4x4",
        text: [
          "A 4x4 has no fixed centres, so a corner tells you how to hold it. Scramble your cube, and turn it until the white, blue and red corner is below at the back on the left, with white facing down. Now yellow belongs on top and green in front.",
          "Follow the centres from {A}, and count the letters. Then close your eyes, and solve letter by letter. For an inner layer, turn two layers, and then the outer one back.",
          "At the end every side has one colour in the middle. The edges and corners are still scrambled. They do not matter here.",
          "Did it go wrong? Try the same with your eyes open first. Mostly a turn did not go back.",
        ],
      },
    },
  },
  blindBigRepairs: {
    title: "Parity",
    steps: {
      why: {
        title: "When a number is odd",
        text: [
          "You can solve the centres, the wings and the corners now, each kind alone. Only two things are missing for a whole 4x4: what an odd number of letters leaves behind.",
          "For the centres you know it already: one more `U2`. The wings and the corners need a longer parity algorithm. On a 3x3 both are odd together, so one is enough. On a 4x4 each of them can be odd alone, so there are two.",
          "You need each of them in about half of your cubes. Learn them well, one after the other.",
        ],
      },
      halves: {
        title: "After the wings",
        text: [
          "After an odd number of wings, the right inner layer is still turned over. First turn it back with `2R2`. Then only {U} and {A} are exchanged, and the rest of the parity algorithm puts these two right.",
          "Three turns bring them together, twelve moves exchange them, and three turns go back. Learn the twelve in four parts. The left inner layer makes a quarter turn three times, then the right one goes up and down, and the left one ends with half a turn.",
        ],
        notes: [
          "`2R2`: the inner layer is right again. Now only two wings are exchanged.",
          "`D' L' F` brings both of them into the right inner layer on top.",
          "Part one: `2L' U2 2L' U2`.",
          "Part two: `F2 2L' F2`.",
          "Part three: `2R U2 2R' U2`.",
          "Part four: `2L2`. The two wings have changed places.",
          "`F' L D` goes back, and all the wings are right.",
        ],
      },
      halvesMemory: {
        title: "From memory: the wings",
        text: [
          "Do the parity algorithm without reading the moves: `2R2`, three turns, four parts, and three turns back. Stuck? The light bulb shows the next one.",
        ],
      },
      corners: {
        title: "After the corners",
        text: [
          "The swap for the corners also exchanges two edges on top: the one at the back and the one on the left. After an odd number of corners, they stay exchanged. The two halves stay together, so they look like whole edges.",
          "`B U' B'` puts one of them in front and the other one at the back. Seven moves exchange them, and `B U B'` goes back. The seven are the same forwards and backwards, so you only learn four of them.",
        ],
        notes: [
          "`B U' B'`: now the two edges are opposite each other, in front and at the back.",
          "`2R2 F2 U2`: the way in.",
          "`2R2` is the middle of the seven moves.",
          "`U2 F2 2R2`: the way out, with the same moves backwards. The two edges have changed places.",
          "`B U B'` goes back, and the cube is solved.",
        ],
      },
      cornersMemory: {
        title: "From memory: the corners",
        text: [
          "Now this one without reading the moves. Three turns, seven moves, and three turns back.",
        ],
      },
    },
  },
  blindBigPlan: {
    title: "The plan for a 4x4",
    steps: {
      order: {
        title: "Which comes first?",
        text: [
          "You solve the centres first, then the wings, and at last the corners. In this order nothing that is done gets lost: at the end of each kind, all that was right is right again.",
          "You remember them the other way round: first the corners, then the wings, and the centres at last. So the centres are the freshest in your head when you close your eyes.",
          "The whole plan: the centres, and `U2` if their number is odd. The wings, and their parity algorithm if their number is odd. The corners, and their parity algorithm if their number is odd.",
        ],
      },
      watch: {
        title: "A whole cube with five letters",
        text: [
          "Here the centres need {E}, the wings {J} and {T}, and the corners {M} and {O}. Watch what stays the same after each letter.",
        ],
        notes: [
          "{E}: the last centre piece goes to its side.",
          "One letter is odd, so `U2` turns the top back. All the centres are right.",
          "{J}: now the wings. The first one goes to its place.",
          "{T}: the second one too. Two letters are even, so there is no parity.",
          "{M}: at last the corners.",
          "{O}: the last corner goes to its place, and the cube is solved.",
        ],
      },
      walks: {
        title: "Two walks and a story",
        text: [
          "A whole 4x4 needs about 47 letters: 18 for the centres, 21 for the wings and 8 for the corners. That sounds like a lot. But it is only two walks and one short story.",
          "Take the walk through your home for the wings. Think of another one for the centres, such as the way to a friend or through your school. The four words of the corners are one story.",
          "Always use the same two walks, so that you know where to begin. In the beginning, write the letters on paper while you solve with your eyes open. Then do one kind from memory, then two, and then all three.",
        ],
      },
      practice: {
        title: "Practise: one letter of each kind",
        text: [
          "Everything is odd here, so everything comes once. Read the centre at {A}, the wing at {U} on the bottom, and the corner at {A}, on top at the back on the left.",
          "The centre and `U2`, the wing and its parity algorithm, the corner and its parity algorithm. The buttons make the long algorithms for you.",
        ],
      },
    },
  },
  blindBigWhole: {
    title: "Your first blindfolded 4x4",
    steps: {
      short: {
        title: "A short one: ten letters",
        text: [
          "This cube needs 4 letters for the centres, 4 for the wings and 2 for the corners. Follow the corners first, then the wings, and then the centres.",
          "Cover the cube, and write the three lists. The centres come first, as when you solve.",
        ],
      },
      odd: {
        title: "With odd numbers",
        text: [
          "Now 5, 5 and 3 letters. So after each kind something else is needed. You do not write it: you only have to count.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now everything is scrambled. Take your two walks and your story, and all the time that you need. In the beginning, that can be half an hour.",
          "For the centres, other letters than ours can be right too. The app follows your way.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember two letters of each kind, and cover the cube. Then solve the centres, the wings and the corners. When the whole cube is solved, the colours come back.",
          "All the numbers are even here, so no parity algorithm is needed. The button makes the swap of the corners for you.",
        ],
      },
      real: {
        title: "With a real 4x4",
        text: [
          "Scramble your cube, and turn it until the white, blue and red corner is below at the back on the left, with white facing down. It stays there until the end. So yellow belongs on top and green in front.",
          "Follow the corners, the wings and the centres, and count the letters of each kind. Go through both walks twice in your head, and close your eyes.",
          "Take your time with the inner layers. Turn two layers together, and then the outer one back. Most mistakes happen there, when one layer too many comes along.",
          "Did it go wrong? Look at what is left. Are only two edges or two wings wrong, a parity algorithm was missing. Is almost everything scrambled, one of your turns did not go back.",
        ],
      },
      next: {
        title: "What comes next",
        text: [
          "Have you solved a real 4x4 without looking? Then you can do what very few people can do.",
          "Do it again another day, and enjoy it. The stories come faster every time, and one day you no longer have to think about the moves.",
        ],
      },
    },
  },

  blindEdgeCentreMeet: {
    title: "The edge centres",
    steps: {
      plan: {
        title: "One new kind of piece",
        text: [
          "A 5x5 has five kinds of pieces to solve. You know four of them already, from the 3x3 and the 4x4. Only one is new, and this level is about it.",
          "Look at the middle of a side: nine pieces. The one in the centre is fixed. Four of the others are next to a corner of the side, like on a 4x4: the corner centres. The other four are next to an edge: the edge centres. Cubers call them X-centres and T-centres.",
          "These two kinds never change places. So you solve them one after the other, each with its own letters.",
        ],
      },
      one: {
        title: "The letters of the edges",
        text: [
          "Each edge centre has the letter of the edge next to it. They begin in the middle at the top and go round like a clock. On top there are {A}, {B}, {C} and {D}, and in front {I}, {J}, {K} and {L}.",
          "The fixed piece in the middle tells you the colour of the side. It never leaves its place.",
        ],
      },
      quiz: {
        title: "Can you find the letter?",
        text: [
          "The letters are hidden. Tap the edge centre with the letter. Drag the cube to see the other sides.",
        ],
      },
    },
  },
  blindEdgeCentreFollow: {
    title: "Follow the edge centres",
    steps: {
      chain: {
        title: "The buffer is A again",
        text: [
          "{A} is on top at the back, in the middle. The sticker there is red, so it belongs on the left side. There, only {E} is not red yet.",
          "At {E} there is a green one, and in front only {J} is wrong. At {J} there is an orange one: {O}. At {O} there is a blue one: {S}. At {S} you find a yellow one, and nothing else is wrong. The letters are {E}, {J}, {O}, {S}.",
          "All the rules are those of the 4x4. If there are several wrong places on a side, take the one that you like. If the buffer is yellow, begin at any wrong place, first on top.",
        ],
      },
      quiz: {
        title: "Where can it go?",
        text: [
          "The colour of the sticker tells you the side. Look there for an edge centre that has another colour.",
        ],
      },
      write: {
        title: "Practise: two cycles",
        text: [
          "Write the letters. The corner centres are right already, so they show you what is missing. The buffer is yellow too early here, so begin again at a wrong place.",
        ],
      },
    },
  },
  blindEdgeCentreSwap: {
    title: "The same swap: U2",
    steps: {
      layers: {
        title: "The layers in the middle",
        text: [
          "`U2` exchanges {A} with {C} here too, so {C} is the swap spot. The moves are nearly those of the 4x4. New are only two layers in the middle: `M` and `E`.",
          "`M` turns like the left side, and `E` like the bottom. On a real 5x5, turn three layers together, and then two back: `3r r'` is `M'`, and `3u u'` is `E'`.",
        ],
        notes: [
          "`M`: the layer in the middle, like `L`.",
          "`M'` takes it back.",
          "`E`: the layer in the middle, like `D`.",
          "`E'` takes it back.",
        ],
      },
      first: {
        title: "By way of the middle: E, M, G, O",
        text: [
          "This is {E}. The swap spot goes down to the back with `M'`, the upper inner layer brings the piece, and `M` takes both up. For {M}, the layer turns the other way: `M' 2U' M`.",
          "Do you know it? For the corner centres it was `2R 2U 2R'`. Only the first layer is another one.",
        ],
        notes: [
          "`M'`: the swap spot goes to the back, into the upper inner layer.",
          "`2U`: this layer brings the piece of {E} there.",
          "`M`: the swap spot comes up again, with the piece of {E} in it.",
          "`U2` is the swap.",
          "`M' 2U' M` takes everything back.",
          "Only one letter, so one more `U2` at the end.",
        ],
      },
      third: {
        title: "And down to the front",
        text: [
          "{G} and {O} are in the lower inner layer. So the swap spot goes down to the front with `M`, and `2D` brings the piece. For {O}, it is `2D'`. This is {G}.",
        ],
        notes: [
          "`M 2D M'`: the swap spot goes down, takes the piece of {G}, and comes up.",
          "`U2` is the swap.",
          "`M 2D' M'` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      sides: {
        title: "By way of the sides",
        text: [
          "The second and the fourth letters of the sides are in the middle layer, so `E` brings them. With `2F'`, the swap spot goes to the left: `E'` for {J}, `E2` for {N}, `E` for {R}.",
          "With `2F`, it goes to the right: `E` for {L}, `E2` for {H}, `E'` for {T}. This is {J}.",
        ],
        notes: [
          "`2F' E' 2F`: the swap spot goes to the left, takes the piece of {J}, and comes up.",
          "`U2` is the swap.",
          "`2F' E 2F` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      practice: {
        title: "Practise: ten letters",
        text: [
          "Look at {A}. Its colour is the side. Find the wrong place there, bring it up, make `U2`, and go back. One letter is odd, so end with one more `U2`.",
        ],
      },
    },
  },
  blindEdgeCentreRest: {
    title: "The other ten letters",
    steps: {
      doors: {
        title: "Already in the way: Q, K, F, P",
        text: [
          "You know this rhythm: aside, down, back, up. The piece steps aside, the swap spot goes there, the piece comes back into it, and both go up. This is {Q}.",
          "{Q} is `2U M' 2U' M`, {K} is `2D M 2D' M'`, {F} is `E' 2F' E 2F`, and {P} is `E 2F E' 2F'`.",
        ],
        notes: [
          "`2U`: the piece of {Q} steps aside.",
          "`M'`: the swap spot goes to the back.",
          "`2U'`: the piece comes back, into the swap spot.",
          "`M`: both come up.",
          "`U2` is the swap.",
          "`M' 2U M 2U'` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      on: {
        title: "On instead of back: I and S",
        text: [
          "{I} is opposite {Q}, in the same layer. So the piece goes on instead of back: `2U M' 2U M`. Now it is where {Q} was, and the swap spot takes it up.",
          "{S} is opposite {K}, so it is `2D M 2D M'`. This is {I}.",
        ],
        notes: [
          "`2U M' 2U M`: aside, down, on, up. The piece of {I} is at the swap spot.",
          "`U2` is the swap.",
          "`M' 2U' M 2U'` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      doorPractice: {
        title: "Practise: back or on?",
        text: [
          "{Q}, {K}, {F} and {P} go back. {I} and {S} go on. Before you turn, say which one it is.",
        ],
      },
      below: {
        title: "The bottom: U, V, W, X",
        text: [
          "{U} is below in front, and it only needs three turns: `M 2D2 M'`. The others turn to the place of {U} first: `D'` for {V}, `D2` for {W}, `D` for {X}. This is {V}.",
        ],
        notes: [
          "`D' M 2D2 M'`: the piece of {V} goes to the place of {U}, and then to the swap spot.",
          "`U2` is the swap.",
          "`M 2D2 M' D` takes everything back.",
          "One more `U2` at the end.",
        ],
      },
      belowPractice: {
        title: "Practise: the bottom",
        text: [
          "Only {U}, {V}, {W} and {X}. Which turn of the bottom brings the wrong place to the front?",
        ],
      },
      top: {
        title: "The last two: B and D",
        text: [
          "{B} is almost like on a 4x4: in with `2F'`, then `U`, three turns, `U'`, the same three turns backwards, out with `2F`, and `U2`. Here the three turns are `2R' E 2R`. This is {B}, and then {J}.",
          "{D} is its mirror image: `2F' U' 2L' E' 2L U 2L' E 2L 2F U2`. And as always, {B} and {D} trade when they are the second letter of a word.",
        ],
        notes: [
          "`2F'`: the beginning.",
          "`U`: the top turns once.",
          "`2R' E 2R`: three turns.",
          "`U'`: the top turns back.",
          "`2R' E' 2R`: the three turns backwards.",
          "`2F` undoes the beginning.",
          "`U2`, and {B} is right.",
          "The next letter is {J}: `2F' E' 2F`.",
          "`U2` is the swap.",
          "`2F' E 2F` takes everything back. With two letters, the top is right at the end.",
        ],
      },
      practice: {
        title: "Practise: the other letters",
        text: [
          "One, two or three letters. Follow them first. Is the second one {B} or {D}? Then trade. Is the number odd? Then end with `U2`.",
        ],
      },
    },
  },
  blindEdgeCentreSolve: {
    title: "All the edge centres",
    steps: {
      short: {
        title: "A short one: six letters",
        text: [
          "Follow the letters from {A}, make words from them, and cover the cube. Then write them from memory. If you had a choice, the app accepts every good way.",
        ],
      },
      full: {
        title: "All 24 edge centres",
        text: [
          "Now all of them are scrambled. Expect about 18 letters, as many as for the centres of a 4x4. Take your walk with you.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Remember your letters, cover the cube, and make the moves for each letter yourself. Tap a key twice for half a turn. When everything is right, the colours come back.",
        ],
      },
    },
  },
  blindHugeCentres: {
    title: "The corner centres",
    steps: {
      same: {
        title: "Exactly like on a 4x4",
        text: [
          "From here on, there is nothing new to learn by heart. You only see what your moves do on a 5x5.",
          "The corner centres have the letters and the moves of the centres of a 4x4. The edge centres between them always come back, so you can forget about them.",
        ],
      },
      watch: {
        title: "Two letters of a 4x4",
        text: [
          "Here are {E} and {O}, with the same moves as on a 4x4. Watch the edge centres too: after each letter, they are where they were.",
        ],
        notes: [
          "`2R 2U 2R'` brings the piece of {E} to the swap spot.",
          "`U2` is the swap.",
          "`2R 2U' 2R'` takes everything back.",
          "`2R' 2D' 2R` brings the piece of {O}.",
          "`U2` again.",
          "`2R' 2D 2R` goes back, and everything is right.",
        ],
      },
      practice: {
        title: "Practise: two letters",
        text: [
          "Find the two letters, and solve them. Look only at the corner centres: the buffer is {A}, on top at the back on the left.",
        ],
      },
    },
  },
  blindHugeHalves: {
    title: "The wings of a 5x5",
    steps: {
      same: {
        title: "The outer parts of an edge",
        text: [
          "An edge of a 5x5 has three parts. The two outer ones are the wings, as on a 4x4. The one in the middle is for the next lesson.",
          "The letters are the same too: going round a side like a clock, the letter is on the last part of the edge. The swap is `2R2`, and it leaves the middle parts alone.",
        ],
      },
      watch: {
        title: "Two letters of a 4x4",
        text: [
          "These are {J} and {R}. After the first letter, the right inner layer is turned over. After the second one, it is right again.",
        ],
        notes: [
          "`U R U'` brings the place of {J} to the swap spot.",
          "`2R2` is the swap.",
          "`U R' U'` takes everything back.",
          "`U' L U` brings the place of {R}.",
          "`2R2` turns the inner layer back.",
          "`U' L' U` goes back, and everything is right.",
        ],
      },
      practice: {
        title: "Practise: two letters",
        text: [
          "Find the two letters, and solve them. The buffer is {U}, below in front, on the right part of the edge.",
        ],
      },
    },
  },
  blindHugeMiddle: {
    title: "The middle edges",
    steps: {
      same: {
        title: "M2, as on a 3x3",
        text: [
          "The middle parts of the edges behave like the edges of a 3x3. Cubers call them midges. They have the same letters, two on each piece, and you solve them with `M2`. The buffer is {U} again, and the swap spot is {A}.",
          "But one thing is different. While the middle layer is turned over, some edge centres are on the wrong side. So no side may turn then, unless it goes back at once.",
          "That is why {B}, {D}, {H} and {N} have other moves here. You know them: they are those of the wings. So {B} is `R U R' U'`.",
        ],
      },
      watch: {
        title: "Two middle edges",
        text: [
          "These are {B}, with the moves of the wings, and {L}, with the moves that you know from M2.",
        ],
        notes: [
          "`R U R' U'` brings the place of {B} to the swap spot.",
          "`M2` is the swap. Only one layer turns.",
          "`U R U' R'` takes everything back.",
          "`U' L' U` brings the place of {L}.",
          "`M2` turns the middle layer back.",
          "`U' L U` goes back, and everything is right.",
        ],
      },
      practice: {
        title: "Practise: two middle edges",
        text: [
          "Find the two letters, and solve them. Look only at the middle of the edges. In many words here, one letter has the moves of the wings.",
        ],
      },
    },
  },
  blindHugePlan: {
    title: "The plan for a 5x5",
    steps: {
      order: {
        title: "Five kinds, one after the other",
        text: [
          "The order is: corner centres, edge centres, wings, middle edges, corners. So it is the plan of the 4x4, with one new kind of centres and the middle edges.",
          "In this order nothing that is done gets lost. And you remember them the other way round, from the corners to the corner centres.",
        ],
      },
      odd: {
        title: "When a number is odd",
        text: [
          "You know all the parity algorithms already. Both kinds of centres: one more `U2`. The wings: their long algorithm, with `2R2` at the beginning.",
          "The middle edges and the corners are always odd together, like on a 3x3. After the middle edges comes the parity algorithm of M2: `D' L2 D M2 D' L2 D`. After the corners comes the one of the 4x4: `B U' B'`, then `2R2 F2 U2 2R2 U2 F2 2R2`, and `B U B'` at the end.",
          "So count each kind. If the corners are even, the middle edges are even too, and you need neither of these two.",
        ],
      },
      watch: {
        title: "A whole cube with six letters",
        text: [
          "The corner centres need {E}, the edge centres {G}, the wings {J} and {T}, the middle edges {B}, and the corners {M}. Watch how one kind after the other gets right.",
        ],
        notes: [
          "{E}: the last corner centre goes to its side.",
          "One letter is odd, so `U2`.",
          "{G}: the last edge centre goes to its side.",
          "Odd again, so `U2`. All the centres are right.",
          "{J}: the first wing.",
          "{T}: the second one. Two letters are even, so there is no parity.",
          "{B}: the only middle edge.",
          "One letter is odd, so the parity algorithm of M2. Two middle edges on top are still exchanged. The corners will put them right.",
          "{M}: the only corner. The middle edges on top are right now, but the wings beside them are exchanged.",
          "The last parity algorithm, and the cube is solved.",
        ],
      },
      walks: {
        title: "Three walks and two stories",
        text: [
          "A whole 5x5 needs about 76 letters: 18 for the corner centres, 18 for the edge centres, 21 for the wings, 11 for the middle edges and 8 for the corners.",
          "You have two walks from the 4x4. Now you need a third one, for the edge centres. The middle edges and the corners are two stories, as on a 3x3.",
          "Do not try all of it at once. Solve with open eyes first, with the letters on paper. Then do one kind from memory, and every week one more.",
        ],
      },
      practice: {
        title: "Practise: one letter of each kind",
        text: [
          "Everything is odd here, so every parity algorithm comes once. Take your time, and look at only one kind of piece after the other.",
          "The buttons make the long algorithms for you.",
        ],
      },
    },
  },
  blindHugeWhole: {
    title: "Your first blindfolded 5x5",
    steps: {
      short: {
        title: "A short one: 18 letters",
        text: [
          "Follow the corners, the middle edges, the wings, the edge centres and the corner centres. Then cover the cube, and write the five lists the other way round, as when you solve.",
        ],
      },
      odd: {
        title: "With odd numbers",
        text: [
          "Now every number is odd, so after each kind something else is needed. You do not write it: you only have to count.",
        ],
      },
      full: {
        title: "Any cube",
        text: [
          "Now everything is scrambled. Three walks, two stories, and all the time that you need. Many people need more than half an hour for their first one.",
          "You can also do it in parts: cover the cube, write one list, look again, and go on another day with one more.",
        ],
      },
      turns: {
        title: "Turn it yourself, without seeing it",
        text: [
          "Two letters of each kind, so ten in all. Remember them, cover the cube, and solve one kind after the other. When the whole cube is solved, the colours come back.",
          "All the numbers are even here, so no parity algorithm is needed. The button makes the swap of the corners for you.",
        ],
      },
      real: {
        title: "With a real 5x5",
        text: [
          "Hold your cube with the yellow centre on top and the green one in front. Unlike a 4x4, a 5x5 has fixed centres, so you always know how to hold it.",
          "The layer in the middle is the hardest part for the hands. Turn three layers, then two back, and make sure that all the layers are straight before the next turn.",
          "Did it go wrong? Look at what is left. A few pieces of one kind: a letter was wrong. Two edges: a parity algorithm was missing. Almost everything: a turn did not go back.",
        ],
      },
      next: {
        title: "You are at the end",
        text: [
          "This was the last lesson about solving blindfolded. You can solve a 2x2, a 3x3, a 4x4 and a 5x5 without looking. Very few people on earth can do that.",
          "Teach it to someone. Nothing makes you understand it better.",
        ],
      },
    },
  },
};
