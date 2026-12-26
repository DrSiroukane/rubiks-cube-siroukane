// Questions that the learner answers by tapping a piece of the cube. Their words are
// in enQuestions.js, under the same ids.
//
// Every question has:
// - isAnswer: whether a tap is right. It gets the tapped piece, with its name and
//   place in the letters of the faces, and the face that was tapped.
// It can also have:
// - mixedStage: a random cube with the earlier stages done.
// - setups: other cubes to choose from. Without both, the cube is solved.
// - canAsk: which pieces the question can be about. One of them lights up.
// - letters: one of them is in the question.
// - moves: the same, for a question about where 12 goes on the clock of a face.
// - hasClock: whether that clock can be seen before there is an answer.
// - shown: the stickers that keep their colour, if not all of them. The asked piece
//   is always shown.
// - maxAnswers: a cube with more right pieces than this would be too easy.
// - stickers: the letters of a blindfolded solve that it can be about.
// - pickSticker: the same, but finds one on the piece that the question is about.
// - letterKind: whether these letters are those of the corners or of the edges.
// - words: the words to use, if they are not under the id of the question.
import { CORNERS, OPPOSITE_CORNERS } from "../pyramid/pyramidMoves.js";
import { ALL_PYRAMID_STICKERS } from "../pyramid/pyramidStages.js";
import { DAISY } from "./algorithms.js";
import { LETTER_SETS, describePart, findLetter } from "./blindLetters.js";
import { getHour, getSideOfHour } from "./clock.js";
import {
  CENTRES,
  CENTRES_AND_CORNERS,
  CENTRES_AND_EDGES,
  WHITE_EDGES,
  YELLOW_EDGES,
  getPieceName,
  getStage,
  getStickerFaces,
  sortLetters,
} from "./stages.js";

const isCentre = ({ name }) => name.length === 1;
const isEdge = ({ name }) => name.length === 2;
const isCorner = ({ name }) => name.length === 3;
const isWhite = ({ name }) => name.includes("D");
const isYellow = ({ name }) => name.includes("U");
const isOnTop = ({ place }) => place.includes("U");
const isInPlace = ({ name, place }) => name === place;
const isBelongingTo = (tapped, asked) => tapped.place === asked.name;

// The front, the right and the top can be seen without turning the cube.
const isInSight = ({ place }) => /[UFR]/.test(place);

const isSolved = ({ faces }) =>
  Object.entries(faces).every(([letter, face]) => letter === face);

const isPetal = (piece) =>
  isEdge(piece) && isWhite(piece) && piece.faces.D === "U";

const sideMatches = ({ name, faces }) => {
  const side = name.replace(/[UD]/, "");
  return faces[side] === side;
};

const makeLetterQuestion = (letters) => ({
  words: "letter",
  letters,
  isAnswer: ({ face }, { letter }) => face === letter,
});

// The number is on the edge between the face and the side where it is.
const makeClockQuestion = (moves, hasClock = true) => ({
  words: hasClock ? "clock" : "hiddenClock",
  moves,
  hasClock,
  isAnswer: ({ place }, { move }) => {
    const [letter] = move;
    const side = getSideOfHour(letter, getHour(move));
    return place === sortLetters(letter + side);
  },
});

const findSticker = ({ letterKind, sticker }) =>
  LETTER_SETS[letterKind].LETTERS[sticker];

const isAtSticker = ({ place, face }, asked) => {
  const wanted = findSticker(asked);
  return wanted.place === place && wanted.face === face;
};

const makeStickerQuestion = (side, letterKind = "corners") => ({
  words: letterKind === "edges" ? "edgeLetter" : "stickerLetter",
  letterKind,
  stickers: LETTER_SETS[letterKind].getLettersOfSide(side),
  shown: letterKind === "edges" ? CENTRES_AND_EDGES : undefined,
  isAnswer: isAtSticker,
});

// Where the sticker with the question mark belongs.
const makePlaceQuestion = (letterKind, isAsked) => ({
  letterKind,
  isAnswer: isAtSticker,
  // One in front or on the right, which can be seen best.
  canAsk: (piece) =>
    isAsked(piece) && !isInPlace(piece) && /[FR]/.test(piece.place),
  pickSticker: ({ name, faces }) => {
    const letter = [..."FR"]
      .map((side) => Object.keys(faces).find((key) => faces[key] === side))
      .find(Boolean);
    return findLetter(name, letter);
  },
});

const isPartAt = (part, kind, letter) =>
  part?.kind === kind && part.at === letter;

// The same for the half edges of a 4x4. Both halves of an edge have the same place, so
// here it is the letter of the place that counts.
const makeHalfQuestion = (side) => ({
  words: "halfLetter",
  letterKind: "halves",
  stickers: LETTER_SETS.halves.getLettersOfSide(side),
  shown: CENTRES_AND_EDGES,
  isAnswer: ({ part, face }, { sticker }) =>
    isPartAt(part, "halves", sticker) && part.side === face,
});

