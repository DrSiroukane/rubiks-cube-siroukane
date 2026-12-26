import EventEmitter from "events";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as L from "./logic";
import { solveLikeBeginner } from "./lessons/beginnerSolver";
import { solveFast, solveFully } from "./lessons/fastSolver";
import { solveBig } from "./lessons/bigSolver";
import { solveHuge } from "./lessons/hugeSolver";
import { solveHugeYau } from "./lessons/hugeYauSolver";
import { solveYau } from "./lessons/yauSolver";
import { solveBigShortest } from "./lessons/bigShortest";
import { solveHugeInBackground } from "./lessons/hugeInBackground";
import { solveMiniShortest } from "./lessons/miniShortest";
import { solveMini, solveMiniFast } from "./lessons/miniSolver";
import { getShownLetter } from "./pyramid/pyramidColours";
import * as pyramidMoves from "./pyramid/pyramidMoves";
import { createPyramidShape } from "./pyramid/pyramidShape";
import { solvePyramid } from "./pyramid/pyramidSolver";
import { findTouchedPoint, listenToSwipes } from "./swipe";
import { listenToTaps } from "./taps";
import { createMovePlayer } from "./logic/movePlayer";
import { getBigMoves } from "./logic/bigMoves";
import * as moves3x3 from "./logic/moves3x3";
import * as N from "./logic/notation";
import { initializeSolver, solve3x3, solveCube } from "./logic/solver";
import * as U from "./logic/utils";
import { toggleFullscreen } from "./fullscreen";
import { prefersLessMotion } from "./lessMotion";
import { createFrontLabel } from "./frontLabel";
import { createStickerLetters } from "./blind/stickerLetters";
import { findLettersOfPiece } from "./lessons/blindLetters";
import { hasClock } from "./lessons/clock";
import { SIGNS } from "./signs/shapes";
import { createStickerSigns } from "./signs/stickerSigns";
import { createTurnArrows } from "./turnArrows";
import { createTurnClock } from "./turnClock";
import { getSwipedTurn } from "./turnModes";
import { playTurnSound } from "./turnSound";

const url = new URL(document.location);
const searchParams = url.searchParams;

const queryParamInt = (paramName, min, max, defaultValue) => {
  const clamp = (v) => {
    const localMin = min !== undefined ? min : Number.MIN_SAFE_INTEGER;
    const localMax = max !== undefined ? max : Number.MAX_SAFE_INTEGER;
    return Math.max(localMin, Math.min(localMax, v));
  };
  if (!searchParams.has(paramName)) return clamp(defaultValue);
  const valueString = searchParams.get(paramName);
  const valueInteger = Number(valueString);
  const value = Number.isInteger(valueInteger) ? valueInteger : defaultValue;
  return clamp(value);
};

const COLOR_TABLE = {
  U: new THREE.Color("blue"),
  D: new THREE.Color("green"),
  L: new THREE.Color("red"),
  R: new THREE.Color("darkorange"),
  F: new THREE.Color("yellow"),
  B: new THREE.Color("ghostwhite"),
  "-": new THREE.Color(0x282828),
};

// The same cube, held the way it is taught: white below and yellow on top.
const PLAYER_COLOR_TABLE = {
  ...COLOR_TABLE,
  U: COLOR_TABLE.F,
  D: COLOR_TABLE.B,
  F: COLOR_TABLE.D,
  B: COLOR_TABLE.U,
  hidden: new THREE.Color(0x555555),
};

// The pieces to watch get a bright rim. The others that matter get a bit darker, but
// their colours are still easy to tell apart. The rest loses its colour.
const FOCUS_COLOR = new THREE.Color(0xff40ff);
const FADED = 0.6;
const FADED_BODY = 0.3;

// How much is left of the colours that do not matter, if they are dim instead of grey.
// With less, blue and green would look black, and white would look grey.
const DIM_PARTS = { U: 0.1, D: 0.1, L: 0.07, R: 0.07, F: 0.06, B: 0.14 };
const DIM_COLORS = new Map(
  Object.entries(DIM_PARTS).map(([letter, part]) => [
    COLOR_TABLE[letter],
    COLOR_TABLE[letter].clone().multiplyScalar(part),
  ])
);

const isDim = (color) => [...DIM_COLORS.values()].includes(color);

// The dim colour of "U" is under "dimU".
const addDimColors = (table) => ({
  ...table,
  ...Object.fromEntries(
    Object.entries(table)
      .filter(([, color]) => DIM_COLORS.has(color))
      .map(([letter, color]) => [`dim${letter}`, DIM_COLORS.get(color)])
  ),
});

// The rims of the pieces of a question.
const MARK_COLORS = {
  asked: FOCUS_COLOR,
  right: new THREE.Color(0x30ff50),
  wrong: new THREE.Color(0xff2020),
};
const GREY = new THREE.Color(0x3a3a3a);

// The turns of the user are never slower than this, however slowly they watch.
const USER_SPEED = 400;

// Many turns that wait for each other, such as a whole algorithm from one key, go
// faster than this up to so many times.
const MAX_HURRY = 4;

// While playing, each move waits a little so that its arrow can be seen first.
// This is a part of the time of a quarter turn.
const ARROW_TIME = 0.4;

// With a clock, the hand stays at its new place for a moment after the turn.
const CLOCK_TIME = 1.2;

// A pyramid has green in front, yellow below, red on the left and blue on the right.
const PYRAMID_COLOR_TABLE = {
  F: COLOR_TABLE.D,
  D: COLOR_TABLE.F,
  L: COLOR_TABLE.L,
  R: COLOR_TABLE.U,
  "-": COLOR_TABLE["-"],
  hidden: PLAYER_COLOR_TABLE.hidden,
};

// How far the camera goes around the cube to look from a side. The normal ones are
// where the cube starts, and the mirror image of that.
const FAR_ANGLE = 0.7;
const SIDE_ANGLES = {
  right: (angle) => angle,
  left: (angle) => -angle,
  farRight: () => FAR_ANGLE,
  farLeft: () => -FAR_ANGLE,
};

// The same for lessons that are about one face, which is seen almost from the front.
// These also say how high the camera is.
const FACE_LOOKS = {
  U: { angle: 0.32, height: 0.95 },
  D: { angle: 0.32, height: -0.85 },
  L: { angle: -0.95, height: 0.3 },
  R: { angle: 0.95, height: 0.3 },
  F: { angle: 0.2, height: 0.2 },
  B: { angle: Math.PI - 0.4, height: 0.3 },
};

// Low enough to see all of the bottom.
const HEIGHT_BELOW = -0.75;

// In seconds. A long way takes longer.
const GLIDE_TIME = 0.6;
const GLIDE_SPEED = 2;
const MAX_GLIDE_STEP = 0.05;

// Moves the camera all the time while the user reads. It either goes around the
// cube, up and down, or only a little to both sides. The angles are in radians, and
// the speeds in radians per second.
const swing = (from, size, speed, time) =>
  size *
  Math.sin(Math.asin(THREE.MathUtils.clamp(from / size, -1, 1)) + speed * time);

const TOURS = {
  around: (from, time) => ({
    angle: from.angle + 0.35 * time,
    height: swing(from.height, 0.55, 0.3, time),
  }),
  // Far enough to see the back from both sides, and always back to the front.
  aside: (from, time) => ({
    angle: swing(from.angle, 1.9, 0.35, time),
    height: from.height,
  }),
  sway: (from, time) => ({
    angle: swing(from.angle, 0.7, 0.5, time),
    height: from.height + 0.12 * Math.sin(0.4 * time),
  }),
};

