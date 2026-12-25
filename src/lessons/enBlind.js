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
  first: "Look at the sticker at {A}. Where does it belong? Write that letter.",
  next: (place) =>
    `Right. Now look at the sticker at {${place}}. Where does that one belong?`,
  notThere: (place) =>
    `Not there. The colour of the sticker at {${place}} is the side where it belongs. The other two colours of its corner tell you the place.`,
  readAgain: "Not that one. Read the letter on the corner that lights up.",
  newLoop:
    "The start corner is here, but other corners are still wrong. Write a letter of any wrong corner.",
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
    `Letter ${number} is not right. The start corner was at home there, so a letter of a wrong corner had to come next.`,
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
};

export const blindExplanations = {
  blindLetter: ({ letter, moves, move, isFirst }) =>
    [
      isFirst
        ? "The start corner is at home, so this letter begins a new loop."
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
});

export const blindLessons = {
  blindMeet: {
    title: "How can that work?",
    steps: {
      idea: {
        title: "Solving without looking",
        text: [
          "You look at a mixed cube and remember a few letters. Then you close your eyes and solve it. You do not need a special memory for that.",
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
          "Begin at {A}, on top at the back on the left. The sticker there belongs at {M}. Your first letter is {M}.",
          "Now go to that place, in front on the right. The sticker at that spot belongs at {I}. That is your second letter.",
          "Go on like this until you find a sticker of the corner {A}, {E}, {R}. Then you are back at the start. The letters here are {M}, {I}, {T}.",
        ],
      },
      guided: {
        title: "Write them yourself",
        text: [
          "One corner lights up, and one of its stickers has its letter. Write that letter. Then the light goes to the place with that letter, and there you read the next one.",
          "{A}, {E} and {R} are not on the keys. They belong to the start corner, and there you stop.",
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
          "The corner with {A} is the start corner: every corner passes through there. {P} is the swap spot. It is on the right side, below in front.",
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
          "The swap only works at {P}. So bring the place of your letter to {P} first, make the swap, and go back the same way.",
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
          "To go there, use only `R`, `F` and `D`. They never move the start corner with {A}, and it has to stay where it is.",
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
    title: "Back at the start too early",
    steps: {
      early: {
        title: "The start corner is at home",
        text: [
          "Here the start corner is right from the beginning: {A} is at its own place. But two other corners are swapped, so you are not done.",
          "Choose any corner that is still wrong, and write one of its letters, such as {C}. Follow the letters from there, as always.",
          "This time you stop when you come back to the corner where you began, and you write that last letter too. Here that makes {C}, {O}, {C}.",
        ],
      },
      again: {
        title: "Watch the loop",
        text: [
          "The first letter takes the start corner away from its home. That is why its place is needed once more at the end.",
        ],
        notes: [
          "{C}: the start corner goes away, and the wrong corner comes to the start.",
          "{O}: that corner goes to its final place.",
          "{C}: the last corner goes to its place, and the start corner is at home again.",
        ],
      },
      twisted: {
        title: "In the right place, but twisted",
        text: [
          "A corner can be in its final place with its colours on the wrong sides. The corner in front on the right is like that here, and the start corner too.",
          "It is a loop with two letters. Write one letter of the twisted corner, such as {C}. The sticker at that spot belongs at {J}. So the letters are {C}, {J}, and both corners are right.",
        ],
      },
      write: {
        title: "Practise: more than one loop",
        text: [
          "In these cubes you come back to the start corner too early. Then write a letter of any wrong corner, and go on until all of them are right.",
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
          "In the beginning, you can also write the letters on paper, and only close your eyes for the turns. And if another way suits you better, use that one. Only the letters matter.",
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
          "Now the cube is mixed in any way. Think of the start corner: if you come back to it too early, begin again with a letter of a wrong corner.",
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
          "Mix your cube. Hold it with the white, blue and red corner below at the back on the left, with white facing down. It stays there until the end.",
          "Follow the letters and say your words twice in your head. Then close your eyes and begin. Go slowly: nobody is counting the seconds.",
          "Did it go wrong? That happens to everyone. Mostly it was a turn that did not go back. Try the same with your eyes open, letter by letter, and you will find it.",
          "A different colour in that corner is no problem either. What matters is that you always hold your cube in the same way.",
        ],
      },
    },
  },
};
