// All the English words. words.js says how to add a language.
// Moves go between backticks. The words of Level 4 are in enWholeTop.js, those of
// the extra levels in enCorners.js and enWinter.js, those of the 2x2 in enMini.js, those of the 4x4
// in enBig.js and enYau.js, and those of the 5x5 in enHuge.js and enHugeYau.js.
import { bigLessons, makeBigExplanations } from "./enBig.js";
import {
  blindExplanations,
  blindLessons,
  blindUi,
  makeBlindQuestions,
} from "./enBlind.js";
export { coach } from "./enCoach.js";
export { sheet } from "./enSheet.js";
import { hugeLessons, makeHugeExplanations } from "./enHuge.js";
import { hugeYauLessons, makeHugeYauExplanations } from "./enHugeYau.js";
import { makeMiniExplanations, miniLessons } from "./enMini.js";
import { makeQuestions, quiz } from "./enQuestions.js";
import { cornerCases, cornerExplanations, cornerLessons } from "./enCorners.js";
import { topCases, topExplanations, topLessons } from "./enWholeTop.js";
import { winterCases, winterExplanations, winterLessons } from "./enWinter.js";
import {
  ownPyramid,
  pyramidExplanations,
  pyramidLessons,
  pyramidQuestions,
} from "./enPyramid.js";
import { makeYauExplanations, yauLessons } from "./enYau.js";

// The same words for every exercise from memory.
const MEMORY_HELP =
  "The places below fill in with every right move. Stuck? The light bulb shows the next one.";

export const ui = {
  // Beside the cube, on a computer.
  contents: "Lessons and steps",
  keysHelp: {
    title: "With the keyboard",
    turn: "turn a side",
    turnCorner: "turn a corner",
    otherWay: "the other way",
    oneMove: "one move back or on",
    space: "Space",
    play: "play or pause",
  },
  // A lesson for a whole room.
  coach: {
    tip: "Go on with → or a presentation remote, back with ←. The space bar plays all the moves, F5 fills the screen.",
  },
  lesson: "Lesson",
  levels: [
    "Level 0: Know the cube",
    "Level 1: Your first solve",
    "Level 2: Solve faster",
    "Level 3: Finish in one go",
    "Level 4: All yellow in one go",
    "2x2: Your first solve",
    "2x2: Solve faster",
    "4x4: Your first solve",
    "5x5: Your first solve",
    "4x4: Solve faster",
    "Extra: Corners in one go",
    "5x5: Solve faster",
    "Extra: The last pair does more",
    "Blindfolded: Letters",
    "Blindfolded: A 2x2",
    "Blindfolded: The edges",
    "Blindfolded: The surprises",
    "Blindfolded: The whole 3x3",
    "Blindfolded: Faster edges",
    "Blindfolded: Two corners at once",
    "Blindfolded: Two edges at once",
    "Blindfolded: The wings of a 4x4",
    "Blindfolded: The centres of a 4x4",
    "Blindfolded: The whole 4x4",
    "Blindfolded: The edge centres of a 5x5",
    "Blindfolded: The whole 5x5",
    "Pyraminx: Your first solve",
  ],
  language: "Language",
  step: (number, total) => `Step ${number} of ${total}`,
  steps: "Steps",
  goToStep: (number, title) => `Go to step ${number}: ${title}`,
  done: "Done",
  clearProgress: "Clear progress",
  confirmClear:
    "Remove all the ticks, the trainer results and your solve times? This cannot be undone.",
  back: "Back",
  next: "Next",
  // A label on the cube.
  front: "Front",
  yourTurn: "Your turn",
  solveForTick: "Solve it to get the ✓",
  watchForTick: "Watch it all to get the ✓",
  watched: "All watched",
  topFromAbove: "The top, seen from above",
  turnMode: (name) => `What a finger or the mouse turns: ${name}`,
  turnModes: {
    faces: "Faces only, the middle is locked",
    layers: "Any layer, also the middle",
    wide: "Two layers together: R does r, which is also written Rw",
  },
  // A 4x4 and a 5x5 have more layers.
  bigTurnModes: {
    layers: "Any layer. One that is next to a face takes that face along",
    wide: "Two layers together: R does r, which is also written Rw",
  },
  lockedHints: {
    faces: "The middle is locked. Tap the lock to open it.",
    wide: "Start on an outer layer to turn two.",
  },
  otherSide: "Look from the other side",
  // The light bulb while the app makes the moves.
  focus: {
    title: "While the app turns the cube, show",
    lights: {
      all: "Pieces and arrows",
      pieces: "Only the pieces",
      arrows: "Only the arrows",
      off: "Nothing",
    },
  },
  hint: {
    label: "Hint: which pieces?",
    moveLabel: "Hint: which move?",
    offLabel: "Turn off the hint",
    on: "These pieces are next. Drag on an empty spot to look around, or tap again to see the next move.",
    move: (notation) => `The next move: ${notation}`,
    back: (notation) => `That leads away. Go back with ${notation}`,
    off: "The hint is off.",
  },
  // When an exercise was solved with the light on.
  // Opens "My own cube".
  lostWithRealCube: "Lost with your real cube?",
  lostWithRealPyramid: "Lost with your real pyramid?",
  withoutHint: "Well done! Now try another one without the light.",
  // A whole cube that was solved without the light and without its moves.
  alone: {
    label: "Solved without help",
    praise: "Solved without any help!",
    task: "Now try one without any help, for the trophy",
  },
  // Making an algorithm without reading its moves.
  memory: {
    wrong: "Not that one. Take it back, and try another.",
    again: "Once more",
    withoutHint: "Well done! Now once more, without the light.",
    places: (count, total) => `${count} of ${total} moves are right`,
  },
  question: {
    left: (count) =>
      count === 1 ? "The last question" : `${count} questions to go`,
    next: "Next question",
    // After a wrong answer.
    comesBack: "This question comes back at the end.",
    shown: "The answer now lights up in green. Tap it.",
    allDone: "All answered. You are ready to go on!",
    again: "Start again",
    forTick: "Answer all to get the ✓",
  },
  middleNotNeeded: "You do not need the middle layers here.",
  pauses: (count, time) =>
    `${count} ${count === 1 ? "move" : "moves"} · Longest pause: ${time} s`,
  makeTheseMoves: "Make these moves:",
  wellDone: "Well done!",
  tryAnother: "Try another",
  showMoves: "Show me",
  tryMyself: "Let me try",
  stages: "Stages",
  goToStage: (title) => `Go to stage ${title}`,
  method: "Method",
  speed: (name) => `Speed: ${name}`,
  speeds: { slow: "Slow", normal: "Normal", fast: "Fast" },
  restart: "Restart",
  previousMove: "Previous move",
  nextMove: "Next move",
  play: "Play",
  pause: "Pause",
  moves: "Moves",
  // Which time a part of the moves is made.
  times: (number, total) => `Time ${number} of ${total}`,
  // Names that are easy to remember. The last ones are what cubers call them.
  blind: blindUi,
  algorithms: {
    rightHand: "The right hand",
    leftHand: "The left hand",
    sandwich: "The sandwich",
    bigSandwich: "The big sandwich",
    edgeRight: "Edge to the right",
    edgeLeft: "Edge to the left",
    lift: "The lift",
    sune: "Sune",
    antisune: "Antisune",
    niklas: "Niklas",
    cornerSwap: "The swap",
    longMoves: "The long moves",
  },
  goToMove: (number, notation) => `Go to move ${number}: ${notation}`,
  scramble: "Scramble",
  solve: "Solve",
  // What the player is doing.
  status: {
    solving: "Finding a solution…",
    // For the 5x5, on a phone.
    solvingLong: "This can take up to half a minute the first time.",
    start: "Scramble it, or swipe to turn it",
    startWithMouse: "Scramble it, or drag on it to turn it",
    undoing: (number, total, notation) =>
      `Undoing move ${number} of ${total}: ${notation}`,
    move: (number, total, notation) =>
      `Move ${number} of ${total}: ${notation}`,
    nextMove: (number, total, notation) =>
      `Next move ${number} of ${total}: ${notation}`,
    solvedIn: (total) => `Solved in ${total} moves`,
    solved: "Solved!",
    yourMoves: (total) => `Your moves: ${total}`,
  },
  turnTheCube: "Keys for the moves",
  // They open and close like the keyboard of a phone.
  turnKeys: {
    show: "Show the keys for the moves",
    hide: "Hide the keys",
    wrong: (notation) =>
      `The next move is ${notation}. To go another way, swipe or drag with the mouse.`,
  },
  turn: (notation) => `Turn ${notation}`,
  // The corners of a pyramid, and their tips.
  pyramidLayers: {
    U: "Top corner",
    L: "Left corner",
    R: "Right corner",
    B: "Corner at the back",
    u: "Top tip",
    l: "Left tip",
    r: "Right tip",
    b: "Tip at the back",
    y: "Whole pyramid, like U",
  },
  layers: {
    U: "Top face",
    D: "Bottom face",
    L: "Left face",
    R: "Right face",
    F: "Front face",
    B: "Back face",
    M: "Middle layer, between left and right",
    E: "Middle layer, between top and bottom",
    S: "Middle layer, between front and back",
    x: "Whole cube, like R",
    y: "Whole cube, like U",
    z: "Whole cube, like F",
    r: "Right two layers",
    l: "Left two layers",
    u: "Top two layers",
    d: "Bottom two layers",
    f: "Front two layers",
    b: "Back two layers",
    "2R": "Second layer from the right",
    "2L": "Second layer from the left",
    "2U": "Second layer from the top",
    "2D": "Second layer from the bottom",
    "2F": "Second layer from the front",
  },
  clockwise: (layer) => `${layer}, clockwise`,
  counterClockwise: (layer) => `${layer}, counter-clockwise`,
  enterFullscreen: "Enter fullscreen",
  exitFullscreen: "Exit fullscreen",
  cubeFailed: "Sorry, the cube could not be displayed.",
  backToMainMenu: "Back To Main Menu",
  whichCube: "Which cube",
  cubeSize: (size) => `${size}x${size}`,
  methods: {
    beginner: "Beginner",
    fast: "Faster",
    full: "Expert",
    computer: "Computer",
  },
};