// Once around the cube before the moves go on. It stops at each side for a moment, so
// that there is time to see it. In seconds.
const QUARTER_TIME = 1.8;
const REST_TIME = 0.7;
const ROUND = "round";

const countSides = (time, numSides) => {
  const numDone = Math.floor(time / (QUARTER_TIME + REST_TIME));
  const timeLeft = time - numDone * (QUARTER_TIME + REST_TIME);
  const part = THREE.MathUtils.smoothstep(timeLeft, 0, QUARTER_TIME);
  return Math.min(numSides, numDone + part);
};

// How far the user must move the camera to have chosen where to look from.
const MIN_LOOK = 0.05;

// Below this part of the distance to the camera, a face is seen too much from aside.
const MIN_IN_SIGHT = 0.1;

// Starts slowly.
const easeIn = (time) => (time < 1 ? time ** 2 / 2 : time - 0.5);

// For each size of cube.
const SOLVERS = {
  2: { beginner: solveMini, fast: solveMiniFast },
  3: { beginner: solveLikeBeginner, fast: solveFast, full: solveFully },
  4: { beginner: solveBig, fast: solveYau },
  5: { beginner: solveHuge, fast: solveHugeYau },
  [pyramidMoves.PYRAMID]: { beginner: solvePyramid },
};

