import React from "react";
import { ThemeProvider, createTheme } from "@mui/material";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { Vector3 } from "three";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import App from "./App";
import { installFakeDrive } from "./drive/fakeDrive";
import { solveLikeBeginner } from "./lessons/beginnerSolver";
import { BLIND_WAYS, getMovesOfLetters } from "./lessons/blindSolver";
import { getBigMoves } from "./logic/bigMoves";
import { invertAlgorithm, makeCube } from "./logic/moves3x3";
import { findChecks } from "./own/checks";
import { getSpots, isCentre, readStickers } from "./own/facelets";
import {
  PYRAMID_SIDES,
  getPyramidSpots,
  readPyramidStickers,
} from "./pyramid/pyramidFacelets";
import { makeCube as makePyramid } from "./pyramid/pyramidMoves";
import AppearanceProvider from "./AppearanceProvider";
import LanguageProvider from "./LanguageProvider";
import {
  LESSONS,
  PUZZLE_LEVELS,
  STEPS,
  getPuzzle,
  solveFrom,
} from "./lessons/lessons";
import { getProgress, markStepDone } from "./lessons/progress";
import { loadWords } from "./lessons/words";
import { preloadScreens } from "./screens";
import { acceptChallengeOfLink, makeLink } from "./timer/challenge";

// jsdom has no WebGL, so only the parts of three.js that need it are faked.
const fake = vi.hoisted(() => ({
  renderers: [],
  loadError: null,
  cases: [],
}));

// Remembers the cubes of the exercises, to solve one like a learner.
vi.mock("./lessons/lessons", async (importOriginal) => {
  const lessons = await importOriginal();
  const makeCase = (...args) => {
    const made = lessons.makeCase(...args);
    fake.cases.push(made);
    return made;
  };
  return { ...lessons, makeCase };
});

vi.mock("three", async (importOriginal) => {
  class WebGLRenderer {
    constructor() {
      this.domElement = document.createElement("canvas");
      this.frames = 0;
      this.disposed = false;
      fake.renderers.push(this);
    }
    setPixelRatio() {}
    setSize() {}
    render(scene, camera) {
      this.frames++;
      this.scene = scene;
      this.camera = camera;
    }
    dispose() {
      this.disposed = true;
    }
    forceContextLoss() {}
  }
  return { ...(await importOriginal()), WebGLRenderer };
});

vi.mock("three/examples/jsm/controls/OrbitControls", () => ({
  OrbitControls: class {
    constructor(camera) {
      this.camera = camera;
      this.listeners = {};
      fake.controls = this;
    }
    addEventListener(name, listener) {
      this.listeners[name] = listener;
    }
    update() {
      this.camera.lookAt(0, 0, 0);
    }
    reset() {}
    dispose() {}
  },
}));

vi.mock("three/examples/jsm/loaders/GLTFLoader", async () => {
  const { BoxGeometry } = await import("three");
  return {
    GLTFLoader: class {
      load(url, onLoad, onProgress, onError) {
        if (fake.loadError) return onError(fake.loadError);
        onLoad({
          scene: { children: [{ geometry: new BoxGeometry(1, 1, 1) }] },
        });
      }
    },
  };
});

// The package index loads thousands of icons, which can exhaust the open file limit.
vi.mock("@mui/icons-material", async () => ({
  ArrowBack: (await import("@mui/icons-material/ArrowBack")).default,
  CheckCircle: (await import("@mui/icons-material/CheckCircle")).default,
  Check: (await import("@mui/icons-material/Check")).default,
  ChevronRight: (await import("@mui/icons-material/ChevronRight")).default,
  Close: (await import("@mui/icons-material/Close")).default,
  Description: (await import("@mui/icons-material/Description")).default,
  EmojiEvents: (await import("@mui/icons-material/EmojiEvents")).default,
  ExpandMore: (await import("@mui/icons-material/ExpandMore")).default,
  FitnessCenter: (await import("@mui/icons-material/FitnessCenter")).default,
  Fullscreen: (await import("@mui/icons-material/Fullscreen")).default,
  FullscreenExit: (await import("@mui/icons-material/FullscreenExit")).default,
  Keyboard: (await import("@mui/icons-material/Keyboard")).default,
  KeyboardHide: (await import("@mui/icons-material/KeyboardHide")).default,
  Lightbulb: (await import("@mui/icons-material/Lightbulb")).default,
  LightbulbOutlined: (await import("@mui/icons-material/LightbulbOutlined"))
    .default,
  Lock: (await import("@mui/icons-material/Lock")).default,
  Print: (await import("@mui/icons-material/Print")).default,
  PhotoCamera: (await import("@mui/icons-material/PhotoCamera")).default,
  LockOpen: (await import("@mui/icons-material/LockOpen")).default,
  Pause: (await import("@mui/icons-material/Pause")).default,
  Person: (await import("@mui/icons-material/Person")).default,
  PlayArrow: (await import("@mui/icons-material/PlayArrow")).default,
  Replay: (await import("@mui/icons-material/Replay")).default,
  School: (await import("@mui/icons-material/School")).default,
  Support: (await import("@mui/icons-material/Support")).default,
  Refresh: (await import("@mui/icons-material/Refresh")).default,
  RotateRight: (await import("@mui/icons-material/RotateRight")).default,
  Settings: (await import("@mui/icons-material/Settings")).default,
  SkipNext: (await import("@mui/icons-material/SkipNext")).default,
  SkipPrevious: (await import("@mui/icons-material/SkipPrevious")).default,
  Slideshow: (await import("@mui/icons-material/Slideshow")).default,
  Star: (await import("@mui/icons-material/Star")).default,
  SwapHoriz: (await import("@mui/icons-material/SwapHoriz")).default,
  ThreeSixty: (await import("@mui/icons-material/ThreeSixty")).default,
  Translate: (await import("@mui/icons-material/Translate")).default,
  ViewInAr: (await import("@mui/icons-material/ViewInAr")).default,
}));

// Like after the first moment on the home screen.
beforeAll(preloadScreens, 60_000);

const NUM_PIECES = { 2: 8, 3: 26, 4: 56, 5: 98 };

const wait = (ms) =>
  act(() => new Promise((resolve) => setTimeout(resolve, ms)));

const lastRenderer = () => fake.renderers.at(-1);

const activeRenderers = () => fake.renderers.filter((r) => !r.disposed);

const findMeshes = (condition) => {
  const meshes = [];
  lastRenderer().scene.traverse((object) => {
    if (object.isMesh && condition(object)) meshes.push(object);
  });
  return meshes;
};

// The arrows are meshes too, but they have no id.
const findPieces = () =>
  findMeshes(({ userData }) => typeof userData === "number");

const countPieces = () => findPieces().length;

const findArrows = () =>
  findMeshes(
    ({ name, userData }) =>
      typeof userData !== "number" && !name.startsWith("clock")
  );

// Where the arrows on one side of the cube point to, e.g. on "z", the front.
const getArrowDirections = (side) => {
  const directions = findArrows()
    .map((arrow) => {
      arrow.updateWorldMatrix(true, false);
      return arrow.matrixWorld;
    })
    .filter(({ elements }) => elements[12 + "xyz".indexOf(side)] > 1.45)
    .map(({ elements }) => elements.slice(0, 3).map((e) => Math.round(e) + 0));
  return [...new Set(directions.map(String))];
};

// The ids of the pieces that light up.
const getLitPieces = () => {
  const isLit = ({ geometry }) => {
    const { array } = geometry.getAttribute("color");
    for (let i = 0; i < array.length; i += 3) {
      const [red, green, blue] = array.slice(i, i + 3);
      if (red === 1 && blue === 1 && green < 0.1) return true;
    }
    return false;
  };
  return findPieces()
    .filter(isLit)
    .map(({ userData }) => userData);
};

// The ids of the pieces without any colour.
const getGreyPieces = () => {
  const isGrey = ({ geometry }) => {
    const { array } = geometry.getAttribute("color");
    for (let i = 0; i < array.length; i += 3) {
      const [red, green, blue] = array.slice(i, i + 3);
      if (Math.max(red, green, blue) - Math.min(red, green, blue) > 0.01) {
        return false;
      }
    }
    return true;
  };
  return findPieces()
    .filter(isGrey)
    .map(({ userData }) => userData)
    .sort((a, b) => a - b);
};

// Where all the pieces are, also while a layer turns.
const getPlaces = () =>
  Object.fromEntries(
    findPieces().map((piece) => [
      piece.userData,
      piece.getWorldPosition(new Vector3()).toArray(),
    ])
  );

// Positive on the right side, and negative on the left.
const getCameraAngle = () => {
  const { x, z } = lastRenderer().camera.position;
  return Math.atan2(x, z);
};

// Like a drag beside the cube.
const lookFromAngle = (angle, { isBelow = false } = {}) => {
  const { camera, listeners } = fake.controls;
  const { x, y, z } = camera.position;
  const distance = Math.hypot(x, z);
  listeners.start();
  camera.position.x = distance * Math.sin(angle);
  camera.position.y = isBelow ? -Math.abs(y) : y;
  camera.position.z = distance * Math.cos(angle);
  listeners.end();
};

const hasAxes = () =>
  lastRenderer().scene.children.some((child) => child.type === "AxesHelper");

const openApp = (search = "") => {
  window.history.replaceState(null, "", `/${search}`);
  render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

const openTab = (name) =>
  fireEvent.click(
    within(screen.getByLabelText("Main menu")).getByRole("button", { name })
  );

// Opens a cube from the Solve tab.
const openScreen = async (label, search) => {
  openApp(search);
  openTab("Solve");
  fireEvent.click(screen.getByText(label));
  await wait(100);
};

const openLessons = async (search) => {
  openApp(search);
  fireEvent.click(screen.getByText(/^(Start|Continue)$/));
  await wait(100);
};

// Always the first case, and the same side of the cube in front. The numbers must
// differ, as three.js makes its ids from them.
const mockRandom = () => {
  let number = 0;
  vi.spyOn(Math, "random").mockImplementation(() => {
    number = (number + 0.0001) % 0.03;
    return number;
  });
};

// Mixed up well, but always in the same way.
const mockMixing = () => {
  let number = 1;
  vi.spyOn(Math, "random").mockImplementation(() => {
    number = (number * 48271) % 2147483647;
    return number / 2147483647;
  });
};

// jsdom has no layout.
const mockSize = () => {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(400);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(400);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    width: 400,
    height: 400,
  });
};

const swipe = async (x, y, dx, dy) => {
  const container = document.querySelector("#visualisation-container");
  const pointer = { isPrimary: true, button: 0 };
  const at = { clientX: x + dx, clientY: y + dy };
  fireEvent.pointerDown(container, { ...pointer, clientX: x, clientY: y });
  // Many small steps are still a single turn.
  fireEvent.pointerMove(document, { ...pointer, ...at });
  fireEvent.pointerMove(document, { ...pointer, ...at });
  fireEvent.pointerUp(document, { ...pointer, ...at });
  await wait(300);
};

// They start closed on a cube that gets solved.
const openKeys = () =>
  fireEvent.click(screen.getByLabelText("Show the keys for the moves"));

// What the light bulb shows while the app makes the moves.
const chooseLight = async (name) => {
  fireEvent.click(screen.getByLabelText("While the app turns the cube, show"));
  fireEvent.click(screen.getByRole("menuitemradio", { name }));
  // Also while it is closing, as it has the same label as the button.
  await waitFor(() =>
    expect(screen.queryByRole("menu", { hidden: true })).not.toBeInTheDocument()
  );
};

// Of the 3x3, which comes first.
const showAllLessons = () =>
  fireEvent.click(screen.getAllByText(/^Show all \d+ lessons$/)[0]);

const waitForMenu = () =>
  screen.findByLabelText("Main menu", {}, { timeout: 5_000 });

const goBack = async () => {
  fireEvent.click(screen.getByLabelText("Back to the menu"));
  await waitForMenu();
};

// Turns the cube with the keyboard.
const typeMoves = (notations) => {
  for (const notation of notations.split(" ")) {
    const [layer, suffix] = notation;
    const key = suffix === "'" ? layer : layer.toLowerCase();
    for (let i = 0; i < (suffix === "2" ? 2 : 1); i++) {
      fireEvent.keyDown(document, { key, shiftKey: suffix === "'" });
    }
  }
};

const openPanel = () => fireEvent.click(screen.getByTestId("SettingsIcon"));

const getSwitch = (label) =>
  within(screen.getByLabelText(label)).getByRole("switch");

const getSlider = (label) => screen.getByRole("slider", { name: label });

beforeEach(() => {
  window.localStorage.clear();
  fake.renderers.length = 0;
  fake.loadError = null;
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe.each([2, 3, 4, 5])("%i cube screen", (size) => {
  const label = `${size}x${size} cube`;

  it("shows a cube of the right size straight away", async () => {
    await openScreen(label);
    expect(countPieces()).toBe(NUM_PIECES[size]);
    expect(activeRenderers()).toHaveLength(1);
  });

  it("ignores attempts to change the cube size", async () => {
    await openScreen(label, "?cubeSize=3");
    fireEvent.keyDown(document, { key: size === 2 ? "5" : "2" });
    await wait(50);
    expect(countPieces()).toBe(NUM_PIECES[size]);
  });
});

describe("example screen", () => {
  it.each([2, 3, 4, 5])(
    "survives opening and closing the settings panel with size %i",
    async (size) => {
      await openScreen("Playground", `?cubeSize=${size}`);
      openPanel();
      fireEvent.click(screen.getByTestId("CloseIcon"));
      await wait(400);
      expect(screen.queryByTestId("CloseIcon")).not.toBeInTheDocument();
      expect(screen.getByTestId("SettingsIcon")).toBeInTheDocument();
      expect(countPieces()).toBe(NUM_PIECES[size]);
    }
  );

  it("uses the query params", async () => {
    await openScreen(
      "Playground",
      "?cubeSize=4&axesEnabled&autoRotate&animationSpeed=2000&autoRotateSpeed=5&scrambleMoves=20&showMoveLabels=false"
    );
    expect(countPieces()).toBe(NUM_PIECES[4]);
    expect(hasAxes()).toBe(true);
    openPanel();
    expect(getSwitch("Auto Rotate")).toBeChecked();
    expect(getSwitch("Show Move Labels")).not.toBeChecked();
    expect(getSlider("Animation Speed")).toHaveValue("2000");
    expect(getSlider("Auto Rotate Speed")).toHaveValue("5");
    expect(getSlider("Scramble Moves")).toHaveValue("20");
  });

  it("falls back to valid values for invalid query params", async () => {
    await openScreen("Playground", "?cubeSize=99&animationSpeed=abc");
    expect(countPieces()).toBe(NUM_PIECES[5]);
    openPanel();
    expect(getSlider("Animation Speed")).toHaveValue("400");
  });

  it("can change the cube size", async () => {
    await openScreen("Playground");
    expect(countPieces()).toBe(NUM_PIECES[3]);
    openPanel();
    fireEvent.click(screen.getByLabelText("5"));
    await wait(50);
    expect(countPieces()).toBe(NUM_PIECES[5]);
  });

  it("does not change the cube size while solving", async () => {
    await openScreen("Playground", "?cubeSize=2");
    openPanel();
    fireEvent.click(getSwitch("Scramble & Solve"));
    expect(getSwitch("Scramble & Solve")).toBeDisabled();
    fireEvent.keyDown(document, { key: "5" });
    await wait(50);
    expect(countPieces()).toBe(NUM_PIECES[2]);
  });
});

describe("move player", () => {
  const getMoves = () =>
    within(screen.getByLabelText("Moves")).getAllByRole("button");

  const getCurrentMove = () =>
    getMoves().findIndex((move) => move.hasAttribute("aria-current"));

  // Where every piece is and how it is turned.
  const getPieces = () => {
    const pieces = [];
    findPieces().forEach((object) => {
      object.updateWorldMatrix(true, false);
      pieces[object.userData] = object.matrixWorld.elements.map(
        (element) => Math.round(element * 1000) / 1000 + 0
      );
    });
    return pieces;
  };

  // A solution may leave the centres spun in place, which cannot be seen.
  const withoutCentres = (pieces) =>
    pieces.filter(
      (elements) => elements.slice(12, 15).filter(Boolean).length > 1
    );

  const click = (label) => fireEvent.click(screen.getByLabelText(label));

  const selectMethod = (value) =>
    fireEvent.change(screen.getByLabelText("Method"), { target: { value } });

  const scrambleCube = async () => {
    await openScreen("3x3 cube", "?animationSpeed=100&scrambleMoves=10");
    const solved = getPieces();
    selectMethod("computer");
    fireEvent.click(screen.getByText("Scramble"));
    expect(screen.getByText("Finding a solution…")).toBeInTheDocument();
    await screen.findByLabelText("Moves", {}, { timeout: 15_000 });
    return solved;
  };

  it("waits at the start of the solution", async () => {
    const solved = await scrambleCube();
    const scrambled = getPieces();
    expect(scrambled).not.toEqual(solved);
    await wait(300);
    expect(getPieces()).toEqual(scrambled);
    expect(getCurrentMove()).toBe(0);
    expect(screen.getByLabelText("Previous move")).toBeDisabled();
    expect(screen.getByLabelText("Next move")).toBeEnabled();
  }, 20_000);

  it("goes forward and back to exactly the same cube", async () => {
    await scrambleCube();
    const scrambled = getPieces();
    click("Next move");
    await wait(400);
    expect(getCurrentMove()).toBe(1);
    expect(getPieces()).not.toEqual(scrambled);
    fireEvent.keyDown(document, { key: "ArrowLeft" });
    await wait(400);
    expect(getCurrentMove()).toBe(0);
    expect(getPieces()).toEqual(scrambled);
  }, 20_000);

  it("solves the cube when played after jumping to the last move", async () => {
    const solved = await scrambleCube();
    const moves = getMoves();
    fireEvent.click(moves.at(-1));
    expect(getCurrentMove()).toBe(moves.length - 1);
    fireEvent.keyDown(document, { key: " " });
    expect(screen.getByLabelText("Pause")).toBeInTheDocument();
    await wait(400);
    expect(
      screen.getByText(`Solved in ${moves.length} moves`)
    ).toBeInTheDocument();
    expect(withoutCentres(solved)).toHaveLength(20);
    expect(withoutCentres(getPieces())).toEqual(withoutCentres(solved));
    expect(screen.getByLabelText("Next move")).toBeDisabled();
  }, 20_000);

  it("can restart in the middle of a move", async () => {
    await scrambleCube();
    const scrambled = getPieces();
    click("Play");
    await wait(150);
    click("Restart");
    expect(getPieces()).toEqual(scrambled);
    await wait(300);
    expect(getPieces()).toEqual(scrambled);
    expect(getCurrentMove()).toBe(0);
  }, 20_000);

  it("can be scrambled again while playing", async () => {
    await scrambleCube();
    click("Play");
    fireEvent.click(screen.getByText("Scramble"));
    expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
    await screen.findByLabelText("Moves", {}, { timeout: 15_000 });
    expect(getCurrentMove()).toBe(0);
    expect(countPieces()).toBe(NUM_PIECES[3]);
  }, 20_000);

  it("lets the user turn faces, undo them and find a solution", async () => {
    await openScreen("3x3 cube", "?animationSpeed=100");
    const solved = getPieces();
    selectMethod("computer");
    expect(screen.getByText("Solve")).toBeDisabled();
    openKeys();
    click("Turn R");
    fireEvent.keyDown(document, { key: "u" });
    fireEvent.keyDown(document, { key: "F", shiftKey: true });
    fireEvent.keyDown(document, { key: "x" });
    await wait(900);
    expect(getMoves().map((move) => move.textContent)).toEqual([
      "R",
      "U",
      "F'",
      "x",
    ]);
    expect(screen.getByText("Your moves: 4")).toBeInTheDocument();

    for (let i = 0; i < 4; i++) click("Previous move");
    await wait(900);
    expect(getPieces()).toEqual(solved);
    for (let i = 0; i < 4; i++) click("Next move");
    await wait(900);

    fireEvent.click(screen.getByText("Solve"));
    await screen.findByText(/^Next move 1 of/, {}, { timeout: 15_000 });
    expect(screen.getByText("Solve")).toBeDisabled();
    fireEvent.click(getMoves().at(-1));
    click("Next move");
    await wait(400);
    expect(screen.getByText(/^Solved in/)).toBeInTheDocument();
  }, 30_000);

  it("opens the keys only for those who want them", async () => {
    await scrambleCube();
    expect(
      screen.queryByLabelText("Keys for the moves")
    ).not.toBeInTheDocument();
    openKeys();
    const keys = screen.getByLabelText("Keys for the moves");
    // The key of the next move stands out, and making that move goes on.
    const getNextKey = () => keys.querySelector('[data-next="true"]');
    const [first, second] = getNames();
    expect(getNextKey().textContent).toBe(first.replace("2", ""));
    // The others cannot spoil the solution by accident.
    const count = getNames().length;
    fireEvent.click(keys.querySelector('[data-next="false"]'));
    expect(screen.getByText(/^The next move is/)).toHaveTextContent(first);
    expect(getNames()).toHaveLength(count);
    fireEvent.click(getNextKey());
    if (first.endsWith("2")) fireEvent.click(getNextKey());
    await wait(900);
    expect(screen.getByText(/^Next move/)).toBeInTheDocument();
    expect(getNextKey().textContent).toBe(second.replace("2", ""));

    click("Hide the keys");
    expect(
      screen.queryByLabelText("Keys for the moves")
    ).not.toBeInTheDocument();
    // They close by themselves for a new solution.
    openKeys();
    fireEvent.click(screen.getByText("Scramble"));
    await screen.findByText(/^Next move 1 of/, {}, { timeout: 15_000 });
    expect(
      screen.queryByLabelText("Keys for the moves")
    ).not.toBeInTheDocument();
  }, 30_000);

  it("writes a turn of two layers as r or as Rw", async () => {
    openApp();
    fireEvent.click(screen.getByLabelText("Settings"));
    const choice = screen.getByLabelText("Turns of two layers are written as");
    fireEvent.click(within(choice).getByText("Rw, Uw, Fw"));
    cleanup();
    await openScreen("4x4 cube", "?animationSpeed=100");
    openKeys();
    expect(screen.getByLabelText("Turn R").textContent).toBe("R");
    expect(screen.queryByLabelText("Turn r")).not.toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Turn Rw'"));
    await wait(300);
    expect(getNames()).toEqual(["Rw'"]);
  });

  it("notices when the user solves the cube", async () => {
    await openScreen("3x3 cube", "?animationSpeed=100");
    openKeys();
    click("Turn R");
    click("Turn R'");
    await wait(500);
    expect(screen.getByText("Solved!")).toBeInTheDocument();
  });

  it("follows the solution until the user makes another move", async () => {
    await scrambleCube();
    const notations = getMoves().map((move) => move.textContent);
    const [layer, suffix] = notations[0];
    const isHalfTurn = suffix === "2";
    openKeys();
    click(`Turn ${isHalfTurn ? layer : notations[0]}`);
    await wait(300);
    expect(getCurrentMove()).toBe(1);
    expect(getMoves()).toHaveLength(notations.length + (isHalfTurn ? 1 : 0));

    // The next move of a solution is never a rotation.
    fireEvent.keyDown(document, { key: "y" });
    await wait(300);
    expect(getMoves()).toHaveLength(2);
    expect(screen.getByText("Solve")).toBeEnabled();
  }, 20_000);

  it("explains a beginner solution and can jump to a stage", async () => {
    await openScreen("3x3 cube", "?scrambleMoves=30");
    fireEvent.click(screen.getByText("Scramble"));
    await screen.findByText("1. White cross", {}, { timeout: 15_000 });
    // Only the current part is shown.
    expect(getMoves().length).toBeLessThan(25);

    fireEvent.click(screen.getByLabelText("Go to stage 3. Middle layer"));
    expect(screen.getByText("3. Middle layer")).toBeInTheDocument();
    expect(getCurrentMove()).toBe(0);

    selectMethod("computer");
    await screen.findByText(/^Next move 1 of/, {}, { timeout: 15_000 });
    expect(screen.queryByText("3. Middle layer")).not.toBeInTheDocument();
  }, 30_000);

  it("lights up the pieces of each part of a solution", async () => {
    await openScreen("3x3 cube", "?scrambleMoves=30&animationSpeed=300");
    expect(getLitPieces()).toEqual([]);
    fireEvent.click(screen.getByText("Scramble"));
    await screen.findByText("1. White cross", {}, { timeout: 15_000 });
    await waitFor(() => expect(getLitPieces().length).toBeGreaterThan(0));

    // Also in the middle of a move, when some pieces are in another group.
    click("Next move");
    await wait(100);
    await chooseLight("Nothing");
    expect(getLitPieces()).toEqual([]);
    await chooseLight("Pieces and arrows");
    expect(getLitPieces().length).toBeGreaterThan(0);

    // A solution without words is not about certain pieces, but has arrows.
    await wait(500);
    selectMethod("computer");
    await screen.findByText(/^Next move 1 of/, {}, { timeout: 15_000 });
    expect(getLitPieces()).toEqual([]);
    expect(findArrows()).not.toEqual([]);

    // The user goes another way, so there is no next move.
    fireEvent.keyDown(document, { key: "x" });
    expect(findArrows()).toEqual([]);
  }, 30_000);

  it("explains a faster solution and has its turns", async () => {
    await openScreen("3x3 cube", "?animationSpeed=100&scrambleMoves=30");
    openKeys();
    expect(screen.queryByLabelText("Turn r")).not.toBeInTheDocument();
    selectMethod("fast");
    fireEvent.click(screen.getByLabelText("Turn r"));
    await wait(400);
    fireEvent.click(screen.getByLabelText("Turn M'"));
    await wait(400);
    fireEvent.click(screen.getByText("Scramble"));
    await screen.findByText("1. White cross", {}, { timeout: 15_000 });
    const label = "Go to stage 2. Corner and edge pairs";
    fireEvent.click(screen.getByLabelText(label));
    expect(screen.getByText("2. Corner and edge pairs")).toBeInTheDocument();
  }, 30_000);

  const getNames = () => getMoves().map((move) => move.textContent);

  it("turns the layer under a swipe, but not beside the cube", async () => {
    window.localStorage.setItem(
      "rubiks-cube-turn-mode",
      JSON.stringify({ mode: "layers" })
    );
    mockSize();
    await openScreen("3x3 cube", "?animationSpeed=100");

    await swipe(185, 210, 0, -50);
    expect(getNames()).toEqual(["M'"]);
    await swipe(185, 210, 50, 0);
    expect(getNames()).toEqual(["M'", "E"]);
    // Beside the cube, and too short to be a swipe.
    await swipe(10, 10, 60, 0);
    await swipe(185, 210, 5, 0);
    expect(getNames()).toEqual(["M'", "E"]);
  });

  it("lets the user choose what a swipe turns", async () => {
    mockSize();
    await openScreen("3x3 cube", "?animationSpeed=100");
    const mode = screen.getByLabelText(
      /^What a finger or the mouse turns: Faces only/
    );
    await swipe(185, 210, 0, -50);
    expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
    expect(screen.getByText(/^The middle is locked/)).toBeInTheDocument();
    // Another layer still turns.
    await swipe(255, 210, 0, -50);
    expect(getNames()).toHaveLength(1);
    expect(getNames()[0]).toMatch(/^R/);

    fireEvent.click(mode);
    expect(mode).toHaveAccessibleName(/Any layer/);
    await swipe(185, 210, 0, -50);
    expect(getNames()).toHaveLength(2);
    expect(getNames()[1]).toBe("M'");

    // Two layers together: by swiping, with the buttons and with the keyboard.
    fireEvent.click(mode);
    expect(mode).toHaveAccessibleName(/Two layers together/);
    await swipe(185, 210, 0, -50);
    expect(getNames()).toHaveLength(2);
    await swipe(255, 210, 0, -50);
    openKeys();
    fireEvent.click(screen.getByLabelText("Turn u'"));
    fireEvent.keyDown(document.body, { key: "f" });
    await wait(800);
    expect(getNames().slice(2)).toEqual(["r", "u'", "f"]);
    expect(screen.queryByLabelText("Turn R")).not.toBeInTheDocument();

    fireEvent.click(mode);
    expect(screen.getByLabelText("Turn R")).toBeInTheDocument();
  });

  it("solves a 2x2 in three ways", async () => {
    await openScreen("2x2 cube", "?animationSpeed=100&scrambleMoves=10");
    expect(
      screen.queryByLabelText(/^What a finger or the mouse turns/)
    ).toBeNull();
    fireEvent.click(screen.getByText("Scramble"));
    await wait(300);
    expect(
      screen.getByRole("heading", { name: "1. White layer" })
    ).toBeInTheDocument();
    selectMethod("fast");
    await wait(300);
    expect(
      screen.getByRole("heading", { name: "1. White face" })
    ).toBeInTheDocument();
    openKeys();
    expect(screen.queryByLabelText("Turn M")).not.toBeInTheDocument();
    selectMethod("computer");
    await wait(500);
    const moves = getMoves();
    expect(moves.length).toBeLessThanOrEqual(11);
    fireEvent.click(moves.at(-1));
    click("Next move");
    await wait(500);
    expect(screen.getByText(/^Solved in \d+ moves$/)).toBeInTheDocument();
    expect(countPieces()).toBe(NUM_PIECES[2]);
  });

  it("turns the halves of a 2x2, and has no middle", async () => {
    await openScreen("2x2 cube", "?animationSpeed=100");
    fireEvent.keyDown(document, { key: "m" });
    expect(screen.getByText(/^Scramble it, or/)).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "r" });
    fireEvent.keyDown(document, { key: "l", shiftKey: true });
    await wait(400);
    // Both halves went the same way, so nothing is mixed.
    expect(screen.getByText("Solved!")).toBeInTheDocument();
  });

  it("shows how a 4x4 becomes a 3x3", async () => {
    await openScreen("4x4 cube", "?animationSpeed=100&scrambleMoves=3");
    expect(countPieces()).toBe(NUM_PIECES[4]);
    // Its layers cannot be locked.
    expect(
      screen.getByLabelText(/^What a finger or the mouse turns: Any layer/)
    ).toBeInTheDocument();
    openKeys();
    fireEvent.click(screen.getByLabelText("Turn r"));
    await wait(200);
    fireEvent.click(screen.getByText("Solve"));
    await wait(300);
    expect(
      screen.getByRole("heading", { name: "1. White and yellow centres" })
    ).toBeInTheDocument();
    fireEvent.click(getMoves().at(-1));
    click("Next move");
    await wait(500);
    expect(screen.getByText(/^Solved/)).toBeInTheDocument();
    expect(countPieces()).toBe(NUM_PIECES[4]);
  });

  it("knows a faster way for a 4x4", async () => {
    await openScreen("4x4 cube", "?animationSpeed=100");
    openKeys();
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "fast" },
    });
    for (const turn of ["r", "F", "U", "r", "B"]) {
      fireEvent.click(screen.getByLabelText(`Turn ${turn}`));
    }
    await wait(800);
    fireEvent.click(screen.getByText("Solve"));
    await wait(500);
    fireEvent.click(
      screen.getByRole("button", { name: /2. Three white edges/ })
    );
    expect(
      screen.getByRole("heading", { name: "2. Three white edges" })
    ).toBeInTheDocument();
    expect(getMoves().length).toBeGreaterThan(0);
  });

  it("solves a 4x4 like a computer", async () => {
    await openScreen("4x4 cube", "?animationSpeed=100");
    openKeys();
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "computer" },
    });
    for (const turn of ["r", "F", "U", "r", "B"]) {
      fireEvent.click(screen.getByLabelText(`Turn ${turn}`));
    }
    await wait(800);
    fireEvent.click(screen.getByText("Solve"));
    await waitFor(() => expect(getMoves().length).toBeGreaterThan(0), {
      timeout: 15_000,
    });
    expect(getMoves().length).toBeLessThan(60);
    fireEvent.click(getMoves().at(-1));
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(500);
    expect(screen.getByText(/^Solved in \d+ moves$/)).toBeInTheDocument();
  }, 30_000);

  it("solves a 5x5 like a computer", async () => {
    await openScreen("5x5 cube", "?animationSpeed=100");
    openKeys();
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "computer" },
    });
    // All the layers that it turns.
    for (const turn of ["l", "F", "d'", "R", "b"]) {
      fireEvent.click(screen.getByLabelText(`Turn ${turn}`));
    }
    await wait(800);
    fireEvent.click(screen.getByText("Solve"));
    await waitFor(() => expect(getMoves().length).toBeGreaterThan(0), {
      timeout: 40_000,
    });
    expect(getMoves().length).toBeLessThan(80);
    fireEvent.click(getMoves().at(-1));
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(500);
    expect(screen.getByText(/^Solved in \d+ moves$/)).toBeInTheDocument();
  }, 60_000);

  it("also shows it for a 5x5", async () => {
    await openScreen("5x5 cube", "?animationSpeed=100");
    expect(
      within(screen.getByLabelText("Method")).getAllByRole("option")
    ).toHaveLength(3);
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "fast" },
    });
    openKeys();
    fireEvent.click(screen.getByLabelText("Turn r"));
    await wait(200);
    fireEvent.click(screen.getByText("Solve"));
    await wait(600);
    fireEvent.click(getMoves().at(-1));
    click("Next move");
    await wait(500);
    expect(screen.getByText(/^Solved/)).toBeInTheDocument();
    expect(countPieces()).toBe(NUM_PIECES[5]);
  });

  it("is not shown on the playground", async () => {
    await openScreen("Playground");
    expect(screen.queryByText("Scramble")).not.toBeInTheDocument();
  });
});

