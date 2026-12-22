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
  Settings: (await import("@mui/icons-material/Settings")).default,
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
