import React from "react"
import { act, fireEvent, render, screen, within } from "@testing-library/react"
import App from "./App"

// jsdom has no WebGL, so only the parts of three.js that need it are faked.
const mockRenderers = []

jest.mock("three", () => {
  const THREE = jest.requireActual("three")
  class WebGLRenderer {
    constructor() {
      this.domElement = global.document.createElement("canvas")
      this.frames = 0
      this.disposed = false
      mockRenderers.push(this)
    }
    setPixelRatio() { }
    setSize() { }
    render(scene) {
      this.frames++
      this.scene = scene
    }
    dispose() { this.disposed = true }
    forceContextLoss() { }
  }
  return { ...THREE, WebGLRenderer }
})

jest.mock("three/examples/jsm/controls/OrbitControls", () => ({
  OrbitControls: class {
    update() { }
    reset() { }
    dispose() { }
  }
}))

jest.mock("three/examples/jsm/loaders/GLTFLoader", () => ({
  GLTFLoader: class {
    load(url, onLoad) {
      const { BoxGeometry } = jest.requireActual("three")
      onLoad({ scene: { children: [{ geometry: new BoxGeometry(1, 1, 1) }] } })
    }
  }
}))

const NUM_PIECES = { 2: 8, 3: 26, 4: 56, 5: 98 }

const wait = ms => act(() => new Promise(resolve => setTimeout(resolve, ms)))

const lastRenderer = () => mockRenderers[mockRenderers.length - 1]

const countPieces = () => {
  let count = 0
  lastRenderer().scene.traverse(object => { if (object.isMesh) count++ })
  return count
}

const hasAxes = () =>
  lastRenderer().scene.children.some(child => child.type === "AxesHelper")

const openScreen = async (label, search = "") => {
  window.history.replaceState(null, "", `/${search}`)
  render(<React.StrictMode><App /></React.StrictMode>)
  fireEvent.click(screen.getByText(label))
  await wait(100)
}

const openPanel = () => fireEvent.click(screen.getByTestId("SettingsIcon"))

beforeEach(() => {
  mockRenderers.length = 0
})

describe.each([2, 3, 4, 5])("%i cube screen", size => {
  const label = `Show ${size}x${size}x${size} Cube`

  it("shows a cube of the right size straight away", async () => {
    await openScreen(label)
    expect(countPieces()).toBe(NUM_PIECES[size])
  })

  it("survives opening and closing the settings panel", async () => {
    await openScreen(label)
    openPanel()
    fireEvent.click(screen.getByTestId("CloseIcon"))
    await wait(400)
    expect(screen.queryByTestId("CloseIcon")).not.toBeInTheDocument()
    expect(screen.getByTestId("SettingsIcon")).toBeInTheDocument()
    expect(countPieces()).toBe(NUM_PIECES[size])
  })

  it("ignores attempts to change the cube size", async () => {
    await openScreen(label, "?cubeSize=3")
    fireEvent.keyDown(document, { key: size === 2 ? "5" : "2" })
    await wait(50)
    expect(countPieces()).toBe(NUM_PIECES[size])
  })
})

describe("example screen", () => {
  it("uses the query params", async () => {
    await openScreen("Show Example App", "?cubeSize=4&axesEnabled&autoRotate&animationSpeed=2000&autoRotateSpeed=5")
    expect(countPieces()).toBe(NUM_PIECES[4])
    expect(hasAxes()).toBe(true)
    openPanel()
    expect(within(screen.getByLabelText("Auto Rotate")).getByRole("checkbox")).toBeChecked()
    expect(screen.getByLabelText("Animation Speed", { selector: "input" })).toHaveValue("2000")
    expect(screen.getByLabelText("Auto Rotate Speed", { selector: "input" })).toHaveValue("5")
  })

  it("falls back to valid values for invalid query params", async () => {
    await openScreen("Show Example App", "?cubeSize=99&animationSpeed=abc")
    expect(countPieces()).toBe(NUM_PIECES[5])
  })

  it("can change the cube size", async () => {
    await openScreen("Show Example App")
    expect(countPieces()).toBe(NUM_PIECES[3])
    openPanel()
    fireEvent.click(screen.getByLabelText("5"))
    await wait(50)
    expect(countPieces()).toBe(NUM_PIECES[5])
  })
})

describe("going back to the main menu", () => {
  it("stops the cube and allows another one to be opened", async () => {
    await openScreen("Show 3x3x3 Cube")
    const renderer = lastRenderer()
    openPanel()
    fireEvent.click(screen.getByText("Back To Main Menu"))
    const { frames } = renderer
    await wait(100)
    expect(renderer.frames).toBe(frames)
    expect(renderer.disposed).toBe(true)

    fireEvent.click(screen.getByText("Show 2x2x2 Cube"))
    await wait(100)
    expect(mockRenderers).toHaveLength(2)
    expect(countPieces()).toBe(NUM_PIECES[2])
  })
})