// Everything around the lessons.
export const app = {
  name: "Cubeable",
  loading: {
    title: "Loading…",
    failed:
      "This part of the app could not be loaded. Check your internet connection, and try again.",
    again: "Try again",
  },
  mainMenu: "Main menu",
  // On a device that has all the files.
  offline: {
    title: "Works without internet",
    text: "Everything is now on this device. So you can open this site on a bus or on a plane, at the same address as always. Add it to your bookmarks to find it quickly.",
    inOwnWindow:
      "Everything is now on this device. So the app also opens on a bus or on a plane.",
  },
  // Putting the site on the home screen.
  install: {
    title: "Install the app",
    why: "Then it has its own icon and its own window, with more room for the cube. It is free and very small.",
    button: "Install",
    // For an iPhone or iPad, with the words of its menu.
    byHand:
      "In the browser, tap Share: the square with an arrow that goes up. Then choose “Add to Home Screen”. Open the new icon once while you have internet.",
    takeProgress:
      "The new app starts empty. To take your progress with you, tap “Save my progress” here and “Bring it back” there.",
  },
  // The backup in the Google Drive of the user.
  drive: {
    title: "Backup in Google Drive",
    why: "Keep your progress in your own Google Drive. With a new phone, choose the same Google account, and everything comes back.",
    connect: "Connect Google Drive",
    what: "The app saves your lessons, your times and records, your daily reviews, your days of practice, your own cube and your settings.",
    hidden:
      "They go in a hidden folder of your Google Drive that only this app can open. The app cannot see your other files.",
    tap: "The app tells you when a backup is ready. Then you only tap once.",
    privacy: "What happens with my data?",
    choose: "Choose my Google account",
    goOn: "Continue",
    notNow: "Not now",
    working: "One moment…",
    account: "Account:",
    none: "No backup yet",
    last: (date) => `Last backup: ${date}`,
    now: "Back up now",
    saved: "Done! Your progress is safe in your Google Drive.",
    nothing:
      "Google Drive is connected. The first backup comes after your first exercise.",
    howOften: "How often?",
    every: {
      daily: "Daily",
      weekly: "Weekly",
      monthly: "Monthly",
      never: "Off",
    },
    due: {
      daily: "Your backup of today is ready.",
      weekly: "Your weekly backup is ready.",
      monthly: "Your monthly backup is ready.",
    },
    later: "Later",
    bringBack: "Bring back a backup",
    usedBefore: "Did you use the app before? Bring your progress back",
    sameAccount: "Choose the Google account that you used for your backup.",
    found: "Your progress is here!",
    pick: "Tap a backup to bring it back. It is added to what is already on this device, so nothing gets lost.",
    thisDevice: "From this device",
    otherDevice: "From another device",
    contents: (numSteps, numSolves) =>
      `Steps done: ${numSteps} · Timed solves: ${numSolves}`,
    disconnect: "Disconnect Google Drive",
    confirmDisconnect:
      "Disconnect Google Drive? The app then makes no more backups. The ones that you have stay in your Google Drive.",
    offer: {
      text: "You have learned a lot already! Do you want to keep it safe, for when you get a new phone?",
      yes: "Show me",
      no: "No, thanks",
    },
    errors: {
      offline:
        "Google Drive does not answer. Look if you have internet, and try again.",
      blocked:
        "The browser did not let the window of Google open. Allow windows for this site, and try again.",
      closed:
        "The window of Google was closed too early. Nothing was changed. You can try again.",
      refused:
        "Google did not give the app access. Try again, and allow the app to use its own folder.",
      full: "Your Google Drive is full. Make some space there, and try again. Your last backup is still safe.",
      failed: "That did not work. Try again in a moment. Nothing was lost.",
      noBackup:
        "There is no backup in this Google account. Maybe you used another account? Then try again and choose that one.",
    },
  },
  // The progress in a file.
  backup: {
    title: "Keep your progress safe",
    why: "Your progress is only in this browser. A new phone or a cleared browser does not have it. So save it in a file from time to time, and keep that file.",
    // When there is also a backup in Google Drive.
    orFile:
      "You can also keep your progress in a file. That works without an account and without internet.",
    save: "Save my progress",
    saved: "The file is with your downloads. You can also send it to yourself.",
    unsaved:
      "Your progress is safe while the app is open, but this device cannot save it right now. Maybe its storage is full. To keep it for later, save it in a file or make some space.",
    understood: "Got it",
    bringBack: "Bring it back",
    isBack:
      "Your progress is back! It was added to what was already here, and nothing was lost.",
    wrongFile:
      "This file is not from this app. Choose the one that begins with rubiks-cube.",
  },
  // How many days the learner practised. The number never goes down.
  days: {
    today: (count) => `Day ${count} of practice. Well done!`,
    notYet: (count) =>
      `${count} ${count === 1 ? "day" : "days"} of practice so far. One exercise today adds another.`,
    welcomeBack: (count) =>
      `Welcome back! Your ${count} ${count === 1 ? "day" : "days"} of practice ${count === 1 ? "is" : "are"} still here.`,
    lastDays: "The last seven days",
  },
  settings: {
    title: "Settings",
    close: "Close",
    colours: "Colours",
    themes: { system: "Automatic", light: "Light", dark: "Dark" },
    system: "Automatic follows your phone or computer.",
    textSize: "Text size",
    textSizes: { normal: "Normal", large: "Large", largest: "Very large" },
    // For people who mix up some of the colours.
    sound: "A soft click with each turn",
    signs: "Signs on the stickers",
    offOn: { off: "Off", on: "On" },
    wideLetters: "Turns of two layers are written as",
    others: "Stickers that do not matter yet",
    othersLooks: { grey: "Grey in the lessons", dim: "Always dim colours" },
    othersWhileSolving:
      "When you solve a whole cube, they always have dim colours, so that it looks like a real one.",
  },
  backToMenu: "Back to the menu",
  tabs: {
    teach: "Teach",
    learn: "Learn",
    practise: "Practise",
    solve: "Solve",
    me: "Me",
  },

  // The first card, for somebody who has never been here.
  firstVisit: {
    title: "Solve your first cube",
    text: "From zero, one small step at a time, on a cube that you can turn. Have a real cube? Take it in your hand. Free, without ads and without an account.",
    mixed: "My cube is scrambled",
    known: "I can already solve one",
  },
  startHere: "Start here",
  // An installed app has no button of the browser for this.
  refresh: "Load the app again",
  newVersion: { text: "A new version of the app is ready.", open: "Open it" },
  // Below a list that only shows where the user is.
  showLess: "Show less",
  showAllLessons: (count) => `Show all ${count} lessons`,
  showAllExercises: (count) => `Show all ${count} exercises`,
  showAllLevels: "Show every level",
  whereYouStopped: "Where you stopped",
  start: "Start",
  continue: "Continue",
  puzzle: (size) => `${size}x${size} cube`,
  blindfolded: "Blindfolded",
  blindfoldedFor: "If you can already solve a cube",
  blindPuzzle: (size) => `${size}x${size} blindfolded`,
  pyramid: "Pyramid (Pyraminx)",
  // For who opens a puzzle before the one that it needs.
  puzzleBefore: {
    blind3:
      "Begin with the 2x2 blindfolded. It teaches the letters and the corners.",
    blind4: "Begin with the 3x3 blindfolded, up to M2. It comes back here.",
    blind5: "Begin with the 4x4 blindfolded. Nearly all of it comes back here.",
  },
  lessonsDone: (count, total) => `${count} of ${total} lessons done`,
  stepsDone: (count, total) => `${count} of ${total} steps`,
  exercisesDone: (count, total) => `${count} of ${total} exercises solved`,
  exercisesLeft: (count) =>
    `${count} ${count === 1 ? "exercise" : "exercises"} to solve`,

  practiseIntro: "Every exercise of the lessons, with a new cube each time.",

  screens: {
    learn3: { title: "Learn" },
    learn2: { title: "Learn" },
    learn4: { title: "Learn" },
    learn5: { title: "Learn" },
    learnblind2: { title: "Learn" },
    learnblind3: { title: "Learn" },
    learnblind4: { title: "Learn" },
    learnblind5: { title: "Learn" },
    trainer: { title: "Algorithm trainer" },
    review: { title: "Daily review" },
    pairs: { title: "Pairs of letters: corners" },
    edgePairs: { title: "Pairs of letters: edges" },
    own: {
      title: "My own cube",
      details:
        "Type in its colours, and see how to solve it step by step. Also for a pyramid.",
    },
    own2: { title: "My own cube" },
    own3: { title: "My own cube" },
    own4: { title: "My own cube" },
    own5: { title: "My own cube" },
    ownpyraminx: { title: "My own pyramid" },
    replay2: { title: "Solve this scramble" },
    replay3: { title: "Solve this scramble" },
    replay4: { title: "Solve this scramble" },
    replay5: { title: "Solve this scramble" },
    cube3: {
      title: "3x3 cube",
      details: "Scramble it, turn it, and see how it is solved step by step",
    },
    cube2: {
      title: "2x2 cube",
      details: "Only corners: scramble it, turn it, and see how it is solved",
    },
    cubepyraminx: {
      title: "Pyramid (Pyraminx)",
      details: "Only 4 sides: scramble it, turn it, and see how it is solved",
    },
    cube4: {
      title: "4x4 cube",
      details: "Turn one or two layers, and see how it becomes a 3x3",
    },
    cube5: {
      title: "5x5 cube",
      details: "Build bigger centres and longer edges",
    },
    example: {
      title: "Playground",
      details: "Any size, with all the settings",
    },
  },

  yourProgress: "Your progress",
  about: "About",
  trademark:
    "Rubik’s Cube is a trademark of its owner. This app is independent: they did not make it or approve it.",
  credits: "Based on rubiks-cube by Jonathan Taylor.",
  license: "Licence",
};

export const trainer = {
  title: "Algorithm trainer",
  intro:
    "Solve random cases against the clock. The ones that you find hard come back more often.",
  start: "Start training",
  chooseCases: "Choose the cases",
  chosen: (count, total) => `${count} of ${total} cases chosen`,
  all: "All",
  none: "None",
  chooseAll: (title) => `Choose all: ${title}`,
  chooseNone: (title) => `Choose none: ${title}`,
  best: (time) => `Best: ${time} s`,
  notSolvedYet: "Not solved yet",
  level: (level, max) => `Known: ${level} of ${max}`,

  time: "Time",
  newBest: "New personal best!",
  tooManyMoves: (count, needed) =>
    `Solved in ${count} moves. The algorithm needs ${needed}, so try to remember it for next time.`,
  solvedAfterHelp: "Good. This case will come back soon.",

  // Two letters at once, for solving blindfolded.
  pairs: {
    // The letters of the edges have the name of their method.
    titles: {
      corners: "Pairs of letters: corners",
      m2: "Pairs of letters: edges",
    },
    intros: {
      corners:
        "Two corners with one algorithm, for solving blindfolded. Choose the first letters. At most five pairs are new at a time.",
      m2: "Two edges with one algorithm, for solving blindfolded. Choose the first letters. At most five pairs are new at a time.",
    },
    firstLetters: "First letters",
    learned: (count, total) => `${count} of ${total} pairs learned`,
    start: "Train the pairs",
    name: (one, other) => `${one} and ${other}`,
    goals: {
      corners: "Read the two letters from A, and solve both at once.",
      m2: "Read the two letters from U, and solve both at once.",
    },
  },

  goals: {
    fastYellowCross: "Make the yellow cross.",
    yellowFace: "Turn all the yellow stickers up.",
    lastCorners: "Put the corners in their places.",
    lastEdges: "Put the last edges in their places.",
    lastPieces: "Finish the cube with one algorithm.",
    wholeTop: "Turn the whole top yellow with one algorithm.",
    topCorners: "Turn the top yellow and solve its corners in one go.",
    winterTop: "Put the last pair in and turn the whole top yellow.",
    miniTop: "Turn the whole top yellow.",
    miniEnds: "Finish both layers with one algorithm.",
    bigEdges: "Complete the last two edges.",
    yauRest: "Finish the cube.",
    hugeSides: "Complete the last two centres.",
    hugeLast: "Complete the last edges.",
    hugeYauSides: "Complete the centres and keep the white edges together.",
    hugeYauRest: "Put the last edges in their places.",
  },
  cases: {
    "fastYellowCross/line": "Line",
    "fastYellowCross/angle": "L shape",
    "fastYellowCross/dot": "Only the centre",
    "yellowFace/sune": "Sune",
    "yellowFace/antisune": "Antisune",
    "yellowFace/headlights": "Headlights",
    "yellowFace/tShape": "T",
    "yellowFace/bowTie": "Bow tie",
    "yellowFace/twoSides": "Two sides",
    "yellowFace/oneSide": "One side",
    "lastCorners/same": "Two of the same colour",
    "lastCorners/diagonal": "No matching side",
    "lastEdges/frontToRight": "Front goes right",
    "lastEdges/frontToLeft": "Front goes left",
    "lastEdges/opposite": "Opposite sides",
    "lastEdges/neighbours": "Neighbours",
    "lastPieces/jRight": "J, right hand (Jb)",
    "lastPieces/jLeft": "J, left hand (Ja)",
    "lastPieces/f": "F",
    "lastPieces/aBack": "A, matching corners at the back (Aa)",
    "lastPieces/aRight": "A, matching corners on the right (Ab)",
    "lastPieces/e": "E",
    "lastPieces/rRight": "R, right hand (Rb)",
    "lastPieces/rLeft": "R, left hand (Ra)",
    "lastPieces/v": "V",
    "lastPieces/y": "Y",
    "lastPieces/gFront": "G, pair in front (Ga)",
    "lastPieces/gRightBack": "G, pair on the right, at the back (Gb)",
    "lastPieces/nRight": "N, right hand (Na)",
    "lastPieces/gBack": "G, pair at the back (Gc)",
    "lastPieces/gRightFront": "G, pair on the right, in front (Gd)",
    "lastPieces/nLeft": "N, left hand (Nb)",
    ...Object.fromEntries(
      Object.entries(topCases).map(([name, { title }]) => [
        `wholeTop/${name}`,
        title,
      ])
    ),
    ...Object.fromEntries(
      Object.entries(cornerCases).map(([name, { title }]) => [
        `topCorners/${name}`,
        title,
      ])
    ),
    ...Object.fromEntries(
      Object.entries(winterCases).map(([name, { title }]) => [
        `winterTop/${name}`,
        title,
      ])
    ),
    "miniTop/sune": "Sune",
    "miniTop/antisune": "Antisune",
    "miniTop/headlights": "Headlights",
    "miniTop/tShape": "T",
    "miniTop/bowTie": "Bow tie",
    "miniTop/twoSides": "Two sides with lights",
    "miniTop/oneSide": "Lights, but no yellow on top",
    "miniEnds/onePair": "One layer done, one pair",
    "miniEnds/noPair": "One layer done, no pair",
    "miniEnds/twoPairs": "A pair in both layers",
    "miniEnds/pairAbove": "A pair in only one layer",
    "miniEnds/noPairs": "No pair in both layers",
    "bigEdges/pair": "Both halves are up",
    "bigEdges/over": "One half is up, one is down",
    "yauRest/flip": "One edge is flipped",
    "yauRest/swap": "Two edges are swapped",
    "yauRest/both": "One is flipped, then two are swapped",
    "hugeSides/corner": "One corner piece",
    "hugeSides/side": "One side piece",
    "hugeLast/exchange": "Exchange two outer parts",
    "hugeLast/over": "Turn an edge over, then exchange",
    "hugeLast/flip": "Outer parts upside down",
    "hugeYauSides/back": "Wrong piece in front on the right",
    "hugeYauSides/front": "Wrong piece at the back on the left",
    "hugeYauRest/frontToRight": "Front goes right",
    "hugeYauRest/frontToLeft": "Front goes left",
    "hugeYauRest/opposite": "Opposite sides",
    "hugeYauRest/neighbours": "Neighbours",
  },
};

