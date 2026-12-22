import React from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

// jsdom has no WebGL, so only the parts of three.js that need it are faked.
const fake = vi.hoisted(() => ({ renderers: [], loadError: null }));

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
    render(scene) {
      this.frames++;
      this.scene = scene;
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
    update() {}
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
  Close: (await import("@mui/icons-material/Close")).default,
  Fullscreen: (await import("@mui/icons-material/Fullscreen")).default,
  FullscreenExit: (await import("@mui/icons-material/FullscreenExit")).default,
  Pause: (await import("@mui/icons-material/Pause")).default,
  PlayArrow: (await import("@mui/icons-material/PlayArrow")).default,
  Replay: (await import("@mui/icons-material/Replay")).default,
  Settings: (await import("@mui/icons-material/Settings")).default,
  SkipNext: (await import("@mui/icons-material/SkipNext")).default,
  SkipPrevious: (await import("@mui/icons-material/SkipPrevious")).default,
}));

const NUM_PIECES = { 2: 8, 3: 26, 4: 56, 5: 98 };

const wait = (ms) =>
  act(() => new Promise((resolve) => setTimeout(resolve, ms)));

const lastRenderer = () => fake.renderers.at(-1);

const activeRenderers = () => fake.renderers.filter((r) => !r.disposed);

const countPieces = () => {
  let count = 0;
  lastRenderer().scene.traverse((object) => {
    if (object.isMesh) count++;
  });
  return count;
};

const hasAxes = () =>
  lastRenderer().scene.children.some((child) => child.type === "AxesHelper");

const openScreen = async (label, search = "") => {
  window.history.replaceState(null, "", `/${search}`);
  render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  fireEvent.click(screen.getByText(label));
  await wait(100);
};

const openPanel = () => fireEvent.click(screen.getByTestId("SettingsIcon"));

const getSwitch = (label) =>
  within(screen.getByLabelText(label)).getByRole("switch");

const getSlider = (label) => screen.getByRole("slider", { name: label });

beforeEach(() => {
  fake.renderers.length = 0;
  fake.loadError = null;
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe.each([2, 3, 4, 5])("%i cube screen", (size) => {
  const label = `Show ${size}x${size}x${size} Cube`;

  it("shows a cube of the right size straight away", async () => {
    await openScreen(label);
    expect(countPieces()).toBe(NUM_PIECES[size]);
    expect(activeRenderers()).toHaveLength(1);
  });

  it("survives opening and closing the settings panel", async () => {
    await openScreen(label);
    openPanel();
    fireEvent.click(screen.getByTestId("CloseIcon"));
    await wait(400);
    expect(screen.queryByTestId("CloseIcon")).not.toBeInTheDocument();
    expect(screen.getByTestId("SettingsIcon")).toBeInTheDocument();
    expect(countPieces()).toBe(NUM_PIECES[size]);
  });

  it("ignores attempts to change the cube size", async () => {
    await openScreen(label, "?cubeSize=3");
    fireEvent.keyDown(document, { key: size === 2 ? "5" : "2" });
    await wait(50);
    expect(countPieces()).toBe(NUM_PIECES[size]);
  });
});

describe("example screen", () => {
  it("uses the query params", async () => {
    await openScreen(
      "Show Example App",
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
    await openScreen("Show Example App", "?cubeSize=99&animationSpeed=abc");
    expect(countPieces()).toBe(NUM_PIECES[5]);
    openPanel();
    expect(getSlider("Animation Speed")).toHaveValue("400");
  });

  it("can change the cube size", async () => {
    await openScreen("Show Example App");
    expect(countPieces()).toBe(NUM_PIECES[3]);
    openPanel();
    fireEvent.click(screen.getByLabelText("5"));
    await wait(50);
    expect(countPieces()).toBe(NUM_PIECES[5]);
  });

  it("does not change the cube size while solving", async () => {
    await openScreen("Show Example App", "?cubeSize=2");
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
    lastRenderer().scene.traverse((object) => {
      if (!object.isMesh) return;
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

  const scrambleCube = async () => {
    await openScreen("Show 3x3x3 Cube", "?animationSpeed=100&scrambleMoves=10");
    const solved = getPieces();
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
    await openScreen("Show 3x3x3 Cube", "?animationSpeed=100");
    const solved = getPieces();
    expect(screen.getByText("Solve")).toBeDisabled();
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

  it("notices when the user solves the cube", async () => {
    await openScreen("Show 3x3x3 Cube", "?animationSpeed=100");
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
    click(`Turn ${isHalfTurn ? layer : notations[0]}`);
    await wait(300);
    expect(getCurrentMove()).toBe(1);
    expect(getMoves()).toHaveLength(notations.length + (isHalfTurn ? 1 : 0));

    // The next move of a solution is never a rotation.
    click("Turn y");
    await wait(300);
    expect(getMoves()).toHaveLength(2);
    expect(screen.getByText("Solve")).toBeEnabled();
  }, 20_000);

  it("is only shown on the 3x3x3 screen", async () => {
    await openScreen("Show 4x4x4 Cube");
    expect(screen.queryByText("Scramble")).not.toBeInTheDocument();
  });
});

describe("going back to the main menu", () => {
  it("stops the cube and allows another one to be opened", async () => {
    await openScreen("Show 3x3x3 Cube");
    const renderer = lastRenderer();
    openPanel();
    fireEvent.click(screen.getByText("Back To Main Menu"));
    const { frames } = renderer;
    await wait(100);
    expect(renderer.frames).toBe(frames);
    expect(activeRenderers()).toHaveLength(0);

    fireEvent.click(screen.getByText("Show 2x2x2 Cube"));
    await wait(100);
    expect(activeRenderers()).toHaveLength(1);
    expect(countPieces()).toBe(NUM_PIECES[2]);
  });

  it("is possible when the cube could not be loaded", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fake.loadError = new Error("not found");
    await openScreen("Show 3x3x3 Cube");
    fireEvent.click(screen.getByText("Back To Main Menu"));
    expect(screen.getByText("Show 3x3x3 Cube")).toBeInTheDocument();
  });
});
