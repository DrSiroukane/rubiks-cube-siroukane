[![CI/CD](https://github.com/DrSiroukane/rubiks-cube-siroukane/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/DrSiroukane/rubiks-cube-siroukane/actions/workflows/ci-cd.yml)

# Description

A [three.js](https://threejs.org/) visualisation of solving a Rubik's cube. The app scrambles a cube, computes a solution, and animates each move.

This is a fork of [taylorjg/rubiks-cube](https://github.com/taylorjg/rubiks-cube) that adds a main menu and 4×4 and 5×5 cubes.

# Screens

The app is made for phones first, and also fits a tablet or a computer. The main menu has four tabs:

- **Learn** — [lessons](#lessons) for beginners, from the first look at the cube to the first full solve, and then to a faster method. **Continue** goes to the step where you stopped.
- **Practise** — every exercise of the lessons.
- **Solve** — the 3×3 cube with a [step player](#step-player), the 2×2, 4×4 and 5×5 cubes, and a playground with all the settings, whose size can be changed.
- **Me** — your progress, and about the app.

The back button of the browser or the phone closes a screen.

# Lessons

There are three levels:

- **Level 0** — how the cube works, and how moves are written.
- **Level 1** — the beginner (layer by layer) method, in seven stages.
- **Level 2** — a faster method in six stages: the cross, corner and edge pairs (F2L), and the last layer in four short stages with 16 algorithms.

Each stage shows its goal, explains how to recognise each case, plays the moves with a short reason for each part, and then lets you practise. Stickers that do not matter yet are grey, and the app notices when you reach the goal.

Your progress is saved in the browser. A step gets a tick when you have read it or, for an exercise, when you have solved it yourself.

| File                            | Contents                                                        |
| ------------------------------- | --------------------------------------------------------------- |
| `src/lessons/lessons.js`        | The steps: cubes, moves and practice cases                      |
| `src/lessons/en.js`             | All the words. Translate this file to add a language            |
| `src/lessons/stages.js`         | The stages of both methods, and how to tell if each one is done |
| `src/lessons/algorithms.js`     | The algorithms that the lessons and the solvers use             |
| `src/lessons/progress.js`       | What the browser remembers                                      |
| `src/lessons/beginnerSolver.js` | Solves any cube like Level 1, and says why for each part        |
| `src/lessons/fastSolver.js`     | The same for Level 2                                            |

# Step Player

On the 3×3×3 screen, **Scramble** mixes the cube and finds a solution, then waits for you to go through it at your own pace. There are three methods:

- **Beginner** — the seven stages of Level 1 of the [lessons](#lessons), with the reason for each part and buttons to jump to a stage. It takes about 170 moves.
- **Faster** — the same with the six stages of Level 2, in about 80 moves.
- **Computer** — [Kociemba's algorithm](#algorithm), in about 20 moves.

You can also turn the cube yourself. If you make the next move of the solution, it moves on. If you make another move, **Solve** finds a new solution from there.

The cube is held with white below and yellow on top.

| Control                          | Keyboard                                        | Action                                                                                   |
| -------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Previous move**                | `←`                                             | Undo the last move                                                                       |
| **Next move**                    | `→`                                             | Make the next move                                                                       |
| **Play / Pause**                 | `Space`                                         | Play the rest of the solution, or stop                                                   |
| **Restart**                      |                                                 | Go back to the scrambled cube                                                            |
| A move in the list               |                                                 | Jump to just before that move                                                            |
| **Slow** → **Normal** → **Fast** |                                                 | 1200, 400 or 150 ms per quarter turn                                                     |
| **U**, **U'**, **D**… **z'**     | `u` `d` `l` `r` `f` `b` `m` `e` `s` `x` `y` `z` | Turn a face, a middle layer or the whole cube. Hold `Shift` to turn it counter-clockwise |

# Solving

| Cube size         | Scramble                                                | Solution                                                                                                  |
| ----------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **3×3**           | WCA-style face turns ([Singmaster notation](#notation)) | [Kociemba two-phase algorithm](#algorithm) via [rubik-solver](https://www.npmjs.com/package/rubik-solver) |
| **2×2, 4×4, 5×5** | Random slice moves                                      | Reverse of the scramble (cheat)                                                                           |

For 3×3, the solver replays the scramble on an internal cube model, runs Kociemba search, and returns a move sequence (typically 20–22 face turns). Scrambles and solutions are logged to the browser console in Singmaster notation (e.g. `R U R' U'`).

If the solver fails, the app falls back to reversing the scramble.

# Notation

Moves use **Singmaster notation** — the standard letter system for cube algorithms:

| Face          | Turn                  |
| ------------- | --------------------- |
| **U** / **D** | Up / Down (y-axis)    |
| **L** / **R** | Left / Right (x-axis) |
| **F** / **B** | Front / Back (z-axis) |

A letter on its own is a 90° clockwise turn viewed from outside that face. **`'`** is counter-clockwise; **`2`** is a half turn (180°).

3×3 scrambles follow WCA conventions: face turns only (no slice moves), with no consecutive turns on the same or opposite face.

# Algorithm

3×3 solving uses [Herbert Kociemba's two-phase algorithm](https://kociemba.org/cube.htm):

1. **Phase 1** — bring the cube to a subset of states (oriented edges/corners).
2. **Phase 2** — complete the solve using only moves that preserve that subset.

The implementation is provided by [rubik-solver](https://www.npmjs.com/package/rubik-solver), a TypeScript port of the classic Kociemba search. Table initialisation takes about 1–2 seconds on first use; individual solves usually complete in under a second.

# Query Params

The following query params can be added. They apply to every screen, except for `cubeSize`:

| Query Param     | Description                                     | Values      | Default |
| --------------- | ----------------------------------------------- | ----------- | ------- |
| cubeSize        | The initial size of the cube (Example App only) | 2–5         | 3       |
| animationSpeed  | How quickly to animate the moves                | 100–5000 ms | 400 ms  |
| scrambleMoves   | Number of scramble moves                        | 10–100      | 75      |
| beforeDelay     | Pause after scramble before solving             | 0–5000 ms   | 2000 ms |
| autoRotate      | Auto-rotate the cube                            | bool        | false   |
| autoRotateSpeed | Camera orbit speed (see below)                  | 0–10        | 1       |
| axesEnabled     | Draw the X, Y and Z axes                        | bool        | false   |
| showMoveLabels  | Show current move in the corner overlay         | bool        | true    |

### autoRotateSpeed

This is a dimensionless multiplier passed to Three.js [OrbitControls](https://threejs.org/docs/#examples/en/controls/OrbitControls) — not radians or degrees per second. It controls how fast the camera orbits the cube when `autoRotate` is enabled.

Approximate time for one full 360° orbit:

| Value       | Orbit period |
| ----------- | ------------ |
| 1 (default) | ~60 s        |
| 2           | ~30 s        |
| 5           | ~12 s        |
| 10          | ~6 s         |

In general: **orbit period (seconds) ≈ 60 ÷ value**

Keyboard shortcuts: **`2`** / **`3`** / **`4`** / **`5`** switch cube size (Example App only); **`a`** toggles axes; **`r`** toggles auto-rotate; **`m`** toggles move labels; **`f`** toggles fullscreen. On the 3×3×3 screen only **`a`** applies, as the other letters turn the cube.

## Examples

- `?animationSpeed=250`
- `?animationSpeed=250&cubeSize=4&axesEnabled`
- `?showMoveLabels=false&scrambleMoves=50`

# Links

## Cube & notation

- [Rubik's Cube — Wikipedia](https://en.wikipedia.org/wiki/Rubik%27s_Cube)
- [Singmaster notation (WCA)](https://www.worldcubeassociation.org/regulations/#article-12-notation)
- [Rubik's Cube notation — Ruwix](https://ruwix.com/the-rubiks-cube/notation/)
- [Advanced Rubik's Cube notation — Ruwix](https://ruwix.com/the-rubiks-cube/notation/advanced/)

## Algorithms & solvers

- [Kociemba's two-phase algorithm](https://kociemba.org/cube.htm)
- [rubik-solver (npm)](https://www.npmjs.com/package/rubik-solver) — solver used by this project

## Visualisation

- [three.js documentation](https://threejs.org/docs/index.html)
- [KeyframeTrack docs](https://threejs.org/docs/index.html#api/animation/KeyframeTrack)
- [AnimationClipCreator](https://github.com/mrdoob/three.js/blob/master/examples/jsm/animation/AnimationClipCreator.js)