describe("lessons", () => {
  const click = (text) => fireEvent.click(screen.getByText(text));

  const turn = (notations) => {
    for (const notation of notations.split(" ")) {
      const [layer, suffix] = notation;
      const key = suffix === "'" ? layer : layer.toLowerCase();
      const count = suffix === "2" ? 2 : 1;
      for (let i = 0; i < count; i++) {
        fireEvent.keyDown(document, { key, shiftKey: suffix === "'" });
      }
    }
  };

  const openLesson = async (id) => {
    await openLessons("?animationSpeed=100");
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: id },
    });
  };

  it("helps with a real cube, and comes back to the same step", async () => {
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({ cubeSize: 4 })
    );
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({ lastStep: "middle/practice" })
    );
    await openLessons();
    const title = "Practise: one edge";
    expect(screen.getByText(title)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Lost with your real cube?"));
    await wait(100);
    expect(screen.getByText("My own cube")).toBeInTheDocument();
    expect(
      JSON.parse(window.localStorage.getItem("rubiks-cube-own")).cubeSize
    ).toBe(3);
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    expect(await screen.findByText(title)).toBeInTheDocument();
  });

  it("tells a stranger what it is, and where to go", async () => {
    openApp();
    const title = "Solve your first cube";
    expect(screen.getByText(title)).toBeInTheDocument();
    fireEvent.click(screen.getByText("My cube is scrambled"));
    expect(await screen.findByText("My own cube")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    expect(await screen.findByText(title)).toBeInTheDocument();

    // Straight to the first lesson for who knows the beginner method.
    fireEvent.click(screen.getByText("I can already solve one"));
    await wait(100);
    const { lastStep } = getProgress();
    expect(STEPS.find(({ key }) => key === lastStep).lesson.level).toBe(2);
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    expect(await screen.findByText("Continue")).toBeInTheDocument();
    expect(screen.queryByText(title)).not.toBeInTheDocument();
  });

  it("goes through every step and back", async () => {
    await openLessons();
    expect(screen.getByText("Six faces, six colours")).toBeInTheDocument();
    expect(screen.getByText("Back")).toBeDisabled();
    let numSteps = 1;
    // Looked up once for each step, as there are hundreds of them.
    let next = screen.getByText("Next");
    while (!next.disabled) {
      fireEvent.click(next);
      numSteps++;
      next = screen.getByText("Next");
    }
    expect(screen.getByText("Decide, then finish")).toBeInTheDocument();
    expect(countPieces()).toBe(NUM_PIECES[3]);
    for (let i = 1; i < numSteps; i++) click("Back");
    expect(screen.getByText("Six faces, six colours")).toBeInTheDocument();
  }, 300_000);

  it("shows colours in their own colour, and new words in bold", async () => {
    await openLessons();
    expect(screen.getAllByText("yellow")[0]).toHaveAttribute(
      "data-colour",
      "yellow"
    );
    click("Next");
    click("Next");
    expect(screen.getByText("corner").tagName).toBe("STRONG");
  });

  describe("on a computer", () => {
    beforeEach(() => {
      vi.stubGlobal("matchMedia", (query) => ({
        matches: !query.includes("prefers"),
        addEventListener() {},
        removeEventListener() {},
      }));
    });

    afterEach(() => vi.unstubAllGlobals());

    it("has the lessons and the steps beside the cube", async () => {
      await openLessons();
      const contents = within(
        screen.getByRole("navigation", { name: "Lessons and steps" })
      );
      const getCurrent = () =>
        contents
          .getAllByRole("button")
          .find((button) => button.getAttribute("aria-current")).textContent;
      expect(getCurrent()).toMatch(/Six faces, six colours$/);
      fireEvent.click(contents.getByText("Three kinds of pieces"));
      expect(getCurrent()).toMatch(/Three kinds of pieces$/);
      expect(
        screen.getByRole("heading", { name: "Three kinds of pieces" })
      ).toBeVisible();
      // The first one was read, so it has a tick.
      expect(contents.getAllByTitle("Done").length).toBeGreaterThan(0);
      fireEvent.click(contents.getByText("Read the moves"));
      expect(getCurrent()).not.toMatch(/Three kinds of pieces$/);
      expect(screen.getByText("With the keyboard")).toBeVisible();
    });

    it("shows the levels of a cube beside the lessons of one of them", () => {
      openApp();
      const getCubes = () =>
        screen
          .getAllByRole("heading", { level: 2 })
          .map(({ textContent }) => textContent)
          .filter((text) => text.endsWith(" cube") && text.includes("x"));
      expect(getCubes()).toEqual([
        "3x3 cube",
        "2x2 cube",
        "4x4 cube",
        "5x5 cube",
      ]);
      showAllLessons();
      const getLevel = (name) => screen.getByRole("button", { name });
      const first = getLevel(/^Level 0: Know the cube/);
      expect(first).toHaveAttribute("aria-pressed", "true");
      expect(screen.queryByText("1. White cross")).not.toBeInTheDocument();
      fireEvent.click(getLevel(/^Level 1: Your first solve/));
      expect(first).toHaveAttribute("aria-pressed", "false");
      const lessons = within(
        screen.getByRole("region", { name: "Level 1: Your first solve" })
      );
      expect(lessons.getByText("1. White cross")).toBeInTheDocument();
      expect(lessons.queryByText("Meet the cube")).not.toBeInTheDocument();

      // An open cube comes first, and only one of them is open.
      fireEvent.click(screen.getByText("Show all 9 lessons"));
      expect(getCubes()).toEqual([
        "2x2 cube",
        "3x3 cube",
        "4x4 cube",
        "5x5 cube",
      ]);
      expect(screen.getAllByText("Show less")).toHaveLength(1);
      fireEvent.click(screen.getByText("Show less"));
      expect(getCubes()[0]).toBe("3x3 cube");
    });

    it("shows the levels beside the exercises of one of them", () => {
      openApp();
      openTab("Practise");
      fireEvent.click(screen.getByText(/^Show all \d+ exercises$/));
      fireEvent.click(
        screen.getByRole("button", { name: /^Level 2: Solve faster/ })
      );
      const exercises = within(
        screen.getByRole("region", { name: "Level 2: Solve faster" })
      );
      expect(exercises.getAllByRole("button")).toHaveLength(19);
    });

    it("tells which keys turn the cube, until there is a solution", async () => {
      await openScreen("3x3 cube", "?animationSpeed=100&scrambleMoves=3");
      expect(screen.getByText("turn a side")).toBeVisible();
      expect(screen.getByText(/drag on it to turn it$/)).toBeVisible();
      fireEvent.keyDown(document, { key: "r" });
      await waitFor(() => expect(screen.getByText("Solve")).toBeEnabled());
      fireEvent.click(screen.getByText("Solve"));
      await waitFor(() => expect(screen.queryByText("turn a side")).toBeNull());
    });
  });

  it("goes around the cube while there is only something to read", async () => {
    await openLessons();
    const angle = getCameraAngle();
    await wait(1500);
    expect(getCameraAngle()).toBeGreaterThan(angle + 0.1);

    // The side button takes over.
    fireEvent.click(screen.getByLabelText("Look from the other side"));
    await wait(1200);
    const chosenAngle = getCameraAngle();
    await wait(300);
    expect(getCameraAngle()).toBe(chosenAngle);
  });

  it("keeps still for people who ask for less motion", async () => {
    vi.stubGlobal("matchMedia", (query) => ({
      matches: query.includes("reduced-motion"),
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
    }));
    await openLessons();
    const angle = getCameraAngle();
    await wait(500);
    expect(getCameraAngle()).toBe(angle);
    click("Next");
    expect(screen.getByLabelText("Play")).toBeEnabled();
    vi.unstubAllGlobals();
  });

  it("looks at each face that a letter is about", async () => {
    await openLesson("moves");
    const getHeight = () => lastRenderer().camera.position.y;
    const next = async () => {
      fireEvent.click(screen.getByLabelText("Next move"));
      await wait(400);
      await wait(1200);
    };
    await wait(900);
    expect(getCameraAngle()).toBeGreaterThan(0.8);
    await next();
    expect(getCameraAngle()).toBeLessThan(-0.8);
    await next();
    const heightAbove = getHeight();
    await next();
    expect(heightAbove).toBeGreaterThan(8);
    expect(getHeight()).toBeLessThan(-8);
  }, 30_000);

  it("plays short moves again and again until the learner takes over", async () => {
    await openLesson("cross");
    for (let i = 0; i < 2; i++) click("Next");
    // One move, and then from the start again.
    const isAtStart = () =>
      screen.getByLabelText("Previous move").disabled === true;
    expect(isAtStart()).toBe(true);
    await wait(3600);
    expect(isAtStart()).toBe(false);
    await wait(5000);
    expect(isAtStart()).toBe(true);

    fireEvent.click(screen.getByLabelText("Pause"));
    expect(screen.getByLabelText("Play")).toBeEnabled();
    await wait(4000);
    expect(isAtStart()).toBe(true);

    // It goes on after a restart, and the space bar stops it too.
    click("Back");
    click("Next");
    fireEvent.keyDown(document, { key: " " });
    expect(screen.getByLabelText("Play")).toBeEnabled();
    expect(isAtStart()).toBe(true);
  }, 30_000);

  describe("questions", () => {
    // Where a point of the cube is on the screen.
    const findOnScreen = (point) => {
      const { camera } = lastRenderer();
      camera.updateMatrixWorld();
      const { x, y } = new Vector3(...point).project(camera);
      return { clientX: 200 + 200 * x, clientY: 200 - 200 * y };
    };

    const tap = async (point, distance = 0) => {
      const at = findOnScreen(point);
      const pointer = { isPrimary: true, button: 0 };
      const container = document.querySelector("#visualisation-container");
      fireEvent.pointerDown(container, { ...pointer, ...at });
      const end = { ...at, clientX: at.clientX + distance };
      fireEvent.pointerUp(document, { ...pointer, ...end });
      await wait(50);
    };

    const FRONT = 1.5;
    const CENTRE = [0, 0, FRONT];
    const EDGE = [0, 1, FRONT];
    const CORNER = [1, 1, FRONT];

    const openQuestions = async () => {
      mockSize();
      await openLesson("meet");
      for (let i = 0; i < 9; i++) click("Next");
      await wait(1000);
    };

    it("are answered by tapping the cube", async () => {
      await openQuestions();
      expect(screen.getByText("Tap a corner.")).toBeInTheDocument();
      expect(screen.getByText("5 questions to go")).toBeInTheDocument();

      // Looking around, or turning the cube, is no answer.
      await tap(CORNER, 40);
      turn("R");
      await wait(300);
      expect(screen.queryByText(/^Right!/)).not.toBeInTheDocument();
      expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();

      await tap(EDGE);
      expect(screen.getByText(/it has 2 stickers/)).toBeInTheDocument();
      await tap(CORNER);
      expect(screen.getByText(/^Right!/)).toBeInTheDocument();
      expect(screen.getByText(/comes back at the end/)).toBeInTheDocument();

      click("Next question");
      await wait(50);
      expect(screen.getByText("Tap an edge.")).toBeInTheDocument();
      expect(screen.getByText("5 questions to go")).toBeInTheDocument();
      await tap(EDGE);
      expect(screen.queryByText(/comes back/)).not.toBeInTheDocument();
      click("Next question");
      await wait(50);
      expect(screen.getByText("4 questions to go")).toBeInTheDocument();
    }, 15_000);

    it("light up the right pieces after two wrong answers", async () => {
      await openQuestions();
      await tap(EDGE);
      expect(screen.queryByText(/lights up in green/)).not.toBeInTheDocument();
      await tap(CENTRE);
      expect(screen.getByText(/lights up in green/)).toBeInTheDocument();
      expect(screen.getByText("Show me")).toBeDisabled();

      // The cube turns to show them, also if the learner looked elsewhere.
      await wait(1500);
      const { position } = lastRenderer().camera;
      expect(position.y).toBeGreaterThan(5);
      position.y = 0;
      await tap(CENTRE);
      await wait(1500);
      expect(position.y).toBeGreaterThan(5);
    }, 15_000);

    it("ask where 12 goes on the clock", async () => {
      mockSize();
      await openLesson("moves");
      for (let i = 0; i < 5; i++) click("Next");
      await wait(2500);
      const isBack = Boolean(screen.queryByText("R'"));
      // The cube has turned to show that face, which is not the front.
      const { position } = lastRenderer().camera;
      expect(position.x).toBeGreaterThan(position.z);
      // From the right, 3 is at the back and 9 at the front.
      const [front, back] = [
        [1.5, 0, 1],
        [1.5, 0, -1],
      ];
      await tap(isBack ? back : front);
      expect(screen.getByText(/^Not there/)).toBeInTheDocument();
      await tap(isBack ? front : back);
      expect(screen.getByText(/^Right!/)).toHaveTextContent(
        `12 goes to ${isBack ? 9 : 3}`
      );
    }, 15_000);

    it("give a tick when all of them are right", async () => {
      mockSize();
      await openLesson("yellowEdges");
      for (let i = 0; i < 3; i++) click("Next");
      await wait(1000);
      const answer = async () => {
        // The matching edges light up, and each of them is on top.
        for (const point of [
          [0, 1.5, 1],
          [1, 1.5, 0],
          [0, 1.5, -1],
          [-1, 1.5, 0],
        ]) {
          if (!screen.queryByText(/^Right!/)) await tap(point);
        }
        expect(screen.getByText(/^Right!/)).toBeInTheDocument();
      };
      expect(getStepButtons()[3]).toBe("4");
      for (let i = 0; i < 30 && getStepButtons()[3] !== "✓"; i++) {
        await answer();
        const next = screen.queryByText("Next question");
        if (next) fireEvent.click(next);
        await wait(50);
      }
      expect(getStepButtons()[3]).toBe("✓");
      expect(screen.getByText("Well done!")).toBeInTheDocument();
      expect(screen.getByText(/^All answered/)).toBeInTheDocument();
    }, 60_000);
  });

  it("explains the moves while they are played", async () => {
    await openLesson("moves");
    expect(screen.getByText(/is the right face/)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(300);
    expect(screen.getByText(/is the left face/)).toBeInTheDocument();
  });

  it("shows moves that are repeated once, and counts the times", async () => {
    await openLesson("corners");
    for (let i = 0; i < 3; i++) click("Next");
    const list = () => screen.getByLabelText("Moves");
    const getMoves = () =>
      within(list())
        .getAllByRole("button")
        .map((move) => move.textContent);
    expect(list()).toHaveTextContent("The right hand×3");
    const makeMoves = async (count) => {
      for (let i = 0; i < count; i++) {
        fireEvent.click(screen.getByLabelText("Next move"));
        await wait(200);
      }
    };
    await makeMoves(1);
    expect(list()).toHaveTextContent("1 / 3");
    await makeMoves(4);
    expect(screen.getByLabelText("Time 2 of 3")).toHaveTextContent("2 / 3");
    expect(getMoves()).toEqual(["R", "U", "R'", "U'"]);
    // The buttons are about this time.
    fireEvent.click(screen.getByLabelText("Go to move 7: R'"));
    expect(
      screen.getByLabelText("Go to move 7: R'").getAttribute("aria-current")
    ).toBe("step");
    await makeMoves(6);
    expect(list()).toHaveTextContent("3 / 3");
  }, 20_000);

  it("counts the algorithms that the learner makes in an exercise", async () => {
    await openLesson("corners");
    for (let i = 0; i < 9; i++) click("Next");
    const list = () => screen.getByLabelText("Moves");
    const make = async (moves) => {
      turn(moves);
      await wait(200 * moves.split(" ").length);
    };
    await make("U R U R'");
    expect(list()).toHaveTextContent(/^URUR'$/);
    await make("U'");
    expect(list()).toHaveTextContent(/^UThe right hand ×1$/);
    await make("R U R' U' R U");
    expect(list()).toHaveTextContent(/^UThe right hand ×2RU$/);
    // Goes back to before the last time, and shows its moves again.
    fireEvent.click(screen.getByRole("button", { name: "The right hand ×2" }));
    await wait(300);
    expect(list()).toHaveTextContent(/^UThe right hand ×1RUR'U'RU$/);
    expect(screen.getByLabelText("Go to move 6: R")).toHaveAttribute(
      "aria-current",
      "step"
    );
  }, 20_000);

  it("only shows the name of an algorithm that is not the current one", async () => {
    await openLesson("yellowCross");
    for (let i = 0; i < 3; i++) click("Next");
    const last = screen.getByRole("button", { name: "The sandwich ×2" });
    fireEvent.click(last);
    await wait(50);
    expect(screen.getByLabelText("Go to move 8: F")).toHaveAttribute(
      "aria-current",
      "step"
    );
    expect(
      screen.getByRole("button", { name: "The sandwich" })
    ).toBeInTheDocument();
  });

  it("lights up the pieces that the moves are about", async () => {
    await openLesson("moves");
    // Nothing gets solved there.
    expect(getLitPieces()).toEqual([]);
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "pairs" },
    });
    click("Next");
    expect(getLitPieces()).toHaveLength(2);
    for (let i = 0; i < 3; i++) {
      fireEvent.click(screen.getByLabelText("Next move"));
    }
    await wait(1000);
    // Everything can be seen again at the end.
    expect(getLitPieces()).toEqual([]);

    fireEvent.click(screen.getByLabelText("Previous move"));
    await wait(300);
    expect(getLitPieces()).toHaveLength(2);
    await chooseLight("Nothing");
    expect(getLitPieces()).toEqual([]);
    // It stays off.
    click("Next");
    expect(getLitPieces()).toEqual([]);
  });

  it("shows a clock on the face that turns", async () => {
    const getHours = () => {
      const hours = {};
      lastRenderer().scene.traverse((object) => {
        const [, hour] = /^clock-(\d+)$/.exec(object.name) ?? [];
        if (!hour) return;
        object.updateWorldMatrix(true, false);
        const { x, y, z } = new Vector3().setFromMatrixPosition(
          object.matrixWorld
        );
        hours[hour] = [x, y, z].map((each) => Math.round(each) + 0);
      });
      return hours;
    };
    await openLesson("moves");
    // R is on the right, with 12 at the top and 3 at the back.
    expect(getHours()).toEqual({
      12: [2, 1, 0],
      3: [2, 0, -1],
      6: [2, -1, 0],
      9: [2, 0, 1],
    });
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(400);
    // For L its 3 is at the front.
    expect(getHours()).toMatchObject({ 12: [-2, 1, 0], 3: [-2, 0, 1] });
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(400);
    expect(getHours()).toMatchObject({ 12: [0, 2, -1], 3: [1, 2, 0] });

    // Only where it is explained.
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "yellowCross" },
    });
    click("Next");
    expect(getHours()).toEqual({});
  });

  it("shows with arrows what turns next, and in which direction", async () => {
    const [up, down, left, right] = ["0,1,0", "0,-1,0", "-1,0,0", "1,0,0"];
    await openLesson("moves");
    // The layers of F and B are seen from the top, the others from the front.
    for (const [side, direction] of [
      ["z", up],
      ["z", down],
      ["z", left],
      ["z", right],
      ["y", right],
      ["y", left],
    ]) {
      expect(getArrowDirections(side)).toEqual([direction]);
      fireEvent.click(screen.getByLabelText("Next move"));
      await wait(300);
    }
    // Every move is made.
    expect(findArrows()).toEqual([]);

    // R, R', R2: a half turn goes the same way as a quarter turn.
    for (let i = 0; i < 4; i++) click("Next");
    expect(getArrowDirections("z")).toEqual([up]);
    const next = () => fireEvent.click(screen.getByLabelText("Next move"));
    next();
    await wait(300);
    expect(getArrowDirections("z")).toEqual([down]);
    next();
    await wait(300);
    expect(getArrowDirections("z")).toEqual([up]);

    // It turns along with the layer, but not back.
    next();
    await wait(100);
    expect(findArrows()).not.toEqual([]);
    await wait(400);
    fireEvent.click(screen.getByLabelText("Previous move"));
    expect(findArrows()).toEqual([]);
    await wait(500);
    expect(getArrowDirections("z")).toEqual([up]);

    await chooseLight("Nothing");
    expect(findArrows()).toEqual([]);
    await chooseLight("Pieces and arrows");
    expect(findArrows()).not.toEqual([]);

    // Not when it is the turn of the learner.
    for (let i = 0; i < 3; i++) click("Next");
    expect(findArrows()).toEqual([]);
  });

  it("lets the learner choose what a swipe turns in an exercise", async () => {
    await openLesson("cross");
    const findMode = () =>
      screen.queryByLabelText(/^What a finger or the mouse turns/);
    // Not while the app makes the moves.
    expect(findMode()).not.toBeInTheDocument();
    for (let i = 0; i < 9; i++) click("Next");
    expect(findMode()).toHaveAccessibleName(/Faces only/);
    fireEvent.click(findMode());
    expect(findMode()).toHaveAccessibleName(/Any layer/);
    fireEvent.click(findMode());
    expect(findMode()).toHaveAccessibleName(/Two layers together/);
    expect(screen.getByLabelText("Turn r")).toBeInTheDocument();
    expect(screen.queryByLabelText("Turn R")).not.toBeInTheDocument();
    // Another lesson starts again with what it needs.
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "corners" },
    });
    while (!findMode()) click("Next");
    expect(findMode()).toHaveAccessibleName(/Faces only/);
  });

  it("gives a hint, which goes on when those pieces are solved", async () => {
    await openLesson("cross");
    for (let i = 0; i < 9; i++) click("Next");
    // Level 1 starts with it.
    const button = screen.getByLabelText("Hint: which move?");
    expect(button).toHaveAttribute("aria-pressed", "true");
    await wait(300);
    const lit = getLitPieces();
    expect(lit).toHaveLength(1);
    // It is about the same piece after a move that does not solve it.
    turn("y");
    await wait(300);
    expect(getLitPieces()).toEqual(lit);

    // Again without a hint.
    fireEvent.click(button);
    await wait(100);
    expect(findArrows()).not.toEqual([]);
    fireEvent.click(button);
    expect(findArrows()).toEqual([]);
    expect(getLitPieces()).toEqual([]);
    expect(button).toHaveAttribute("aria-pressed", "false");

    // Another cube starts with it again.
    click("Try another");
    await wait(100);
    expect(getLitPieces()).toHaveLength(1);
  });

  it("only gives a hint from Level 2 on if the learner asks for it", async () => {
    await openLesson("pairs");
    for (let i = 0; i < 7; i++) click("Next");
    const hint = () => screen.getByLabelText("Hint: which pieces?");
    await wait(100);
    expect(hint()).toHaveAttribute("aria-pressed", "false");
    expect(getLitPieces()).toEqual([]);
    fireEvent.click(hint());
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
    click("Try another");
    expect(hint()).toHaveAttribute("aria-pressed", "false");
    await wait(100);
    expect(getLitPieces()).toEqual([]);
  });

  it("shows the left side for moves on the left", async () => {
    await openLesson("middle");
    for (let i = 0; i < 2; i++) click("Next");
    await wait(900);
    expect(getCameraAngle()).toBeGreaterThan(0.2);
    // The edge goes to the left.
    click("Next");
    await wait(900);
    expect(getCameraAngle()).toBeLessThan(-0.2);
    // It stays there until the last move, and then too.
    for (let i = 0; i < 8; i++) {
      fireEvent.click(screen.getByLabelText("Next move"));
      await wait(250);
      expect(getCameraAngle()).toBeLessThan(-0.2);
    }
    click("Back");
    await wait(900);
    expect(getCameraAngle()).toBeGreaterThan(0.2);
  });

  it("follows the turns of the learner, who can also choose the side", async () => {
    await openLesson("freePairs");
    for (let i = 0; i < 6; i++) click("Next");
    await wait(100);
    // The page follows the cube after each wait, and the camera follows the page.
    turn("U L'");
    await wait(400);
    await wait(900);
    expect(getCameraAngle()).toBeLessThan(-0.2);
    // Both sides turn, so it waits.
    turn("R");
    await wait(400);
    await wait(900);
    expect(getCameraAngle()).toBeLessThan(-0.2);

    const button = screen.getByLabelText("Look from the other side");
    fireEvent.click(button);
    await wait(900);
    expect(getCameraAngle()).toBeGreaterThan(0.2);
    fireEvent.click(button);
    await wait(900);
    expect(getCameraAngle()).toBeLessThan(-0.2);
    click("Try another");
    await wait(900);
    expect(getCameraAngle()).toBeGreaterThan(0.2);
  });

  it("keeps the view that the learner has chosen", async () => {
    await openLesson("freePairs");
    for (let i = 0; i < 6; i++) click("Next");
    await wait(900);
    lookFromAngle(0.6);
    turn("U L'");
    await wait(400);
    await wait(900);
    expect(getCameraAngle()).toBeCloseTo(0.6);
    // The next cube starts from the front again.
    click("Try another");
    await wait(100);
    expect(getCameraAngle()).toBeCloseTo(Math.atan2(4, 12));
  });

  it("keeps the pieces of a hint in sight", async () => {
    await openLesson("corners");
    for (let i = 0; i < 6; i++) click("Next");
    // The first exercise, with the corner in front on the right.
    mockRandom();
    click("Next");
    await wait(900);
    expect(getLitPieces()).toHaveLength(1);
    // The corner is on top, so it can be seen from the back, but not from below.
    for (const isBelow of [false, true]) {
      lookFromAngle(-2.7, { isBelow });
      // The next move, no hint, and a new hint.
      for (let i = 0; i < 3; i++) {
        const icon = screen.getByTestId(/^Lightbulb/);
        fireEvent.click(icon.closest("button"));
        await wait(100);
      }
      await wait(1000);
      await wait(1000);
      if (isBelow) expect(Math.abs(getCameraAngle())).toBeLessThan(1);
      else expect(getCameraAngle()).toBeCloseTo(-2.7);
    }
  });

  it("follows a learner who twists the corner where it is", async () => {
    await openLesson("twistCorners");
    for (let i = 0; i < 7; i++) click("Next");
    await wait(300);
    const [id] = getLitPieces();
    const [x, , z] = getPlaces()[id];
    // In front on the right it is the F of the first one, and so on around the cube.
    const face = x > 0 ? (z > 0 ? "R" : "B") : z > 0 ? "F" : "L";
    const way = `${face}' D ${face} D'`;
    const grey = getGreyPieces();
    // The corner is right before the last move of the second or the fourth round.
    for (const move of Array(4).fill(way).join(" ").split(" ")) {
      turn(move);
      await wait(450);
      await wait(100);
      expect(getGreyPieces()).toEqual(grey);
      // Also when only the last move of a round is left.
      expect(getLitPieces()).not.toEqual([]);
    }
  }, 30_000);

  it("gives a hint about the same stage in the middle of an algorithm", async () => {
    await openLesson("lastCorners");
    for (let i = 0; i < 4; i++) click("Next");
    await wait(300);
    const grey = getGreyPieces();
    turn("R U R' U' R'");
    await wait(2300);
    await wait(100);
    fireEvent.click(screen.getByLabelText("Hint: which pieces?"));
    await wait(300);
    expect(getLitPieces()).not.toEqual([]);
    expect(getGreyPieces()).toEqual(grey);
  }, 20_000);

  it("shows all sides of the last layer before it makes the moves", async () => {
    await openLesson("yellowEdges");
    click("Next");
    fireEvent.click(screen.getByLabelText("Play"));
    const places = getPlaces();
    let seenBack = false;
    for (let i = 0; i < 17; i++) {
      await wait(500);
      seenBack ||= Math.abs(getCameraAngle()) > 2.5;
      expect(getPlaces()).toEqual(places);
      // Nothing hides the stickers.
      expect(findArrows()).toHaveLength(0);
    }
    expect(seenBack).toBe(true);
    await wait(2800);
    expect(Math.abs(getCameraAngle())).toBeLessThan(0.8);
    expect(getPlaces()).not.toEqual(places);
  }, 30_000);

  it("stops at each side for a moment when it shows them all", async () => {
    await openLesson("placeCorners");
    for (let i = 0; i < 4; i++) click("Next");
    const angles = [];
    for (let i = 0; i < 46; i++) {
      await wait(200);
      angles.push(getCameraAngle());
    }
    const rests = angles.filter((angle, i) => i > 0 && angle === angles[i - 1]);
    expect(
      new Set(rests.map((angle) => angle.toFixed(2))).size
    ).toBeGreaterThanOrEqual(3);
  }, 30_000);

  it("shows all sides before an exercise, until the first turn", async () => {
    await openLesson("placeCorners");
    for (let i = 0; i < 4; i++) click("Next");
    let seenBack = false;
    for (let i = 0; i < 20; i++) {
      await wait(500);
      seenBack ||= Math.abs(getCameraAngle()) > 2.5;
    }
    expect(seenBack).toBe(true);
    expect(getCameraAngle()).toBeCloseTo(Math.atan2(4, 12));

    click("Try another");
    await wait(2300);
    expect(Math.abs(getCameraAngle())).toBeGreaterThan(1);
    const places = getPlaces();
    turn("R");
    await wait(600);
    expect(getPlaces()).not.toEqual(places);
    await wait(1500);
    expect(Math.abs(getCameraAngle())).toBeLessThan(0.8);
  }, 30_000);

  it("turns the layer under a swipe while the cube shows its sides", async () => {
    mockSize();
    await openLesson("placeCorners");
    for (let i = 0; i < 4; i++) click("Next");
    await wait(4600);
    // The back is in front now.
    expect(Math.abs(getCameraAngle())).toBeGreaterThan(1.5);
    await swipe(200, 150, 50, 0);
    expect(screen.getByLabelText("Moves")).toHaveTextContent(/^U'$/);
    await wait(1500);
    expect(Math.abs(getCameraAngle())).toBeLessThan(0.8);
  }, 20_000);

  it("does not wait for that look when the learner goes on", async () => {
    await openLesson("yellowEdges");
    click("Next");
    fireEvent.click(screen.getByLabelText("Play"));
    await wait(1500);
    // Pausing leaves the cube as it is.
    fireEvent.click(screen.getByLabelText("Pause"));
    expect(screen.getByLabelText("Previous move")).toBeDisabled();
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(1700);
    expect(screen.getByLabelText("Previous move")).toBeEnabled();
    expect(Math.abs(getCameraAngle())).toBeLessThan(0.8);
  }, 20_000);

  it("keeps the colours of what matters while the others get grey", async () => {
    await openLesson("pairs");
    click("Next");
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
    // The top: a centre, four edges and four corners. One corner and one edge of
    // the pair are there too.
    expect(getGreyPieces()).toHaveLength(8);
  });

  it("can make the others dim instead of grey", async () => {
    window.localStorage.setItem(
      "rubiks-cube-watching",
      JSON.stringify({ hasDimColours: true })
    );
    await openLesson("pairs");
    expect(getGreyPieces()).toEqual([]);
    click("Next");
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
    expect(getGreyPieces()).toEqual([]);

    // This one is about the centres, and says that all the others are grey.
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "meet" },
    });
    for (let i = 0; i < 8 && getGreyPieces().length === 0; i++) click("Next");
    expect(getGreyPieces()).toHaveLength(8 + 12);
  });

  it("shows the same colours before, during and after a move", async () => {
    await openLesson("corners");
    // It says between which centres the corner belongs.
    click("Next");
    await wait(100);
    expect(getLitPieces()).toHaveLength(1);
    const grey = getGreyPieces();
    // The edges and corners that are solved later.
    expect(grey).toHaveLength(8 + 4);
    fireEvent.click(screen.getByLabelText("Next move"));
    for (let i = 0; i < 10; i++) {
      await wait(100);
      expect(getGreyPieces()).toEqual(grey);
    }
    // The move is made, as nothing lights up any more.
    expect(getLitPieces()).toEqual([]);
  });

  it("shows the next move of a hint until the learner turns", async () => {
    mockRandom();
    await openLesson("yellowCross");
    for (let i = 0; i < 4; i++) click("Next");
    const tap = async (label) => {
      fireEvent.click(screen.getByLabelText(label));
      await wait(100);
    };
    await wait(100);
    expect(findArrows()).toEqual([]);
    // The solution is F R U R' U' F'.
    await tap("Hint: which move?");
    expect(screen.getByText("The next move: F")).toBeInTheDocument();
    expect(getArrowDirections("y")).toEqual(["1,0,0"]);
    expect(getLitPieces()).toHaveLength(2);

    turn("F");
    expect(findArrows()).toEqual([]);
    await wait(300);
    expect(findArrows()).toEqual([]);
    expect(screen.queryByText("The next move: F")).not.toBeInTheDocument();
    expect(getLitPieces()).toHaveLength(2);
    await tap("Hint: which move?");
    expect(screen.getByText("The next move: R")).toBeInTheDocument();

    // A wrong move, and then another move in its place.
    turn("D");
    await wait(300);
    await tap("Hint: which move?");
    expect(
      screen.getByText("That leads away. Go back with D'")
    ).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Previous move"));
    await wait(300);
    turn("R");
    await wait(300);
    expect(findArrows()).toEqual([]);
    await tap("Hint: which move?");
    expect(screen.getByText("The next move: U")).toBeInTheDocument();

    turn("U R' U' F'");
    await wait(1000);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(findArrows()).toEqual([]);
    expect(screen.getByLabelText("Hint: which pieces?")).toBeDisabled();
  });

  it("turns off a hint when the exercise is solved", async () => {
    mockRandom();
    await openLesson("yellowCross");
    for (let i = 0; i < 4; i++) click("Next");
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
    turn("F R U R' U' F'");
    await wait(1200);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getLitPieces()).toEqual([]);

    // The next cube has to be solved without the light, unless it is needed.
    expect(screen.getByText(/another one without the light/)).toBeVisible();
    click("Try another");
    await wait(100);
    expect(getLitPieces()).toEqual([]);
    fireEvent.click(screen.getByLabelText("Hint: which pieces?"));
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
  });

  it("makes its own moves slowly, but not those of the learner", async () => {
    await openLessons();
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "yellowCross" },
    });
    click("Next");
    const getPosition = () =>
      within(screen.getByLabelText("Moves"))
        .getAllByRole("button")
        .findIndex((move) => move.hasAttribute("aria-current"));
    // The time that a slow computer needs to open the step is not a part of the move.
    await wait(100);
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(700);
    expect(getPosition()).toBe(0);
    await wait(900);
    expect(getPosition()).toBe(1);

    // The right move, made by the learner.
    turn("R");
    await wait(700);
    expect(getPosition()).toBe(2);

    // The browser remembers another speed.
    click("Slow");
    expect(screen.getByText("Normal")).toBeInTheDocument();
    cleanup();
    await openLessons();
    expect(screen.getByText("Normal")).toBeInTheDocument();
  });

  it("notices when the learner makes the right moves", async () => {
    await openLesson("moves");
    for (let i = 0; i < 7; i++) click("Next");
    const paragraph = screen.getByText(/^Make these moves:/);
    const moves = paragraph.querySelector("code").textContent;
    expect(screen.getByText("Solve it to get the ✓")).toBeInTheDocument();
    turn(moves);
    await wait(1500);
    expect(screen.getByText("Well done!")).toBeInTheDocument();

    click("Try another");
    expect(screen.getByText("Your turn")).toBeInTheDocument();
    expect(paragraph.querySelector("code").textContent).not.toBe(moves);
  });

  it("shows the moves of a practice and lets the learner try again", async () => {
    await openLesson("yellowCross");
    for (let i = 0; i < 4; i++) click("Next");
    expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
    click("Show me");
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
    expect(screen.queryByText("Solve it to get the ✓")).not.toBeInTheDocument();
    click("Let me try");
    expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
    expect(screen.getByText("Solve it to get the ✓")).toBeInTheDocument();
  });

  it("helps with a random cube from where the learner is", async () => {
    await openLesson("corners");
    for (let i = 0; i < 9; i++) click("Next");
    turn("U");
    await wait(300);
    click("Show me");
    expect(
      screen.getByRole("heading", { name: "2. White corners" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
    click("Let me try");
    expect(screen.getByText("Solve it to get the ✓")).toBeInTheDocument();
    expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
  });

  const getSaved = () =>
    JSON.parse(window.localStorage.getItem("rubiks-cube-lessons"));
  const getDoneSteps = () => getSaved().doneSteps;

  it("asks for the big sandwich from memory, with two layers", async () => {
    await openLesson("fastYellowCross");
    while (screen.queryByText("From memory: the big sandwich") === null) {
      click("Next");
    }
    expect(document.body).not.toHaveTextContent("f R U R' U' f'");
    // Only the front face is the small sandwich.
    turn("F");
    await wait(300);
    expect(screen.getByText(/^Not that one/)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Previous move"));
    await wait(300);
    for (const move of ["f", "R", "U", "R'", "U'", "f'"]) {
      fireEvent.click(screen.getByLabelText(`Turn ${move}`));
    }
    await wait(1200);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getDoneSteps()).toContain("fastYellowCross/memory");
  });

  it("lets the learner make an algorithm from memory", async () => {
    await openLesson("yellowCross");
    for (let i = 0; i < 5; i++) click("Next");
    expect(screen.getByText("From memory: the sandwich")).toBeInTheDocument();
    const getPlaces = () =>
      [...document.querySelectorAll("[data-place]")]
        .map((place) => place.textContent || "_")
        .join(" ");
    expect(getPlaces()).toBe("? _ _ _ _ _");
    // Nothing gives the moves away.
    expect(document.body).not.toHaveTextContent("F R U R' U' F'");

    turn("F R");
    await wait(500);
    expect(getPlaces()).toBe("F R ? _ _ _");
    expect(screen.getByLabelText("2 of 6 moves are right")).toBeVisible();

    turn("F");
    await wait(300);
    expect(getPlaces()).toBe("F R ✗ _ _ _");
    expect(screen.getByText(/^Not that one/)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Previous move"));
    await wait(300);
    expect(getPlaces()).toBe("F R ? _ _ _");

    // One tap is enough for the next move.
    fireEvent.click(screen.getByLabelText("Hint: which move?"));
    expect(await screen.findByText("The next move: U")).toBeInTheDocument();

    turn("U R' U' F'");
    await wait(1000);
    expect(getPlaces()).toBe("F R U R' U' F'");
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getDoneSteps()).toContain("yellowCross/memory");
    // That is practice for today.
    expect(
      JSON.parse(window.localStorage.getItem("rubiks-cube-days")).count
    ).toBe(1);
    click("Once more");
    await wait(100);
    expect(getPlaces()).toBe("? _ _ _ _ _");
  });

  it("shows the next move, also when asked while the cube still turns", async () => {
    await openLesson("yellowCross");
    for (let i = 0; i < 5; i++) click("Next");
    turn("F R");
    fireEvent.click(screen.getByLabelText("Hint: which move?"));
    expect(
      await screen.findByText("The next move: U", {}, { timeout: 5000 })
    ).toBeInTheDocument();
  });

  describe("a whole cube", () => {
    const getAlone = () => getSaved().aloneSteps;

    const solveAsLearner = async () => {
      const step = STEPS.find(({ key }) => key === "miniSolveFaster/full");
      // React asks for the first one twice, and uses the first answer.
      const { solution } = solveFrom(step, fake.cases[0], []);
      turn(solution);
      await waitFor(
        () => expect(screen.getByRole("status")).toHaveTextContent(/!$/),
        { timeout: 15_000 }
      );
    };

    const openMini = async () => {
      fake.cases = [];
      window.localStorage.setItem(
        "rubiks-cube-lessons",
        JSON.stringify({ lastStep: "miniSolveFaster/full", doneSteps: [] })
      );
      await openLessons("?animationSpeed=60");
    };

    it("gives a trophy for a solve without help", async () => {
      await openMini();
      await solveAsLearner();
      expect(screen.getByText("Solved without any help!")).toBeInTheDocument();
      // It is saved just after the message shows.
      await waitFor(() => expect(getAlone()).toEqual(["miniSolveFaster/full"]));
      expect(
        screen.getByLabelText(/\(Solved without help\)$/)
      ).toBeInTheDocument();
    }, 20_000);

    it("only gives the tick after a hint", async () => {
      await openMini();
      fireEvent.click(screen.getByLabelText("Hint: which pieces?"));
      await wait(100);
      await solveAsLearner();
      expect(screen.getByText("Well done!")).toBeInTheDocument();
      await waitFor(() =>
        expect(getDoneSteps()).toEqual(["miniSolveFaster/full"])
      );
      expect(getAlone()).toEqual([]);
      click("Try another");
      expect(
        screen.getByText("Now try one without any help, for the trophy")
      ).toBeInTheDocument();
    }, 20_000);
  });

  describe("on a pyramid", () => {
    const openPyramid = async (lastStep) => {
      window.localStorage.setItem(
        "rubiks-cube-lessons",
        JSON.stringify({ lastStep })
      );
      await openLessons("?animationSpeed=60");
    };

    it("solves an exercise with the keys", async () => {
      fake.cases = [];
      await openPyramid("pyraBottom/practice");
      expect(screen.getByText("Practise: one edge")).toBeInTheDocument();
      expect(countPieces()).toBe(14);
      const step = STEPS.find(({ key }) => key === "pyraBottom/practice");
      const { solution } = solveFrom(step, fake.cases[0], []);
      const layers = {
        U: "Top corner",
        L: "Left corner",
        R: "Right corner",
        B: "Corner at the back",
        y: "Whole pyramid, like U",
      };
      expect(
        screen.queryByTitle("Right face, clockwise")
      ).not.toBeInTheDocument();
      for (const move of solution.split(" ")) {
        const direction = move[1] ? "counter-clockwise" : "clockwise";
        fireEvent.click(screen.getByTitle(`${layers[move[0]]}, ${direction}`));
      }
      await waitFor(
        () => expect(getDoneSteps()).toEqual(["pyraBottom/practice"]),
        { timeout: 15_000 }
      );
    }, 20_000);

    it("helps with a real pyramid", async () => {
      await openPyramid("pyraBottom/practice");
      click("Lost with your real pyramid?");
      await wait(100);
      expect(screen.getByText("My own pyramid")).toBeInTheDocument();
      expect(screen.getByText("Side 1 of 4: Front")).toBeInTheDocument();
    });

    it("shows how to finish", async () => {
      fake.cases = [];
      await openPyramid("pyraSolve/full");
      expect(screen.getByText("1. Tips and centres")).toBeInTheDocument();
      click("Show me");
      await wait(100);
      expect(screen.getByLabelText("Moves")).toBeInTheDocument();
      expect(document.querySelector("[data-note]").textContent).toMatch(
        /tip|centre|yellow/
      );
    });
  });

  it("measures the longest pause between two moves", async () => {
    await openLesson("lookAhead");
    for (let i = 0; i < 2; i++) click("Next");
    const getPause = () => {
      const text = document.querySelector("[data-pauses]").textContent;
      return [text, Number(/: ([\d.]+) s$/.exec(text)[1])];
    };
    expect(getPause()[0]).toBe("0 moves · Longest pause: 0.0 s");
    // Thinking before the first move is free.
    await wait(400);
    turn("U");
    await wait(600);
    expect(getPause()[0]).toBe("1 move · Longest pause: 0.0 s");
    turn("R");
    await wait(300);
    expect(getPause()[0]).toMatch(/^2 moves/);
    const longest = getPause()[1];
    expect(longest).toBeGreaterThanOrEqual(0.5);
    // A shorter one changes nothing.
    turn("U");
    await wait(300);
    expect(getPause()[1]).toBe(longest);

    click("Show me");
    expect(document.querySelector("[data-pauses]")).toBeNull();
  });

  it.each([
    ["pairs", 7, true],
    ["lastEdges", 6, false],
  ])(
    "locks the middle layers in %s only if it can",
    async (lesson, numSteps, isLocked) => {
      mockSize();
      await openLesson(lesson);
      for (let i = 0; i < numSteps; i++) click("Next");
      // Until the cube is seen from the right again, after showing all its sides.
      await wait(100);
      await wait(isLocked ? 900 : 9900);
      await swipe(185, 210, 0, -50);
      const hint = screen.queryByText(/^You do not need the middle layers/);
      if (isLocked) {
        expect(hint).toBeInTheDocument();
        expect(screen.queryByLabelText("Moves")).not.toBeInTheDocument();
      } else {
        expect(hint).not.toBeInTheDocument();
        expect(screen.getByLabelText("Moves")).toHaveTextContent("M'");
      }
    },
    20_000
  );

  it("restarts a step after the learner made other moves", async () => {
    await openLesson("moves");
    turn("B D");
    await wait(500);
    expect(screen.queryByText(/is the right face/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Restart"));
    expect(screen.getByText(/is the right face/)).toBeInTheDocument();
  });

  const getStepButtons = () =>
    within(screen.getByLabelText("Steps"))
      .getAllByRole("button")
      .map((button) => button.textContent);

  it("only ticks an exercise that the learner solved", async () => {
    await openLesson("corners");
    for (let i = 0; i < 7; i++) click("Next");
    // Neither the moves nor the questions are done, as they were skipped.
    expect(getStepButtons().slice(-4)).toEqual(["7", "8", "9", "10"]);

    // Watching the answer does not count, not even after going back.
    click("Show me");
    while (!screen.getByLabelText("Next move").disabled) {
      fireEvent.click(
        within(screen.getByLabelText("Moves")).getAllByRole("button").at(-1)
      );
      fireEvent.click(screen.getByLabelText("Next move"));
      await wait(300);
    }
    click("Let me try");
    await wait(100);
    expect(getStepButtons()[7]).toBe("8");

    click("Show me");
    // The four moves are only there once, with a number.
    const moves = within(screen.getByLabelText("Moves"))
      .getAllByRole("listitem")
      .map((item) => {
        const [, times = 1] = item.textContent.match(/×(\d)/) ?? [];
        const buttons = within(item).getAllByRole("button");
        const unit = buttons.map((move) => move.textContent).join(" ");
        return Array(Number(times)).fill(unit).join(" ");
      })
      .join(" ");
    click("Let me try");
    turn(moves);
    await wait(moves.split(" ").length * 150 + 500);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getStepButtons()[7]).toBe("✓");

    // The next exercise starts with a finished cube still on the screen.
    click("Next");
    await wait(100);
    expect(getStepButtons()[8]).toBe("9");
    expect(
      screen.getByRole("option", { name: "2. White corners" })
    ).toBeInTheDocument();
  }, 30_000);

  it("draws the top from above in the lessons about the last layer", async () => {
    const findDrawing = () =>
      screen.queryByRole("img", { name: "The top, seen from above" });
    const count = (selector) => findDrawing().querySelectorAll(selector).length;
    await openLesson("yellowCross");
    await wait(100);
    // The goal is on the cube already.
    expect(findDrawing()).toBeNull();
    click("Next");
    await wait(100);
    // The yellow line has three on the top, and two edges show it on the side.
    expect(count('[data-sticker="U"]')).toBe(5);
    expect(count("[data-arrow]")).toBe(0);

    // In the middle of the moves, it stays.
    fireEvent.click(screen.getByLabelText("Next move"));
    await wait(400);
    expect(count('[data-sticker="U"]')).toBe(5);
    expect(count('[data-sticker="hidden"]')).toBe(6);

    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "yellowEdges" },
    });
    click("Next");
    await wait(100);
    expect(count('[data-layer="line"] [data-arrow="double"]')).toBe(1);
    click("Next");
    click("Next");
    await wait(100);
    // It would be the answer to the questions.
    expect(findDrawing()).toBeNull();

    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "cross" },
    });
    click("Next");
    await wait(100);
    expect(findDrawing()).toBeNull();
  });

  it("only ticks moves that the learner watched", async () => {
    await openLesson("yellowCross");
    click("Next");
    await wait(100);
    expect(screen.getByText("Watch it all to get the ✓")).toBeInTheDocument();
    const nextMove = () => screen.getByLabelText("Next move");

    // Not by going to the last move.
    fireEvent.click(
      within(screen.getByLabelText("Moves")).getAllByRole("button").at(-1)
    );
    while (!nextMove().disabled) {
      fireEvent.click(nextMove());
      await wait(300);
    }
    expect(getStepButtons()[1]).toBe("2");

    fireEvent.click(screen.getByLabelText("Restart"));
    await wait(100);
    fireEvent.click(nextMove());
    await wait(400);
    // Looking at a move again does no harm.
    fireEvent.click(screen.getByLabelText("Previous move"));
    await wait(400);
    expect(getStepButtons()[1]).toBe("2");
    fireEvent.click(screen.getByLabelText("Play"));
    for (let i = 0; i < 60 && getStepButtons()[1] !== "✓"; i++) await wait(200);
    expect(getStepButtons()[1]).toBe("✓");
    expect(screen.getByText("All watched")).toBeInTheDocument();

    // It stays like that, and nothing asks for it again.
    click("Next");
    click("Back");
    await wait(100);
    expect(getStepButtons()[1]).toBe("✓");
    expect(
      screen.queryByText("Watch it all to get the ✓")
    ).not.toBeInTheDocument();
  }, 30_000);

  it("continues where the learner stopped", async () => {
    await openLesson("meet");
    for (let i = 0; i < 8; i++) click("Next");
    // The others have moves to watch, or are an exercise.
    const buttons = ["✓", "2", "✓", "4", "✓", "6", "✓", "8", "9", "10"];
    expect(getStepButtons()).toEqual(buttons);
    cleanup();

    await openLessons();
    expect(screen.getByText("Solve layers, not faces")).toBeInTheDocument();

    await goBack();
    expect(screen.getByText("4 of 10 steps")).toBeInTheDocument();
    openTab("Me");
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    click("Clear progress");
    expect(screen.getByText("Clear progress")).toBeEnabled();
    confirm.mockReturnValue(true);
    click("Clear progress");
    expect(screen.getByText("Clear progress")).toBeDisabled();
    openTab("Learn");
    expect(
      screen.getByRole("button", { name: "Meet the cube 0 of 10 steps" })
    ).toBeInTheDocument();
    // Like at the first visit.
    expect(screen.queryByText("Continue")).not.toBeInTheDocument();
    expect(screen.getByText("Solve your first cube")).toBeInTheDocument();
  });

  it("can also forget a step that was opened, but not done", () => {
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({ lastStep: "meet/turns", doneSteps: [] })
    );
    openApp();
    expect(screen.getByText("Continue")).toBeInTheDocument();
    openTab("Me");
    vi.spyOn(window, "confirm").mockReturnValue(true);
    click("Clear progress");
    expect(screen.getByText("Clear progress")).toBeDisabled();
    openTab("Learn");
    expect(screen.queryByText("Continue")).not.toBeInTheDocument();
    expect(screen.getByText("Solve your first cube")).toBeInTheDocument();
  });

  it("is finished without the extra level", () => {
    const doneSteps = STEPS.filter(({ lesson }) => lesson.level <= 4).map(
      ({ key }) => key
    );
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({ lastStep: doneSteps[0], doneSteps })
    );
    openApp();
    const getPercentage = () =>
      screen
        .getByRole("progressbar", { name: "3x3 cube" })
        .getAttribute("aria-valuenow");
    expect(getPercentage()).toBe("100");
    showAllLessons();
    expect(screen.getByText("Extra: Corners in one go")).toBeInTheDocument();
    expect(screen.getByText("0 of 6 lessons done")).toBeInTheDocument();
    expect(screen.getByText("0 of 9 lessons done")).toBeInTheDocument();
  });

  it("shows which stages are done during a full solve", async () => {
    await openLesson("solve");
    const stages = within(screen.getByLabelText("Stages")).getAllByRole(
      "listitem"
    );
    expect(stages).toHaveLength(7);
    expect(stages[0]).toHaveAttribute("data-done", "false");
  });

  it("has the stages and the turns of Level 2", async () => {
    await openLesson("solve");
    expect(screen.queryByLabelText("Turn f")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: "solveFaster" },
    });
    expect(screen.getByLabelText("Turn f")).toBeInTheDocument();
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(6);
  });

  it("has the four stages of the full method", async () => {
    // One cube in 216 has a yellow top by luck, and does not need that stage.
    mockMixing();
    await openLesson("solveFully");
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(4);
    click("Show me");
    expect(
      screen.getByRole("heading", { name: "1. White cross" })
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("group", { name: "Stages" })).getByRole(
        "button",
        { name: "Go to stage The yellow top in one go" }
      )
    ).toBeInTheDocument();
  });

  it("helps with a random cube the Level 2 way", async () => {
    await openLesson("yellowFace");
    for (let i = 0; i < 10; i++) click("Next");
    click("Show me");
    expect(
      screen.getByRole("heading", { name: "4. The yellow face" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
  });
});

describe("blindfolded course", () => {
  // These solve a cube with about 70 turns, and each of them is really shown.
  const TURNING_TIME = 30_000;

  const click = (name) => fireEvent.click(screen.getByRole("button", { name }));

  // The message in the note, with the letters in it.
  const getMessage = () =>
    document.querySelector("[data-note] [role=status]").textContent;

  const write = (letters) =>
    letters.forEach((letter) =>
      fireEvent.click(screen.getByLabelText(`Write ${letter}`))
    );

  const openStepOfLesson = async (lesson, number = 1) => {
    const { level } = LESSONS.find(({ id }) => id === lesson);
    // Each size of cube has its own section, which shows its first lesson.
    const firstLesson = {
      blind2: /^How can that work/,
      blind3: /^Letters for the edges/,
      blind4: /^A 4x4 without looking/,
      blind5: /^The edge centres/,
    }[getPuzzle({ level })];
    fireEvent.click(screen.getByRole("button", { name: firstLesson }));
    await wait(100);
    fireEvent.change(screen.getByLabelText("Lesson"), {
      target: { value: lesson },
    });
    for (let i = 1; i < number; i++) {
      fireEvent.click(screen.getByText("Next"));
    }
    await wait(300);
    return fake.cases.at(-1).letters;
  };

  const openStep = (lesson, number) => {
    openApp("?animationSpeed=100");
    return openStepOfLesson(lesson, number);
  };

  const isTicked = (key) => getProgress().doneSteps.includes(key);

  it("has a section for each size of cube", async () => {
    openApp();
    const getSection = (name) =>
      within(screen.getByRole("heading", { name }).closest(".MuiCard-root"));
    const hint = /^Begin with the 2x2 blindfolded/;
    const small = getSection("2x2 blindfolded");
    const normal = getSection("3x3 blindfolded");
    expect(small.getByText("Show all 8 lessons")).toBeInTheDocument();
    expect(small.queryByText(hint)).toBeNull();
    expect(normal.getByText("Show all 27 lessons")).toBeInTheDocument();
    expect(normal.getByText(hint)).toBeInTheDocument();
    act(() =>
      LESSONS.filter(({ level }) => PUZZLE_LEVELS.blind2.includes(level))
        .flatMap(({ id, steps }) => steps.map((step) => `${id}/${step.id}`))
        .forEach(markStepDone)
    );
    expect(small.getByText("100%")).toBeInTheDocument();
    expect(normal.getByText("0%")).toBeInTheDocument();
    expect(normal.queryByText(hint)).toBeNull();
  });

  it("has its own lessons, and a map of the letters", async () => {
    await openStep("blindNames", 1);
    expect(countPieces()).toBe(NUM_PIECES[2]);
    expect(
      within(screen.getByLabelText("Lesson")).getAllByRole("option")
    ).toHaveLength(8);
    click("Letters");
    expect(
      screen.getByText("The letters of a solved cube")
    ).toBeInTheDocument();
  });

  it("follows the letters along the cube", async () => {
    const letters = await openStep("blindFollow", 5);
    click("Write the letters");
    const wrong = [..."BCDFGHIJKLMNOPQSTUVWX"].find(
      (letter) => !letters.includes(letter)
    );
    write([wrong]);
    expect(getMessage()).toMatch(/^Not there/);
    expect(isTicked("blindFollow/colours")).toBe(false);
    write(letters);
    expect(getMessage()).toMatch(/^All right!/);
    expect(isTicked("blindFollow/colours")).toBe(true);
  });

  it("gives no tick for letters that the app has shown", async () => {
    const letters = await openStep("blindFollow", 5);
    click("Write the letters");
    click("Show the next letter");
    write(letters.slice(1));
    expect(getMessage()).toMatch(/^Done, with a little help/);
    expect(isTicked("blindFollow/colours")).toBe(false);
  });

  it("covers the cube, and says which letter was wrong", async () => {
    const letters = await openStep("blindSolve", 1);
    expect(getGreyPieces()).toHaveLength(0);
    click("Cover the cube");
    await wait(100);
    expect(getGreyPieces()).toHaveLength(NUM_PIECES[2]);

    const wrong = [..."BCDFGIJKLMNOPQTUVW"].find(
      (letter) => !letters.includes(letter)
    );
    write([letters[0], wrong]);
    click("Check my letters");
    expect(getMessage()).toBe(
      `Letter 2 is not right. You wrote ${wrong}, but that sticker belongs at ${letters[1]}.`
    );
    await wait(100);
    expect(getGreyPieces()).toHaveLength(0);

    click("Look again");
    click("Cover the cube");
    write(letters);
    click("Check my letters");
    expect(getMessage()).toMatch(/^You did it!/);
    expect(isTicked("blindSolve/short")).toBe(true);
    click("Watch the cube get solved");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
  });

  it("remembers letters without a cube", async () => {
    const letters = await openStep("blindMemory", 2);
    click("Hide the letters");
    write(letters.slice(0, 2));
    click("Remove the last letter");
    write(letters.slice(1));
    click("Check my letters");
    expect(getMessage()).toBe("You remembered all of them!");
    expect(isTicked("blindMemory/four")).toBe(true);
  });

  it(
    "lets the learner turn the covered cube",
    async () => {
      const letters = await openStep("blindSolve", 3);
      expect(screen.queryByText("Make the whole swap")).not.toBeInTheDocument();
      click("Cover the cube");
      await wait(100);
      expect(getGreyPieces()).toHaveLength(NUM_PIECES[2]);
      for (const letter of letters) {
        const turns = BLIND_WAYS.corners.turns[letter];
        const back = invertAlgorithm(turns);
        for (const part of [turns, null, back]) {
          if (part === null) click("Make the whole swap");
          else if (part) typeMoves(part);
        }
      }
      await waitFor(() => expect(isTicked("blindSolve/turns")).toBe(true), {
        timeout: TURNING_TIME,
      });
      await wait(100);
      expect(getGreyPieces()).toHaveLength(0);
    },
    2 * TURNING_TIME
  );

  it("goes on with the edges of a 3x3", async () => {
    const letters = await openStep("blindEdgeFollow", 4);
    expect(countPieces()).toBe(NUM_PIECES[3]);
    // The corners do not matter here.
    expect(getGreyPieces()).toHaveLength(8);
    click("Write the letters");
    expect(screen.queryByLabelText("Write B")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Write A")).toBeInTheDocument();
    write(letters);
    expect(getMessage()).toMatch(/^All right!.* edges/);
    expect(isTicked("blindEdgeFollow/colours")).toBe(true);
    click("Watch the edges get solved");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
  });

  it("has a section for the wings of a 4x4", async () => {
    openApp();
    const getSection = () =>
      within(
        screen
          .getByRole("heading", { name: "4x4 blindfolded" })
          .closest(".MuiCard-root")
      );
    expect(getSection().getByText("Show all 13 lessons")).toBeInTheDocument();
    expect(getSection().getByText(/up to M2/)).toBeInTheDocument();
    // 3-style is not needed for it.
    act(() =>
      LESSONS.filter(({ level }) => level >= 15 && level <= 18)
        .flatMap(({ id, steps }) => steps.map((step) => `${id}/${step.id}`))
        .forEach(markStepDone)
    );
    expect(getSection().queryByText(/up to M2/)).toBeNull();
  });

  it("follows the wings of a 4x4", async () => {
    const letters = await openStep("blindHalfFollow", 4);
    expect(countPieces()).toBe(NUM_PIECES[4]);
    expect(getGreyPieces()).toHaveLength(8);
    click("Write the letters");
    // The start has only one letter.
    expect(screen.queryByLabelText("Write U")).not.toBeInTheDocument();
    expect(screen.getAllByLabelText(/^Write [A-X]$/)).toHaveLength(23);
    write(letters);
    expect(getMessage()).toMatch(/^All right!.* wings/);
    expect(isTicked("blindHalfFollow/write")).toBe(true);
    click("Watch the wings get solved");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
    // Only two wings stand out.
    expect(getLitPieces()).toHaveLength(2);
  });

  it(
    "turns one inner layer alone for the wings",
    async () => {
      const letters = await openStep("blindHalfSolve", 5);
      click("Cover the cube");
      await wait(100);
      for (const move of getMovesOfLetters(letters, "halves").split(" ")) {
        const isHalfTurn = move.endsWith("2");
        const key = isHalfTurn ? move.slice(0, -1) : move;
        for (let i = 0; i < (isHalfTurn ? 2 : 1); i++) {
          fireEvent.click(screen.getByLabelText(`Turn ${key}`));
        }
      }
      await waitFor(() => expect(isTicked("blindHalfSolve/turns")).toBe(true), {
        timeout: TURNING_TIME,
      });
    },
    2 * TURNING_TIME
  );

  it("follows the centres of a 4x4 by their colours", async () => {
    const letters = await openStep("blindCentreFollow", 6);
    // The corners keep their colours, and the edges are grey.
    expect(getGreyPieces()).toHaveLength(24);
    click("Write the letters");
    expect(screen.queryByLabelText("Write A")).not.toBeInTheDocument();
    write(letters);
    expect(getMessage()).toMatch(/^All right!.* centres/);
    expect(isTicked("blindCentreFollow/write")).toBe(true);
    click("Watch the centres get solved");
    await wait(100);
    expect(getLitPieces()).toHaveLength(2);
  });

  it(
    "turns the inner layers for the centres",
    async () => {
      const letters = await openStep("blindCentreSolve", 3);
      click("Cover the cube");
      await wait(100);
      // Only the keys that these letters need.
      expect(screen.getAllByLabelText(/^Turn 2[UDRF]'?$/)).toHaveLength(8);
      expect(screen.queryByLabelText("Turn R")).not.toBeInTheDocument();
      for (const move of getMovesOfLetters(letters, "centres").split(" ")) {
        const isHalfTurn = move.endsWith("2");
        const key = isHalfTurn ? move.slice(0, -1) : move;
        for (let i = 0; i < (isHalfTurn ? 2 : 1); i++) {
          fireEvent.click(screen.getByLabelText(`Turn ${key}`));
        }
      }
      await waitFor(
        () => expect(isTicked("blindCentreSolve/turns")).toBe(true),
        { timeout: TURNING_TIME }
      );
    },
    2 * TURNING_TIME
  );

  it("writes the three lists of a whole 4x4", async () => {
    const { centres, halves, corners } = await openStep("blindBigWhole", 2);
    click("Cover the cube");
    await wait(100);
    write(centres);
    click("Now the wings");
    write(halves.slice(0, -1));
    click("Now the corners");
    write(corners);
    click("Check my letters");
    expect(getMessage()).toMatch(/^Right so far, but some letters are missing/);
    expect(isTicked("blindBigWhole/odd")).toBe(false);

    click("Look again");
    click("Cover the cube");
    write(centres);
    click("Now the wings");
    write(halves);
    click("Now the corners");
    write(corners);
    click("Check my letters");
    expect(getMessage()).toMatch(
      /^You did it! Letters for the wings: 5\. Letters for the corners: 3\./
    );
    expect(isTicked("blindBigWhole/odd")).toBe(true);
    click("Watch the cube get solved");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
  });

  it("follows the edge centres of a 5x5", async () => {
    const letters = await openStep("blindEdgeCentreFollow", 3);
    expect(countPieces()).toBe(NUM_PIECES[5]);
    // The edges and the corners.
    expect(getGreyPieces()).toHaveLength(44);
    click("Write the letters");
    expect(screen.queryByLabelText("Write A")).not.toBeInTheDocument();
    write(letters);
    expect(getMessage()).toMatch(/^All right!.* edge centres/);
    expect(isTicked("blindEdgeCentreFollow/write")).toBe(true);
    click("Watch the edge centres get solved");
    await wait(100);
    // The start and the first letter.
    expect(getLitPieces()).toHaveLength(2);
  });

  it("writes the five lists of a whole 5x5", async () => {
    const letters = await openStep("blindHugeWhole", 2);
    click("Cover the cube");
    await wait(100);
    write(letters.centres);
    click("Now the edge centres");
    write(letters.edgeCentres);
    click("Now the wings");
    write(letters.halves);
    click("Now the middle edges");
    // The start is on one piece with two letters.
    expect(screen.queryByLabelText("Write U")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Write K")).not.toBeInTheDocument();
    write(letters.edges);
    click("Now the corners");
    write(letters.corners);
    click("Check my letters");
    expect(getMessage()).toMatch(/^You did it! Letters for the wings: 5\./);
    expect(isTicked("blindHugeWhole/odd")).toBe(true);
  });

  it(
    "solves two middle edges of a 5x5 with keys for their layers",
    async () => {
      await openStep("blindHugeMiddle", 3);
      expect(screen.getByLabelText("Turn M")).toBeInTheDocument();
      expect(screen.queryByLabelText("Turn 2R")).not.toBeInTheDocument();
      typeMoves(fake.cases.at(-1).solution);
      await waitFor(
        () => expect(isTicked("blindHugeMiddle/practice")).toBe(true),
        { timeout: TURNING_TIME }
      );
    },
    2 * TURNING_TIME
  );

  it("has buttons for both parity algorithms of a whole 4x4", async () => {
    await openStep("blindBigPlan", 4);
    for (const name of ["Parity: wings", "Swap corners", "Parity: corners"]) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    // Every layer can turn alone.
    expect(screen.getByLabelText("Turn 2L")).toBeInTheDocument();
    expect(screen.getByLabelText("Turn B")).toBeInTheDocument();
  });

  it("begins the faster way for the edges below in front", async () => {
    const letters = await openStep("blindFastMeet", 4);
    click("Write the letters");
    expect(screen.queryByLabelText("Write U")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Write K")).not.toBeInTheDocument();
    write(letters);
    expect(getMessage()).toMatch(/^All right!.* edges/);
    expect(isTicked("blindFastMeet/write")).toBe(true);
  });

  it("has buttons for the long algorithms, but M2 is only one key", async () => {
    await openStep("blindFastWhole", 3);
    expect(screen.getByText("Parity")).toBeInTheDocument();
    expect(screen.getByText("Swap corners")).toBeInTheDocument();
    expect(screen.queryByText("Swap edges")).toBeNull();
  });

  it("solves two letters with one algorithm", async () => {
    await openStep("blindPairMeet", 4);
    const { solution } = fake.cases.at(-1);
    typeMoves(solution);
    await waitFor(() => expect(isTicked("blindPairMeet/first")).toBe(true), {
      timeout: TURNING_TIME,
    });
  });

  it("shows the moves for any two letters", async () => {
    await openStep("blindPairPrepare", 4);
    expect(getGreyPieces()).toHaveLength(0);
    expect(getMessage()).toBe("Write the two letters of a word.");
    write(["C"]);
    expect(screen.queryByText("Watch it on the cube")).toBeNull();
    write(["J"]);
    expect(getMessage()).toMatch(/^Both letters belong to the same corner/);
    expect(isTicked("blindPairPrepare/find")).toBe(false);
    click("Other letters");
    write(["G", "C"]);
    expect(getMessage()).toBe(
      "G and C: the fetch R' D R, the turn U2, and undo both."
    );
    expect(screen.getByText("R' D' R")).toBeInTheDocument();
    expect(isTicked("blindPairPrepare/find")).toBe(true);
    click("Watch it on the cube");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
    click("Other letters");
    expect(getMessage()).toBe("Write the two letters of a word.");
  });

  it("trains the pairs on a card of their own", async () => {
    openApp("?animationSpeed=100");
    openTab("Practise");
    expect(screen.queryByText(/^Pairs of letters/)).not.toBeInTheDocument();
    act(() => markStepDone("blindPairMeet/why"));
    expect(screen.getByText("0 of 18 pairs learned")).toBeInTheDocument();
    const keys = within(screen.getByLabelText("First letters"));
    expect(keys.getByText("C")).toHaveAttribute("aria-pressed", "true");
    expect(keys.getByText("G")).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(keys.getByText("G"));
    expect(screen.getByText("0 of 36 pairs learned")).toBeInTheDocument();
    fireEvent.click(keys.getByText("C"));
    fireEvent.click(keys.getByText("G"));
    expect(screen.getByText("Train the pairs")).toBeDisabled();
    fireEvent.click(keys.getByText("C"));
    click("Train the pairs");
    await wait(300);
    expect(
      screen.getByText(/^Read the two letters from A/)
    ).toBeInTheDocument();
    click("Show me");
    await wait(100);
    expect(
      screen.getByRole("heading", { name: /^C and [A-X]$/ })
    ).toBeVisible();
    expect(screen.getByText(/, and undo both/)).toBeInTheDocument();
  });

  it("has a card of its own for the pairs of edges", async () => {
    openApp("?animationSpeed=100");
    openTab("Practise");
    act(() => markStepDone("blindEdgePairMeet/why"));
    expect(screen.queryByText("Pairs of letters: corners")).toBeNull();
    expect(screen.getByText("Pairs of letters: edges")).toBeInTheDocument();
    expect(screen.getByText("0 of 20 pairs learned")).toBeInTheDocument();
    const keys = within(screen.getByLabelText("First letters"));
    expect(keys.getByText("A")).toHaveAttribute("aria-pressed", "true");
    // The start has no key.
    expect(keys.queryByText("U")).toBeNull();
    click("Train the pairs");
    await wait(300);
    expect(
      screen.getByText(/^Read the two letters from U/)
    ).toBeInTheDocument();
    // Every pair here turns the middle layer.
    expect(screen.getByRole("button", { name: "Turn M" })).toBeVisible();
    click("Show me");
    await wait(100);
    expect(
      screen.getByRole("heading", { name: /^A and [A-X]$/ })
    ).toBeVisible();
    expect(screen.getByText(/, and undo both/)).toBeInTheDocument();
  });

  it("shows the moves for two letters of edges", async () => {
    await openStep("blindEdgePairPrepare", 4);
    write(["J", "P"]);
    expect(getMessage()).toMatch(/^Both letters belong to the same edge/);
    click("Other letters");
    write(["J", "A"]);
    expect(getMessage()).toBe(
      "J and A: the fetch U R U', the turn M2, and undo both."
    );
    expect(isTicked("blindEdgePairPrepare/find")).toBe(true);
  });

  it("ends with a 2x2 where the section of the 3x3 begins", async () => {
    await openStep("blindEdgeNames", 1);
    expect(countPieces()).toBe(NUM_PIECES[3]);
    expect(screen.getByText("Back")).toBeDisabled();
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    await screen.findByText("2x2 blindfolded");
    await openStepOfLesson("blindSolve");
    for (let i = 1; i < 5; i++) fireEvent.click(screen.getByText("Next"));
    expect(countPieces()).toBe(NUM_PIECES[2]);
    expect(screen.getByText("What comes next")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeDisabled();
  });

  it(
    "lets the learner solve the covered edges, with turns of two layers",
    async () => {
      const letters = await openStep("blindEdgeSolve", 4);
      click("Cover the cube");
      await wait(100);
      expect(getGreyPieces()).toHaveLength(NUM_PIECES[3]);
      const press = (moves) =>
        moves.split(" ").forEach((move) => {
          const [key] = move.split("2");
          const button = screen.getByRole("button", { name: `Turn ${key}` });
          for (let i = 0; i < (move.endsWith("2") ? 2 : 1); i++) {
            fireEvent.click(button);
          }
        });
      for (const letter of letters) {
        const turns = BLIND_WAYS.edges.turns[letter];
        if (turns) press(turns);
        click("Make the whole swap");
        if (turns) press(invertAlgorithm(turns));
      }
      await waitFor(() => expect(isTicked("blindEdgeSolve/turns")).toBe(true), {
        timeout: TURNING_TIME,
      });
      await wait(100);
      expect(getGreyPieces()).toHaveLength(8);
    },
    2 * TURNING_TIME
  );

  it("asks for both lists of a whole cube, and names the wrong letter", async () => {
    const { edges, corners } = await openStep("blindWhole", 2);
    expect(getGreyPieces()).toHaveLength(0);
    click("Cover the cube");
    await wait(100);
    expect(getGreyPieces()).toHaveLength(NUM_PIECES[3]);
    // The start of the edges is another one than that of the corners.
    expect(screen.queryByLabelText("Write B")).not.toBeInTheDocument();
    write(edges);
    click("Now the corners");
    expect(screen.queryByLabelText("Write A")).not.toBeInTheDocument();
    const wrong = [..."BCDFGHIJKLMNOPQSTUVWX"].find(
      (letter) => !corners.includes(letter)
    );
    write([corners[0], wrong]);
    click("Check my letters");
    expect(getMessage()).toBe(
      `Letter 2 is not right. You wrote ${wrong}, but that sticker belongs at ${corners[1]}.`
    );
    expect(isTicked("blindWhole/odd")).toBe(false);

    click("Look again");
    click("Cover the cube");
    write(edges);
    click("Now the corners");
    write(corners);
    click("Check my letters");
    expect(getMessage()).toMatch(/^You did it! Letters for the edges: 5\./);
    expect(isTicked("blindWhole/odd")).toBe(true);
    click("Watch the cube get solved");
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
  });

  it(
    "has a button for each long algorithm of a whole cube",
    async () => {
      const { edges, corners } = await openStep("blindOdd", 5);
      expect(countPieces()).toBe(NUM_PIECES[3]);
      const press = (moves) =>
        moves
          .split(" ")
          .filter(Boolean)
          .forEach((move) => {
            const button = screen.getByRole("button", {
              name: `Turn ${move.replace("2", "")}`,
            });
            for (let i = 0; i < (move.endsWith("2") ? 2 : 1); i++) {
              fireEvent.click(button);
            }
          });
      const edgeTurns = BLIND_WAYS.edges.turns[edges[0]];
      const cornerTurns = BLIND_WAYS.corners.turns[corners[0]];
      press(edgeTurns);
      click("Swap edges");
      press(invertAlgorithm(edgeTurns));
      click("Parity");
      press(cornerTurns);
      click("Swap corners");
      press(invertAlgorithm(cornerTurns));
      await waitFor(() => expect(isTicked("blindOdd/practice")).toBe(true), {
        timeout: TURNING_TIME,
      });
    },
    2 * TURNING_TIME
  );
});

describe("algorithm trainer", () => {
  const SUNE = "R U R' U R U2 R'";

  const openTrainer = async (chosenCases) => {
    window.localStorage.setItem(
      "rubiks-cube-trainer",
      JSON.stringify({ chosenCases, results: {} })
    );
    mockRandom();
    openApp("?animationSpeed=100");
    openTab("Practise");
    fireEvent.click(screen.getByText("Start training"));
    await wait(100);
  };

  const turn = async (moves) => {
    const quarterTurns = moves.replace(/(\S+)2/g, "$1 $1").split(" ");
    for (const move of quarterTurns) {
      fireEvent.click(screen.getByLabelText(`Turn ${move}`));
    }
    await wait(quarterTurns.length * 200 + 500);
  };

  const getResults = () =>
    JSON.parse(window.localStorage.getItem("rubiks-cube-trainer")).results;

  it("brings a known case back in the daily review", async () => {
    window.localStorage.setItem(
      "rubiks-cube-trainer",
      JSON.stringify({
        chosenCases: null,
        results: { "yellowFace/sune": { level: 1, best: null } },
      })
    );
    mockRandom();
    openApp("?animationSpeed=100");
    expect(screen.getByText(/^1 case to repeat/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Start the review"));
    await wait(100);
    expect(screen.getByText("1 to go")).toBeInTheDocument();
    await turn(SUNE);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(screen.getByText("0 to go")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Next"));
    expect(screen.getByText("All done for today!")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Finish"));
    await waitForMenu();
    expect(
      screen.getByText(/^All done for today! 1 case comes back tomorrow/)
    ).toBeInTheDocument();
  });

  it("repeats what a beginner learned, without a clock", async () => {
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({ doneSteps: ["corners/practice"] })
    );
    mockRandom();
    openApp("?animationSpeed=100");
    fireEvent.click(screen.getByText("Start the review"));
    await wait(100);
    expect(screen.getByText("1 to go")).toBeInTheDocument();
    expect(screen.getByText("From memory: the right hand")).toBeInTheDocument();
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
    expect(screen.getByText("?")).toBeInTheDocument();
    await turn("R U R' U'");
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Next"));
    expect(screen.getByText("All done for today!")).toBeInTheDocument();
  });

  it("repeats cases of three cubes in one review", async () => {
    window.localStorage.setItem(
      "rubiks-cube-trainer",
      JSON.stringify({
        results: {
          "yellowFace/sune": { level: 1, best: null },
          "miniEnds/noPairs": { level: 1, best: null },
          "yauRest/swap": { level: 1, best: null },
        },
      })
    );
    mockRandom();
    openApp("?animationSpeed=100");
    fireEvent.click(screen.getByText("Start the review"));
    await wait(100);
    const solutions = {
      "Turn all the yellow stickers up.": SUNE,
      "Finish both layers with one algorithm.": "R2 F2 R2",
      "Finish the cube.": "r2 F2 U2 r2 R2 U2 F2 r2",
    };
    const goals = new Set();
    for (const left of [3, 2, 1]) {
      expect(screen.getByText(`${left} to go`)).toBeInTheDocument();
      const goal = Object.keys(solutions).find((text) =>
        screen.queryByText(text)
      );
      // A 2x2 has no middle layers.
      expect(Boolean(screen.queryByLabelText("Turn M"))).toBe(
        !goal.includes("both layers")
      );
      await turn(solutions[goal]);
      expect(screen.getByText("Well done!")).toBeInTheDocument();
      goals.add(goal);
      fireEvent.click(screen.getByText("Next"));
      await wait(100);
    }
    expect(goals.size).toBe(3);
    expect(screen.getByText("All done for today!")).toBeInTheDocument();
  });

  it("trains the cases of the 2x2 and the 4x4", async () => {
    mockRandom();
    openApp("?animationSpeed=100");
    openTab("Practise");
    fireEvent.click(screen.getAllByText("2x2", { selector: "button" })[0]);
    fireEvent.click(screen.getByText("Choose the cases"));
    expect(screen.getByText("7 of 12 cases chosen")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Choose none: 2. Yellow face"));
    expect(screen.getByText("Start training")).toBeDisabled();
    fireEvent.click(screen.getByText("Sune"));
    expect(screen.getByText("1 of 12 cases chosen")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Start training"));
    await wait(100);
    expect(screen.getByText("Turn the whole top yellow.")).toBeInTheDocument();
    await turn(SUNE);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getResults()["miniTop/sune"].level).toBe(1);

    await goBack();
    fireEvent.click(screen.getAllByText("4x4", { selector: "button" })[0]);
    fireEvent.click(screen.getByText("Choose the cases"));
    expect(screen.getByText("2 of 5 cases chosen")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Choose none: 3. Pair the edges"));
    fireEvent.click(screen.getByText("Two edges are swapped"));
    fireEvent.click(screen.getByText("Start training"));
    await wait(100);
    expect(screen.getByText("Finish the cube.")).toBeInTheDocument();
    await turn("r2 F2 U2 r2 R2 U2 F2 r2");
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(getResults()["yauRest/swap"].level).toBe(1);

    await goBack();
    fireEvent.click(screen.getAllByText("3x3", { selector: "button" })[0]);
    fireEvent.click(screen.getByText("Choose the cases"));
    expect(screen.getByText("3 of 141 cases chosen")).toBeInTheDocument();
  });

  it("does not offer a review before there is something to repeat", () => {
    openApp();
    expect(screen.queryByText("Daily review")).not.toBeInTheDocument();
  });

  it("times a case and remembers a clean solve", async () => {
    await openTrainer(["yellowFace/sune"]);
    expect(
      screen.getByText("Turn all the yellow stickers up.")
    ).toBeInTheDocument();
    expect(screen.getByText("Your turn")).toBeInTheDocument();
    await turn(SUNE);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(screen.getByText("Sune")).toBeInTheDocument();
    expect(screen.getByText("Known: 1 of 4")).toBeInTheDocument();
    const { level, best } = getResults()["yellowFace/sune"];
    expect(level).toBe(1);

    // The clock stopped at the last turn.
    const time = screen.getByRole("timer").textContent;
    expect(Number(time)).toBeCloseTo(best / 1000, 0);
    await wait(300);
    expect(screen.getByRole("timer")).toHaveTextContent(time);

    fireEvent.click(screen.getByText("Next"));
    await wait(100);
    expect(screen.getByText("Your turn")).toBeInTheDocument();
    await goBack();
    fireEvent.click(screen.getByText("Choose the cases"));
    expect(screen.getByText(/^Known: 1 of 4 · Best: /)).toBeInTheDocument();
  });

  it("does not count a solve with too many turns", async () => {
    await openTrainer(["yellowFace/sune"]);
    await turn(`U U' U U' U U' ${SUNE}`);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    expect(screen.getByText(/^Solved in 14 moves/)).toBeInTheDocument();
    expect(getResults()).toEqual({});
  });

  it("explains a case and does not count it as known", async () => {
    await openTrainer(["yellowFace/sune"]);
    fireEvent.click(screen.getByText("Show me"));
    await wait(100);
    expect(screen.getByLabelText("Moves")).toBeInTheDocument();
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
    expect(getLitPieces()).toHaveLength(3);
    fireEvent.click(screen.getByText("Let me try"));
    await wait(100);
    await turn(SUNE);
    expect(screen.getByText("Well done!")).toBeInTheDocument();
    // The time runs, so there is no hint.
    expect(getLitPieces()).toEqual([]);
    expect(getResults()["yellowFace/sune"]).toEqual({ level: 0, best: null });
  });

  it("only trains the chosen cases", async () => {
    openApp();
    openTab("Practise");
    fireEvent.click(screen.getByText("Choose the cases"));
    expect(screen.getByText("3 of 141 cases chosen")).toBeInTheDocument();
    expect(screen.getAllByRole("checkbox", { checked: true })).toHaveLength(3);
    fireEvent.click(screen.getByText("Antisune"));
    expect(screen.getByText("4 of 141 cases chosen")).toBeInTheDocument();
    for (const name of ["Line", "L shape", "Only the centre", "Antisune"]) {
      fireEvent.click(screen.getByText(name));
    }
    expect(screen.getByText("Start training")).toBeDisabled();

    const pack = "Top 2: wide Sunes";
    fireEvent.click(screen.getByLabelText(`Choose all: ${pack}`));
    expect(screen.getByText("6 of 141 cases chosen")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(`Choose none: ${pack}`));
    expect(screen.getByText("0 of 141 cases chosen")).toBeInTheDocument();
  });
});

describe("main menu", () => {
  it("changes the language, and the direction with it", async () => {
    window.history.replaceState(null, "", "/");
    render(
      <ThemeProvider theme={createTheme()}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    );
    // The words of a language are loaded when it is chosen.
    const slowly = [{}, { timeout: 5_000 }];
    const choose = async (button, language) => {
      fireEvent.click(await screen.findByLabelText(button, ...slowly));
      fireEvent.click(screen.getByRole("menuitem", { name: language }));
    };
    const { documentElement } = document;
    try {
      await choose("Language", "Français");
      expect(
        await screen.findByText("Commencer", ...slowly)
      ).toBeInTheDocument();
      expect(documentElement).toHaveAttribute("lang", "fr");

      await choose("Langue", "العربية");
      expect(await screen.findByText("ابدأ", ...slowly)).toBeInTheDocument();
      expect(documentElement).toHaveAttribute("dir", "rtl");

      await choose("اللغة", "English");
      expect(await screen.findByText("Start", ...slowly)).toBeInTheDocument();
      expect(documentElement).toHaveAttribute("dir", "ltr");
    } finally {
      // The other tests need the English words.
      await loadWords("en");
    }
  }, 30_000);

  it("solves the user's own cube from its colours", async () => {
    const click = (text) => fireEvent.click(screen.getByText(text));
    const slow = { timeout: 30_000 };
    await openScreen("My own cube");
    // A solved cube after R, as somebody sees it from side to side.
    const sides = [
      ["Front", "FFW FFW FFW"],
      ["Right", "RRR RRR RRR"],
      ["Back", "YBB YBB YBB"],
      ["Left", "LLL LLL LLL"],
      ["Top", "YYF YYF YYF"],
      ["Bottom", "WWB WWB WWB"],
    ];
    const names = {
      F: "Green",
      R: "Orange",
      B: "Blue",
      L: "Red",
      Y: "Yellow",
      W: "White",
    };
    const paint = (letter) =>
      fireEvent.click(
        within(screen.getByRole("group", { name: "Colours" })).getByLabelText(
          new RegExp(`^${names[letter]}`)
        )
      );
    for (const [index, [side, colours]] of sides.entries()) {
      expect(
        screen.getByText(`Side ${index + 1} of 6: ${side}`)
      ).toBeInTheDocument();
      const letters = [...colours.replaceAll(" ", "")];
      // The centre is there already.
      letters.filter((_, spot) => spot !== 4).forEach(paint);
      if (index < 5) click("Next side");
    }
    expect(screen.getByLabelText("Yellow, 0 left")).toBeInTheDocument();

    // A mistake on the last side.
    fireEvent.click(screen.getByLabelText("Sticker 1: White"));
    paint("L");
    click("Solve it");
    expect(document.body).toHaveTextContent(
      "Red is there 10 times, but it must be 9 times"
    );
    fireEvent.click(screen.getByLabelText("Sticker 1: Red"));
    paint("W");
    click("Solve it");
    // First, both cubes must be the same.
    expect(
      await screen.findByText("Does yours look like this?", {}, slow)
    ).toBeInTheDocument();
    expect(document.body).toHaveTextContent(
      "Hold your cube with green in front and yellow on top."
    );
    click("Yes, go on");
    expect(screen.getByText(/^Next move 1 of/)).toBeInTheDocument();
    expect(screen.queryByText("Scramble")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "computer" },
    });
    await waitFor(
      () => expect(screen.getByText(/^Next move 1 of 1: R'$/)).toBeVisible(),
      { timeout: 15_000 }
    );

    // The colours are still there.
    click("Change colours");
    expect(
      await screen.findByLabelText("White, 0 left", {}, { timeout: 5_000 })
    ).toBeInTheDocument();
  }, 60_000);

  it("solves the user's own pyramid from its colours", async () => {
    const click = (text) => fireEvent.click(screen.getByText(text));
    // One edge is missing below, and red and blue are the other way round.
    const stickers = readPyramidStickers(makePyramid("L' U' L"), true);
    const names = { U: "Yellow", F: "Green", L: "Red", B: "Blue" };
    const paint = (colour) =>
      fireEvent.click(
        within(screen.getByRole("group", { name: "Colours" })).getByLabelText(
          new RegExp(`^${names[colour]}`)
        )
      );
    await openScreen("My own cube", "?animationSpeed=10");
    fireEvent.click(screen.getByLabelText("Pyramid (Pyraminx)"));
    expect(screen.getByText("My own pyramid")).toBeInTheDocument();
    const sides = ["Front", "Right", "Left", "Bottom"];
    for (const [index, side] of PYRAMID_SIDES.entries()) {
      expect(
        screen.getByText(`Side ${index + 1} of 4: ${sides[index]}`)
      ).toBeInTheDocument();
      getPyramidSpots(side).forEach((spot) => paint(stickers[spot]));
      if (index < 3) click("Next side");
    }
    expect(screen.getByLabelText("Yellow, 0 left")).toBeInTheDocument();

    // A mistake with one sticker, and then it is put right.
    const first = names[stickers[getPyramidSpots("D")[0]]];
    const other = first === "Green" ? "B" : "F";
    fireEvent.click(screen.getByLabelText(`Sticker 1: ${first}`));
    paint(other);
    click("Solve it");
    expect(document.body).toHaveTextContent(/is there 10 times/);
    fireEvent.click(screen.getByLabelText(`Sticker 1: ${names[other]}`));
    paint(stickers[getPyramidSpots("D")[0]]);
    click("Solve it");
    expect(
      await screen.findByText("Does yours look like this?")
    ).toBeInTheDocument();
    expect(document.body).toHaveTextContent("Hold your pyramid like this one.");
    click("Yes, go on");
    expect(screen.getByText(/^Next move 1 of/)).toBeInTheDocument();
    expect(screen.queryByText("Scramble")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Method")).not.toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Play"));
    expect(
      await screen.findByText("Is yours solved too?", {}, { timeout: 10_000 })
    ).toBeInTheDocument();
    click("Yes, solved!");
    expect(document.body).toHaveTextContent("This pyramid is solved.");
  }, 40_000);

  it("scrambles a pyramid, and shows how to solve it", async () => {
    await openScreen("Pyramid (Pyraminx)", "?animationSpeed=60");
    fireEvent.click(screen.getByText("Scramble"));
    expect(
      await screen.findByText(/^Next move 1 of/, {}, { timeout: 5_000 })
    ).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Stages" })).toBeInTheDocument();
    expect(document.body).toHaveTextContent("1. Tips and centres");
  });

  it("counts the days of practice, and never takes one away", async () => {
    const write = (back) => {
      const date = new Date();
      date.setDate(date.getDate() - back);
      const [month, day] = [date.getMonth() + 1, date.getDate()].map((part) =>
        String(part).padStart(2, "0")
      );
      return `${date.getFullYear()}-${month}-${day}`;
    };
    const openWith = (...lastDays) => {
      cleanup();
      window.localStorage.setItem(
        "rubiks-cube-days",
        JSON.stringify({ count: 4, lastDays })
      );
      openApp();
    };
    openApp();
    expect(screen.queryByLabelText("The last seven days")).toBeNull();
    openWith(write(3), write(1));
    expect(
      screen.getByText(/^4 days of practice so far\. One exercise/)
    ).toBeInTheDocument();
    const days = within(
      screen.getByLabelText("The last seven days")
    ).getAllByRole("listitem");
    expect(days.map(({ dataset }) => dataset.done)).toEqual(
      [6, 5, 4, 3, 2, 1, 0].map((back) => String([1, 3].includes(back)))
    );
    openWith(write(1), write(0));
    expect(screen.getByText(/^Day 4 of practice/)).toBeInTheDocument();
    openWith(write(40), write(20));
    expect(screen.getByText(/^Welcome back!/)).toBeInTheDocument();
  });

  it("saves the progress in a file and brings it back", async () => {
    const urls = [];
    vi.stubGlobal(
      "URL",
      Object.assign(window.URL, {
        createObjectURL: (blob) => {
          urls.push(blob);
          return "blob:test";
        },
        revokeObjectURL: () => {},
      })
    );
    const download = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});
    openApp();
    openTab("Me");
    expect(screen.getByText("Save my progress")).toBeDisabled();
    cleanup();

    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({ lastStep: "meet/faces", doneSteps: ["meet/faces"] })
    );
    openApp();
    openTab("Me");
    fireEvent.click(screen.getByText("Save my progress"));
    expect(download).toHaveBeenCalledOnce();
    expect(
      screen.getByText(/^The file is with your downloads/)
    ).toBeInTheDocument();
    cleanup();

    window.localStorage.clear();
    openApp();
    openTab("Me");
    const input = document.querySelector("input[type=file]");
    const choose = (text) =>
      fireEvent.change(input, {
        target: { files: [{ text: async () => text }] },
      });
    choose("a picture");
    expect(
      await screen.findByText(/^This file is not from this app/)
    ).toBeInTheDocument();
    const saved = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsText(urls[0]);
    });
    choose(saved);
    expect(
      await screen.findByText(/^Your progress is back!/)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByText("Show every level"));
    expect(screen.getByText("1 of 18 steps")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  describe("with a camera", () => {
    const PAINT = {
      U: [240, 215, 30],
      D: [235, 235, 235],
      F: [20, 150, 65],
      B: [20, 75, 180],
      R: [250, 115, 20],
      L: [190, 25, 35],
    };
    let side;
    // Sides that the user holds upside down.
    let upsideDown;
    let mix;
    let cubeSize;
    let stopTrack;

    const readMixed = () => {
      const { makeCube: make } =
        cubeSize > 3 ? getBigMoves(cubeSize) : { makeCube };
      return readStickers(make(mix), cubeSize);
    };

    beforeEach(() => {
      [side, upsideDown, mix, cubeSize] = ["F", "", "R U F'", 3];
      stopTrack = vi.fn();
      const stream = { getTracks: () => [{ stop: stopTrack }] };
      vi.stubGlobal("navigator", {
        ...window.navigator,
        userAgent: window.navigator.userAgent,
        mediaDevices: { getUserMedia: vi.fn(async () => stream) },
      });
      vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
      vi.spyOn(HTMLVideoElement.prototype, "videoWidth", "get").mockReturnValue(
        640
      );
      vi.spyOn(
        HTMLVideoElement.prototype,
        "videoHeight",
        "get"
      ).mockReturnValue(480);
      const { getContext } = HTMLCanvasElement.prototype;
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
        function (...args) {
          // The others are drawn on by the cube.
          if (![96, 128, 160].includes(this.width))
            return getContext?.apply(this, args) ?? null;
          return {
            drawImage: () => {},
            getImageData: (_x, _y, width) => {
              const stickers = readMixed();
              const spots = getSpots(cubeSize, side);
              if (upsideDown.includes(side)) spots.reverse();
              const data = new Uint8ClampedArray(4 * width * width);
              for (let i = 0; i < width * width; i++) {
                const [row, column] = [Math.floor(i / width), i % width].map(
                  (value) => Math.floor((cubeSize * value) / width)
                );
                const letter = stickers[spots[cubeSize * row + column]];
                data.set([...PAINT[letter], 255], 4 * i);
              }
              return { data, width };
            },
          };
        }
      );
    });

    afterEach(() => vi.unstubAllGlobals());

    const click = (text) => fireEvent.click(screen.getByText(text));

    it("fills in the colours of a real cube", async () => {
      await openScreen("My own cube");
      click("Camera");
      await waitFor(() =>
        expect(screen.getByText("Take this side")).toBeEnabled()
      );
      // This is not a phone, so nobody has to hold it close to the cube.
      const video = document.querySelector("video");
      expect(video.style.transform).toBe("scale(1)");
      click("2x");
      expect(video.style.transform).toBe("scale(2)");
      // The wrong side.
      side = "B";
      click("Take this side");
      expect(screen.getByRole("dialog")).toHaveTextContent(
        "The centre does not look green"
      );
      for (const face of "FRBLUD") {
        side = face;
        fireEvent.click(screen.getByText(/^Take (this side|it anyway)$/));
      }
      expect(screen.getByText("All six sides are in")).toBeInTheDocument();
      const saved = JSON.parse(window.localStorage.getItem("rubiks-cube-own"));
      expect(saved.stickers[3]).toEqual(readStickers(makeCube("R U F'")));
      await waitFor(() => expect(stopTrack).toHaveBeenCalled());
    });

    it("turns the sides that were held in another way", async () => {
      mix = "R U2 F' L D B2 R' U F2 L'";
      upsideDown = "RD";
      await openScreen("My own cube");
      click("Camera");
      await waitFor(() =>
        expect(screen.getByText("Take this side")).toBeEnabled()
      );
      for (const face of "FRBLUD") {
        side = face;
        const top = { U: "Blue", D: "Green" }[face] ?? "Yellow";
        const camera = within(screen.getByRole("dialog"));
        expect(camera.getByText(`${top} on top`)).toBeInTheDocument();
        // The user forgets to turn the cube. The centres are too much alike to see it.
        if (face === "U") {
          side = "L";
          click("Take this side");
          expect(screen.getByRole("dialog")).toHaveTextContent(
            "This is still the side from before."
          );
          side = face;
          await waitFor(() =>
            expect(screen.getByText("Take this side")).toBeInTheDocument()
          );
        }
        click("Take this side");
      }
      expect(
        screen.getByText("Some sides were held another way")
      ).toBeInTheDocument();
      expect(document.body).toHaveTextContent("these centres: orange, white.");
      const getSaved = () =>
        JSON.parse(window.localStorage.getItem("rubiks-cube-own")).stickers[3];
      expect(getSaved()).toEqual(readStickers(makeCube(mix)));

      // The whole cube is there to compare. A tap on a side opens it.
      const [corner] = document.querySelectorAll("figure svg");
      fireEvent.click(within(corner).getByLabelText("Front"));
      // The same by hand, and the app finds it again before it solves the cube.
      click("Turn this side");
      expect(getSaved()).not.toEqual(readStickers(makeCube(mix)));
      click("Solve it");
      expect(document.body).toHaveTextContent("these centres: green.");
      expect(getSaved()).toEqual(readStickers(makeCube(mix)));
    });

    it("solves a 4x4, which can be held in any way", async () => {
      cubeSize = 4;
      mix = "z r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D";
      upsideDown = "BD";
      await openScreen("My own cube", "?animationSpeed=10");
      click("4x4");
      click("Camera");
      await waitFor(() =>
        expect(screen.getByText("Take this side")).toBeEnabled()
      );
      for (const face of "FRBLUD") {
        side = face;
        click("Take this side");
      }
      expect(document.body).toHaveTextContent("these sides: Back, Bottom.");
      const getSaved = () =>
        JSON.parse(window.localStorage.getItem("rubiks-cube-own"));
      expect(getSaved().stickers[4]).toEqual(readMixed());

      click("Solve it");
      const slow = { timeout: 15_000 };
      await screen.findByText("Does yours look like this?", {}, slow);
      expect(document.body).toHaveTextContent("the side that you chose");
      const { makeCube: make } = getBigMoves(4);
      expect(readStickers(make(getSaved().setups[4]), 4)).toEqual(readMixed());
      click("Yes, go on");
      fireEvent.click(screen.getByLabelText("Play"));
      await screen.findByText("Does yours look like this?", {}, slow);
      // One side would not be enough to find out what happened.
      click("It looks different");
      click("Still different");
      expect(document.body).toHaveTextContent(
        "Show all the sides to the camera"
      );
      expect(screen.getByText("Change colours")).toBeInTheDocument();
      // What was right the last time is still there.
      expect(getSaved().stickers[4]).toEqual(readMixed());
    }, 30_000);

    it("solves a 5x5, which has its centres in fixed places", async () => {
      cubeSize = 5;
      upsideDown = "R";
      mix = "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D";
      await openScreen("My own cube");
      click("5x5");
      click("Camera");
      await waitFor(() =>
        expect(screen.getByText("Take this side")).toBeEnabled()
      );
      expect(screen.getByRole("dialog")).toHaveTextContent(
        "Hold the green centre towards you"
      );
      for (const face of "FRBLUD") {
        side = face;
        fireEvent.click(screen.getByText(/^Take (this side|it anyway)$/));
      }
      expect(
        screen.getByText("Some sides were held another way")
      ).toBeInTheDocument();
      expect(screen.queryByText("Swap sides")).not.toBeInTheDocument();
      const saved = JSON.parse(window.localStorage.getItem("rubiks-cube-own"));
      expect(saved.stickers[5]).toEqual(readMixed());
      click("Solve it");
      await screen.findByText("Does yours look like this?", undefined, {
        timeout: 20_000,
      });
      expect(document.body).toHaveTextContent(
        "Hold your cube with green in front and yellow on top"
      );
    }, 40_000);

    it("puts the sides of a 4x4 in order, and swaps two by hand", async () => {
      cubeSize = 4;
      mix = "z r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D";
      await openScreen("My own cube");
      click("4x4");
      click("Camera");
      await waitFor(() =>
        expect(screen.getByText("Take this side")).toBeEnabled()
      );
      // The app asks for F R B L U D.
      for (const face of "FLUDRB") {
        // One that was there before.
        if (face === "D") {
          side = "L";
          click("Take this side");
          expect(screen.getByRole("dialog")).toHaveTextContent(
            "you have already shown this side"
          );
        }
        side = face;
        await waitFor(() =>
          expect(screen.getByText("Take this side")).toBeInTheDocument()
        );
        click("Take this side");
      }
      expect(
        screen.getByText("The app has put the sides in order")
      ).toBeInTheDocument();
      const getSaved = () =>
        JSON.parse(window.localStorage.getItem("rubiks-cube-own")).stickers[4];
      expect(getSaved()).toEqual(readMixed());

      const tap = (name) =>
        fireEvent.click(
          [...document.querySelectorAll("figure g[role=button]")].find(
            (one) => one.getAttribute("aria-label") === name
          )
        );
      click("Swap sides");
      tap("Left");
      expect(document.querySelectorAll("[data-chosen=true]")).toHaveLength(1);
      expect(document.body).toHaveTextContent("changes places with side 1");
      const getNumber = (name) =>
        document.querySelector(`figure g[aria-label="${name}"] [data-number]`)
          ?.textContent;
      expect(getNumber("Left")).toBe("1");
      tap("Back");
      // The numbers go with the sides.
      expect([getNumber("Left"), getNumber("Back")]).toEqual(["2", "1"]);
      expect(document.body).toHaveTextContent("have changed places");
      const pick = (stickers, face) =>
        getSpots(4, face).map((spot) => stickers[spot]);
      expect(pick(getSaved(), "L")).toEqual(pick(readMixed(), "B"));
      expect(pick(getSaved(), "B")).toEqual(pick(readMixed(), "L"));

      // The app notices that this cannot be right.
      click("Solve it");
      expect(
        screen.getByText("The app has put the sides in order")
      ).toBeInTheDocument();
      expect(getSaved()).toEqual(readMixed());
    });

    it("has its button on the side of the hand that holds the phone", async () => {
      await openScreen("My own cube");
      click("Camera");
      const getHand = () =>
        screen.getByText("Take this side").parentElement.dataset.hand;
      await waitFor(() => expect(getHand()).toBe("right"));
      fireEvent.click(screen.getByLabelText("Button for the other hand"));
      expect(getHand()).toBe("left");
      // It stays there the next time.
      cleanup();
      await openScreen("My own cube");
      click("Camera");
      await waitFor(() => expect(getHand()).toBe("left"));
    });

    it("says what to do without permission", async () => {
      vi.spyOn(console, "warn").mockImplementation(() => {});
      navigator.mediaDevices.getUserMedia.mockRejectedValue(
        Object.assign(new Error("No"), { name: "NotAllowedError" })
      );
      await openScreen("My own cube");
      click("Camera");
      expect(
        await screen.findByText(/^The app is not allowed to use the camera/)
      ).toBeInTheDocument();
      expect(screen.getByText("Take this side")).toBeDisabled();
      fireEvent.click(screen.getByLabelText("Close the camera"));
      await waitFor(() =>
        expect(screen.queryByText("Take this side")).not.toBeInTheDocument()
      );
    });
  });

  it("remembers the method for each size of cube", async () => {
    const getMethod = () => screen.getByLabelText("Method").value;
    await openScreen("4x4 cube");
    expect(getMethod()).toBe("beginner");
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "fast" },
    });
    cleanup();
    await openScreen("3x3 cube");
    expect(getMethod()).toBe("beginner");
    cleanup();
    await openScreen("4x4 cube");
    expect(getMethod()).toBe("fast");
  });

  it("goes on with a real 4x4 in the same way after a break", async () => {
    const { makeCube: make } = getBigMoves(4);
    const setup = "r U2 F' l D b2 R' u F2 L'";
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: 4,
        stickers: { 4: readStickers(make(setup), 4) },
      })
    );
    window.localStorage.setItem(
      "rubiks-cube-methods",
      JSON.stringify({ 4: "fast" })
    );
    await openScreen("My own cube");
    fireEvent.click(screen.getByText("Solve it"));
    fireEvent.click(
      await screen.findByText("Yes, go on", {}, { timeout: 15_000 })
    );
    expect(screen.getByLabelText("Method")).toHaveValue("fast");
  });

  it("keeps the progress if the browser cannot save it", async () => {
    const setItem = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new DOMException("Full", "QuotaExceededError");
      });
    openApp();
    expect(screen.queryByText(/cannot save it right now/)).toBeNull();
    act(() => markStepDone("meet/faces"));
    expect(screen.getByText(/cannot save it right now/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Got it"));
    await waitFor(() =>
      expect(screen.queryByText(/cannot save it right now/)).toBeNull()
    );
    // It is still there, and so is the way to keep it.
    openTab("Me");
    expect(screen.getByText(/cannot save it right now/)).toBeInTheDocument();
    expect(screen.getByText("Save my progress")).toBeEnabled();

    // The user makes some space and comes back.
    setItem.mockRestore();
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(screen.queryByText(/cannot save it right now/)).toBeNull();
    expect(window.localStorage.getItem("rubiks-cube-lessons")).toContain(
      "meet/faces"
    );
  });

  it("finds out what went wrong with the real cube", async () => {
    const click = (text) => fireEvent.click(screen.getByText(text));
    const see = (text) => screen.findByText(text, {}, { timeout: 15_000 });
    const stickers = readStickers(makeCube("R U2 F' L D B2 R' U F2 L'"));
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({ cubeSize: 3, stickers: { 3: stickers } })
    );
    await openScreen("My own cube", "?animationSpeed=10");
    click("Solve it");
    await see("Does yours look like this?");
    click("Yes, go on");
    // It stops by itself where the cubes must be compared.
    fireEvent.click(screen.getByLabelText("Play"));
    await see("Does yours look like this?");

    const { setups } = JSON.parse(
      window.localStorage.getItem("rubiks-cube-own")
    );
    const solutionParts = solveLikeBeginner(makeCube(setups[3]));
    const notations = solutionParts.flatMap(({ moves }) => moves.split(" "));
    const [end] = findChecks({ solutionParts, notations });
    // The user made the second move twice.
    const made = notations.slice(0, end);
    made.splice(1, 0, made[1]);
    const real = readStickers(makeCube(`${setups[3]} ${made.join(" ")}`));

    click("It looks different");
    click("Still different");
    const names = {
      F: "Green",
      R: "Orange",
      B: "Blue",
      L: "Red",
      U: "Yellow",
      D: "White",
    };
    for (const side of "FRBL") {
      getSpots(3, side)
        .filter((spot) => !isCentre(spot))
        .forEach((spot) =>
          fireEvent.click(
            within(
              screen.getByRole("group", { name: "Colours" })
            ).getByLabelText(names[real[spot]])
          )
        );
      click("Find it");
      if (screen.queryByText("Found it!")) break;
    }
    expect(screen.getByText("Found it!")).toBeInTheDocument();
    expect(document.body).toHaveTextContent(
      /It seems that you made .* instead of/
    );

    // Back to where it was right, and then on with the solution.
    click("Yes, help me go on");
    expect(document.body).toHaveTextContent(/These moves lead back/);
    fireEvent.click(screen.getByLabelText("Play"));
    await see("Does yours look like this?");
    click("Yes, go on");
    expect(document.body).toHaveTextContent("1. White cross");
  }, 60_000);

  it("shows the names that cubers use", async () => {
    openApp();
    await waitForMenu();
    showAllLessons();
    // The level, and its last lesson.
    expect(screen.getAllByText("CFOP")).toHaveLength(2);
    expect(screen.getAllByText("F2L")[0].closest("button")).toHaveTextContent(
      "2. Corner and edge pairs F2L 0 of 9 steps"
    );
  });

  it("can show the pieces without the arrows", async () => {
    await openScreen("3x3 cube", "?scrambleMoves=30&animationSpeed=300");
    await chooseLight("Only the pieces");
    fireEvent.click(screen.getByText("Scramble"));
    await screen.findByText("1. White cross", {}, { timeout: 15_000 });
    // They light up a moment after the words are there.
    await waitFor(() => expect(getLitPieces().length).toBeGreaterThan(0));
    expect(findArrows()).toEqual([]);
    // On a whole cube nothing is grey, as on a real one.
    expect(getGreyPieces()).toEqual([]);
    await chooseLight("Only the arrows");
    expect(getLitPieces()).toEqual([]);
    expect(findArrows()).not.toEqual([]);

    // This one has no pieces to show, but its arrows can go too.
    fireEvent.change(screen.getByLabelText("Method"), {
      target: { value: "computer" },
    });
    await screen.findByText(/^Next move 1 of/, {}, { timeout: 15_000 });
    expect(findArrows()).not.toEqual([]);
    await chooseLight("Only the pieces");
    expect(findArrows()).toEqual([]);
  }, 40_000);

  it("changes the colours and the size of the text", async () => {
    window.history.replaceState(null, "", "/");
    render(
      <AppearanceProvider>
        <App />
      </AppearanceProvider>
    );
    await waitForMenu();
    const { documentElement } = document;
    expect(documentElement.dataset.theme).toBe("dark");
    fireEvent.click(screen.getByLabelText("Settings"));
    const choose = (name) =>
      fireEvent.click(screen.getByRole("button", { name }));

    choose("Light");
    expect(documentElement.dataset.theme).toBe("light");
    expect(screen.getByRole("button", { name: "Light" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    // The same one again changes nothing.
    choose("Light");
    expect(documentElement.dataset.theme).toBe("light");

    choose("Very large");
    expect(documentElement.style.fontSize).toBe("120%");
    choose("Normal");
    expect(documentElement.style.fontSize).toBe("100%");
    choose("Dark");
    expect(documentElement.dataset.theme).toBe("dark");

    fireEvent.click(screen.getByLabelText("Close"));
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
  });

  it("stops the cube and allows another one to be opened", async () => {
    await openScreen("3x3 cube");
    const renderer = lastRenderer();
    await goBack();
    const { frames } = renderer;
    await wait(100);
    expect(renderer.frames).toBe(frames);
    expect(activeRenderers()).toHaveLength(0);

    // It is still the tab where the cube was opened.
    fireEvent.click(screen.getByText("2x2 cube"));
    await wait(100);
    expect(activeRenderers()).toHaveLength(1);
    expect(countPieces()).toBe(NUM_PIECES[2]);
  });

  it("can be reached from the settings", async () => {
    await openScreen("Playground");
    openPanel();
    fireEvent.click(screen.getByText("Back To Main Menu"));
    await waitForMenu();
    expect(screen.getByText("Playground")).toBeInTheDocument();
    expect(activeRenderers()).toHaveLength(0);
  });

  it("is possible when the cube could not be loaded", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fake.loadError = new Error("not found");
    await openScreen("3x3 cube");
    fireEvent.click(screen.getByText("Back To Main Menu"));
    await waitForMenu();
    expect(screen.getByText("3x3 cube")).toBeInTheDocument();
  });

  it("closes a screen with the back button of the phone", async () => {
    await openScreen("4x4 cube");
    expect(activeRenderers()).toHaveLength(1);
    act(() => window.history.back());
    await waitForMenu();
    expect(activeRenderers()).toHaveLength(0);
    expect(screen.getByText("Playground")).toBeInTheDocument();
  });

  it("opens the same screen again after a reload", async () => {
    await openScreen("4x4 cube");
    cleanup();
    render(<App />);
    await wait(100);
    expect(countPieces()).toBe(NUM_PIECES[4]);
  });

  it("opens a lesson at its first step that is not done", async () => {
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({
        lastStep: "meet/faces",
        doneSteps: ["moves/goal", "meet/faces", "meet/centres"],
      })
    );
    openApp();
    expect(screen.getByText("Where you stopped")).toBeInTheDocument();
    expect(screen.getByText("2 of 10 steps")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Meet the cube/ }));
    await wait(100);
    expect(screen.getByLabelText("Lesson")).toHaveValue("meet");
    expect(screen.getByText("Step 2 of 10")).toBeInTheDocument();
  });

  it("marks the lesson to go on with on the path", async () => {
    const allOf = (...lessonIds) =>
      STEPS.filter(({ lesson }) => lessonIds.includes(lesson.id)).map(
        ({ key }) => key
      );
    const open = (lastStep, doneSteps) => {
      cleanup();
      window.localStorage.setItem(
        "rubiks-cube-lessons",
        JSON.stringify({ lastStep, doneSteps })
      );
      openApp();
      const isMarked = (button) =>
        button.getAttribute("aria-current") === "step";
      const marked = screen
        .getAllByRole("button", { hidden: true })
        .filter(isMarked);
      return marked.map(({ textContent }) => textContent);
    };
    expect(open(null, [])).toEqual(["Meet the cube 0 of 10 steps"]);
    // This one is done, so it is the next one, also in another level.
    expect(open("moves/practice", allOf("meet", "moves"))).toEqual([
      "1. White cross 0 of 10 steps",
    ]);
    // Only that one is shown, but nothing is locked.
    const findOther = () =>
      screen.queryByRole("button", { name: /^4\. Yellow cross/ });
    expect(findOther()).not.toBeInTheDocument();
    showAllLessons();
    expect(findOther()).toBeInTheDocument();
    fireEvent.click(screen.getByText("Show less"));
    expect(findOther()).not.toBeInTheDocument();
    showAllLessons();
    fireEvent.click(screen.getByRole("button", { name: /^4\. Yellow cross/ }));
    await wait(100);
    expect(screen.getByLabelText("Lesson")).toHaveValue("yellowCross");
  });

  it("says when only the exercises of a lesson are left", () => {
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({
        lastStep: "moves/practice",
        doneSteps: [
          "moves/letters",
          "moves/quiz",
          "moves/sides",
          "moves/first",
          "moves/amounts",
          "moves/clock",
          "moves/holding",
        ],
      })
    );
    openApp();
    expect(
      screen.getByText("7 of 8 steps · 1 exercise to solve")
    ).toBeInTheDocument();
  });

  it("has separate lessons for the 2x2", async () => {
    openApp();
    fireEvent.click(screen.getByText("2x2: Your first solve"));
    fireEvent.click(screen.getByRole("button", { name: /^Meet the 2x2/ }));
    await wait(100);
    expect(countPieces()).toBe(NUM_PIECES[2]);
    const lesson = screen.getByLabelText("Lesson");
    expect(lesson).toHaveValue("miniMeet");
    expect(within(lesson).getAllByRole("option")).toHaveLength(9);
    expect(screen.getByText("Back")).toBeDisabled();
    fireEvent.change(lesson, { target: { value: "miniSolveFaster" } });
    expect(screen.getByText("Next")).toBeDisabled();
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(3);
  });

  it("has separate lessons for the 4x4", async () => {
    openApp();
    fireEvent.click(screen.getByText("4x4: Your first solve"));
    fireEvent.click(screen.getByRole("button", { name: /^Meet the 4x4/ }));
    await wait(100);
    expect(countPieces()).toBe(NUM_PIECES[4]);
    const lesson = screen.getByLabelText("Lesson");
    expect(within(lesson).getAllByRole("option")).toHaveLength(15);
    fireEvent.change(lesson, { target: { value: "yauSolve" } });
    await wait(100);
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(6);
    fireEvent.change(lesson, { target: { value: "bigSolve" } });
    await wait(100);
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(4);
    // Only what the centres need, so that it fits on a phone.
    expect(screen.getByLabelText("Turn r")).toBeInTheDocument();
    expect(screen.queryByLabelText("Turn u")).not.toBeInTheDocument();
    // The centres come apart while an edge is paired, but the buttons stay.
    fireEvent.change(lesson, { target: { value: "bigEdges" } });
    for (let i = 0; i < 4; i++) fireEvent.click(screen.getByText("Next"));
    await wait(100);
    fireEvent.click(screen.getByLabelText("Turn u'"));
    await wait(300);
    expect(screen.getByLabelText("Turn u")).toBeInTheDocument();
  });

  it("has separate lessons for the 5x5", async () => {
    openApp();
    fireEvent.click(screen.getByText("5x5: Your first solve"));
    fireEvent.click(screen.getByRole("button", { name: /^Meet the 5x5/ }));
    await wait(100);
    expect(countPieces()).toBe(NUM_PIECES[5]);
    const lesson = screen.getByLabelText("Lesson");
    expect(within(lesson).getAllByRole("option")).toHaveLength(15);
    fireEvent.change(lesson, { target: { value: "hugeYauSolve" } });
    await wait(100);
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(7);
    fireEvent.change(lesson, { target: { value: "hugeSolve" } });
    await wait(100);
    expect(
      within(screen.getByLabelText("Stages")).getAllByRole("listitem")
    ).toHaveLength(5);
    expect(screen.getByLabelText("Turn M")).toBeInTheDocument();
    expect(screen.queryByLabelText("Turn u")).not.toBeInTheDocument();
  });

  it("goes straight to an exercise", async () => {
    openApp();
    openTab("Practise");
    // Only the next one, until the user wants to see all.
    expect(screen.queryByText("Level 2: Solve faster")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText(/^Show all \d+ exercises$/));
    fireEvent.click(screen.getByText("Level 2: Solve faster"));
    const [exercise] = screen.getAllByRole("button", {
      name: /^4. The yellow face/,
    });
    fireEvent.click(exercise);
    await wait(100);
    expect(screen.getByLabelText("Lesson")).toHaveValue("yellowFace");
    expect(screen.getByText("Solve it to get the ✓")).toBeInTheDocument();
  });
});