const threeApp = ({
  cubeSize = 3,
  cubeSizeLocked = false,
  playerEnabled = false,
  animationSpeed = 400,
  scrambleMoves = 75,
  autoRotate = false,
  autoRotateSpeed = 1.0,
  axesEnabled = false,
  showMoveLabels = true,
} = {}) => {
  // What is not the same for a pyramid.
  const shape = cubeSize === pyramidMoves.PYRAMID ? createPyramidShape() : null;

  // Not shiny, as a light that shines on a sticker makes it look white.
  const pieceMaterial =
    shape?.material ?? new THREE.MeshLambertMaterial({ vertexColors: true });

  const globals = {
    container: undefined,
    pieceGeometry: undefined,
    cube: undefined,
    renderer: undefined,
    camera: undefined,
    scene: undefined,
    puzzleGroup: undefined,
    animationGroup: undefined,
    axesHelper: undefined,
    controls: undefined,
    timer: undefined,
    animationMixer: undefined,
    cubeSize,
    animationSpeed,
    axesEnabled: false,
    showMoveLabels,
    scrambleMoves,
    scrambleEnabled: false,
    animationFrameId: undefined,
    solutionTimeoutId: undefined,
    playerMoves: [],
    playerStartCube: undefined,
    playerHasSolution: false,
    solutionParts: [],
    // Where play stops, until the user goes on.
    stops: [],
    // The moves before those of the player.
    setup: "",
    shownCase: undefined,
    canSwipe: true,
    canTap: false,
    isUserTurning: false,
    isStickerShown: () => true,
    // What is written on some stickers: { A: "A", ... }.
    letters: {},
    // On a 3x3, only the corners or the edges have them.
    letterKind: "corners",
    // Nothing can be seen, like with a blindfold.
    isCovered: false,
    focus: null,
    marks: {},
    // Whether the stickers that do not matter are dim instead of grey.
    hasDimColours: false,
    areArrowsEnabled: false,
    hintedMove: null,
    // True for a clock on the face that turns, or { move, hasPath } for one that stays.
    clock: null,
    side: "right",
    glide: null,
    tour: null,
    // Where to look at all sides before the move, and the move that waits for it.
    lookPositions: new Set(),
    waitingMove: null,
    isLookShown: false,
    hasUserLook: false,
    turnMode: "layers",
    solveMethod: "beginner",
    disposed: false,
  };

  // With the player, a 2x2 is a 3x3 of which only the corners are drawn.
  let isMini = playerEnabled && cubeSize === 2;

  const getLogicSize = () => (isMini ? 3 : globals.cubeSize);

  const getSolvedPieces = () =>
    shape ? pyramidMoves.getSolvedPyramid() : L.getSolvedCube(getLogicSize());

  // For the distance of the camera.
  const getWidth = () => shape?.size ?? globals.cubeSize;

  const pickMoves = () => {
    if (shape) return pyramidMoves;
    return playerEnabled && globals.cubeSize > 3
      ? getBigMoves(globals.cubeSize)
      : moves3x3;
  };

  let cubeMoves = pickMoves();

  const turnArrows = createTurnArrows();
  const turnClock = createTurnClock();
  const frontLabel = createFrontLabel();
  const stickerSigns = createStickerSigns();
  const stickerLetters = createStickerLetters();

  const setFrontLabel = (text) => frontLabel.setText(text, globals.container);

  const isDrawn = ({ x, y, z }) => !isMini || (x && y && z);

  const SETTINGS_CHANGED_EVENT_NAME = "settings-changed";
  const MOVE_STEP_CHANGED_EVENT_NAME = "move-step-changed";
  const PLAYER_CHANGED_EVENT_NAME = "player-changed";
  const LOCKED_SWIPE_EVENT_NAME = "locked-swipe";
  const TAP_EVENT_NAME = "tap";

  const eventEmitter = new EventEmitter();

  const addLockedSwipeListener = (listener) =>
    eventEmitter.on(LOCKED_SWIPE_EVENT_NAME, listener);

  const removeLockedSwipeListener = (listener) =>
    eventEmitter.off(LOCKED_SWIPE_EVENT_NAME, listener);

  const addTapListener = (listener) =>
    eventEmitter.on(TAP_EVENT_NAME, listener);

  const removeTapListener = (listener) =>
    eventEmitter.off(TAP_EVENT_NAME, listener);

  const addSettingsChangedListener = (listener) =>
    eventEmitter.on(SETTINGS_CHANGED_EVENT_NAME, listener);

  const removeSettingsChangedListener = (listener) =>
    eventEmitter.off(SETTINGS_CHANGED_EVENT_NAME, listener);

  const addMoveStepChangedListener = (listener) =>
    eventEmitter.on(MOVE_STEP_CHANGED_EVENT_NAME, listener);

  const removeMoveStepChangedListener = (listener) =>
    eventEmitter.off(MOVE_STEP_CHANGED_EVENT_NAME, listener);

  const addPlayerChangedListener = (listener) =>
    eventEmitter.on(PLAYER_CHANGED_EVENT_NAME, listener);

  const removePlayerChangedListener = (listener) =>
    eventEmitter.off(PLAYER_CHANGED_EVENT_NAME, listener);

  const emitMoveStep = (moveStep) =>
    eventEmitter.emit(MOVE_STEP_CHANGED_EVENT_NAME, moveStep);

  const formatMoveLabel = (move) => {
    try {
      return N.moveToNotation(move, globals.cubeSize);
    } catch {
      return `#${move.id}`;
    }
  };

  const getSettings = () => {
    return {
      cubeSize: globals.cubeSize,
      animationSpeed: globals.animationSpeed,
      autoRotate: globals.controls.autoRotate,
      autoRotateSpeed: globals.controls.autoRotateSpeed,
      axesEnabled: globals.axesEnabled,
      showMoveLabels: globals.showMoveLabels,
      scrambleMoves: globals.scrambleMoves,
      scrambleEnabled: globals.scrambleEnabled,
      solveMethod: globals.solveMethod,
      turnMode: globals.turnMode,
    };
  };

  const emitSettingsChanged = () => {
    eventEmitter.emit(SETTINGS_CHANGED_EVENT_NAME, getSettings());
  };

  const BEFORE_DELAY = queryParamInt("beforeDelay", 0, 5000, 2000);

  const makeRotationMatrix4 = (rotationMatrix3) => {
    const n11 = rotationMatrix3.get([0, 0]);
    const n12 = rotationMatrix3.get([1, 0]);
    const n13 = rotationMatrix3.get([2, 0]);
    const n21 = rotationMatrix3.get([0, 1]);
    const n22 = rotationMatrix3.get([1, 1]);
    const n23 = rotationMatrix3.get([2, 1]);
    const n31 = rotationMatrix3.get([0, 2]);
    const n32 = rotationMatrix3.get([1, 2]);
    const n33 = rotationMatrix3.get([2, 2]);
    return new THREE.Matrix4().set(
      n11,
      n12,
      n13,
      0,
      n21,
      n22,
      n23,
      0,
      n31,
      n32,
      n33,
      0,
      0,
      0,
      0,
      1
    );
  };

  const loadGeometry = (url) =>
    new Promise((resolve, reject) => {
      const loader = new GLTFLoader();
      loader.load(
        url,
        (gltf) => {
          const bufferGeometry = gltf.scene.children[0].geometry;
          resolve(bufferGeometry.toNonIndexed());
        },
        undefined,
        reject
      );
    });

  const pickColorTable = () => {
    if (shape) {
      return Object.fromEntries(
        Object.keys(PYRAMID_COLOR_TABLE).map((letter) => [
          letter,
          PYRAMID_COLOR_TABLE[getShownLetter(letter)],
        ])
      );
    }
    return playerEnabled ? PLAYER_COLOR_TABLE : COLOR_TABLE;
  };

  const colorTable = addDimColors(pickColorTable());

  const lookupColorForFaceNormal = (piece, normalX, normalY, normalZ) => {
    if (U.closeTo(normalY, 1)) return colorTable[piece.faces.up];
    if (U.closeTo(normalY, -1)) return colorTable[piece.faces.down];
    if (U.closeTo(normalX, -1)) return colorTable[piece.faces.left];
    if (U.closeTo(normalX, 1)) return colorTable[piece.faces.right];
    if (U.closeTo(normalZ, 1)) return colorTable[piece.faces.front];
    if (U.closeTo(normalZ, -1)) return colorTable[piece.faces.back];
    return colorTable["-"];
  };

  const addFocus = (piece, color) => {
    const isBody = color === colorTable["-"];
    const mark = globals.marks[piece.id];
    if (mark) return isBody ? MARK_COLORS[mark] : color;
    if (!globals.focus) return color;
    const { ids, shownIds } = globals.focus;
    if (ids.includes(piece.id)) return isBody ? FOCUS_COLOR : color;
    if (isBody) return color.clone().multiplyScalar(FADED_BODY);
    if (isDim(color)) return color;
    if (color === colorTable.hidden) return GREY;
    if (shownIds.includes(piece.id)) {
      return color.clone().multiplyScalar(FADED);
    }
    return globals.hasDimColours ? DIM_COLORS.get(color) : GREY;
  };

  // The other cube has the same colours on other faces.
  const findSign = (sticker) =>
    Object.keys(SIGNS).find(
      (letter) => PLAYER_COLOR_TABLE[letter] === colorTable[sticker]
    );

  // Not on the grey or dim stickers, as those do not matter.
  // The letters are those of the places where the stickers belong. Where there is one,
  // there is no room for a sign.
  const updateSigns = (uiPiece, piece) => {
    const texts = getTexts(piece.id);
    const isGrey = (sticker) => {
      if (globals.marks[piece.id]) return false;
      const color = addFocus(piece, colorTable[sticker]);
      return color === GREY || isDim(color);
    };
    stickerSigns.update(
      uiPiece,
      Object.fromEntries(
        Object.entries(piece.faces)
          .filter(
            ([face, sticker]) =>
              sticker !== "-" && !texts[face] && !isGrey(sticker)
          )
          .map(([face, sticker]) => [face, findSign(sticker)])
      ),
      shape && ((face) => shape.getSignPlaces(piece)[face])
    );
    stickerLetters.add(uiPiece, texts);
  };

  // What is written on each face of a piece.
  const getTexts = (pieceId) => {
    if (globals.isCovered || Object.keys(globals.letters).length === 0) {
      return {};
    }
    const piece = getSolvedPieces().find(({ id }) => id === pieceId);
    const letters = findLettersOfPiece(globals.letterKind, piece);
    return Object.fromEntries(
      Object.entries(piece.faces)
        .map(([face, side]) => [face, globals.letters[letters[side]]])
        .filter(([, text]) => text)
    );
  };

  const setLetters = (letters) => {
    if (JSON.stringify(letters) === JSON.stringify(globals.letters)) return;
    globals.letters = letters;
    paintPieces();
  };

  const setCovered = (value) => {
    if (value === globals.isCovered) return;
    globals.isCovered = value;
    paintPieces();
  };

  const setSigns = (value) => {
    stickerSigns.setOn(value);
    paintPieces();
  };

  const setGeometryVertexColors = (piece) => {
    if (shape) {
      return shape.makePieceGeometry(piece, (letter) =>
        addFocus(piece, colorTable[letter])
      );
    }
    const pieceGeoemtry = globals.pieceGeometry.clone();
    const normalAttribute = pieceGeoemtry.getAttribute("normal");

    const colors = [];

    for (
      let normalIndex = 0;
      normalIndex < normalAttribute.count;
      normalIndex += 3
    ) {
      const baseIndex = normalIndex * normalAttribute.itemSize;
      const normalX = normalAttribute.array[baseIndex];
      const normalY = normalAttribute.array[baseIndex + 1];
      const normalZ = normalAttribute.array[baseIndex + 2];

      const color = addFocus(
        piece,
        lookupColorForFaceNormal(piece, normalX, normalY, normalZ)
      );

      colors.push(color.r, color.g, color.b);
      colors.push(color.r, color.g, color.b);
      colors.push(color.r, color.g, color.b);
    }

    pieceGeoemtry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(colors, 3)
    );

    return pieceGeoemtry;
  };

  const recreateUiPieces = () => {
    globals.cube = getSolvedPieces();
    createUiPieces();
  };

  const clearUiPieces = () => {
    turnArrows.hide();
    for (const group of [globals.puzzleGroup, globals.animationGroup]) {
      group.children.forEach((uiPiece) => uiPiece.geometry.dispose());
      group.clear();
    }
  };

  const createUiPieces = () => {
    globals.cube.filter(isDrawn).forEach((piece) => {
      const uiPiece = createUiPiece(piece);
      globals.puzzleGroup.add(uiPiece);
    });
  };

  const createUiPiece = (piece) => {
    const pieceGeometryWithColors = setGeometryVertexColors(piece);
    const uiPiece = new THREE.Mesh(pieceGeometryWithColors, pieceMaterial);
    if (!shape) uiPiece.scale.set(0.5, 0.5, 0.5);
    uiPiece.userData = piece.id;
    updateSigns(uiPiece, piece);
    resetUiPiece(uiPiece, piece);
    return uiPiece;
  };

  const resetUiPiece = (uiPiece, piece) => {
    const isEvenSizedCube = globals.cubeSize % 2 === 0;
    const adjustValue = (v) =>
      isMini ? v / 2 : isEvenSizedCube ? (v < 0 ? v + 0.5 : v - 0.5) : v;
    // The pieces of a pyramid are made where they belong, and only turn.
    if (!shape) {
      uiPiece.position.x = adjustValue(piece.x);
      uiPiece.position.y = adjustValue(piece.y);
      uiPiece.position.z = adjustValue(piece.z);
    }
    uiPiece.setRotationFromMatrix(makeRotationMatrix4(piece.accTransform3));
    stickerLetters.makeUpright(uiPiece);
  };

  // While a layer turns, its pieces are in the other group.
  const findUiPiece = (piece) =>
    [globals.puzzleGroup, globals.animationGroup]
      .flatMap((group) => group.children)
      .find((child) => child.userData === piece.id);

  const resetUiPieces = (cube) => {
    cube.filter(isDrawn).forEach((piece) => {
      const uiPiece = findUiPiece(piece);
      resetUiPiece(uiPiece, piece);
    });
  };

  const animate = (timestamp) => {
    globals.animationFrameId = window.requestAnimationFrame(animate);
    globals.timer.update(timestamp);
    const delta = globals.timer.getDelta() * globals.animationMixer.timeScale;
    updateCamera(delta);
    globals.controls.update(delta);
    globals.animationMixer.update(delta);
    globals.renderer.render(globals.scene, globals.camera);
    frontLabel.update(globals, shape?.getFrontSpot);
  };

  const movePiecesBetweenGroups = (uiPieces, fromGroup, toGroup) => {
    if (uiPieces.length) {
      fromGroup.remove(...uiPieces);
      toGroup.add(...uiPieces);
    }
  };

  // How many turns of the user still have to be made.
  const countWaiting = () =>
    globals.playerHasSolution
      ? 1
      : globals.playerMoves.length - player.getState().position;

  const getAnimationSpeed = () => {
    if (!globals.isUserTurning) return globals.animationSpeed;
    const hurry = THREE.MathUtils.clamp(countWaiting() / 2, 1, MAX_HURRY);
    return Math.min(USER_SPEED / hurry, globals.animationSpeed);
  };

  const makeQuaternion = ({ rotationMatrix3 }) =>
    new THREE.Quaternion().setFromRotationMatrix(
      makeRotationMatrix4(rotationMatrix3)
    );

  // A half turn ends the same in both directions. With the player it goes the same
  // way as a quarter turn with that letter.
  const getTurnQuaternion = (move) => {
    const quaternion = makeQuaternion(move);
    if (!playerEnabled || move.numTurns !== 2) return quaternion;
    const letter = cubeMoves.formatMove(move).replace(/2$/, "");
    const quarterTurn = makeQuaternion(cubeMoves.parseMove(letter));
    const { x, y, z } = quarterTurn;
    const isOpposite =
      quaternion.x * x + quaternion.y * y + quaternion.z * z < 0;
    return isOpposite ? quaternion.conjugate() : quaternion;
  };

  const createAnimationClip = (move) => {
    const numTurns = move.numTurns;
    const quarterTurnTime = getAnimationSpeed() / 1000;
    const isArrowNew = areArrowsShown() && player.getState().isPlaying;
    const t0 = isArrowNew ? ARROW_TIME * quarterTurnTime : 0;
    const t1 = t0 + numTurns * quarterTurnTime;
    const t2 = t1 + (getClock() ? CLOCK_TIME * quarterTurnTime : 0);
    const times = [0, t0, t1, t2];
    const values = [];
    const startQuaternion = new THREE.Quaternion();
    const endQuaternion = getTurnQuaternion(move);
    startQuaternion.toArray(values, values.length);
    startQuaternion.toArray(values, values.length);
    endQuaternion.toArray(values, values.length);
    endQuaternion.toArray(values, values.length);
    const duration = -1;
    const tracks = [
      new THREE.QuaternionKeyframeTrack(".quaternion", times, values),
    ];
    return new THREE.AnimationClip(move.id, duration, tracks);
  };

  const animateMoves = (moves, nextMoveIndex = 0, context = {}) => {
    const { scrambleTotal } = context;
    const move = moves[nextMoveIndex];

    if (!move) {
      if (globals.showMoveLabels) {
        emitMoveStep(null);
      }
      setScrambleEnabled(false);
      return;
    }

    if (globals.showMoveLabels) {
      emitMoveStep({
        step: nextMoveIndex + 1,
        total: moves.length,
        notation: formatMoveLabel(move),
        scrambleTotal,
      });
    }

    animateMove(move, () => animateMoves(moves, nextMoveIndex + 1, context));
  };

  // Returns a function that cancels the animation.
  const animateMove = (move, onDone) => {
    const pieces = L.getPieces(globals.cube, move.coordsList);
    const uiPieces = pieces.filter(isDrawn).map(findUiPiece);
    movePiecesBetweenGroups(
      uiPieces,
      globals.puzzleGroup,
      globals.animationGroup
    );

    const onFinished = () => {
      globals.animationMixer.removeEventListener("finished", onFinished);
      movePiecesBetweenGroups(
        uiPieces,
        globals.animationGroup,
        globals.puzzleGroup
      );
      globals.cube = move.makeMove(globals.cube);
      const rotationMatrix3 = move.rotationMatrix3;
      const rotationMatrix4 = makeRotationMatrix4(rotationMatrix3);
      for (const uiPiece of uiPieces) {
        uiPiece.applyMatrix4(rotationMatrix4);
      }
      onDone();
    };

    globals.animationMixer.addEventListener("finished", onFinished);

    const animationClip = createAnimationClip(move);
    const clipAction = globals.animationMixer.clipAction(
      animationClip,
      globals.animationGroup
    );
    clipAction.setLoop(THREE.LoopOnce);
    clipAction.play();

    return () => {
      clipAction.stop();
      globals.animationMixer.removeEventListener("finished", onFinished);
      movePiecesBetweenGroups(
        uiPieces,
        globals.animationGroup,
        globals.puzzleGroup
      );
    };
  };

  const player = createMovePlayer({
    animateMove: (index, direction, onDone) => {
      const move = globals.playerMoves[index];
      const start = () =>
        animateMove(
          direction > 0 ? move : cubeMoves.getOppositeMove(move),
          () => {
            // Holding the cube in another way makes no sound.
            if (!/^[xyz]/.test(cubeMoves.formatMove(move))) playTurnSound();
            onDone();
          }
        );
      if (direction > 0) lookRoundAt(index);
      return isLookingRound() ? waitForLook(start) : start();
    },
    showPosition: (position) => {
      globals.cube = L.makeMoves(
        globals.playerMoves.slice(0, position),
        globals.playerStartCube
      );
      resetUiPieces(globals.cube);
    },
    onChange: () => {
      updateArrows();
      const { direction, isPlaying } = player.getState();
      if (direction === 0 && !isPlaying) {
        globals.puzzleGroup.children.forEach(stickerLetters.makeUpright);
      }
      eventEmitter.emit(PLAYER_CHANGED_EVENT_NAME, getPlayerState());
    },
  });

  const areArrowsShown = () =>
    globals.areArrowsEnabled && globals.playerHasSolution;

  // The move that comes next, or the one that is being made. For a user who makes
  // the moves, only the next one of a hint.
  const getArrowMove = () => {
    // They would hide what there is to see on the sides.
    if (globals.isLookShown) return undefined;
    const { position, direction } = player.getState();
    if (direction === 0 && globals.hintedMove) return globals.hintedMove;
    if (!areArrowsShown() || direction < 0) return undefined;
    return globals.playerMoves[position];
  };

  // The clock for the move that comes next, or the one that is being made.
  const getClock = () => {
    if (globals.clock !== true) return globals.clock;
    const { position, direction } = player.getState();
    const next = direction < 0 ? null : globals.playerMoves[position];
    const move = next && cubeMoves.formatMove(next);
    return hasClock(move) ? { move } : null;
  };

  const updateClock = () => {
    const clock = getClock();
    if (!clock) {
      turnClock.hide();
      return;
    }
    turnClock.show({ ...clock, cubeSize: globals.cubeSize });
    globals.scene.add(turnClock.face);
    globals.animationGroup.add(turnClock.hand);
  };

  const setClock = (clock) => {
    globals.clock = clock;
    updateClock();
  };

  // The arrows are in the group that turns, so they turn along with the layers.
  const updateArrows = () => {
    updateClock();
    const move = getArrowMove();
    if (!move) {
      turnArrows.hide();
      return;
    }
    turnArrows.show({
      quaternion: getTurnQuaternion(move),
      positions: L.getPieces(globals.cube, move.coordsList)
        .filter(isDrawn)
        .map((piece) => findUiPiece(piece).position),
      cubeSize: globals.cubeSize,
      numTurns: move.numTurns,
      places: shape?.placeArrows(move),
    });
    globals.animationGroup.add(turnArrows.group);
  };

  // Shows an arrow for this move, or for none.
  const setHintedMove = (notation) => {
    globals.hintedMove = notation ? cubeMoves.parseMove(notation) : null;
    updateArrows();
  };

  const setArrowsEnabled = (value) => {
    globals.areArrowsEnabled = value;
    updateArrows();
  };

  const getPlayerState = () => {
    const state = player.getState();
    return {
      ...state,
      notations: globals.playerMoves.map(cubeMoves.formatMove),
      cube: globals.cube,
      shownCase: globals.shownCase,
      hasSolution: globals.playerHasSolution,
      solutionParts: globals.playerHasSolution ? globals.solutionParts : [],
      isSolved:
        state.direction === 0 &&
        (isMini ? moves3x3.isMiniSolved : cubeMoves.isSolvedHoweverHeld)(
          globals.cube
        ),
    };
  };

  const loadPlayer = (moves, hasSolution = false) => {
    // Stop any animation first, as it uses the current moves.
    player.cancel();
    globals.playerMoves = moves;
    globals.playerHasSolution = hasSolution;
    globals.playerStartCube = globals.cube;
    player.load(moves.length);
  };

  // Greys out the stickers that do not matter, or makes them dim.
  const paintPieces = () => {
    const { isCovered } = globals;
    const isStickerShown = isCovered ? () => false : globals.isStickerShown;
    getSolvedPieces()
      .filter(isDrawn)
      .forEach((piece) => {
        const uiPiece = findUiPiece(piece);
        const faces = Object.fromEntries(
          Object.entries(piece.faces).map(([face, sticker]) => [
            face,
            sticker === "-" || isStickerShown(piece, sticker)
              ? sticker
              : globals.hasDimColours && !isCovered
                ? `dim${sticker}`
                : "hidden",
          ])
        );
        uiPiece.geometry.dispose();
        uiPiece.geometry = setGeometryVertexColors({ ...piece, faces });
        updateSigns(uiPiece, { ...piece, faces });
      });
  };

  // Lights up some pieces: { ids, shownIds }. The shown ones keep a soft colour, and
  // the others get grey. Without a focus they all look the same.
  const setFocus = (focus) => {
    if (JSON.stringify(focus) === JSON.stringify(globals.focus)) return;
    globals.focus = focus;
    paintPieces();
  };

  const setDimColours = (value) => {
    if (value === globals.hasDimColours) return;
    globals.hasDimColours = value;
    // There may be nothing to paint yet.
    if (globals.pieceGeometry) paintPieces();
  };

  // Gives some pieces a coloured rim, and leaves the others as they are: { id: "right" }.
  const setMarks = (marks) => {
    globals.marks = marks;
    paintPieces();
  };

  // The trainer and the daily review can go from any cube to any other.
  const showCubeSize = (value) => {
    if (value === globals.cubeSize) return;
    globals.cubeSize = value;
    isMini = value === 2;
    cubeMoves = pickMoves();
    changeCubeSize();
    emitSettingsChanged();
  };

  // Shows a cube mixed up by the setup, with the moves ready in the player.
  // The id tells later player states which case they are about.
  const showCase = ({
    id,
    cubeSize = globals.cubeSize,
    setup,
    moves,
    parts = [],
    isStickerShown,
    isFromBelow,
    tour,
    lookPositions = [],
    canSwipe,
    canTap = false,
    clock = null,
    letters = {},
    letterKind = "corners",
  }) => {
    player.cancel();
    showCubeSize(cubeSize);
    globals.solutionParts = parts;
    globals.shownCase = id;
    globals.canSwipe = canSwipe;
    globals.canTap = canTap;
    globals.cube = cubeMoves.makeCube(setup);
    resetUiPieces(globals.cube);
    globals.isStickerShown = isStickerShown;
    globals.focus = null;
    globals.marks = {};
    globals.hintedMove = null;
    globals.clock = clock;
    globals.letters = letters;
    globals.letterKind = letterKind;
    globals.isCovered = false;
    paintPieces();
    globals.controls.reset();
    if (FACE_LOOKS[globals.side]) globals.side = "right";
    positionCamera(isFromBelow);
    if (tour && !prefersLessMotion()) globals.tour = { kind: tour, time: 0 };
    globals.hasUserLook = false;
    globals.lookPositions = new Set(prefersLessMotion() ? [] : lookPositions);
    // While the user reads what the moves are for.
    lookRoundAt(0);
    loadPlayer(cubeMoves.parseAlgorithm(moves), moves !== "");
  };

  const findTouched = ({ x, y }) =>
    shape.findTouched(
      globals.camera,
      new THREE.Vector2(x, y),
      globals.puzzleGroup.children
    );

  // Finds the piece and the face under a tap.
  const tapPiece = (screenPosition) => {
    if (!globals.canTap) return;
    if (shape) {
      const touched = findTouched(screenPosition);
      if (touched) eventEmitter.emit(TAP_EVENT_NAME, touched);
      return;
    }
    const point = findTouchedPoint(
      globals.camera,
      screenPosition,
      globals.cubeSize
    );
    if (!point) return;
    const { userData } = globals.puzzleGroup.children.reduce((best, uiPiece) =>
      uiPiece.position.distanceTo(point) < best.position.distanceTo(point)
        ? uiPiece
        : best
    );
    const axis = ["x", "y", "z"].reduce((best, other) =>
      Math.abs(point[other]) > Math.abs(point[best]) ? other : best
    );
    const face = { x: "LR", y: "DU", z: "BF" }[axis][point[axis] > 0 ? 1 : 0];
    eventEmitter.emit(TAP_EVENT_NAME, { id: userData, face });
  };

  const turnBySwipe = (swipedNotation) => {
    const notation = getSwipedTurn(swipedNotation, globals.turnMode);
    if (notation) turn(notation);
    else eventEmitter.emit(LOCKED_SWIPE_EVENT_NAME);
  };

  // Makes a move chosen by the user. It counts as a step of the solution if it is
  // the right one. If not, it replaces the moves that have not been made yet.
  const turn = (notation) => {
    // A question is about the cube as it is.
    if (globals.scrambleEnabled || globals.canTap) return;
    // A 2x2 has no middle layers.
    if (isMini && !/^[UDLRFBxyz]/.test(notation)) return;
    // The keyboard also has the letters of a cube.
    if (shape && !shape.isMove(notation)) return;
    endLook();
    globals.isUserTurning = true;
    globals.hintedMove = null;
    const move = cubeMoves.parseMove(notation);
    const position = player.getRestingPosition();
    const nextMove = globals.playerMoves[position];
    if (nextMove?.id === move.id) {
      player.stepForward();
      return;
    }
    const quarterTurns = nextMove && cubeMoves.splitHalfTurn(nextMove, move);
    if (!quarterTurns) globals.playerHasSolution = false;
    globals.playerMoves = [
      ...globals.playerMoves.slice(0, position),
      ...(quarterTurns
        ? [...quarterTurns, ...globals.playerMoves.slice(position + 1)]
        : [move]),
    ];
    player.replaceNext(globals.playerMoves.length);
  };

  // Without a solution, all the moves are those of the user.
  const watch = (action) => () => {
    globals.isUserTurning = !globals.playerHasSolution;
    action();
  };

  // Shows a cube mixed up by the setup, for the user to turn or to solve.
  const showSetup = (setup) => {
    player.cancel();
    globals.setup = setup;
    globals.cube = cubeMoves.makeCube(setup);
    resetUiPieces(globals.cube);
    loadPlayer([]);
  };

  // The moves that lead from a solved cube to the one that is shown now.
  const getSetup = () => {
    const { notations, position } = getPlayerState();
    return [globals.setup, ...notations.slice(0, position)].join(" ").trim();
  };

  // Other moves for the same cube, and the position to go to.
  const replaceSolution = ({ moves, parts, position }) => {
    player.cancel();
    globals.cube = globals.playerStartCube;
    globals.solutionParts = parts;
    loadPlayer(cubeMoves.parseAlgorithm(moves.join(" ")), true);
    player.seek(position);
  };

  const setStops = (positions) => {
    globals.stops = positions;
  };

  const play = () => {
    const position = player.getRestingPosition();
    player.play(globals.stops.find((stop) => stop > position));
  };

  // Finds a solution for the cube as it is now.
  const solve = () => {
    if (globals.scrambleEnabled) return;
    player.seek(player.getRestingPosition());
    if (getPlayerState().isSolved) return;
    globals.setup = getSetup();
    loadPlayer([]);
    globals.scrambleEnabled = true;
    emitSettingsChanged();
    globals.solutionTimeoutId = setTimeout(showSolution, 100, []);
  };

  const findPlayerSolution = async () => {
    globals.solutionParts = [];
    if (globals.solveMethod === "computer") {
      if (globals.cubeSize > 3) {
        const colours = cubeMoves.readColours(globals.cube);
        const solveShortest =
          globals.cubeSize === 4 ? solveBigShortest : solveHugeInBackground;
        return cubeMoves.parseAlgorithm(await solveShortest(colours));
      }
      return isMini
        ? cubeMoves.parseAlgorithm(solveMiniShortest(globals.cube))
        : solveCube(globals.cube);
    }
    const solveInParts = SOLVERS[globals.cubeSize][globals.solveMethod];
    globals.solutionParts = solveInParts(globals.cube);
    return cubeMoves.parseAlgorithm(
      globals.solutionParts.map(({ moves }) => moves).join(" ")
    );
  };

  const animateSolution = (solutionMoves, scrambleMoves) => {
    if (playerEnabled) {
      loadPlayer(solutionMoves, true);
      setScrambleEnabled(false);
      return;
    }
    animateMoves(solutionMoves, 0, { scrambleTotal: scrambleMoves.length });
  };

  const showSolutionByCheating = (scrambleMoves) => {
    const solutionMoves = scrambleMoves
      .map((move) => move.oppositeMoveId)
      .map((id) => L.lookupMoveId(globals.cubeSize, id))
      .reverse();
    console.log(
      `solution moves: ${solutionMoves.map((move) => move.id).join(" ")}`
    );
    animateSolution(solutionMoves, scrambleMoves);
  };

  const showSolution = async (scrambleMoves) => {
    if (playerEnabled || globals.cubeSize === 3) {
      try {
        const solutionMoves = playerEnabled
          ? await findPlayerSolution()
          : await solve3x3(scrambleMoves);
        // The user may have left the screen while the solver was loading.
        if (globals.disposed) return;
        console.log(
          `solution moves: ${solutionMoves.map(cubeMoves.formatMove).join(" ")}`
        );
        animateSolution(solutionMoves, scrambleMoves);
        return;
      } catch (error) {
        console.error("Solver failed, falling back to cheat-reverse:", error);
      }
    }
    if (globals.disposed) return;
    showSolutionByCheating(scrambleMoves);
  };

  const makeScramble = () => {
    if (shape) return pyramidMoves.makeScramble();
    return getLogicSize() === 3
      ? N.generateFaceTurnScramble(globals.scrambleMoves)
      : L.generateRandomScramble(globals.cubeSize, globals.scrambleMoves);
  };

  const scramble = () => {
    if (playerEnabled) loadPlayer([]);
    const scrambleMoves = makeScramble();
    console.log(
      `random moves: ${getLogicSize() === 3 ? N.formatSingmaster(scrambleMoves) : scrambleMoves.map((move) => move.id).join(" ")}`
    );
    globals.cube = L.makeMoves(scrambleMoves, getSolvedPieces());
    resetUiPieces(globals.cube);
    globals.solutionTimeoutId = setTimeout(
      showSolution,
      // The player has its own controls, so only leave time to draw the cube.
      playerEnabled ? 100 : BEFORE_DELAY,
      scrambleMoves
    );
  };

  const positionCamera = (isFromBelow = false) => {
    const cameraX = getWidth() + 1;
    const cameraY = getWidth() + 1;
    const cameraZ = getWidth() * 4;
    globals.camera.position.set(cameraX, cameraY, cameraZ);
    stopCamera();
    const { angle, height } = {
      ...getLook(),
      ...(shape && { height: shape.height }),
      ...getSideLook(),
    };
    setLook({ angle, height: isFromBelow ? HEIGHT_BELOW : height });
    globals.camera.lookAt(new THREE.Vector3(0, 0, 0));
  };

  // Most sides leave the height as it is.
  const getSideLook = () =>
    shape?.looks[globals.side] ??
    FACE_LOOKS[globals.side] ?? {
      angle: SIDE_ANGLES[globals.side](
        Math.atan2(globals.cubeSize + 1, globals.cubeSize * 4)
      ),
    };

  // How far the camera is around the cube, and how high above it.
  const getLook = () => {
    const { x, y, z } = globals.camera.position;
    return { angle: Math.atan2(x, z), height: Math.atan2(y, Math.hypot(x, z)) };
  };

  // Goes around the cube, up and down, but not closer.
  const setLook = ({ angle, height }) => {
    const distance = globals.camera.position.length();
    const flatDistance = distance * Math.cos(height);
    globals.camera.position.set(
      flatDistance * Math.sin(angle),
      distance * Math.sin(height),
      flatDistance * Math.cos(angle)
    );
  };

  const stopCamera = () => {
    globals.glide = null;
    globals.tour = null;
  };

  const updateGlide = (step) => {
    const { from, to, duration } = globals.glide;
    globals.glide.time += step;
    const part = Math.min(1, globals.glide.time / duration);
    const { lerp, smoothstep } = THREE.MathUtils;
    setLook({
      angle: lerp(from.angle, to.angle, smoothstep(part, 0, 1)),
      height: lerp(from.height, to.height, smoothstep(part, 0, 1)),
    });
    if (part === 1) globals.glide = null;
  };

  const updateTour = (step) => {
    globals.tour.from ??= getLook();
    globals.tour.time += step;
    const { kind, from, time } = globals.tour;
    if (kind === ROUND) {
      const numSides = shape?.numSides ?? 4;
      const numDone = countSides(time, numSides);
      const angle = from.angle + ((2 * Math.PI) / numSides) * numDone;
      setLook({ ...from, angle });
      if (numDone === numSides) globals.tour = null;
      return;
    }
    setLook(TOURS[kind](from, easeIn(time)));
  };

  const isLookingRound = () => globals.tour?.kind === ROUND;

  // Shows all the sides, but only once for each of these positions.
  const lookRoundAt = (position) => {
    if (!globals.lookPositions.delete(position)) return;
    globals.tour = { kind: ROUND, time: 0 };
  };

  // Returns a function that cancels the move, whether it has started or not.
  const waitForLook = (startMove) => {
    let cancelMove = null;
    globals.waitingMove = () => {
      globals.waitingMove = null;
      cancelMove = startMove();
    };
    return () => {
      if (!cancelMove) globals.waitingMove = null;
      cancelMove?.();
    };
  };

  // The user does not want to wait.
  const endLook = () => {
    if (!isLookingRound()) return;
    if (globals.waitingMove) player.seek(player.getState().position);
    globals.tour = null;
    setSide(globals.side, { isAgain: true });
  };

  const skipLook = (action) => () => {
    endLook();
    action();
  };

  // Stops at once, and does not make the move that is waiting.
  const pause = () => {
    if (globals.waitingMove) player.seek(player.getState().position);
    else player.pause();
  };

  const updateCamera = (delta) => {
    // Wait until a swipe has ended.
    if (globals.controls.enabled === false) return;
    // Do not jump after a frame that took long, such as when a solution is found.
    const step = Math.min(delta, MAX_GLIDE_STEP);
    if (globals.glide) updateGlide(step);
    else if (globals.tour) updateTour(step);
    if (globals.isLookShown !== isLookingRound()) {
      globals.isLookShown = isLookingRound();
      updateArrows();
    }
    if (!isLookingRound()) globals.waitingMove?.();
  };

  // Shows the cube from another side. Only the camera moves, so every layer keeps
  // its letter. isAgain turns back to it if the user has looked around since. When it
  // is the user's turn, the side that they have chosen stays.
  const setSide = (side, { isAgain = false, isUsersTurn = false } = {}) => {
    if (side === globals.side && !isAgain) return;
    if (isUsersTurn && globals.hasUserLook) return;
    globals.side = side;
    // Go there first, and then around the cube.
    if (isLookingRound()) globals.tour = { kind: ROUND, time: 0 };
    const from = getLook();
    const to = { ...from, ...getSideLook() };
    const distance = Math.hypot(to.angle - from.angle, to.height - from.height);
    const duration = Math.max(GLIDE_TIME, distance / GLIDE_SPEED);
    globals.glide = { from, to, duration, time: 0 };
  };

  const isInSight = ({ x, y, z }) => {
    const { position } = globals.camera;
    const edge = (globals.cubeSize - 1) / 2;
    return Object.entries({ x, y, z }).some(
      ([axis, value]) =>
        Math.abs(value) > edge - 0.1 &&
        Math.sign(value) * position[axis] - globals.cubeSize / 2 >
          MIN_IN_SIGHT * position.length()
    );
  };

  // For a hint about pieces that cannot be seen from where the user looks.
  const keepInSight = (ids, side) => {
    if (!globals.hasUserLook) return;
    const pieces = globals.cube.filter(({ id }) => ids.includes(id));
    const canSee = (uiPiece) =>
      shape
        ? shape.isInSight(globals.camera, uiPiece)
        : isInSight(uiPiece.position);
    if (pieces.map(findUiPiece).every(canSee)) return;
    setSide(side, { isAgain: true });
  };

  const startLooking = () => {
    stopCamera();
    globals.lookBefore = getLook();
  };

  // Zooming is not looking from another side.
  const stopLooking = () => {
    const before = globals.lookBefore;
    const { angle, height } = getLook();
    const distance = Math.hypot(angle - before.angle, height - before.height);
    if (distance > MIN_LOOK) globals.hasUserLook = true;
  };

  const lookFromOtherSide = () => {
    stopCamera();
    globals.hasUserLook = true;
    // On the way around the cube, it can be on another side than where it began.
    globals.side = null;
    setSide(getLook().angle < 0 ? "right" : "left");
  };

  const changeCubeSize = () => {
    clearUiPieces();
    globals.controls.reset();
    positionCamera();
    recreateUiPieces();
  };

  // Shows the whole cube when the screen is narrow, and a bigger one when there
  // is a panel that takes room away from it.
  const fitCamera = (width, height) => {
    const aspect = width / height;
    globals.camera.aspect = aspect;
    globals.camera.zoom = Math.min(playerEnabled ? 1.35 : 1, 1.45 * aspect);
    globals.camera.updateProjectionMatrix();
  };

  const onWindowResize = () => {
    const { offsetWidth, offsetHeight } = globals.container;
    if (!offsetWidth || !offsetHeight) return;
    globals.renderer.setSize(offsetWidth, offsetHeight);
    fitCamera(offsetWidth, offsetHeight);
    // Changing the size clears the picture, so do not wait for the next frame.
    globals.renderer.render(globals.scene, globals.camera);
  };

  const onDocumentKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.ShiftKey) return;
    // The player uses most letters to turn the cube.
    if (playerEnabled && e.key !== "a") return;
    switch (e.key) {
      case "2":
        return setCubeSize(2);
      case "3":
        return setCubeSize(3);
      case "4":
        return setCubeSize(4);
      case "5":
        return setCubeSize(5);
      case "a":
        return toggleAxes();
      case "r":
        return toggleAutoRotate();
      case "m":
        return toggleShowMoveLabels();
      case "f":
        return toggleFullscreen();
      default:
        return;
    }
  };

  const init = async (container) => {
    globals.container = container;
    const w = container.offsetWidth;
    const h = container.offsetHeight;
    globals.renderer = new THREE.WebGLRenderer({
      antialias: true,
      // The page behind it can be light or dark.
      alpha: true,
    });
    globals.renderer.setPixelRatio(window.devicePixelRatio);
    globals.renderer.setSize(w, h);
    container.appendChild(globals.renderer.domElement);

    window.addEventListener("resize", onWindowResize);
    // The container can also change without the window.
    if (window.ResizeObserver) {
      globals.resizeObserver = new ResizeObserver(onWindowResize);
      globals.resizeObserver.observe(container);
    }

    globals.scene = new THREE.Scene();
    globals.camera = new THREE.PerspectiveCamera(34, w / h, 1, 100);
    if (w && h) fitCamera(w, h);
    positionCamera();
    globals.scene.add(globals.camera);

    const LIGHT_COLOR = 0xffffff;
    // Each face gets exactly its own colour, wherever it is seen from.
    const LIGHT_INTENSITY = Math.PI;
    const LIGHT_DISTANCE = 4;

    const light1 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light1.position.set(0, 0, LIGHT_DISTANCE);
    globals.scene.add(light1);

    const light2 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light2.position.set(0, 0, -LIGHT_DISTANCE);
    globals.scene.add(light2);

    const light3 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light3.position.set(0, LIGHT_DISTANCE, 0);
    globals.scene.add(light3);

    const light4 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light4.position.set(0, -LIGHT_DISTANCE, 0);
    globals.scene.add(light4);

    const light5 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light5.position.set(LIGHT_DISTANCE, 0, 0);
    globals.scene.add(light5);

    const light6 = new THREE.DirectionalLight(LIGHT_COLOR, LIGHT_INTENSITY);
    light6.position.set(-LIGHT_DISTANCE, 0, 0);
    globals.scene.add(light6);

    const holder = shape?.holder ?? globals.scene;
    if (shape) globals.scene.add(holder);

    globals.puzzleGroup = new THREE.Group();
    holder.add(globals.puzzleGroup);

    globals.animationGroup = new THREE.Group();
    holder.add(globals.animationGroup);

    globals.controls = new OrbitControls(
      globals.camera,
      globals.renderer.domElement
    );
    globals.controls.minDistance = 5.0;
    globals.controls.maxDistance = 40.0;
    globals.controls.enableDamping = true;
    globals.controls.dampingFactor = 0.9;
    globals.controls.autoRotate = autoRotate;
    globals.controls.autoRotateSpeed = autoRotateSpeed;
    if (playerEnabled) {
      // The user looks around, so do not take that away.
      globals.controls.addEventListener("start", startLooking);
      globals.controls.addEventListener("end", stopLooking);
      globals.stopListeningToSwipes = listenToSwipes({
        container,
        camera: globals.camera,
        controls: globals.controls,
        getCubeSize: () => globals.cubeSize,
        isEnabled: () => globals.canSwipe && !globals.scrambleEnabled,
        onTurn: turnBySwipe,
        ...(shape && {
          findPoint: findTouched,
          findTurn: (size, touched, swipe) =>
            shape.getTurn(globals.camera, size, touched, swipe),
        }),
      });
      globals.stopListeningToTaps = listenToTaps({
        container,
        onTap: tapPiece,
      });
    }

    globals.timer = new THREE.Timer();
    globals.timer.connect(document);
    globals.animationMixer = new THREE.AnimationMixer();

    if (axesEnabled) {
      setAxesEnabled(true);
    }

    globals.cube = getSolvedPieces();
    globals.playerStartCube = globals.cube;
    const pieceGeometry = shape
      ? new THREE.BufferGeometry()
      : await loadGeometry(`${import.meta.env.BASE_URL}cube-bevelled.glb`);

    // The user may have left the screen while the geometry was loading.
    if (globals.disposed) {
      pieceGeometry.dispose();
      return;
    }

    globals.pieceGeometry = pieceGeometry;
    createUiPieces();

    animate();

    document.addEventListener("keydown", onDocumentKeyDown);

    if (globals.cubeSize === 3) {
      initializeSolver();
    }
  };

  const dispose = () => {
    if (globals.disposed) return;
    globals.disposed = true;

    window.cancelAnimationFrame(globals.animationFrameId);
    clearTimeout(globals.solutionTimeoutId);
    player.cancel();
    window.removeEventListener("resize", onWindowResize);
    globals.resizeObserver?.disconnect();
    globals.stopListeningToSwipes?.();
    globals.stopListeningToTaps?.();
    document.removeEventListener("keydown", onDocumentKeyDown);
    eventEmitter.removeAllListeners();
    pieceMaterial.dispose();
    turnArrows.dispose();
    turnClock.dispose();
    stickerSigns.dispose();
    stickerLetters.dispose();

    // init() may have failed early, e.g. if WebGL is not available.
    if (!globals.renderer) return;

    clearUiPieces();
    removeAxesHelper();
    globals.pieceGeometry?.dispose();
    globals.timer.dispose();
    globals.controls.dispose();
    globals.renderer.dispose();
    // Browsers only allow a limited number of live WebGL contexts, so release this one now.
    globals.renderer.forceContextLoss();
    globals.renderer.domElement.remove();
    setFrontLabel(null);
  };

  const addAxesHelper = () => {
    if (globals.axesHelper) return;
    globals.axesHelper = new THREE.AxesHelper(5);
    globals.scene.add(globals.axesHelper);
  };

  const removeAxesHelper = () => {
    if (!globals.axesHelper) return;
    globals.scene.remove(globals.axesHelper);
    globals.axesHelper.dispose();
    globals.axesHelper = undefined;
  };

  const setCubeSize = (value) => {
    if (cubeSizeLocked || globals.scrambleEnabled) return;
    if (![2, 3, 4, 5].includes(value) || value === globals.cubeSize) return;
    globals.cubeSize = value;
    changeCubeSize();
    emitSettingsChanged();
  };

  const setSolveMethod = (value) => {
    globals.solveMethod = value;
    emitSettingsChanged();
    // Show the rest of the solution the other way.
    if (globals.playerHasSolution) solve();
  };

  const setTurnMode = (value) => {
    globals.turnMode = value;
    emitSettingsChanged();
  };

  const setAnimationSpeed = (value) => {
    globals.animationSpeed = value;
    emitSettingsChanged();
  };

  const setAutoRotate = (value) => {
    globals.controls.autoRotate = value;
    emitSettingsChanged();
  };

  const setAutoRotateSpeed = (value) => {
    globals.controls.autoRotateSpeed = value;
    emitSettingsChanged();
  };

  const setAxesEnabled = (value) => {
    globals.axesEnabled = value;
    globals.axesEnabled ? addAxesHelper() : removeAxesHelper();
    emitSettingsChanged();
  };

  const setShowMoveLabels = (value) => {
    globals.showMoveLabels = value;
    if (!value) {
      emitMoveStep(null);
    }
    emitSettingsChanged();
  };

  const clampScrambleMoves = (value) =>
    Math.max(10, Math.min(100, Math.round(Number(value))));

  const setScrambleMoves = (value) => {
    globals.scrambleMoves = clampScrambleMoves(value);
    emitSettingsChanged();
  };

  const setScrambleEnabled = (value) => {
    globals.scrambleEnabled = value;
    if (value) {
      scramble();
    }
    emitSettingsChanged();
  };

  const toggleAxes = () => {
    setAxesEnabled(!globals.axesEnabled);
  };

  const toggleAutoRotate = () => {
    setAutoRotate(!globals.controls.autoRotate);
  };

  const toggleShowMoveLabels = () => {
    setShowMoveLabels(!globals.showMoveLabels);
  };

  return {
    init,
    dispose,
    addSettingsChangedListener,
    removeSettingsChangedListener,
    addMoveStepChangedListener,
    removeMoveStepChangedListener,
    addPlayerChangedListener,
    removePlayerChangedListener,
    getPlayerState,
    showCase,
    setFocus,
    setDimColours,
    setMarks,
    setClock,
    setLetters,
    setCovered,
    addTapListener,
    removeTapListener,
    setArrowsEnabled,
    setHintedMove,
    setSide,
    keepInSight,
    lookFromOtherSide,
    addLockedSwipeListener,
    removeLockedSwipeListener,
    turn,
    solve,
    setSolveMethod,
    setFrontLabel,
    setSigns,
    showSetup,
    getSetup,
    replaceSolution,
    setStops,
    setTurnMode,
    play: watch(play),
    pause,
    stepForward: skipLook(watch(player.stepForward)),
    stepBack: skipLook(watch(player.stepBack)),
    seek: player.seek,
    setCubeSize,
    setAnimationSpeed,
    setAutoRotate,
    setAutoRotateSpeed,
    setAxesEnabled,
    setShowMoveLabels,
    setScrambleMoves,
    setScrambleEnabled,
    getSettings,
  };
};

export default threeApp;