// Its centre pieces have only one sticker, and there can be several right places.
const makeCentreQuestion = (side) => ({
  words: "centreLetter",
  letterKind: "centres",
  stickers: LETTER_SETS.centres.getLettersOfSide(side),
  shown: CENTRES_AND_CORNERS,
  isAnswer: ({ part }, { sticker }) => isPartAt(part, "centres", sticker),
});

// Next to an edge of a 5x5, where the fixed centres show the colour of each side.
const makeEdgeCentreQuestion = (side) => ({
  words: "edgeCentreLetter",
  letterKind: "edgeCentres",
  stickers: LETTER_SETS.edgeCentres.getLettersOfSide(side),
  shown: CENTRES,
  isAnswer: ({ part }, { sticker }) => isPartAt(part, "edgeCentres", sticker),
});

const makeColourQuestion = (letterKind) => ({
  letterKind,
  canAsk: ({ part }) =>
    part?.kind === letterKind &&
    part.side !== part.own &&
    /[FR]/.test(part.side),
  // The place itself is what changes, so it is the one that is tapped.
  isAnswer: ({ part }, { part: asked }) =>
    part?.kind === letterKind &&
    part.side === asked.own &&
    part.own !== asked.own,
});

// On a pyramid, only the name of a tip has four letters.
const makePyramidQuestion = (numLetters) => ({
  mixedStage: "pyraTips",
  shown: ALL_PYRAMID_STICKERS,
  isAnswer: ({ name }) => name.length === numLetters,
});

const PYRAMID_CORNERS = Object.keys(CORNERS);

// A corner touches every face but the one opposite of it. Its tip and its centre are both
// right.
const isAtCorner = ({ name, place }, letter) =>
  name.length > 2 &&
  Object.keys(OPPOSITE_CORNERS)
    .filter((face) => !place.includes(face))
    .every((face) => OPPOSITE_CORNERS[face] === letter);

const makeCornerQuestion = (letters) => ({
  shown: ALL_PYRAMID_STICKERS,
  letters: PYRAMID_CORNERS.filter((letter) => letters.includes(letter)),
  isAnswer: (piece, { letter }) => isAtCorner(piece, letter),
});

const FLIPPED_PETAL = `${DAISY} R' F'`;