describe("solve timer", () => {
  afterEach(() => vi.restoreAllMocks());

  const waitLong = { timeout: 15_000 };
  const getPad = () => screen.getByTestId("timer-pad");
  const getTime = () => screen.getByRole("timer").textContent;
  const getSolves = () =>
    Object.values(
      JSON.parse(window.localStorage.getItem("rubiks-cube-timer")).solves
    ).flat();
  const getScramble = () => screen.getByLabelText("Your scramble").textContent;

  const openTimer = async (size = "3x3") => {
    openApp();
    openTab("Practise");
    // The first one is in the card of the trainer.
    fireEvent.click(screen.getAllByText(size, { selector: "button" }).at(-1));
    fireEvent.click(screen.getByText("Start the timer"));
    await screen.findByLabelText(
      /^The scrambled cube/,
      {},
      { timeout: 15_000 }
    );
    // The screen only listens to the first touch or key a moment later.
    await wait(100);
  };

  // Not a fixed time, as the computer that runs the tests may be busy.
  const waitForText = (text) =>
    screen.findByText(text, {}, { timeout: 10_000 });

  it("times a solve and keeps it, with a new scramble for the next one", async () => {
    await openTimer();
    const scramble = getScramble();
    expect(scramble).toMatch(/^([UDLRFB][2']? ?){11,22}$/);
    expect(getTime()).toBe("0.00");

    fireEvent.pointerDown(getPad(), { button: 0 });
    await waitForText("Let go to start!");
    fireEvent.pointerUp(getPad());
    await waitForText("Touch anywhere to stop");
    await wait(300);
    fireEvent.pointerDown(document.body, { button: 0 });
    fireEvent.pointerUp(document.body);

    expect(getSolves()).toHaveLength(1);
    expect(getSolves()[0]).toMatchObject({ scramble, penalty: null });
    expect(getSolves()[0].time).toBeGreaterThanOrEqual(200);
    expect(getSolves()[0].time).toBeLessThan(5000);
    await wait(800);
    expect(getTime()).toBe((getSolves()[0].time / 1000).toFixed(2));
    expect(getScramble()).not.toBe(scramble);

    fireEvent.click(screen.getByText("DNF"));
    expect(getTime()).toBe("DNF");
    const [solve] = getSolves();
    fireEvent.click(screen.getByText("Delete"));
    expect(getSolves()).toEqual([]);
    expect(getTime()).toBe("0.00");
    fireEvent.click(screen.getByText("Bring it back"));
    expect(getSolves()).toEqual([solve]);
    expect(getTime()).toBe("DNF");
  });

  it("lets the user look at the cube before a solve, and gives a penalty after 15 seconds", async () => {
    await openTimer();
    const setInspection = () => {
      fireEvent.click(screen.getByText("More"));
      fireEvent.click(screen.getByRole("switch", { name: "Inspection" }));
      fireEvent.click(screen.getByLabelText("Close"));
    };
    const touch = () => {
      fireEvent.pointerDown(getPad(), { button: 0 });
      fireEvent.pointerUp(getPad());
    };
    setInspection();
    await waitForText("Touch here to start the inspection.");
    await wait(300);

    // A touch is enough to begin, and one can still leave.
    touch();
    expect(getTime()).toBe("15");
    fireEvent.click(screen.getByText("Cancel the inspection"));
    expect(getTime()).toBe("0.00");
    expect(getSolves()).toEqual([]);

    touch();
    const now = Date.now();
    vi.spyOn(Date, "now").mockImplementation(() => now + 15_500);
    await waitFor(() => expect(getTime()).toBe("+2"));
    fireEvent.pointerDown(getPad(), { button: 0 });
    await waitForText("Let go to start!");
    fireEvent.pointerUp(getPad());
    await waitForText("Touch anywhere to stop");
    vi.spyOn(Date, "now").mockImplementation(() => now + 25_500);
    fireEvent.pointerDown(document.body, { button: 0 });
    fireEvent.pointerUp(document.body);
    expect(getSolves()).toHaveLength(1);
    expect(getSolves()[0]).toMatchObject({ time: 10_000, penalty: "+2" });
  });

  it("shows all the times, to correct them and to see how a scramble is solved", async () => {
    const makeSolve = (time, scramble, date) => ({
      time,
      penalty: null,
      scramble,
      date,
    });
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({
        solves: [
          makeSolve(20_000, undefined, undefined),
          makeSolve(31_000, "R U F", Date.now() - 5000),
          makeSolve(32_000, "R U R' U'", Date.now()),
        ],
      })
    );
    await openTimer();
    const mix = getScramble();
    fireEvent.click(screen.getByText("See all 3 solves"));
    expect(screen.getByText("Your 3x3 times")).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((e) => e.textContent)
    ).toEqual(["Today", "Without a date"]);

    const getTile = (name) => screen.queryByRole("button", { name });
    const getSheet = () => screen.queryByRole("dialog", { name: "One solve" });
    fireEvent.click(getTile("31.00"));
    fireEvent.click(within(getSheet()).getByText("+2"));
    expect(getSolves()[1].penalty).toBe("+2");
    expect(within(getSheet()).getByText("33.00+")).toBeInTheDocument();
    fireEvent.click(within(getSheet()).getByText("Delete"));
    await waitFor(() => expect(getSheet()).not.toBeInTheDocument());
    expect(getSolves()).toHaveLength(2);
    fireEvent.click(screen.getByText("Undo"));
    expect(getSolves()).toHaveLength(3);
    expect(getTile("33.00+")).toBeInTheDocument();

    // One without turns can be corrected, but not shown.
    fireEvent.click(getTile("20.00"));
    expect(screen.getByText(/was not kept/)).toBeInTheDocument();
    expect(screen.queryByText("Show me how to solve it")).toBeNull();
    fireEvent.click(within(getSheet()).getByLabelText("Close"));
    await waitFor(() => expect(getSheet()).not.toBeInTheDocument());

    fireEvent.click(getTile("32.00"));
    fireEvent.click(screen.getByText("Show me how to solve it"));
    await screen.findByText(/^To follow with your own cube/, {}, waitLong);
    expect(screen.getByText("Solve this scramble")).toBeInTheDocument();
    expect(screen.queryByText("Mix")).not.toBeInTheDocument();

    // Back to the same time.
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    await waitFor(() => expect(getSheet()).toBeInTheDocument());
    expect(within(getSheet()).getByText("32.00")).toBeInTheDocument();
    fireEvent.click(within(getSheet()).getByLabelText("Close"));
    await waitFor(() => expect(getSheet()).not.toBeInTheDocument());

    // The results start from zero, and the older times are still there.
    expect(screen.queryByText("All times")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Start a new session"));
    expect(screen.getByText("0 solves")).toBeInTheDocument();
    expect(getTile("32.00")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("All times"));
    expect(getTile("32.00")).toBeInTheDocument();

    // And to the same mix.
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    await screen.findByRole("timer");
    expect(getScramble()).toBe(mix);
    expect(screen.getByText("All your times")).toBeInTheDocument();
  }, 60_000);

  it("gives a hint for the start, one thing at a time", async () => {
    await openTimer();
    const mix = getScramble();
    fireEvent.click(screen.getByText("Hint"));
    // Its colours are elements of their own.
    const getHints = () => screen.getByRole("dialog").textContent;
    expect(getHints()).toMatch(/The white cross can be made in \d moves?/);
    expect(getHints()).not.toMatch(/Turn the whole cube over/);
    fireEvent.click(screen.getByText("Next hint"));
    fireEvent.click(screen.getByText("Next hint"));
    expect(getHints()).toMatch(/Turn the whole cube over/);
    expect(screen.queryByText("Next hint")).not.toBeInTheDocument();

    // The whole solution, and back to the same mix.
    fireEvent.click(screen.getByText("Show me the whole solution"));
    await screen.findByText(/^To follow with your own cube/, {}, waitLong);
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    await screen.findByRole("timer");
    expect(getScramble()).toBe(mix);
    expect(getTime()).toBe("0.00");
  }, 60_000);

  it("shows how the times change", async () => {
    const solves = Array.from({ length: 20 }, (_, index) => ({
      time: index < 10 ? 30_000 : 25_000,
      penalty: null,
      date: Date.now() - 1000 * (20 - index),
    }));
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({ solves })
    );
    openApp();
    openTab("Practise");
    fireEvent.click(screen.getByText("All your times"));
    expect(
      await screen.findByText("You are 5.00 s faster than at the beginning.")
    ).toBeInTheDocument();
    const chart = screen.getByLabelText(/^Chart of your times: 20 solves/);
    chart.getBoundingClientRect = () => ({ left: 0, width: 360 });
    fireEvent.pointerMove(chart, { clientX: 360 });
    expect(screen.getByText("Average of 5 (Ao5):").textContent).toMatch(
      /25.00$/
    );
    fireEvent.pointerLeave(chart);
    expect(screen.getByText("Personal best (PB)")).toBeInTheDocument();
    await goBack();
  });

  const openMore = (row) => {
    fireEvent.click(screen.getByText("More"));
    fireEvent.click(screen.getByText(row));
  };

  it("takes a scramble and a time from somewhere else", async () => {
    await openTimer();
    openMore("Use another scramble");
    const field = screen.getByLabelText("The scramble");
    fireEvent.change(field, { target: { value: "R U Q" } });
    expect(screen.getByText(/“Q” is no move of this cube/)).toBeVisible();
    const useMix = () =>
      screen.getByRole("button", { name: "Use this scramble" });
    expect(useMix()).toBeDisabled();
    // The space bar is for the text, and not for the timer.
    expect(fireEvent.keyDown(field, { code: "Space" })).toBe(true);
    fireEvent.change(field, { target: { value: "RU2 F" } });
    fireEvent.click(useMix());
    await waitFor(() => expect(getScramble()).toBe("R U2 F"));

    openMore("Type in a time");
    fireEvent.change(screen.getByLabelText("Minutes"), {
      target: { value: "1" },
    });
    fireEvent.change(screen.getByLabelText("Seconds"), {
      target: { value: "5.3" },
    });
    expect(screen.getByText("Your time: 1:05.30")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Add this time"));
    expect(getSolves()).toMatchObject([
      { time: 65_300, scramble: "R U2 F", isTyped: true, penalty: null },
    ]);
    await waitFor(() => expect(getTime()).toBe("1:05.30"));
    await waitFor(() => expect(getScramble()).not.toBe("R U2 F"));

    // One without a mix leaves the one on the screen as it is.
    await screen.findByLabelText(/^The scrambled cube/, {}, waitLong);
    const scramble = getScramble();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    openMore("Type in a time");
    fireEvent.change(screen.getByLabelText("Seconds"), {
      target: { value: "20" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByText("Add this time"));
    expect(getSolves()[1].scramble).toBeUndefined();
    expect(getScramble()).toBe(scramble);
  }, 60_000);

  it("brings the solves from the backup of another timer", async () => {
    await openTimer();
    openMore("Bring your solves from another timer");
    const choose = (text) =>
      fireEvent.change(
        screen.getByLabelText("Choose the file", { selector: "input" }),
        { target: { files: [{ text: async () => text }] } }
      );
    choose("Hello");
    await waitForText(/no solves in this file/);

    const file = [
      '"333";"Normal";"20240";"1729685332788";"R U";"0";""',
      '"333";"Normal";"18370";"1729685432788";"F U";"0";""',
      '"pyra";"Normal";"8540";"1741984574321";"R U\' l";"0";""',
      '"clock";"Normal";"9000";"1729685532788";"";"0";""',
    ].join("\n");
    choose(file);
    await waitForText("3 solves were added, each at its date.");
    expect(screen.getByText("3x3: 2")).toBeInTheDocument();
    expect(screen.getByText("Pyraminx: 1")).toBeInTheDocument();
    expect(screen.getByText(/^Left out: 1 of other puzzles/)).toBeVisible();
    fireEvent.click(screen.getByText("Undo"));
    expect(getSolves()).toEqual([]);

    choose(file);
    await waitForText("3 solves were added, each at its date.");
    fireEvent.click(screen.getByText("See your times"));
    await waitForText("Your 3x3 times");
    expect(screen.getByText("Wednesday, October 23, 2024")).toBeInTheDocument();
    expect(screen.getAllByText("18.37").length).toBeGreaterThan(0);
  });

  it("challenges a friend with a link", async () => {
    const solve = { time: 21_000, penalty: null, scramble: "R U2 F'" };
    window.history.replaceState(null, "", makeLink(3, solve));
    acceptChallengeOfLink();
    expect(window.location.search).toBe("");
    render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    const isAsked = /^A friend solved this scramble in 21.00/;
    expect(await screen.findByText(isAsked, {}, waitLong)).toBeInTheDocument();
    expect(getScramble()).toBe("R U2 F'");
    expect(screen.getByText(/^New here/)).toBeInTheDocument();

    // The mix of the friend comes back after another one.
    fireEvent.click(screen.getByText("New scramble"));
    fireEvent.click(screen.getByText("Use the scramble of your friend"));
    expect(getScramble()).toBe("R U2 F'");

    openMore("Type in a time");
    fireEvent.change(screen.getByLabelText("Seconds"), {
      target: { value: "19.5" },
    });
    fireEvent.click(screen.getByText("Add this time"));
    expect(
      screen.getByText("You were 1.50 s faster than your friend!")
    ).toBeInTheDocument();

    const writeText = vi.fn(async () => {});
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    fireEvent.click(screen.getByText("Send your time back"));
    expect(await screen.findByText(/^The link is copied/)).toBeInTheDocument();
    expect(writeText.mock.calls[0][0]).toContain("?challenge=3.1950.RU2F-");
    vi.unstubAllGlobals();

    // It is about this solve, also when that is corrected.
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    fireEvent.click(screen.getByText("+2"));
    expect(screen.getByText("Your friend was 0.50 s faster.")).toBeVisible();
    fireEvent.click(screen.getByLabelText("Close the challenge"));
    expect(screen.queryByText(/^Your friend was/)).not.toBeInTheDocument();

    // The way back leads into the app.
    await goBack();
  }, 60_000);

  it("times other cubes too, each with its own results", async () => {
    await openTimer("4x4");
    expect(screen.getByText("4x4 timer")).toBeInTheDocument();
    expect(getScramble().split(" ")).toHaveLength(40);
    fireEvent.keyDown(document.body, { code: "Space" });
    await waitForText("Let go to start!");
    fireEvent.keyUp(document.body, { code: "Space" });
    await waitForText("Touch anywhere to stop");
    fireEvent.keyDown(document.body, { code: "KeyA" });
    expect(getSolves()).toHaveLength(1);
    fireEvent.keyUp(document.body, { code: "KeyA" });
    await wait(700);
    await goBack();
    expect(screen.getByText(/^1 solve · Best: /)).toBeInTheDocument();
    fireEvent.click(screen.getAllByText("5x5", { selector: "button" })[1]);
    expect(screen.queryByText(/^1 solve · Best: /)).not.toBeInTheDocument();
  });

  it("times a pyramid too, with a hint and the way to solve it", async () => {
    openApp();
    openTab("Practise");
    fireEvent.click(screen.getByLabelText("Pyramid (Pyraminx)"));
    fireEvent.click(screen.getByText("Start the timer"));
    await screen.findByLabelText(/^The scrambled pyramid/, {}, waitLong);
    expect(screen.getByText("Pyraminx timer")).toBeInTheDocument();
    expect(screen.getByText(/^Hold your pyramid with yellow/)).toBeVisible();
    expect(getScramble()).toMatch(/^([ULRB]'? ){10}[ULRB]'?( [ulrb]'?){0,4}$/);

    openMore("Use another scramble");
    const field = screen.getByLabelText("The scramble");
    fireEvent.change(field, { target: { value: "R F" } });
    expect(screen.getByText(/“F” is no move of the pyramid/)).toBeVisible();
    fireEvent.change(field, { target: { value: "R U'l" } });
    fireEvent.click(screen.getByRole("button", { name: "Use this scramble" }));
    await waitFor(() => expect(getScramble()).toBe("R U' l"));

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    fireEvent.click(screen.getByText("Hint"));
    const getHints = () => screen.getByRole("dialog").textContent;
    expect(getHints()).toMatch(/2 turns are enough/);
    fireEvent.click(screen.getByText("Next hint"));
    expect(getHints()).toMatch(/First the tips.*l'/);
    fireEvent.click(screen.getByText("Next hint"));
    expect(getHints()).toMatch(/Now the centres at the bottom.*R'/);
    expect(screen.queryByText("Next hint")).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("Show me the whole solution"));
    await screen.findByText(/^To follow with your own pyramid/, {}, waitLong);
    expect(countPieces()).toBe(14);
    fireEvent.click(screen.getByLabelText("Back to the menu"));
    await screen.findByRole("timer");
    expect(getScramble()).toBe("R U' l");
  }, 60_000);

  it("knows how to get faster with a pyramid, without a trainer", async () => {
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({
        cubeSize: "pyraminx",
        solves: { pyraminx: Array(5).fill({ time: 9000, penalty: null }) },
      })
    );
    openApp();
    openTab("Practise");
    expect(screen.getByText(/You know the moves\. Now look/)).toBeVisible();
    expect(screen.queryByText("Train the cases")).not.toBeInTheDocument();
    expect(screen.queryByText(/^Next: /)).not.toBeInTheDocument();
  });

  it("says what to learn next", async () => {
    const solve = { time: 60_000, penalty: null };
    window.localStorage.setItem(
      "rubiks-cube-timer",
      JSON.stringify({ solves: Array(5).fill(solve) })
    );
    openApp();
    openTab("Practise");
    expect(screen.getByText(/^Your last five solves: 1:00.00/)).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /^Next: / }));
    await wait(100);
    expect(
      screen.getByLabelText("Lesson").selectedOptions[0].parentElement.label
    ).toBe("Level 2: Solve faster");
  });

  it("works with the space bar, also after a button was used", async () => {
    await openTimer();
    const button = screen.getByText("New scramble");
    button.focus();
    fireEvent.keyDown(button, { code: "Space" });
    button.blur();
    await waitForText("Let go to start!");
    fireEvent.keyDown(document.body, { code: "Space", repeat: true });
    fireEvent.keyUp(document.body, { code: "Space" });
    await waitForText("Touch anywhere to stop");
    fireEvent.keyDown(document.body, { code: "KeyA" });
    expect(getSolves()).toHaveLength(1);
  });

  it("does not start when the window loses the focus", async () => {
    await openTimer();
    fireEvent.keyDown(document.body, { code: "Space" });
    await waitForText("Let go to start!");
    fireEvent.blur(window);
    fireEvent.keyUp(document.body, { code: "Space" });
    expect(screen.getByText(/^Hold here/)).toBeInTheDocument();
  });
});

describe("cheat sheet", () => {
  const openSheets = (puzzle = 0) =>
    fireEvent.click(
      screen.getAllByRole("button", { name: "Cheat sheets to print" })[puzzle]
    );

  const getHeadings = () =>
    screen
      .getAllByRole("heading", { level: 2 })
      .map(({ firstChild }) => firstChild.textContent);

  it("opens from the Learn tab, can be printed, and goes back", async () => {
    const print = vi.fn();
    vi.stubGlobal("print", print);
    openApp();
    openSheets();
    expect(getHeadings()).toEqual([
      "1. White cross",
      "2. White corners",
      "3. Middle layer",
      "4. Yellow cross",
      "5. Match the yellow edges",
      "6. Place the yellow corners",
      "7. Twist the yellow corners",
    ]);
    expect(
      screen.getAllByRole("img", { name: "The cube before the moves" })
    ).toHaveLength(9);
    expect(
      screen.getAllByRole("img", { name: "The top, seen from above" })
    ).toHaveLength(6);
    // How the cube looks at the end of each stage.
    expect(screen.getAllByRole("img", { name: /^Done/ })).toHaveLength(7);
    fireEvent.click(
      screen.getByRole("button", { name: "Print or save as PDF" })
    );
    expect(print).toHaveBeenCalledOnce();
    expect(screen.getAllByText(/^\d \/ \d$/).map((e) => e.textContent)).toEqual(
      ["1 / 2", "2 / 2"]
    );
    vi.unstubAllGlobals();
    fireEvent.click(screen.getByRole("button", { name: "Back to the menu" }));
    expect(await screen.findByLabelText("Main menu")).toBeInTheDocument();
  });

  it("has one for each list of algorithms", () => {
    openApp();
    openSheets();
    const before = document.title;
    const picker = screen.getByLabelText("Which sheet");
    expect([...picker.options].map(({ text }) => text)).toEqual([
      "Level 1: Your first solve (Layer by layer)",
      "Level 2: Solve faster (CFOP)",
      "Level 3: Finish in one go (PLL)",
      "Level 4: All yellow in one go (OLL)",
      "Extra: Corners in one go (COLL)",
      "Extra: The last pair does more (Winter Variation)",
    ]);
    // The first two layers have instructions, and the last one is a list.
    fireEvent.change(picker, { target: { value: "lastLayer" } });
    expect(getHeadings()).toEqual([
      "White cross, straight down",
      "Corner and edge pairs",
      "Pairs from anywhere",
      "Yellow cross, faster",
      "The yellow face",
      "The last corners",
      "The last edges",
    ]);
    expect(screen.getAllByText(/^Tick the box/)).toHaveLength(1);
    fireEvent.change(picker, { target: { value: "lastPieces" } });
    expect(getHeadings()).toEqual([
      "The last corners",
      "The last edges",
      "Pack 1: one finished side",
      "Pack 2: only corners",
      "Pack 3: one pair or two",
      "Pack 4: the first two Gs",
      "Pack 5: the last two Gs",
    ]);
    expect(
      screen.getAllByRole("img", { name: "The top, seen from above" })
    ).toHaveLength(21);
    // The PDF gets this name.
    expect(document.title).toBe("Level 3: Finish in one go");
    expect(document.title).not.toBe(before);
  });

  it("opens the sheet of the level where the learner is", () => {
    localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({
        lastStep: "finishedSide/jRight",
        doneSteps: [],
        aloneSteps: [],
      })
    );
    openApp();
    openSheets();
    expect(screen.getByLabelText("Which sheet")).toHaveValue("lastPieces");
  });

  it("shows both layers of a 2x2", () => {
    openApp();
    openSheets(1);
    expect(getHeadings()).toEqual([
      "1. White layer",
      "2. Place the yellow corners",
      "3. Twist the yellow corners",
    ]);
    fireEvent.change(screen.getByLabelText("Which sheet"), {
      target: { value: "mini" },
    });
    expect(getHeadings()).toEqual(["Yellow face", "All the sides"]);
    expect(screen.getByText("No pair in both layers")).toBeInTheDocument();
  });

  it("has the whole method for a pyramid on one page", () => {
    openApp();
    openSheets(2);
    expect(getHeadings()).toEqual([
      "1. Tips and centres",
      "2. The yellow side",
      "3. The last three edges",
      "4. Two flipped edges",
    ]);
    expect(
      screen.getAllByRole("img", { name: "The pyramid before the moves" })
    ).toHaveLength(8);
    expect(screen.getAllByRole("img", { name: /^Done/ })).toHaveLength(4);
    expect(screen.getByText("1 / 1")).toBeInTheDocument();
    expect(screen.getByText(/^only the tip/)).toBeInTheDocument();
    expect(document.title).toBe("Pyraminx: Your first solve");
  });

  it.each([
    [3, 6, "u"],
    [4, 5, "d"],
  ])(
    "has the stages of a big cube, and its letters",
    (puzzle, count, letter) => {
      openApp();
      openSheets(puzzle);
      expect(getHeadings()).toHaveLength(count);
      expect(screen.getAllByRole("img", { name: /^Done/ })).toHaveLength(count);
      expect(screen.getAllByText(letter).length).toBeGreaterThan(0);

      // The faster way is a sheet of its own.
      const picker = screen.getByLabelText("Which sheet");
      expect(picker.options).toHaveLength(2);
      fireEvent.change(picker, {
        target: { value: picker.options[1].value },
      });
      expect(getHeadings()[0]).toBe("2. Three white edges");
      expect(screen.getAllByText("x L").length).toBeGreaterThan(0);
    }
  );
});

describe("cheat sheets for solving blindfolded", () => {
  it("have the letters, the plan, and the turns for every letter", () => {
    openApp();
    // After those of the 3x3, 2x2, pyramid, 4x4 and 5x5, and of the 2x2 blindfolded.
    fireEvent.click(
      screen.getAllByRole("button", { name: "Cheat sheets to print" })[6]
    );
    const picker = screen.getByLabelText("Which sheet");
    expect([...picker.options].map(({ text }) => text)).toEqual([
      "3x3 blindfolded (Old Pochmann)",
      "3x3 blindfolded (M2)",
      "3x3 blindfolded (3-style – Corners)",
      "3x3 blindfolded (3-style – Edges)",
    ]);
    fireEvent.change(picker, { target: { value: "blindM2" } });
    expect(
      screen.getByRole("img", { name: "The letters of a solved cube" })
    ).toBeInTheDocument();
    const getNames = () =>
      screen
        .getAllByRole("heading", { level: 2 })
        .map(({ textContent }) => textContent);
    expect(getNames()).toEqual(["Edges", "Corners"]);
    expect(screen.getByText("D' B D")).toBeInTheDocument();
    expect(screen.getByText(/trade their moves/)).toBeInTheDocument();
    // Each of them gives a PDF its own name.
    expect(document.title).toBe("3x3 blindfolded (M2)");

    // The pairs of letters, each algorithm once.
    fireEvent.change(picker, { target: { value: "blindCornerPairs" } });
    expect(getNames()).toEqual([
      "Two letters with one algorithm",
      "How to read them",
      "Corners",
    ]);
    expect(screen.getByText("CG")).toBeInTheDocument();
    expect(screen.queryByText("GC")).toBeNull();
    // Two of the three places are on hidden sides.
    expect(screen.getByText(/^A sticker beside a cube/)).toBeVisible();
  });
});

describe("coach mode", () => {
  const press = (key) => fireEvent.keyDown(document, { key });

  const saveCoach = (state) =>
    localStorage.setItem(
      "rubiks-cube-coach",
      JSON.stringify({ isCoach: true, ...state })
    );

  // The keys have to wait for the cube of the step.
  const waitForSlide = async () => {
    await screen.findByRole("button", { name: "Next" });
    await wait(100);
  };

  // Somebody else learns here, so it starts where the class was.
  const openCoach = async (step) => {
    localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({
        lastStep: "meet/turns",
        doneSteps: ["meet/faces"],
        aloneSteps: [],
      })
    );
    saveCoach({ step });
    openApp("?animationSpeed=20");
    fireEvent.click(screen.getAllByRole("button", { name: "3x3 cube" })[0]);
    await waitForSlide();
  };

  const getTitle = () => screen.getByRole("heading", { level: 1 }).textContent;
  const getWords = () =>
    document.querySelector("[data-coach-words]").textContent;
  const getMove = () =>
    screen.getByLabelText("Moves").querySelector('[aria-current="step"]')
      ?.textContent;

  // Slow computers need more time for the moves and for another step.
  const SLOW = { timeout: 5000 };
  const seeMove = (move) => waitFor(() => expect(getMove()).toBe(move), SLOW);
  const seeTitle = (title) =>
    waitFor(() => expect(getTitle()).toBe(title), SLOW);

  it("goes through a step with the keys of a remote", async () => {
    await openCoach("corners/once");
    expect(getTitle()).toBe("Four moves to remember");
    expect(getWords()).toMatch(/is the most useful sequence/);
    press("PageDown");
    expect(getWords()).toMatch(/^If white faces right/);
    press("PageDown");
    expect(getWords()).toBe("R brings the empty slot up.");
    await seeMove("R");
    for (const next of ["U", "R'", "U'", undefined]) {
      press("PageDown");
      await seeMove(next);
    }
    press("PageUp");
    await seeMove("U'");
    press("PageDown");
    await seeMove(undefined);
    press("PageDown");
    await seeTitle("White on top: three times");
    // Back to the end of the words of the step before.
    press("PageUp");
    await seeTitle("Four moves to remember");
    expect(getWords()).toBe("R brings the empty slot up.");
  });

  it("jumps over steps, and plays all the moves", async () => {
    await openCoach("corners/once");
    await seeMove("R");
    press(" ");
    await seeMove(undefined);
    press("ArrowDown");
    await seeTitle("White on top: three times");
    press("ArrowUp");
    await seeTitle("Four moves to remember");
  });

  it("asks the class, and shows the answer with the next press", async () => {
    await openCoach("meet/quiz");
    press("PageDown");
    expect(screen.getByText(/questions? to go$/)).toBeInTheDocument();
    expect(screen.queryByText(/^The answer now lights up/)).toBeNull();
    press("PageDown");
    expect(screen.getByText(/^The answer now lights up/)).toBeInTheDocument();
    const left = screen.getByText(/questions? to go$/).textContent;
    press("PageDown");
    await waitFor(
      () =>
        expect(screen.getByText(/questions? to go$/).textContent).not.toBe(
          left
        ),
      SLOW
    );
  });

  it("leaves the lessons of the coach as they are", async () => {
    await openCoach("corners/once");
    const before = getProgress();
    press("PageDown");
    press("PageDown");
    await seeMove("R");
    for (const next of ["U", "R'", "U'", undefined]) {
      press("PageDown");
      await seeMove(next);
    }
    press("PageDown");
    await seeTitle("White on top: three times");
    expect(getProgress()).toEqual(before);
    fireEvent.click(screen.getByRole("button", { name: "Back to the menu" }));
    // The class goes on there, and the coach at the own step.
    fireEvent.click(
      (await screen.findAllByRole("button", { name: "3x3 cube" }))[0]
    );
    await waitForSlide();
    await seeTitle("White on top: three times");
    expect(getProgress().lastStep).toBe("meet/turns");
  });

  it("shows a session, with a task and a clock after each round", async () => {
    saveCoach();
    openApp("?animationSpeed=20");
    fireEvent.click(screen.getByText("3. The white corners"));
    expect(
      await screen.findByText(/Everybody can finish the white layer/)
    ).toBeInTheDocument();
    // Straight to the second part.
    fireEvent.click(
      screen.getAllByRole("button", { name: "Show it to the class" })[1]
    );
    await waitForSlide();
    expect(getTitle()).toBe("A corner is stuck below");
    expect(screen.getByText("Part 2 of 2")).toBeInTheDocument();
    press("ArrowDown");
    await seeTitle("Your turn!");
    expect(getWords()).toMatch(/^Finish the white layer/);
    const clock = screen.getByRole("timer");
    expect(clock).toHaveTextContent("15:00");
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "One minute less" }));
    expect(clock).toHaveTextContent("14:00");
    press(" ");
    await waitFor(() => expect(clock).toHaveTextContent("13:59"), SLOW);
    press(" ");
    expect(
      screen.getByRole("button", { name: "Start the clock" })
    ).toBeEnabled();
    // The task of the first part comes before.
    press("ArrowUp");
    await seeTitle("A corner is stuck below");
    press("ArrowUp");
    await seeTitle("Your turn!");
    expect(getWords()).toMatch(/^Find a white corner on top/);

    fireEvent.click(screen.getByRole("button", { name: "Back to the menu" }));
    fireEvent.click(await screen.findByText("Next session: The middle layer"));
    fireEvent.click(await screen.findByLabelText("Back to the menu"));
    expect(
      await screen.findByText(/^About 45 minutes · You were here last$/)
    ).toBeInTheDocument();
  });

  it("shows a session about the pyramid", async () => {
    saveCoach();
    openApp("?animationSpeed=20");
    fireEvent.click(screen.getByText("3. The last three edges"));
    expect(await screen.findAllByText("Look at each pyramid")).toHaveLength(2);
    expect(screen.getByText(/^Next session/)).toHaveTextContent(
      "A whole pyramid, alone"
    );
    fireEvent.click(
      screen.getAllByRole("button", { name: "Show it to the class" })[1]
    );
    await waitForSlide();
    expect(getTitle()).toBe("The goal");
    press("ArrowDown");
    await seeTitle("Eight moves to flip both");
    press("ArrowDown");
    press("ArrowDown");
    await seeTitle("Your turn!");
    expect(getWords()).toMatch(/^Are two edges flipped/);
    expect(screen.getByRole("timer")).toHaveTextContent("15:00");
  });

  it("has pages for a coach, and others for a learner", async () => {
    openApp();
    const getTabs = () =>
      within(screen.getByLabelText("Main menu"))
        .getAllByRole("button")
        .map(({ textContent }) => textContent);
    expect(getTabs()).toEqual(["Learn", "Practise", "Solve", "Me"]);
    fireEvent.click(screen.getByText("I teach others"));
    expect(getTabs()).toEqual(["Teach", "Solve", "Me"]);
    expect(screen.getByText("Before the first session")).toBeInTheDocument();
    openTab("Me");
    expect(screen.queryByText("Your progress")).toBeNull();
    fireEvent.click(screen.getByText("Go back to learning"));
    expect(getTabs()).toEqual(["Learn", "Practise", "Solve", "Me"]);
    expect(screen.getByText("Solve your first cube")).toBeInTheDocument();
    openTab("Me");
    fireEvent.click(screen.getByText("Open the pages for coaches"));
    expect(getTabs()[0]).toBe("Teach");
    expect(screen.getByText("1. Meet the cube")).toBeInTheDocument();
  });
});