export const review = {
  title: "Daily review",
  toDo: (count) =>
    `${count} ${count === 1 ? "case" : "cases"} to repeat, so that you do not forget ${count === 1 ? "it" : "them"}. About ${Math.ceil(count / 2)} min.`,
  start: "Start the review",
  left: (count) => `${count} to go`,
  done: "All done for today!",
  next: (days, count) =>
    `${count} ${count === 1 ? "case comes" : "cases come"} back ${days === 1 ? "tomorrow" : `in ${days} days`}.`,
  enough:
    "What you solve without help comes back later and later. A few minutes a day are enough.",
  close: "Finish",
};

export const own = {
  pyramid: ownPyramid,
  allSides: "All sides",
  sides: {
    F: "Front",
    R: "Right",
    B: "Back",
    L: "Left",
    U: "Top",
    D: "Bottom",
  },
  sideTitle: (number, side) => `Side ${number} of 6: ${side}`,
  howToHold: {
    normal: {
      F: "Hold the green centre towards you, with yellow on top.",
      R: "Turn the whole cube to the left. The orange centre faces you, and yellow stays on top.",
      B: "Turn it to the left again. The blue centre faces you, and yellow stays on top.",
      L: "Turn it to the left again. The red centre faces you, and yellow stays on top.",
      U: "Go back to the green centre, then tip the top towards you. The yellow centre faces you, and blue is on top.",
      D: "Go back to the green centre, then tip the bottom towards you. The white centre faces you, and green is on top.",
    },
    mini: {
      F: "Choose any side as the front. Remember it, and remember what is on top.",
      R: "Turn the whole cube to the left, so that its right side faces you. The top stays on top.",
      B: "Turn it to the left again. The top stays on top.",
      L: "Turn it to the left again. The top stays on top.",
      U: "Go back to the front. Then tip the top towards you.",
      D: "Go back to the front. Then tip the bottom towards you.",
    },
  },
  colours: {
    U: "Yellow",
    D: "White",
    F: "Green",
    B: "Blue",
    R: "Orange",
    L: "Red",
  },
  // On the coloured edge above a side.
  onTop: {
    D: "White on top",
    U: "Yellow on top",
    B: "Blue on top",
    F: "Green on top",
  },
  turnSide: "Turn this side",
  comma: ", ",
  compare: {
    title: "Is this your cube?",
    text: "Hold your cube like each picture. Is something different? Tap that side to correct it.",
    button: "Compare",
  },
  turned: {
    title: "Some sides were held another way",
    normal: (list) =>
      `The app has turned the sides with these centres: ${list}.`,
    mini: (list) => `The app has turned these sides: ${list}.`,
  },
  moved: {
    title: "The app has put the sides in order",
    text: "Some of them were in another place. The first one is still the front.",
  },
  swap: {
    button: "Swap sides",
    title: "Swap two sides",
    first:
      "Tap the first of the two sides in the pictures. It gets the number 1.",
    second: "Now tap the side that changes places with side 1.",
    done: "Sides 1 and 2 have changed places. If one of them is turned now, tap it and choose “Turn this side”.",
    cancel: "Cancel",
  },
  noColour: "no colour yet",
  sticker: (number, colour) => `Sticker ${number}: ${colour}`,
  chooseColour: "Colours",
  colourLeft: (colour, count) => `${colour}, ${count} left`,
  clear: "Clear",
  confirmClear: "Remove all the colours of this cube?",
  nextSide: "Next side",
  solve: "Solve it",
  solving: "Thinking…",
  problems: {
    title: "Something does not fit yet",
    empty: "Some stickers have no colour yet.",
    tooMany: (colour, count, needed) =>
      `${colour} is there ${count} times, but it must be ${needed} times. Compare each side with your cube again.`,
    noSuchPiece:
      'The marked stickers have colours that are never together on one piece. Compare them with your cube again. If a whole side is turned, tap "Turn this side".',
    twice:
      'Two of the marked pieces have the same colours, but there is only one of each piece. Compare them with your cube again. If a whole side is turned, tap "Turn this side".',
    twistedCorner:
      "All the pieces are there, but one corner is twisted, and no turn can do that. Compare the corners with your cube again. If they are right, somebody has twisted a corner by hand. Twist any corner, and correct its colours here. If it still does not fit, twist it once more.",
    flippedEdge:
      "All the pieces are there, but one edge is the wrong way round, and no turn can do that. Compare the edges with your cube again. If they are right, somebody has taken the cube apart. Take out any edge, turn it round, and correct its colours here.",
    swappedPieces:
      "All the pieces are there, but two of them have changed places, and no turn can do that. Compare each side with your cube again. If all is right, somebody has taken the cube apart. Take out any two edges, swap them, and correct their colours here.",
    failed: "That did not work. Please try again.",
  },
  finished: "This cube is solved. To solve another one, change the colours.",
  holdColours: {
    U: "yellow",
    D: "white",
    F: "green",
    B: "blue",
    R: "orange",
    L: "red",
  },
  // From time to time, somebody with a real cube compares it with the one on the screen.
  check: {
    title: "Does yours look like this?",
    hold: (front, top) =>
      `Hold your cube with ${front} in front and ${top} on top.`,
    holdMiniAtStart:
      "Hold your cube with the side that you chose in front, as at the start.",
    holdMini: "Hold your cube the same way as this one.",
    look: "Compare all the sides that you see. The button beside the cube shows the others.",
    broken:
      "It looks scrambled now. That is normal here, and it comes back at the end. But yours must look the same.",
    same: "Yes, go on",
    different: "It looks different",
    endTitle: "Is yours solved too?",
    solved: "Yes, solved!",
    helpTitle: "No problem, that happens to everybody",
    help: "Look at it again like this. Is it the same now? If you stopped in the middle, look at the last moves again.",
    seeAgain: "See the moves again",
    stillDifferent: "Still different",
    nowSame: "Now it is the same",
    typeTitle: "Let us find out what happened",
    sides: {
      F: "Hold it like before. Which colours do you see in front? Tap them in.",
      R: "That is not enough yet. Turn the whole cube to the left, and tap in the side that comes to the front.",
      B: "One more side. Turn the whole cube to the left again.",
      L: "The last side. Turn the whole cube to the left again.",
    },
    back: "Back",
    findIt: "Find it",
    foundTitle: "Found it!",
    found: "This is how your cube must look now. Is it the same?",
    slips: {
      same: () => "Your cube is right: it has the same colours as this one.",
      stopped: (moves) => `These moves are still missing: \`${moves}\`.`,
      leftOut: (moves) => `It seems that \`${moves}\` was left out.`,
      instead: (moves, needed) =>
        `It seems that you made \`${moves}\` instead of \`${needed}\`.`,
      extra: (moves) => `It seems that \`${moves}\` was made once too often.`,
    },
    mine: "Yes, help me go on",
    notMine: "No",
    lostTitle: "Then we start from your cube",
    lost: "It is not a single wrong move. That does not matter: type in all the colours again, and the app finds the way from there.",
    lostWithoutCentres:
      "That does not matter. Show all the sides to the camera again, or type them in, and the app finds the way from there.",
    tryAgain: "Try again",
    typeAll: "Type in the colours",
  },
  // The colours of a real cube, from the camera.
  camera: {
    open: "Camera",
    // On the screen, the button to take a picture is on the right or on the left.
    otherHand: "Button for the other hand",
    close: "Close the camera",
    waiting: "Asking for the camera…",
    refused:
      "The app is not allowed to use the camera. Allow it in the settings of your browser, or type in the colours.",
    failed:
      "The camera did not start. Close it and try again, or type in the colours.",
    fit: "Let the side fill the square, and keep the phone away enough that its shadow does not fall on the cube. The dots show which colours the app sees.",
    zoom: "Zoom",
    edges:
      "The colours around the square are the centres next to this side. Turn your cube until they are in the same places.",
    private: "The pictures stay on your device.",
    shiny:
      "Does a dot show the wrong colour? Light may shine on that sticker, so tilt the cube a little. You can also correct it at the end.",
    previous: "Previous side",
    take: "Take this side",
    takeAnyway: "Take it anyway",
    doneTitle: "All six sides are in",
    done: "In the light of a lamp, red, orange and yellow look alike, so look closely.",
    sameSide: "This is still the side from before.",
    shownSide:
      "It looks as if you have already shown this side. Show one that is still missing.",
    anyOrder:
      "Not sure which side is next? Show any side that is still missing, and the app finds its place.",
    otherSide: (colour) =>
      `The centre does not look ${colour}. Is this the right side?`,
  },
  changeColours: "Change colours",
};

const namePuzzle = (size) =>
  size === "pyraminx" ? "Pyraminx" : `${size}x${size}`;