export const QUESTIONS = {
  corner: { mixedStage: "cross", isAnswer: isCorner },
  edge: { mixedStage: "cross", isAnswer: isEdge },
  centre: { mixedStage: "cross", isAnswer: isCentre },
  topLayer: { mixedStage: "cross", isAnswer: isOnTop },
  edgePlace: {
    mixedStage: "cross",
    shown: CENTRES,
    canAsk: (piece) => isEdge(piece) && !isInPlace(piece) && isInSight(piece),
    isAnswer: isBelongingTo,
  },

  sideLetter: makeLetterQuestion(["R", "L"]),
  frontLetter: makeLetterQuestion(["U", "F"]),
  hiddenLetter: makeLetterQuestion(["D", "B"]),

  clockRight: makeClockQuestion(["R", "R'"]),
  clockLeft: makeClockQuestion(["L", "L'"]),
  clockTop: makeClockQuestion(["U", "U'", "U2"]),
  clockHidden: makeClockQuestion(["F", "F'", "R'", "L"], false),

  whiteEdge: {
    mixedStage: "cross",
    isAnswer: (piece) => isEdge(piece) && isWhite(piece),
  },
  flippedPetal: {
    setups: ["", "y", "y'", "y2"].map(
      (turn) => `${turn} ${FLIPPED_PETAL} ${turn.replace(/^y$/, "y'")}`
    ),
    shown: [...CENTRES, ...WHITE_EDGES],
    isAnswer: (piece) =>
      isEdge(piece) && isWhite(piece) && isOnTop(piece) && !isPetal(piece),
  },
  petal: {
    // Only one petal is above its own centre.
    setups: [
      "L2 B2 U' B2 R2 U2 F2",
      "F2 U R2 B2 U L2",
      "R2 U' L2 F2 U' B2",
      "U' R2 B2 U L2 U2 F2",
      "U' L2 U L2 F2 R2 U B2",
      "R2 F2 U B2 U F2 U L2",
    ],
    shown: [...CENTRES, ...WHITE_EDGES],
    isAnswer: (piece) => isPetal(piece) && sideMatches(piece),
  },

  whiteCorner: {
    mixedStage: "corners",
    isAnswer: (piece) => isCorner(piece) && isWhite(piece) && isOnTop(piece),
  },
  cornerPlace: {
    mixedStage: "corners",
    shown: getStage("cross").shown,
    canAsk: (piece) =>
      isCorner(piece) && isWhite(piece) && isOnTop(piece) && isInSight(piece),
    isAnswer: isBelongingTo,
  },

  noYellow: {
    mixedStage: "middle",
    maxAnswers: 3,
    isAnswer: (piece) => isEdge(piece) && isOnTop(piece) && !isYellow(piece),
  },
  middlePlace: {
    mixedStage: "middle",
    shown: getStage("corners").shown,
    canAsk: (piece) => isEdge(piece) && isOnTop(piece) && !isYellow(piece),
    isAnswer: isBelongingTo,
  },

  matchingEdge: {
    mixedStage: "yellowEdges",
    shown: getStage("yellowEdges").shown,
    maxAnswers: 2,
    isAnswer: (piece) => YELLOW_EDGES.includes(piece.name) && isSolved(piece),
  },

  placedCorner: {
    mixedStage: "placeCorners",
    maxAnswers: 1,
    isAnswer: (piece) => isCorner(piece) && isYellow(piece) && isInPlace(piece),
  },

  twistedCorner: {
    mixedStage: "twistCorners",
    maxAnswers: 3,
    isAnswer: (piece) => isCorner(piece) && !isSolved(piece),
  },
  workingCorner: {
    mixedStage: "twistCorners",
    isAnswer: ({ place }) => place === sortLetters("UFR"),
  },

  letterOnTop: makeStickerQuestion("U"),
  letterInFront: makeStickerQuestion("F"),
  letterRight: makeStickerQuestion("R"),
  letterLeft: makeStickerQuestion("L"),
  letterBack: makeStickerQuestion("B"),
  letterBelow: makeStickerQuestion("D"),
  belongs: {
    ...makePlaceQuestion("corners", isCorner),
    mixedStage: "blindCorners",
  },
  edgeOnTop: makeStickerQuestion("U", "edges"),
  edgeInFront: makeStickerQuestion("F", "edges"),
  edgeRight: makeStickerQuestion("R", "edges"),
  edgeLeft: makeStickerQuestion("L", "edges"),
  edgeBack: makeStickerQuestion("B", "edges"),
  edgeBelow: makeStickerQuestion("D", "edges"),
  edgeBelongs: {
    ...makePlaceQuestion("edges", isEdge),
    mixedStage: "blindEdges",
    shown: CENTRES_AND_EDGES,
  },
  halfOnTop: makeHalfQuestion("U"),
  halfInFront: makeHalfQuestion("F"),
  halfRight: makeHalfQuestion("R"),
  halfLeft: makeHalfQuestion("L"),
  halfBack: makeHalfQuestion("B"),
  halfBelow: makeHalfQuestion("D"),
  halfBelongs: {
    letterKind: "halves",
    mixedStage: "blindHalfSolve",
    shown: CENTRES_AND_EDGES,
    // Its letter is in front or on the right, where it can be seen best.
    canAsk: ({ part }) =>
      part?.kind === "halves" && part.at !== part.own && /[FR]/.test(part.side),
    pickSticker: ({ part }) => part.own,
    isAnswer: ({ part }, { sticker }) => isPartAt(part, "halves", sticker),
  },
  centreOnTop: makeCentreQuestion("U"),
  centreInFront: makeCentreQuestion("F"),
  centreRight: makeCentreQuestion("R"),
  centreLeft: makeCentreQuestion("L"),
  centreBack: makeCentreQuestion("B"),
  centreBelow: makeCentreQuestion("D"),
  centreBelongs: {
    ...makeColourQuestion("centres"),
    mixedStage: "blindCentreSolve",
    shown: CENTRES_AND_CORNERS,
  },
  edgeCentreOnTop: makeEdgeCentreQuestion("U"),
  edgeCentreInFront: makeEdgeCentreQuestion("F"),
  edgeCentreRight: makeEdgeCentreQuestion("R"),
  edgeCentreLeft: makeEdgeCentreQuestion("L"),
  edgeCentreBack: makeEdgeCentreQuestion("B"),
  edgeCentreBelow: makeEdgeCentreQuestion("D"),
  edgeCentreBelongs: {
    ...makeColourQuestion("edgeCentres"),
    mixedStage: "blindEdgeCentreSolve",
    shown: CENTRES,
  },

  pyraTip: makePyramidQuestion(4),
  pyraCentre: makePyramidQuestion(3),
  pyraEdge: makePyramidQuestion(2),
  pyraFrontCorner: makeCornerQuestion("LR"),
  pyraFarCorner: makeCornerQuestion("UB"),
};

// With all the pieces of a 3x3, every edge is only one.
const NUM_PIECES_3X3 = 26;

// Where each piece of a cube is, and what is on it. The half edges and the centres of a big
// cube also have letters.
export const viewPlaces = (cube) =>
  cube.map((piece) => {
    const faces = getStickerFaces(piece);
    const part = cube.length > NUM_PIECES_3X3 && describePart(piece);
    return {
      id: piece.id,
      name: getPieceName(piece),
      place: sortLetters(Object.values(faces)),
      faces,
      ...(part && { part }),
    };
  });

export const isAnswer = ({ id, asked, ...question }, tapped) =>
  QUESTIONS[id].isAnswer(tapped, { ...asked, ...question });

// All the pieces that would be right. Any sticker of the right face would do, so for
// that the centre stands for the whole face. If only one sticker is right, it is the
// piece that has it.
export const findAnswers = (question, places) =>
  places.filter((piece) => {
    if (question.sticker) {
      return piece.part
        ? isPartAt(piece.part, question.letterKind, question.sticker)
        : piece.place === findSticker(question).place;
    }
    return QUESTIONS[question.id].words === "letter"
      ? piece.name === question.letter
      : isAnswer(question, piece);
  });