describe("backups in Google Drive", () => {
  let google;

  beforeEach(() => {
    vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "app");
    google = installFakeDrive();
  });

  afterEach(() => {
    google.remove();
    vi.unstubAllEnvs();
  });

  const learn = (numSteps) =>
    window.localStorage.setItem(
      "rubiks-cube-lessons",
      JSON.stringify({
        doneSteps: Array.from({ length: numSteps }, (_, i) => `a/${i}`),
      })
    );

  const press = (name) => fireEvent.click(screen.getByRole("button", { name }));

  it("are connected, made after one tap, and brought to a new phone", async () => {
    learn(3);
    openApp();
    openTab("Me");
    press("Connect Google Drive");
    press("Choose my Google account");
    expect(
      await screen.findByText(/^Done! Your progress is safe/)
    ).toBeInTheDocument();
    press("Got it");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByText("learner@example.com")).toBeInTheDocument();
    expect(screen.getByText(/^Last backup: /)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Weekly" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    cleanup();

    // A week later, there is more to keep.
    learn(4);
    const drive = JSON.parse(window.localStorage.getItem("rubiks-cube-drive"));
    drive.lastTime -= 8 * 24 * 60 * 60 * 1000;
    window.localStorage.setItem("rubiks-cube-drive", JSON.stringify(drive));
    openApp();
    expect(screen.getByText("Your weekly backup is ready.")).toBeVisible();
    press("Back up now");
    expect(
      await screen.findByText(/^Done! Your progress is safe/)
    ).toBeInTheDocument();
    expect(google.files).toHaveLength(2);
    cleanup();

    window.localStorage.clear();
    openApp();
    press(/^Did you use the app before/);
    press("Choose my Google account");
    fireEvent.click(await screen.findByText(/^Steps done: 4/));
    expect(
      await screen.findByText(/^Your progress is back!/)
    ).toBeInTheDocument();
    expect(
      JSON.parse(window.localStorage.getItem("rubiks-cube-lessons")).doneSteps
    ).toHaveLength(4);
    // The dialog has to be gone first.
    fireEvent.click(await screen.findByRole("button", { name: "Got it" }));
    await waitFor(() =>
      expect(screen.queryByText(/^Your progress is back!/)).toBeNull()
    );
  });

  it("say what went wrong", async () => {
    openApp();
    press(/^Did you use the app before/);
    press("Choose my Google account");
    expect(
      await screen.findByText(/^There is no backup in this Google account/)
    ).toBeInTheDocument();
    google.windowError = "popup_closed";
    press("Choose my Google account");
    expect(
      await screen.findByText(/^The window of Google was closed too early/)
    ).toBeInTheDocument();
  });

  it("are not mentioned while Google does not know the app", () => {
    vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "");
    openApp();
    expect(screen.queryByText(/^Did you use the app before/)).toBeNull();
    openTab("Me");
    expect(document.body).not.toHaveTextContent("Google");
  });
});