export const timer = {
  title: "Solve timer",
  titleOf: (size) => `${namePuzzle(size)} timer`,
  intro:
    "Scramble your own cube or pyramid, solve it, and see how fast you are. It keeps your best time and averages.",
  start: "Start the timer",
  summary: (count, best) =>
    `${count} ${count === 1 ? "solve" : "solves"} · Best: ${best}`,

  howToHold:
    "Hold your cube with white on top and green in front. Then do these moves, and compare it with the picture.",
  scramble: "Your scramble",
  mixing: "Scrambling…",
  picture:
    "The scrambled cube, folded open with white on top and green in front",
  newScramble: "New scramble",

  hints: {
    idle: "Hold here, then let go to start.",
    inspect: "Touch here to start the inspection.",
    inspecting:
      "Look at it from all sides. Then hold here, and let go to start.",
    keyboard: "The space bar works too.",
    holding: "Keep holding…",
    ready: "Let go to start!",
    running: "Touch anywhere to stop",
    stopped: "Stopped",
  },
  newBest: "New personal best (PB)!",

  solves: (count) => `${count} ${count === 1 ? "solve" : "solves"}`,
  last: "Last",
  best: "Best",
  time: "Time",
  averageOf: (count) => `Average of ${count} (Ao${count})`,

  lastSolve: "Last solve",
  plusTwo: "+2",
  notSolved: "DNF",
  delete: "Delete",

  // The page with all the times of one cube.
  times: {
    title: "All your times",
    titleOf: (size) => `Your ${namePuzzle(size)} times`,
    open: (count) =>
      count === 1 ? "See your solve" : `See all ${count} solves`,
    empty:
      "No times yet. Solve a scramble with the timer, and your time is kept here.",
    noDate: "Without a date",
    more: "Show older times",

    solve: "One solve",
    close: "Close",
    best: "Your personal best (PB)",
    typed: "typed in",
    correct: "Correct this solve",
    penalties:
      "+2: two seconds are added, because one turn was missing at the end or the inspection took too long. DNF means “did not finish”: you stopped before it was solved.",
    mix: "The scramble",
    noMix: "The scramble of this solve was not kept.",
    show: "Show me how to solve it",
    replay:
      "To follow with your own cube, scramble it the same way first, with white on top and green in front.",

    series: {
      choice: "Which times",
      now: "This session",
      all: "All times",
      start: "Start a new session",
      help: "Your results start again from zero. The older times stay under “All times”.",
      started: "A new session has begun",
      empty: "No times in this session yet.",
    },

    deleted: "Deleted",
    undo: "Undo",
    undoDelete: "Bring it back",
  },

  // What to learn next, when there are enough solves.
  // How to begin, one thing at a time.
  hint: {
    open: "Hint",
    title: "Hint for the start",
    next: "Next hint",
    whole: "Show me the whole solution",
    pyramid: {
      count: (count) =>
        `Begin with the easy pieces: the tips, and the centres just below them. ${count} ${count === 1 ? "turn is" : "turns are"} enough to put them right. Do you see how?`,
      done: "The tips are already right, and the yellow of the centres is below. So go on with the edges.",
      tips: (moves) =>
        `First the tips. Turn each one until it matches the centre below it: \`${moves}\`.`,
      centres: (moves) =>
        `Now the centres at the bottom. Turn their corners until their yellow is below: \`${moves}\`. Then go on with the edges.`,
    },
    cross: {
      count: (count) =>
        `The white cross can be made in ${count} ${count === 1 ? "move" : "moves"}. Do you see how?`,
      done: "The white cross is already there!",
    },
    layer: {
      count: (count) =>
        `The white side can be finished in ${count} ${count === 1 ? "move" : "moves"}, with the right colours around it. Do you see how?`,
      done: "The white side is already finished!",
    },
    big: (size) =>
      `On a ${size}x${size}, begin with the white centre: bring its ${(size - 2) ** 2} white pieces together on one side.`,
  },

  // What is different for the pyramid.
  pyramid: {
    howToHold:
      "Hold your pyramid with yellow at the bottom and green in front. Do these moves, and compare it with the picture. A small letter only turns the tip.",
    picture:
      "The scrambled pyramid, folded open with green in front and yellow at the bottom",
    replay:
      "To follow with your own pyramid, scramble it the same way first, with yellow at the bottom and green in front.",
    useScramble:
      "Type or paste the scramble for a Pyraminx. Hold it with yellow at the bottom and green in front.",
    wrongMove: (part) =>
      `“${part}” is no move of the pyramid. Use the letters U, L, R and B, or small ones for the tips, with ' behind them to turn back.`,
  },

  // Before the solve, as at a competition.
  inspection: {
    title: "Inspection",
    details: "15 seconds to look before you start, like at a competition",
    leave: "Cancel the inspection",
  },

  // What is not needed for every solve.
  extras: {
    open: "More",
    title: "More for the timer",
    mix: {
      title: "Use another scramble",
      details: "Such as the scramble of a friend, or one from a competition",
      help: (size) =>
        `Type or paste the scramble for a ${size}x${size}. Hold the cube with white on top and green in front.`,
      label: "The scramble",
      wrong: (part, isBig) =>
        `“${part}” is no move of this cube. Use the letters U, D, L, R, F and B${isBig ? ", also with w for two layers" : ""}, with ' or 2 behind them.`,
      use: "Use this scramble",
    },
    time: {
      title: "Type in a time",
      details: "From another timer or a watch",
      help: "The time of your last solve, from another timer or a watch.",
      minutes: "Minutes",
      seconds: "Seconds",
      result: (time) => `Your time: ${time}`,
      wrong: "This is no time. Such as 1 minute and 5.30 seconds.",
      thisMix: "I used the scramble on this screen",
      add: "Add this time",
    },
    bring: {
      title: "Bring your solves from another timer",
      details: "From a backup of the app Twisty Timer",
      help: "In Twisty Timer, open the menu and choose “Export/Import”, then “Export”, then “For backup”. This makes a file with a name that starts with “Backup”. Choose that file here.",
      choose: "Choose the file",
      stays:
        "The file stays on your device. The solves you have here stay too.",
      wrong:
        "There are no solves in this file that the app can read. Choose the one that Twisty Timer made “For backup”.",
      added: (count) =>
        count === 0
          ? "There was nothing new in this file."
          : count === 1
            ? "1 solve was added, at its date."
            : `${count} solves were added, each at its date.`,
      ofCube: (size, count) => `${namePuzzle(size)}: ${count}`,
      known: (count) => `Already here: ${count}`,
      tooOld: (count) =>
        `Left out: ${count} of the oldest ones. The timer keeps the last 5000 solves of each puzzle.`,
      other: (count) =>
        `Left out: ${count} of other puzzles, or of another category such as one-handed. This timer is for the 2x2 to the 5x5 and the Pyraminx.`,
      see: "See your times",
    },
    challenge: {
      title: "Challenge a friend",
      details:
        "Send a link with the scramble and the time of your last solve. Who is faster?",
      nothingYet: "Solve a scramble first. Then you can send it to a friend.",
    },
  },

  progress: {
    // since: the 30 days before, or the first solves.
    month: {
      faster: (time) => `You are ${time} faster than last month.`,
      slower: (time) =>
        `Last month you were ${time} faster. That is normal while you learn something new.`,
      same: () => "You are as fast as last month.",
    },
    start: {
      faster: (time) => `You are ${time} faster than at the beginning.`,
      slower: (time) =>
        `At the beginning you were ${time} faster. That is normal while you learn something new.`,
      same: () => "You are as fast as at the beginning.",
    },
    chart: (count) =>
      `Chart of your times: ${count} solves, from the first to the last`,
    solve: "One solve",
    record: "Personal best (PB)",
  },

  seconds: (number) => `${number} s`,

  challenge: {
    message: (size, time) =>
      `I solved this ${namePuzzle(size)} scramble in ${time}. Can you beat it?`,
    copied: "The link is copied. Now send it to your friend.",
    open: (time) =>
      `A friend solved this scramble in ${time}. Can you beat it?`,
    faster: (time) => `You were ${time} faster than your friend!`,
    slower: (time) => `Your friend was ${time} faster.`,
    same: (time) => `You both needed ${time}!`,
    notSolved: (time) => `Your friend solved it in ${time}.`,
    useMix: "Use the scramble of your friend",
    sendBack: "Send your time back",
    learn: "New here? Learn how to solve it",
    close: "Close the challenge",
  },

  advice: {
    title: "What makes you faster now",
    average: (time) => `Your last five solves: ${time} on average.`,
    knowTheMoves:
      "Most of your time goes into thinking what comes next. It gets better with every solve, and even more when you know the stages by heart.",
    fewerMoves:
      "Now the number of moves counts. Putting the corners and the edges in together saves the most, and then the last layer.",
    moreAlgorithms:
      "You are fast. Every case that you solve with one algorithm instead of two saves a second or more.",
    lookAhead:
      "You know the moves. Now look for the next edge while your hands still turn. And before you start, plan the tips, the centres and the first edge.",
    bothLayers:
      "Now each stage should be one algorithm. Turning the whole top yellow at once, and then finishing both layers together, saves the most.",
    bigStages:
      "Most of the time goes into the centres and the edges, not into the 3x3 at the end. Look for the next pieces while your hands still turn.",
    whiteEdgesFirst:
      "Now fewer turns count. Joining three white edges before the other centres saves about 100 of them.",
    next: (title) => `Next: ${title}`,
    allDone:
      "You did all the lessons for this. Train the cases that are still slow.",
    train: "Train the cases",
  },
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

const sideNames = {
  U: "on top",
  D: "at the bottom",
  L: "on the left",
  R: "on the right",
  F: "in front",
  B: "at the back",
};

const placeNames = {
  frontLeft: "in front on the left",
  backRight: "at the back on the right",
  backLeft: "at the back on the left",
};

const getSideColour = (piece) => colours[piece.replace("D", "")];

// Why the solver makes each part of a solution.
const bigExplanations = makeBigExplanations(
  nameColours,
  (letter) => colours[letter]
);

export const questions = {
  ...makeQuestions(nameColours),
  ...makeBlindQuestions(nameColours),
  ...pyramidQuestions,
};

export const explanations = {
  slip: () => "These are the moves that you made.",
  goBack: () =>
    "These moves lead back to where everything was right. Then the solution goes on.",

  whiteBelow: () => "Hold the cube with white below and yellow on top.",

  lift: ({ piece }) =>
    `The ${nameColours(piece)} edge is in the middle layer. Make room on top if you need to, then lift it next to the yellow centre.`,
  liftTwice: ({ piece }) =>
    `The ${nameColours(piece)} edge is at the bottom. Make room on top if you need to, then turn its face twice.`,
  flip: ({ piece }) =>
    `The white sticker of the ${nameColours(piece)} edge faces the side. Move the edge to the middle layer first, then lift it.`,
  lower: ({ piece }) =>
    `Bring the ${nameColours(piece)} edge above the ${getSideColour(piece)} centre. Then turn that face twice to send it down.`,

  // The hints of the timer for the start.
  hintEdges: ({ pieces }) => {
    if (pieces.length === 0) return "Only the white side has to be turned.";
    const names = pieces.map(nameColours).join("; ");
    return pieces.length === 1
      ? `Begin with this edge: ${names}.`
      : `Begin with these edges together: ${names}.`;
  },
  hintCross: ({ moves, colour }) =>
    `Turn the whole cube over: white at the bottom, ${colours[colour]} in front. Then do \`${moves}\`.`,
  hintSide: ({ letter }) => `The white side will then be ${sideNames[letter]}.`,
  hintLayer: ({ moves }) =>
    `Hold the cube like for the scramble, and do \`${moves}\`. Then turn the whole cube, so that white is at the bottom.`,

  crossEdge: ({ pieces }) =>
    pieces.length === 1
      ? `Put the ${nameColours(pieces[0])} edge at the bottom, with white facing down. It only has to be right next to the other white edges, as the bottom can still turn.`
      : `This puts ${pieces.length} edges at the bottom together: ${pieces.map(nameColours).join(", ")}.`,
  turnBottom: () =>
    "The white edges are right next to each other. Turn the bottom until they match their centres.",

  aboveCorner: ({ piece }) =>
    `Bring the ${nameColours(piece)} corner above its final place, in front on the right.`,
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
    "The colour on top of the edge matches the centre on the right: `U R U' R' U' F' U F`.",
  edgeLeft: () =>
    "The colour on top of the edge matches the centre on the left: `U' L' U L U F U' F'`.",
  takeOutEdge: ({ piece }) =>
    `Every edge left on top has yellow. The ${nameColours(piece)} edge is stuck in the middle layer, so put another edge in that slot, and the stuck one comes out.`,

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
    "Hold a corner that is in its final place in front on the right. Then `U R U' L' U R' U' L` moves the other three.",
  noCornerPlaced: () =>
    "No corner is in its final place yet. Do `U R U' L' U R' U' L` in any position, and then one will be.",

  twist: ({ count }) =>
    count === 2
      ? "Turn only the top to bring a twisted corner to the front on the right. Its yellow sticker faces right: do `R' D' R D` twice. The rest will look broken until the last corner. That is normal."
      : "Turn only the top to bring a twisted corner to the front on the right. Its yellow sticker faces you: do `R' D' R D` four times. The rest will look broken until the last corner. That is normal.",
  twistSameWay: ({ moves }) =>
    `Turn only the top to bring the next twisted corner to the same spot. Then repeat the same moves, \`${moves}\`, until its yellow sticker is on top.`,
  finishTwist: ({ moves }) =>
    `You are in the middle of twisting a corner. The rest of the cube looks broken, but it comes back. Finish \`${moves}\` until the corner is on top again.`,
  lastTurn: () => "Every corner is right. Turn the top until it matches.",

  bringPair: ({ piece }) =>
    `Hold the final place of the ${nameColours(piece)} pair in front on the right, and turn the top to bring the pieces to the right position.`,
  preparePair: ({ piece }) =>
    `Hold the final place of the ${nameColours(piece)} pair in front on the right. Then move the corner and the edge until they are easy to put in.`,
  joinedFront: () =>
    "The pair is joined, in front on top. `R U' R'` puts it in.",
  joinedRight: () =>
    "The pair is joined, on the right on top. `F' U F` puts it in.",
  apartBack: () =>
    "White faces right and the edge is at the back. `R U R'` joins them and puts them in.",
  apartLeft: () =>
    "White faces you and the edge is on the left. `F' U' F` joins them and puts them in.",
  insertPair: () => "Three moves join the pair and put it in.",
  prepareThere: ({ piece, place }) =>
    `The place of the ${nameColours(piece)} pair is ${placeNames[place]}. Move the corner and the edge until they are easy to put in, without turning the whole cube.`,
  insertThere: ({ piece, place }) =>
    `Three moves put the ${nameColours(piece)} pair in, ${placeNames[place]}.`,
  takeOutPair: () =>
    "A corner or an edge is stuck in the wrong place. Take it out first.",

  fastLine: () =>
    "The yellow edges make a line. Hold it from left to right, then do `F R U R' U' F'`.",
  fastAngle: () =>
    "The yellow edges make an L. Hold it in front and on the right, then do `f R U R' U' f'`.",
  fastDot: () =>
    "No edge is yellow on top. Do `F R U R' U' F'` and then `f R U R' U' f'`.",

  sune: () =>
    "One corner is yellow on top: hold it in front on the left. Yellow faces you on the right, so do `R U R' U R U2 R'`.",
  antisune: () =>
    "One corner is yellow on top: hold it at the back on the right. Then do `R U2 R' U' R U' R'`.",
  headlights: () =>
    "Two yellow stickers face the same side: hold them in front. Then do `R2 D R' U2 R D' R' U2 R'`.",
  tShape: () =>
    "The two yellow corners are on the right, and the others face front and back. Do `r U R' U' r' F R F'`.",
  bowTie: () =>
    "The two yellow corners are diagonal. Hold the cube so that yellow faces you in front on the right, then do `F' r U R' U' r' F R`.",
  twoSides: () =>
    "No corner is yellow on top, and yellow faces left twice and right twice. Do `R U R' U R U' R' U R U2 R'`.",
  oneSide: () =>
    "No corner is yellow on top, and one side has two yellow stickers: hold it on the left. Do `R U2 R2 U' R2 U' R2 U2 R`.",

  matchCorners: () => "Turn the top until the corners match their centres.",
  sameCorners: () =>
    "One side has two corners of the same colour: hold it on the left. Then do `R U R' U' R' F R2 U' R' U' R U R' F'`.",
  diagonalCorners: () =>
    "No side has two corners of the same colour. Do `F R U' R' U' R U R' F' R U R' U' R' F R F'` from any side.",

  frontToRight: () =>
    "Hold the finished side at the back. The edge in front belongs on the right: `M2 U M U2 M' U M2`.",
  frontToLeft: () =>
    "Hold the finished side at the back. The edge in front belongs on the left: `M2 U' M U2 M' U' M2`.",
  oppositeEdges: () =>
    "Every edge belongs on the opposite side: `M2 U M2 U2 M2 U M2`.",
  neighbourEdges: () =>
    "Every edge changes places with a neighbour. Hold the cube so that the edge in front belongs on the left: `M' U M2 U M2 U M' U2 M2 U'`.",

  jRight: () =>
    "One side is finished: hold it on the left. The two matching stickers in front are on the right, so do `R U R' F' R U R' U' R' F R2 U' R'`.",
  jLeft: () =>
    "One side is finished: hold it on the right. The two matching stickers in front are on the left, so do `L' U' L F L' U' L U L F' L2 U L`.",
  f: () =>
    "One side is finished, and nothing matches on the others. Hold it on the left and do `R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`.",
  aBack: () =>
    "One corner has a matching pair on both sides: hold it in front on the left. The side with two matching corners is at the back, so do `R' F R' B2 R F' R' B2 R2`.",
  aRight: () =>
    "One corner has a matching pair on both sides: hold it in front on the left. The side with two matching corners is on the right, so do `R2 B2 R F R' B2 R F' R`.",
  e: () =>
    "Nothing matches on any side. Turn the top until the corner in front on the right has the colour of the edge in front, then do `R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`.",
  rRight: () =>
    "One side has two matching corners: hold it in front. The only pair touches it on the left, so do `R' U2 R U2 R' F R U R' U' R' F' R2`.",
  rLeft: () =>
    "One side has two matching corners: hold it in front. The only pair touches it on the right, so do `L U2 L' U2 L F' L' U' L U L F L2`.",
  v: () =>
    "One corner has a matching pair on both sides, but no side has two matching corners. Hold the good corner in front on the left and do `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
  y: () =>
    "No side has two matching corners, and there are two pairs at different corners. Hold one pair in front on the left and the other on the right side, at the back. Then do `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
  gFront: () =>
    "One side has two matching corners: hold it on the left. The only pair is in front, so do `R2 U R' U R' U' R U' R2 U' D R' U R D'`.",
  gRightBack: () =>
    "One side has two matching corners: hold it on the left. The only pair is on the right side, at the back, so do `R' U' R U D' R2 U R' U R U' R U' R2 D`.",
  nRight: () =>
    "Every side has a pair, always on the right. Do `R U R' U`, then the J with the right hand, then `U2 R U' R'`.",
  gBack: () =>
    "One side has two matching corners: hold it on the left. The only pair is at the back, so do `R2 U' R U' R U R' U R2 U D' R U' R' D`.",
  gRightFront: () =>
    "One side has two matching corners: hold it on the left. The only pair is on the right side, in front, so do `R U R' U' D R2 U' R U' R' U R' U R2 D'`.",
  nLeft: () =>
    "Every side has a pair, always on the left. Do `L' U' L U'`, then the J with the left hand, then `U2 L' U L`.",

  ...topExplanations,
  ...cornerExplanations,
  ...winterExplanations,
  ...makeMiniExplanations(nameColours),
  ...pyramidExplanations,
  ...bigExplanations,
  ...makeYauExplanations(nameColours, bigExplanations.bigCentre),
  ...makeHugeExplanations(nameColours),
  ...makeHugeYauExplanations(nameColours),
  ...blindExplanations,
};

export const lessons = {
  meet: {
    title: "Meet the cube",
    steps: {
      faces: {
        title: "Six faces, six colours",
        text: [
          "This cube is solved: each face has a single colour. That is the goal, and you will get there step by step.",
          "The cube turns, so that you see all six faces: white, yellow, green, blue, orange and red. You can also drag it yourself.",
          "In these lessons white is always below and yellow on top.",
        ],
      },
      turns: {
        title: "Scrambled, and solved again",
        text: [
          "Every face can turn. After a few moves the colours are mixed up. Cubers say: the cube is scrambled.",
          "Do not try to remember the moves to go back. You will learn to solve any cube in small steps, always in the same order.",
        ],
        notes: [
          "Three moves, and the cube is scrambled.",
          "The same moves back, and the cube is solved.",
        ],
      },
      pieces: {
        title: "Three kinds of pieces",
        text: [
          "The cube is made of small pieces. The coloured squares on them are called stickers.",
          "Count the stickers of a piece, and you know its name. A centre has 1, an edge has 2, and a corner has 3.",
          "You will read these words in every lesson. The next steps show them one by one.",
        ],
      },
      centres: {
        title: "Centres never move",
        text: [
          "Now only the centres have a colour, and all the other pieces are grey. Watch them while the faces turn: a centre only spins, and never goes to another place.",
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
          "An edge sits between two centres, and it has two stickers. There are 12 edges.",
          "Each edge has one final place: where it is when the cube is solved. That is between the two centres of its colours. The white and green edge belongs between the white centre and the green centre.",
        ],
      },
      flipped: {
        title: "Right place, wrong way round",
        text: [
          "This is the green and orange edge. It is between the green and the orange centre, so it is in its final place. But its green is on the orange side, and its orange on the green side.",
          "This is a flipped edge. It is not solved yet. It has to leave and come back the other way round.",
        ],
        notes: [
          "The edge leaves its place.",
          "It moves to the other side.",
          "It comes back, and now both colours match their centres. Solved!",
        ],
      },
      corners: {
        title: "Corners have three colours",
        text: [
          "A corner is at the tip of the cube, and it has three stickers. There are 8 corners.",
          "Each corner has one final place too: where the three faces of its colours meet. It can also be there the wrong way round. Then it is twisted.",
          "A corner only changes places with corners, and an edge only with edges.",
        ],
      },
      slices: {
        title: "Three layers",
        text: [
          "Think of a cake with three layers: one at the bottom, one in the middle and one on top.",
          "We solve the cube like you build that cake: first the bottom layer, then the middle, and the top at the end.",
        ],
        notes: [
          "This is the bottom layer. It has the white centre, four edges and four corners.",
          "It turns back into its place.",
          "This is the top layer, with the yellow centre.",
          "What stood still in between is the middle layer. It has no corners, only edges and centres.",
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
      quiz,
    },
  },
  moves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "One letter for each face",
        text: [
          "Imagine a clock on each face. A letter means: turn that face a quarter turn, so that 12 goes to 3.",
          "Always look straight at the face to read its clock. Here the cube turns to help you.",
        ],
        notes: [
          "`R` is the right face. Look from the right: 12 goes to 3.",
          "`L` is the left face. Look from the left: 12 goes to 3 again.",
          "`U` is the top face (up). Look from above: 12 is at the back.",
          "`D` is the bottom face (down). Look from below: 12 is at the front.",
          "`F` is the front face, the one that looks at you.",
          "`B` is the back face. Look from behind: 12 is at the top again.",
        ],
      },
      quiz,
      sides: {
        title: "Right and left",
        text: [
          "From the front, `R` goes up and `L` goes down. They seem to be opposite, and many beginners get lost there.",
          "The clock helps: look at each face from its own side, and 12 always goes to 3.",
        ],
        notes: [
          "`R`, seen from the right: 12 goes to 3.",
          "`L`, seen from the left: 12 goes to 3 too.",
          "`R` again, now from the front. Its 3 is at the back, so the side near you goes up.",
          "`L` again, now from the front. Its 3 is at the front, so the side near you goes down.",
        ],
      },
      first: {
        title: "Your first turn",
        text: [
          "This cube is one move away from solved. You see the letter of that move below.",
          "Swipe on the cube, or drag with the mouse, as if you push that layer. Or use the button with that letter.",
          "Did you turn something else? Go back one move with the arrow, and try again.",
        ],
      },
      amounts: {
        title: "The other way, and twice",
        text: [
          "A `'` after the letter means the other way: 12 goes to 9.",
          "A `2` means a half turn: 12 goes to 6. Both directions end the same.",
        ],
        notes: [
          "`R`: 12 goes to 3.",
          "`R'`: 12 goes to 9. It undoes `R`.",
          "`R2`: 12 goes to 6.",
          "`U`: 12 is at the back, and goes to 3.",
          "`U'`: 12 goes to 9.",
          "`U2`: 12 goes to 6.",
        ],
      },
      clock: quiz,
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
          "Make the moves below, from left to right, and the cube is solved. Read one move, make it, and only then read the next one.",
          "Not sure which way? Imagine the clock on that face.",
          "For a `2`, turn twice. Made a mistake? Go back one move. On a keyboard the letters work too, with Shift for `'`.",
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
          "You are looking from below now, because white is at the bottom. We start with the four white edges. They make a white cross around the white centre.",
          "Look at the sides too: each edge must match the centre next to it. The dark pieces do not matter yet.",
        ],
      },
      daisy: {
        title: "The trick: start on top",
        text: [
          "It is hard to work at the bottom, where you cannot see much. So we first put the four white edges on top, around the yellow centre.",
          "They only wait there, and go down to their final places later. So it does not matter yet which white edge is where.",
        ],
      },
      lift: {
        title: "Lift an edge to the top",
        text: [
          "Look for a white edge in the middle layer. Turn the face next to it so that it goes up, with white on top.",
          "Did it go down instead? Then turn that face the other way.",
        ],
        notes: [
          "The white sticker is in front, on the right. `R` lifts it to the top.",
        ],
      },
      room: {
        title: "Make room first",
        text: [
          "We want to lift the white edge in front. But right above it, there is already another white edge on top. If you lift the first one now, the other one goes away.",
          "So turn the top first, until there is an empty spot above the edge. Then lift it.",
        ],
        notes: [
          "The white edge is in front, on the right. `U` turns the top, and now there is an empty spot above it.",
          "`R` lifts the edge into that spot.",
        ],
      },
      twice: {
        title: "An edge at the bottom",
        text: [
          "This white edge is in the bottom layer, in front. You only see its green side, because white faces down.",
          "Turn its face twice, and it goes all the way up. Is there already a white edge above it? Then make room first.",
        ],
        notes: ["`F2` brings the edge from the bottom to the top."],
      },
      flip: {
        title: "Fix a flipped edge",
        text: [
          "This edge is in the top layer, but its white sticker faces the side. So it is flipped. It can happen in the bottom layer too.",
          "Turn that face once to bring the edge to the middle layer. Then lift it as before.",
        ],
        notes: [
          "`F` moves the edge to the middle layer.",
          "`R` lifts it, and now white is on top.",
        ],
      },
      lower: {
        title: "From the top to the final place",
        text: [
          "All four white edges are on top. Look at the side colour of one of them. Turn the top until that colour is above its own centre.",
          "Then turn that face twice, and the edge goes down to its final place, next to the white centre. Do the same for all four.",
        ],
        notes: [
          "Turn the top until orange is above orange. Then `R2` sends it down.",
          "Bring green above green, then `F2`.",
          "Bring red above red, then `L2`.",
          "Blue is at the back. Turn the whole cube with `y` to see it. It is already above its centre, so `R2` sends it down. That makes the cross!",
        ],
      },
      quiz,
      practice: {
        title: "Practise: finish the cross",
        text: [
          "Some white edges are still on top. Match the side colour of each one with its centre first, then turn that face twice.",
          "Always look at the side colour of the edge, not at the white.",
        ],
      },
      mixed: {
        title: "Practise: the whole cross",
        text: [
          "This cube is fully scrambled. Put the four white edges around the yellow centre, then send each one down. Take your time and look for one white edge at a time.",
          "Stuck? Is the edge in the middle layer, at the bottom, or flipped? Is another white edge in the way? The steps before show what to do.",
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
          "You are looking from below again. Now the four white corners go between the white edges. This finishes the first layer.",
          "Each corner has white and two other colours. White faces down, and the other two must match the centres on the sides.",
        ],
      },
      find: {
        title: "Put the corner above its final place",
        text: [
          "Find a corner with white in the top layer. Its other two colours tell you its final place: at the bottom, between those two centres.",
          "Turn the top until the corner is right above that place, but not in it yet. Hold the cube so that it is in front, on the right.",
        ],
        notes: [
          "White, green and orange: its final place is at the bottom, between green and orange. One turn of the top, and it is right above it.",
        ],
      },
      once: {
        title: "Four moves to remember",
        text: [
          "`R U R' U'` is the most useful sequence on the cube. Repeat it until the corner is in its final place with white below.",
          "If white faces right, once is enough. Your right hand can do all of them, so we call them the right hand.",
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
          "If the white sticker faces up, you need the same four moves three times.",
          "Do not worry about counting. Repeat the moves until the corner is right.",
        ],
        notes: ["The first time.", "The second time.", "The third time: done."],
      },
      fiveTimes: {
        title: "White in front: five times",
        text: [
          "If the white sticker faces you, repeat the moves five times. There are shorter ways, but this one needs nothing new.",
        ],
        notes: [
          "The first time.",
          "The second time.",
          "The third time.",
          "The fourth time.",
          "The fifth time: done.",
        ],
      },
      stuck: {
        title: "A corner is stuck below",
        text: [
          "Is there no white corner on top, but the layer is not finished? Then one is below in the wrong place, or twisted like here.",
          "Hold it in front on the right and do `R U R' U'` once to take it out. Then put it in as before.",
        ],
        notes: [
          "Once, and the corner is on top.",
          "Now white faces up, so do the moves three more times.",
        ],
      },
      quiz,
      practice: {
        title: "Practise: one corner",
        text: [
          "One corner is missing. Turn the top until it is above its final place, in front on the right. Then repeat `R U R' U'`.",
          "You do not have to count: the row above the buttons shows how many times you made all four moves.",
        ],
      },
      memory: {
        title: "From memory: the right hand",
        text: [
          "Make the four moves of the right hand without reading them. Once is enough, and the corner drops into its place.",
          "This helps: the right side goes up, the top goes to the left, the right side comes down, and the top comes back.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Practise: the whole layer",
        text: [
          "The cross is done. Place all the white corners. Use `y` to bring the next empty slot to the front.",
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
          "Now the middle layer. The centres are already right, so it only needs four edges. They are the edges without yellow.",
        ],
      },
      find: {
        title: "Left or right?",
        text: [
          "Find an edge on top without yellow. Turn the top until its side colour matches the centre below it. Hold that side in front.",
          "Now look at its top colour, and find the centre with that colour. Is it on the right? Then the final place of the edge is on the right too. Is it on the left? Then it is on the left.",
        ],
        notes: [
          "Green comes above green. The top is orange, and orange is on the right. So its final place is on the right, between green and orange.",
        ],
      },
      right: {
        title: "To the right",
        text: [
          "The edge first moves away from its final place. That is normal. The white corner comes out for a moment, and goes back in with the edge.",
        ],
        notes: [
          "Move the edge away, and take the white corner out.",
          "Put the corner and the edge in together.",
        ],
      },
      left: {
        title: "To the left",
        text: [
          "This is the mirror image: left instead of right, and every turn the other way.",
        ],
        notes: [
          "Move the edge away, and take the white corner out.",
          "Put the corner and the edge in together.",
        ],
      },
      stuck: {
        title: "An edge is stuck",
        text: [
          "Here every edge on top has yellow, but the middle layer is not finished. The green and orange edge is flipped.",
          "Do the moves once, as if you put an edge in there. This takes it out. Then put it in the right way.",
        ],
        notes: [
          "Any edge goes in, and the flipped one comes out.",
          "Turn the top until green is above green.",
          "The top is orange, so it goes right. Now it is solved.",
        ],
      },
      quiz,
      practice: {
        title: "Practise: one edge",
        text: [
          "Match the side colour first. Then decide: left or right?",
          "Right: `U R U' R' U' F' U F`. Left: `U' L' U L U F U' F'`.",
        ],
      },
      memory: {
        title: "From memory: left or right",
        text: [
          "The name below says which one: edge to the right or edge to the left. Now make it without reading the moves.",
          "This helps: the top always turns away from the place first. And the left one is the right one, seen in a mirror.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Practise: the whole layer",
        text: [
          "Place all four edges. Match the side colour first. Then the top colour tells you: left or right.",
          "If every edge on top has yellow, one is stuck in the middle layer. Put any other edge in that slot, and the stuck one comes out.",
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
          "The first two layers are finished, and only the top layer is left. First we make this yellow cross.",
          "Only the yellow stickers on the top edges matter. The sides do not have to match yet.",
        ],
      },
      line: {
        title: "A line",
        text: [
          "Look only at the yellow edges on top. If they make a line, hold it from left to right and do this once.",
          "Think of a sandwich: `F` and `F'` are the bread. Inside is the right hand, the four moves that you know.",
          "The small picture shows the top from above. A yellow bar next to it is a yellow sticker on the side.",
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
          "Turn the top so that the L is at the back and on the left. Or leave it, and turn the whole cube with `y2`.",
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
      memory: {
        title: "From memory: the sandwich",
        text: [
          "Make the sandwich without reading its moves, and the yellow cross is there.",
          "This helps: bread, the right hand, bread. The bread is the front face, and at the end it turns back.",
          MEMORY_HELP,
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
          "From now on, the back matters too. So the cube first shows you all its sides, and then makes the moves. With your own cube, look all around it too.",
        ],
      },
      neighbours: {
        title: "Two edges next to each other",
        text: [
          "Turn the top until exactly two edges match their centres. Hold those two at the back and on the right.",
          "The moves swap the other two. Cubers call them the Sune. Then turn the top until everything matches.",
          "In the small picture, an arrow shows which edges change places.",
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
      quiz,
      practice: {
        title: "Practise",
        text: [
          "Turn the top until two edges match. Hold them at the back and on the right, then use `R U R' U R U2 R'`.",
          "All four can match at once. Then this stage is already done.",
        ],
      },
      memory: {
        title: "From memory: Sune",
        text: [
          "Make Sune without reading its moves, and all the yellow edges match.",
          "This helps: the right side goes up, down, up and down. In between, the top always turns the same way. The last time it turns twice.",
          MEMORY_HELP,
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
          "Now each yellow corner goes to its final place: between the three centres of its colours. Here all four are there.",
          "Two of them are still twisted, with yellow on the side. That does not matter yet. We fix it in the last stage.",
        ],
      },
      cycle: {
        title: "Move three corners",
        text: [
          "Find a corner that is already in its final place, even if it is twisted. Hold it in front on the right.",
          "The other three corners change places, and that one stays. Cubers call these moves the Niklas. The sides take turns: right up, left up, right down, left down.",
        ],
        notes: ["The corner in front on the right stays where it is."],
      },
      twice: {
        title: "Sometimes twice",
        text: [
          "If the corners are not all in their final places after the first time, do the moves again with the same corner in front on the right.",
          "If no corner is in its final place, do the moves once in any position. Then one will be.",
        ],
        notes: [
          "The first time: they are not all in their final places yet.",
          "The second time puts every corner in its final place.",
        ],
      },
      quiz,
      practice: {
        title: "Practise",
        text: [
          "Find the corner that is in its final place and hold it in front on the right. Then use `U R U' L' U R' U' L`.",
        ],
      },
      memory: {
        title: "From memory: Niklas",
        text: [
          "Make Niklas without reading its moves, and three corners go to their final places.",
          "This helps: first the right side goes up, then the left one. Then the right side comes down, and then the left one. Before each of them the top turns, first one way and then back.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "All the edges are done. Put the corners in their final places with `U R U' L' U R' U' L`.",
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
          "Every corner is in its final place, but some are still twisted, like the two here. Turn yellow to the top on each of them, and the cube is solved.",
        ],
      },
      warning: {
        title: "Read this first!",
        text: [
          "In the middle of this stage the cube looks broken, like here. That is normal, and it repairs itself at the end.",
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
          "Think of a lift: one round takes the corner down, and the next one brings it up again. You need two rounds if yellow faces right, and four if it faces you.",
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
      quiz,
      practice: {
        title: "Practise",
        text: [
          "Bring a twisted corner to the front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top.",
        ],
      },
      memory: {
        title: "From memory: the lift",
        text: [
          "Make the lift two times without reading its moves. The rest looks broken for a moment, and then the cube is solved.",
          "This helps: the right side goes down, the bottom turns to the left, the right side comes up, and the bottom comes back.",
          MEMORY_HELP,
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
  solve: {
    title: "Your first solve",
    steps: {
      full: {
        title: "Solve the whole cube",
        text: [
          "You know every stage now. Here is a scrambled cube: solve it from start to finish.",
          "The list shows which stages are done. A tick can go away in the middle of a sequence and come back at the end.",
          "This way to solve the cube is called layer by layer, or the beginner method.",
        ],
      },
    },
  },
  shortCross: {
    title: "1. White cross, straight down",
    steps: {
      goal: {
        title: "Straight to the bottom",
        text: [
          "In Level 1, the white edges go up first and then down again. That takes about 11 moves. Directly at the bottom, about 6 are enough, and you never need more than 8.",
          "It takes some practice, so do not hurry. If you get lost, the way you know still works.",
          "This level is the way to CFOP, the method of most fast cubers. Its four letters are cross, F2L, OLL and PLL. You will meet them one by one.",
        ],
      },
      middle: {
        title: "One move is enough",
        text: [
          "Look at the two white stickers in front, in the middle layer. Each edge is next to its own side.",
          "Do not lift these edges to the top. One turn of the side sends each one straight down.",
        ],
        notes: [
          "White moves from the front to the bottom, and orange stays on the right.",
          "The mirror image on the left.",
        ],
      },
      flippedTop: {
        title: "Flipped on top",
        text: [
          "The green edge is on top, but white faces you. `F2` would put it in the wrong way round.",
          "Send it through the middle layer instead. The edge below moves away for a moment and then comes back.",
        ],
        notes: [
          "Bring the edge to the right.",
          "Now green is in front, next to its centre. The orange edge has moved away.",
          "`F` sends the green edge down, with white at the bottom.",
          "Bring the orange edge back.",
        ],
      },
      flippedBottom: {
        title: "Flipped at the bottom",
        text: [
          "Here the green edge is in its place, but white faces you.",
          "The trick is to turn the bottom, so that the right place comes to the edge.",
        ],
        notes: [
          "Take the edge out. White is still in front.",
          "Turn the bottom. The free place of the green edge comes to the right.",
          "Send the edge down into it.",
          "Turn the bottom back. All four edges match.",
        ],
      },
      order: {
        title: "Right next to each other",
        text: [
          "Three white edges are at the bottom, and none of them matches its centre. That is fine: they are in the right order.",
          "Going round to the right, the order is always green, orange, blue, red. Put the edges in that order, and turn the bottom only once, at the end.",
        ],
        notes: [
          "The green edge goes between red and orange, where it belongs.",
          "One turn of the bottom, and all four match.",
        ],
      },
      practice: {
        title: "Practise: the last few moves",
        text: [
          "The cross is four moves away or less. Find the white edges first, and think before you turn.",
          "Is an edge flipped? Send it through the middle layer.",
        ],
      },
      mixed: {
        title: "Practise: the whole cross",
        text: [
          "This cube is fully scrambled. Look for a white edge that needs only one or two moves, and start there.",
          "Then plan more before you begin: first two edges, later all four. The solution of the app is always one of the shortest.",
        ],
      },
    },
  },
  pairs: {
    title: "2. Corner and edge pairs",
    steps: {
      goal: {
        title: "Two pieces at once",
        text: [
          "In Level 1 you placed the white corners first and the middle edges after that. Now you put each corner in together with its edge.",
          "This saves the most time of all: a whole solve takes about 75 moves instead of 170. It is often called F2L, the first two layers.",
          "There is not much to learn by heart. Watch how the two pieces come together. The place where a pair goes in is called a slot.",
        ],
      },
      joinedFront: {
        title: "A joined pair in front",
        text: [
          "The corner and the edge are next to each other, and their colours match on both sides. This is a joined pair.",
          "Hold its slot in front on the right. Here the pair is in front, with green on top: `R U' R'`.",
        ],
        notes: [
          "`R` opens the slot.",
          "`U'` moves the pair above it.",
          "`R'` closes it, with the pair inside.",
        ],
      },
      joinedRight: {
        title: "A joined pair on the right",
        text: [
          "This is the mirror image. The pair is on the right, with orange on top: `F' U F`.",
          "Is your pair somewhere else on top? Turn the top first to bring it to one of these two positions.",
        ],
        notes: [
          "`F'` opens the slot.",
          "`U` moves the pair above it.",
          "`F` closes it, with the pair inside.",
        ],
      },
      apartBack: {
        title: "White faces right",
        text: [
          "The corner is above its place and white faces right. The colours on top of the corner and the edge are different.",
          "Turn the edge to the back, and `R U R'` joins them and puts them in.",
        ],
        notes: ["The corner goes to the edge, and both come down together."],
      },
      apartLeft: {
        title: "White faces you",
        text: [
          "The mirror image: the corner is above its place, white faces you, and the edge is on the left.",
          "Now it is `F' U' F`.",
        ],
        notes: ["The corner goes to the edge, and both come down together."],
      },
      whiteUp: {
        title: "White on top",
        text: [
          "When white faces up you cannot join the pieces yet. First turn the corner so that white faces the side.",
          "Try to understand it instead of learning it by heart: every other case is solved like this, by making a case that you know.",
        ],
        notes: [
          "This brings the corner back with white on the side.",
          "Bring the pieces to the case that you know.",
          "White faces right and the edge is at the back.",
        ],
      },
      stuck: {
        title: "A piece is already below",
        text: [
          "Sometimes the corner is in its place but twisted, or a piece is stuck somewhere else in the lower layers.",
          "Take it out with three moves, and then solve the pair on top.",
        ],
        notes: [
          "Take the corner out.",
          "Bring the pieces to the case that you know.",
          "White faces right and the edge is at the back.",
        ],
      },
      practice: {
        title: "Practise: one pair",
        text: [
          "One pair is missing. Find the corner and its edge, and hold their place in front on the right.",
          "Joined: `R U' R'` or `F' U F`. Apart: `R U R'` or `F' U' F`.",
        ],
      },
      mixed: {
        title: "Practise: all four pairs",
        text: [
          "The cross is done. Put in all four pairs. Start with the one that looks easiest.",
          "Go slowly and look for the next pair while you turn. Not stopping matters more than turning fast.",
        ],
      },
    },
  },
  fastYellowCross: {
    title: "3. Yellow cross, faster",
    steps: {
      goal: {
        title: "Never repeat",
        text: [
          "You already know the yellow cross. With one more algorithm you never have to do the same moves twice.",
          "Cubers call this stage and the next one 2-look OLL: the whole top gets yellow, and you look at it two times.",
        ],
      },
      wide: {
        title: "Turn two layers",
        text: [
          "A small letter, or a w after a big one, means: turn the face together with the middle layer behind it. `f` turns the two layers in front.",
          "When you practise, you will find buttons for `r`, `f` and `M` too.",
        ],
        notes: ["`f` is `F` with two layers.", "`f'` turns them back."],
      },
      angle: {
        title: "The L shape in one go",
        text: [
          "`f R U R' U' f'`",
          "It is the algorithm that you know, with `f` instead of `F`.",
          "Careful: now the L goes in front and on the right, not at the back.",
        ],
        notes: [
          "Turn the two layers in front.",
          "The four moves that you know.",
          "Turn them back.",
        ],
      },
      dot: {
        title: "Only the centre",
        text: [
          "Do the algorithm for the line and then the one for the L. You do not have to turn the top in between.",
        ],
        notes: ["First with `F`.", "Then with `f`."],
      },
      practice: {
        title: "Practise",
        text: [
          "Line, from left to right: `F R U R' U' F'`. L, in front and on the right: `f R U R' U' f'`. Only the centre: both.",
        ],
      },
      memory: {
        title: "From memory: the big sandwich",
        text: [
          "Make the big sandwich without reading its moves, and the L becomes the yellow cross.",
          "This helps: it is the sandwich that you know, but with thicker bread. The bread is the front face together with the middle layer behind it. Its button is `f`.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["The first two layers are done. Make the yellow cross."],
      },
    },
  },
  yellowFace: {
    title: "4. The yellow face",
    steps: {
      goal: {
        title: "Seven cases",
        text: [
          "Now all the yellow stickers go to the top in one algorithm. The sides do not have to match yet.",
          "First count the corners that are yellow on top. One: it is a Sune or an Antisune. Two: headlights, T or bow tie. None: two sides or one side.",
          "Learn one case at a time, and only start the next one when you do not have to think any more.",
          "This is the second half of 2-look OLL.",
        ],
      },
      sune: {
        title: "One corner: Sune",
        text: [
          "`R U R' U R U2 R'`",
          "You know these moves from Level 1. Hold the yellow corner in front on the left. If yellow then faces you on the right, it is a Sune.",
        ],
        notes: ["Six quarter turns and one half turn, in one flow."],
      },
      antisune: {
        title: "One corner: Antisune",
        text: [
          "`R U2 R' U' R U' R'`",
          "If yellow does not face you in that position, it is an Antisune. Hold the yellow corner at the back on the right.",
          "It is the Sune, backwards.",
        ],
        notes: ["The moves of the Sune in the other order, each one undone."],
      },
      headlights: {
        title: "Two corners: headlights",
        text: [
          "`R2 D R' U2 R D' R' U2 R'`",
          "Two yellow stickers look to the same side, like the headlights of a car. Hold them in front.",
        ],
        notes: ["Up to the first `U2`.", "From here to the end."],
      },
      tShape: {
        title: "Two corners: T",
        text: [
          "`r U R' U' r' F R F'`",
          "The two yellow corners are on the same side: hold them on the right. The other two face front and back.",
        ],
        notes: [
          "Like `R U R' U'`, but it starts with two layers.",
          "Turn the two layers back and finish.",
        ],
      },
      bowTie: {
        title: "Two corners: bow tie",
        text: [
          "`F' r U R' U' r' F R`",
          "The two yellow corners are diagonal. Hold the cube so that yellow faces you in front on the right.",
          "These are the moves of the T, but the `F'` comes first.",
        ],
        notes: [
          "The last move of the T is now the first.",
          "The same as in the T.",
          "And the same end, without `F'`.",
        ],
      },
      twoSides: {
        title: "No corner: two sides",
        text: [
          "`R U R' U R U' R' U R U2 R'`",
          "Two yellow stickers face left and two face right.",
        ],
        notes: [
          "It starts like the Sune.",
          "The extra part in the middle.",
          "And it ends like the Sune.",
        ],
      },
      oneSide: {
        title: "No corner: one side",
        text: [
          "`R U2 R2 U' R2 U' R2 U2 R`",
          "Only one side has two yellow stickers. Hold it on the left. The others face front and back.",
        ],
        notes: [
          "The start.",
          "Twice the same: `U' R2`.",
          "The end is like the start, backwards.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "How many corners are yellow on top? Find the case, hold it the right way and do its algorithm.",
          "Do not worry if you have to look one up: use “Show me”.",
        ],
      },
      memory: {
        title: "From memory: Antisune",
        text: [
          "Make Antisune without reading its moves, and the whole top is yellow.",
          "This helps: like in Sune, the right side goes up, down, up and down. But in between, the top turns the other way. And it turns twice the first time, not the last time.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["The yellow cross is done. Turn all the yellow stickers up."],
      },
    },
  },
  lastCorners: {
    title: "5. The last corners",
    steps: {
      goal: {
        title: "Only two cases",
        text: [
          "The top is yellow. Now the corners must match the centres. There are only two cases.",
          "Look at the sides: does one of them have two corners of the same colour?",
          "Cubers call this stage and the next one 2-look PLL: the last pieces go to their final places, and you look two times.",
        ],
      },
      same: {
        title: "Two of the same colour",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "Hold the side with the two matching corners on the left. The moves swap the two corners on the right.",
          "If all four sides have matching corners, this stage is already done: turn the top until they match.",
        ],
        notes: [
          "The four moves that you know.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`, and the corners are right.",
        ],
      },
      diagonal: {
        title: "No matching side",
        text: [
          "`F R U' R' U' R U R' F' R U R' U' R' F R F'`",
          "This is the longest algorithm of Level 2, but you do not need it often. You can do it from any side.",
          "Is it too much for now? Do the first algorithm from any side: then you will find a matching side.",
        ],
        notes: [
          "`F R U' R' U'`",
          "`R U R' F'`",
          "The four moves that you know.",
          "The same end as the T: `R' F R F'`.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Look for a side with two corners of the same colour, and hold it on the left. At the end, turn the top until the corners match.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["The whole top is yellow. Put the corners in their places."],
      },
    },
  },
  lastEdges: {
    title: "6. The last edges",
    steps: {
      goal: {
        title: "The last four edges",
        text: [
          "Only the last four edges can still be wrong, and there are only four cases. After this the cube is solved.",
          "This is the second half of 2-look PLL.",
        ],
      },
      middle: {
        title: "The middle layer",
        text: [
          "`M` turns the layer between left and right, in the same direction as `L`. Cubers call it the M slice.",
          "On a real cube, push it from the back with your ring finger. The centres move too, but they come back.",
        ],
        notes: [
          "`M` turns the front down.",
          "`M'` turns it back.",
          "`M2` is a half turn.",
        ],
      },
      frontToRight: {
        title: "Three edges: front goes right",
        text: [
          "`M2 U M U2 M' U M2`",
          "One side is finished: hold it at the back. Look at the edge in front. If its colour belongs on the right, do these moves.",
        ],
        notes: [
          "Every `U` turns clockwise.",
          "The middle: `U2`.",
          "Back again.",
        ],
      },
      frontToLeft: {
        title: "Three edges: front goes left",
        text: [
          "`M2 U' M U2 M' U' M2`",
          "If the edge in front belongs on the left, only the direction of the top changes: `U'` instead of `U`.",
        ],
        notes: [
          "Every `U'` turns counter-clockwise.",
          "The middle: `U2`.",
          "Back again.",
        ],
      },
      opposite: {
        title: "Four edges: opposite sides",
        text: [
          "`M2 U M2 U2 M2 U M2`",
          "No side is finished, and the edge in front belongs at the back.",
        ],
        notes: ["`M2 U M2`", "The middle: `U2`.", "`M2 U M2` again."],
      },
      neighbours: {
        title: "Four edges: neighbours",
        text: [
          "`M' U M2 U M2 U M' U2 M2 U'`",
          "No side is finished, and every edge belongs next door. Hold the cube so that the edge in front belongs on the left.",
        ],
        notes: [
          "`M' U M2 U`",
          "`M2 U M' U2`",
          "`M2`, and the last `U'` makes everything match.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Is one side finished? Hold it at the back and look at the edge in front. If not, look where the edge in front belongs.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["The corners are done. Finish the cube!"],
      },
    },
  },
  solveFaster: {
    title: "Your faster solve",
    steps: {
      full: {
        title: "Solve with the new method",
        text: [
          "Here is a scrambled cube. Use what you have learned: cross, pairs, and four short stages for the top.",
          "Make the white cross directly at the bottom, without going to the top first. Plan it before your first move.",
        ],
      },
    },
  },
  freePairs: {
    title: "Pairs from anywhere",
    steps: {
      goal: {
        title: "Keep the cube still",
        text: [
          "Until now you turned the whole cube to bring each place to the front on the right. After every such turn, you have to find your pieces again.",
          "Here you learn to put pairs in at the other three places too, and what to do when a piece is already below.",
        ],
      },
      left: {
        title: "In front on the left",
        text: [
          "The mirror image of what you know. A joined pair in front goes in with `L' U L`.",
          "When white faces left and the edge is at the back, `L' U' L` joins them and puts them in.",
        ],
        notes: [
          "`L'` opens the place on the left.",
          "`U` moves the pair above it.",
          "`L` closes it, with the pair inside.",
        ],
      },
      back: {
        title: "At the back",
        text: [
          "A joined pair at the back goes in with `R' U R` on the right, or `L U' L'` on the left.",
          "When white faces the side and the edge is in front, it is `R' U' R` on the right, or `L U L'` on the left.",
          "You cannot see the back, but the colours on top tell you enough.",
        ],
        notes: [
          "The orange and blue pair is at the back, with blue on top. It goes in on the right.",
          "The red and blue pair is on the right. Bring it to the back.",
          "It goes in on the left.",
        ],
      },
      cornerIn: {
        title: "The corner is already in",
        text: [
          "The corner is right, and only its edge is on top. You know this one from the middle layer in Level 1.",
          "Now look at it again: the first four moves make a joined pair!",
        ],
        notes: [
          "The corner comes out and joins the edge.",
          "The pair goes back in together.",
        ],
      },
      edgeIn: {
        title: "The edge is already in",
        text: [
          "The edge is right, and its corner is above it with white on top.",
          "Do `R U R'` three times, with `U'` in between.",
        ],
        notes: [
          "The edge comes out.",
          "Now white faces right and the edge is at the back.",
          "The case that you know.",
        ],
      },
      bothIn: {
        title: "The edge is flipped",
        text: [
          "Both pieces are in their place, but the edge is the wrong way round. This is one of the longest cases.",
          "Follow the three parts: take them out, join them, put them in.",
        ],
        notes: [
          "Both pieces come out.",
          "This makes a joined pair on the right.",
          "`F' U F` puts it in.",
        ],
      },
      practice: {
        title: "Practise: one pair",
        text: [
          "One pair is missing, at any of the four places. Try to solve it without turning the whole cube.",
        ],
      },
      mixed: {
        title: "Practise: all four pairs",
        text: [
          "Before each pair, look at all the pieces on top and choose the easiest pair, wherever its place is.",
          "Turning the whole cube is still allowed. Just try to do it less often.",
        ],
      },
    },
  },
  lookAhead: {
    title: "Lookahead",
    steps: {
      pauses: {
        title: "Pauses cost the most",
        text: [
          "A solve of 70 moves at two moves a second takes 35 seconds. With eight pauses of three seconds, it takes 59.",
          "So you do not need faster hands yet. You need to know your next moves before the last ones are finished.",
          "The secret sounds strange: turn more slowly, so that your eyes have time to look for the next pair. Cubers call this lookahead.",
        ],
      },
      next: {
        title: "Do not watch your hands",
        text: [
          "You know `R U' R'` well, so your hands can do it alone. Use that time to look at the other pieces.",
          "Before you start, find the red and green pair. It is at the back, already joined. Where will it go?",
        ],
        notes: [
          "The first pair goes in. Watch the red and green pair move from the back to the left.",
          "You know where it is, so go on at once: bring it to the front.",
          "And put it in. No pause at all!",
        ],
      },
      mixed: {
        title: "Practise: four pairs, no hurry",
        text: [
          "The cross is done. Look for the first pair as long as you like, as the clock only starts with your first move.",
          "Then turn slowly and evenly, and look for the next pair while you turn. The app shows your longest pause. Try to make it shorter each time.",
        ],
      },
      flow: {
        title: "Practise: from the cross to the pairs",
        text: [
          "Plan the whole cross before your first move. Then you can look for the first pair while you make it.",
          "Go on with all four pairs. Many people stop longest right after the cross. Do you?",
        ],
      },
    },
  },
  lastPieces: {
    title: "The last pieces in one go",
    steps: {
      goal: {
        title: "One algorithm instead of two",
        text: [
          "You finish the cube in two steps: first the corners, then the edges. One algorithm can do both. Cubers call these the PLL algorithms.",
          "There are 21 of them, and you already know six. The others come in packs of three. Take one pack at a time, and use it for some days before the next one.",
          "You can stop at any pack. For a case that you do not know yet, your two steps always work.",
        ],
      },
      known: {
        title: "You already know the T",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "This is your algorithm for two matching corners. It always swaps two edges too. In this case that is just what the cube needs, so it is solved at once.",
          "Watch the moves well. All three algorithms of your first pack are made from them.",
        ],
        notes: [
          "The four moves that you know.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`. Remember this end!",
        ],
      },
      look: {
        title: "Look for a finished side",
        text: [
          "When the top is yellow, first look for a side with three stickers of the same colour. Here it is on the right.",
          "Then look at any other side. Are its two corners the same? Then only the edges are wrong, and you know what to do.",
          "Do two stickers next to each other match? That is a J. Are all three different? That is the F.",
        ],
      },
    },
  },
  finishedSide: {
    title: "Pack 1: one finished side",
    steps: {
      jRight: {
        title: "J with the right hand",
        text: [
          "`R U R' F' R U R' U' R' F R2 U' R'`",
          "Hold the finished side on the left. In front, the two matching stickers are on the right, away from the finished side.",
          "It is the T, but you begin with its end: first `R U R' F'`, then the T until you are back there.",
        ],
        notes: [
          "The end of the T comes first.",
          "Now the T from its beginning: the four moves.",
          "`R' F R2`, like in the T.",
          "`U' R'`, and only the top is left.",
          "Turn the top until it matches.",
        ],
      },
      jLeft: {
        title: "J with the left hand",
        text: [
          "`L' U' L F L' U' L U L F' L2 U L`",
          "Hold the finished side on the right. In front, the two matching stickers are on the left.",
          "It is the other J in a mirror: your left hand does what your right hand did. Do both slowly, one after the other.",
        ],
        notes: [
          "`R U R' F'` in the mirror.",
          "The four moves in the mirror.",
          "`L F' L2`",
          "`U L`, and only the top is left.",
          "Turn the top until it matches.",
        ],
      },
      f: {
        title: "The F",
        text: [
          "`R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`",
          "Hold the finished side on the left. On every other side, all three stickers are different.",
          "It looks long, but you only learn the start and the end. Between them is the T without its last move.",
        ],
        notes: [
          "The start is new: `R' U' F'`.",
          "From here it is the T: the four moves.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R'`. The T would end with `F'`, but not this time.",
          "The end: `U R` takes the start back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "One side is finished. Look at the others: a pair is a J, and no pair is the F. For a J, find the hand: with the finished side on the left, a pair away from it is for the right hand.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "This is how it is in a real solve: the whole top is yellow, and any of the 21 cases can come. Is it one of your three new ones? Finish in one go! If not, do your two steps.",
        ],
      },
    },
  },
  onlyCorners: {
    title: "Pack 2: only corners",
    steps: {
      look: {
        title: "Two pairs at one corner",
        text: [
          "Now no side is finished, but look at the corner in front on the left. It matches the edge next to it on both sides. Drag the cube to see the left side too.",
          "That corner and all four edges are right. Only the other three corners have to change places. This is an A.",
          "There are two of them, so find the side with two matching corners. Here it is at the back. In the other one it is on the right.",
        ],
      },
      aBack: {
        title: "A: matching corners at the back",
        text: [
          "`R' F R' B2 R F' R' B2 R2`",
          "Hold the good corner in front on the left. You do `R' B2 R` twice, with `F'` in between.",
          "On a real cube, many people tilt it first with `x`. Then `F` becomes `U` and `B2` becomes `D2`, which is easier for the fingers.",
        ],
        notes: [
          "The start: `R' F`.",
          "`R' B2 R`. Remember these three.",
          "`F'` takes back your `F`.",
          "The same three again. The last `R` becomes `R2`, because it also takes back your first move.",
        ],
      },
      aRight: {
        title: "A: matching corners on the right",
        text: [
          "`R2 B2 R F R' B2 R F' R`",
          "Hold the good corner in front on the left again.",
          "It is the first A played backwards: the last move comes first, and every move turns the other way.",
        ],
        notes: [
          "The three moves, but they start with `R2`.",
          "`F`",
          "`R' B2 R`, as before.",
          "The end: `F' R`.",
        ],
      },
      e: {
        title: "The E",
        text: [
          "Nothing matches on any side: no pair, and no two corners. Only the E looks like this.",
          "Look at the corner in front on the right. It must have the colour of the edge in front. If it does not, turn the top once.",
          "`R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`",
        ],
        notes: [
          "The start, and then turn the whole cube with `y`.",
          "The four moves that you know.",
          "And again.",
          "Once more without `U'`, and turn the cube back.",
          "The end takes the start back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Is there a corner with a pair on both sides? Then it is an A: hold that corner in front on the left, and find the two matching corners.",
          "Does nothing match at all? Then it is the E.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Any of the 21 cases can come. With two packs, you can finish more than half of all cubes in one go. For the others, do your two steps.",
          "Be careful with one of them: a corner with two pairs, but no side with two matching corners. That is not an A. It comes in the next pack.",
        ],
      },
    },
  },
  countPairs: {
    title: "Pack 3: one pair or two",
    steps: {
      look: {
        title: "Count the pairs",
        text: [
          "Find the side with two matching corners and hold it in front. Here it has two green corners.",
          "Now count the pairs on the other sides. There is only one: it is on the left, and it touches the front. This is an R.",
          "Pairs that touch the front on both sides? That is the T, and you know it. A pair that does not touch the front is a G, which comes in a later pack.",
        ],
      },
      rRight: {
        title: "R with the right hand",
        text: [
          "The pair touches the front on the left.",
          "`R' U2 R U2 R' F R U R' U' R' F' R2`",
          "Your four moves are in the middle again. `R' F` comes before them, and `R' F' R2` after them.",
        ],
        notes: [
          "The start is new: `R' U2 R U2`.",
          "`R' F`",
          "The four moves that you know.",
          "The end: `R' F' R2`, and only the top is left.",
          "Turn the top until it matches.",
        ],
      },
      rLeft: {
        title: "R with the left hand",
        text: [
          "The pair touches the front on the right.",
          "`L U2 L' U2 L F' L' U' L U L F L2`",
          "It is the other R in a mirror, just like the two Js. Do both slowly, one after the other.",
        ],
        notes: [
          "`R' U2 R U2` in the mirror.",
          "`L F'`",
          "The four moves in the mirror.",
          "The end: `L F L2`.",
          "Turn the top until it matches.",
        ],
      },
      v: {
        title: "The V",
        text: [
          "One corner has a pair on both sides, like an A. But no side has two matching corners.",
          "Hold the good corner in front on the left: `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
          "Instead of `U' y`, many people turn the two lower layers together. That is written `d'`, and it does the same.",
        ],
        notes: [
          "The start, and then turn the whole cube with `y`.",
          "`R' F' R2`",
          "`U' R' U`",
          "The end: `R' F R F`.",
          "Turn the top until it matches.",
        ],
      },
      y: {
        title: "The Y: you know it already",
        text: [
          "Again two pairs and no matching corners, but the pairs are at different corners.",
          "Hold one pair in front on the left. The other one is then on the right side, at the back.",
          "This is your algorithm for corners without a matching side. Held like this, it finishes the edges too: `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
        ],
        notes: [
          "The start: `F R U' R' U'`.",
          "`R U R' F'`",
          "The four moves that you know.",
          "The end: `R' F R F'`. Corners and edges are done!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Are there two matching corners on one side? Hold them in front. Your hand is the one on the side without the pair.",
          "If not, look at the two pairs. At the same corner it is the V, and at different corners it is the Y.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "Any of the 21 cases can come. With three packs, you can finish three out of four cubes in one go. For the others, do your two steps.",
          "Do not hurry. Look at two or three sides first, and say the name of the case before you turn.",
        ],
      },
    },
  },
  firstGs: {
    title: "Pack 4: the first two Gs",
    steps: {
      look: {
        title: "How to see a G",
        text: [
          "Find the side with two matching corners. This time hold it on the left. Here it has two red corners.",
          "There is one pair, but it does not touch the left side. This is a G. There are four of them, and the place of the pair tells you which one it is.",
          "The Gs are the hardest cases. So take two now and two in the next pack.",
        ],
      },
      gFront: {
        title: "G: the pair is in front",
        text: [
          "Hold the matching corners on the left. The pair is in front.",
          "`R2 U R' U R' U' R U' R2 U' D R' U R D'`",
          "At first only the right side and the top turn. Then the top and the bottom turn together, which is new.",
        ],
        notes: [
          "The start: `R2 U R' U`.",
          "`R' U' R U' R2`",
          "Turn the top and the bottom together, like one move.",
          "`R' U R`",
          "`D'` takes the bottom back.",
        ],
      },
      gRightBack: {
        title: "G: the pair is on the right",
        text: [
          "Matching corners on the left again. The pair is on the right side, at the back.",
          "`R' U' R U D' R2 U R' U R U' R U' R2 D`",
          "This is the first G played backwards. Only one move has another place: `D` now comes at the end instead of the beginning.",
        ],
        notes: [
          "`R' U R` backwards.",
          "The top and the bottom together, the other way.",
          "`R2 U R' U`, like the start of the first G.",
          "`R U' R U' R2`",
          "`D` takes the bottom back.",
        ],
      },
      nRight: {
        title: "N with the right hand",
        text: [
          "Every side has a pair, and it is always on the right. That is an N. You can hold any side in front.",
          "You need nothing new: do `R U R' U`, then the whole J with the right hand, then `U2 R U' R'`.",
          "It is long, but it comes only once in 72 cubes.",
        ],
        notes: [
          "The start: `R U R' U`.",
          "Now the whole J that you know.",
          "`U2`",
          "The end: `R U' R'`.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Does every side have a pair? That is the N.",
          "If not, hold the two matching corners on the left. A pair in front is the first G, and a pair on the right side is the second.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "With four packs, you can finish seven out of eight cubes in one go. For the others, do your two steps.",
          "Two of the four Gs are still missing. If the pair is at the back, or on the right side in front, wait for the next pack.",
        ],
      },
    },
  },
  lastGs: {
    title: "Pack 5: the last two Gs",
    steps: {
      look: {
        title: "Everything the other way",
        text: [
          "Here are the matching corners on the left again, but the pair is at the back. Drag the cube to see it.",
          "The last two Gs are the first two in a mirror, with front and back changed. So you turn the same sides, but every turn goes the other way.",
          "This is the last pack. After it you know all 21 cases!",
        ],
      },
      gBack: {
        title: "G: the pair is at the back",
        text: [
          "`R2 U' R U' R U R' U R2 U D' R U' R' D`",
          "Matching corners on the left, pair at the back. It is the G with the pair in front, with every turn the other way.",
        ],
        notes: [
          "`R2 U' R U'`",
          "`R U R' U R2`",
          "The top and the bottom together.",
          "`R U' R'`",
          "`D` takes the bottom back.",
        ],
      },
      gRightFront: {
        title: "G: the pair is on the right, in front",
        text: [
          "`R U R' U' D R2 U' R U' R' U R' U R2 D'`",
          "Matching corners on the left. The pair is on the right side again, but now it is in front.",
          "It is the G with the pair on the right at the back, with every turn the other way.",
        ],
        notes: [
          "`R U R'`",
          "The top and the bottom together.",
          "`R2 U' R U'`, like the start of the other new G.",
          "`R' U R' U R2`",
          "`D'` takes the bottom back.",
        ],
      },
      nLeft: {
        title: "N with the left hand",
        text: [
          "Every side has a pair, and it is always on the left.",
          "It is the other N in a mirror: `L' U' L U'`, then the whole J with the left hand, then `U2 L' U L`.",
        ],
        notes: [
          "The start: `L' U' L U'`.",
          "Now the whole J with the left hand.",
          "`U2`",
          "The end: `L' U L`.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Does every side have a pair? That is the N.",
          "If not, hold the two matching corners on the left. Is the pair at the back, or on the right side in front?",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: [
          "You know every case now. When the top is yellow, one algorithm finishes the cube, always.",
          "Nobody remembers all of them at once. The daily review brings them back when it is time, so a few minutes a day are enough.",
        ],
      },
    },
  },

  ...topLessons,
  ...cornerLessons,
  ...winterLessons,
  ...miniLessons,
  ...pyramidLessons,
  ...bigLessons,
  ...yauLessons,
  ...hugeLessons,
  ...hugeYauLessons,
  ...blindLessons,
};
