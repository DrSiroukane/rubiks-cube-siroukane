# Solving

[← Back to the README](../README.md)

## Notation

Moves use **Singmaster notation** — the standard letter system for cube algorithms:

| Face          | Turn                  |
| ------------- | --------------------- |
| **U** / **D** | Up / Down (y-axis)    |
| **L** / **R** | Left / Right (x-axis) |
| **F** / **B** | Front / Back (z-axis) |

A letter on its own is a 90° clockwise turn viewed from outside that face. **`'`** is counter-clockwise; **`2`** is a half turn (180°).

3×3 scrambles follow WCA conventions: face turns only (no slice moves), with no consecutive turns on the same or opposite face.

Level 2 also uses **`M`**, the middle layer between left and right, and small letters such as **`r`** and **`f`**, which turn two layers together. **`x`**, **`y`** and **`z`** turn the whole cube. On a 4×4, **`r`** is also written as `Rw`, and turns the right half. On a 5×5 it is still two layers, and **`M`** is only the one in the middle.

## Solutions like a person

`src/lessons/beginnerSolver.js` and `src/lessons/fastSolver.js` solve a 3×3 cube stage by stage, exactly as the [lessons](lessons.md) teach it. Each part of a solution comes with the reason for it. They take about 170 and 75 moves. With all the algorithms of Level 3 and Level 4, it is about 60. The full solves of the extra levels also use what those teach, when the yellow cross is already there. The step player does not do that.

The daisy of Level 1 is easy to understand, but long. From Level 2 on, `src/lessons/shortCross.js` makes the white cross in the fewest moves instead: about 6, and never more than 8. It looks at all 190,080 ways to place the four white edges once, which takes less than a second.

The solutions of the lessons after _Your faster solve_ also put pairs in at the back and on the left, so that the whole cube is turned less often.

`src/lessons/miniSolver.js` does the same for a 2×2, in about 85 moves like a beginner and 25 the faster way.

`src/lessons/bigSolver.js` makes a 4×4 into a 3×3, and leaves the rest to the beginner solver. It takes about 340 moves: 45 for the centres, 110 for the edges and the rest like on a 3×3. In half of all solves an edge is flipped at the yellow cross, and in half of them two edges are swapped at the end. The solver notices it at the same moment as a person does.

`src/lessons/yauSolver.js` solves a 4×4 the faster way, in about 200 moves. It joins the white edges with a small search that only looks at where their halves are, and keeps the ones that are done. When it pairs the other edges, it tries every short way to bring them together, and takes the one that costs the fewest turns for each pair. At the end it uses the solver of Level 2, but without wide turns, as those would be three layers on a 4×4.

`src/lessons/hugeSolver.js` does the same for a 5×5, in about 430 moves. There it is the outer parts of the last edge that are the wrong way round in half of all solves.

`src/lessons/hugeYauSolver.js` solves a 5×5 the faster way, in about 340 moves. It works like the one for the 4×4, and shares `yauTools.js` with it. Before the last two edges it counts whether the outer parts are swapped an odd number of times, because then only the long algorithm helps.

## The computer solver

3×3 solving uses [Herbert Kociemba's two-phase algorithm](https://kociemba.org/cube.htm):

1. **Phase 1** — bring the cube to a subset of states (oriented edges/corners).
2. **Phase 2** — complete the solve using only moves that preserve that subset.

It is in `src/logic/twoPhase.js`. The app used [rubik-solver](https://www.npmjs.com/package/rubik-solver) before, which needs about five times as long for its tables, and the learner had to wait for them at every visit. The tests still compare the two.

The first solution has at most 22 moves. Then the search goes on for a moment, as fewer moves are easier to follow on a real cube. It ends up with about 20. It counts its steps and not the time, so the same cube always gets the same solution.

For a 2×2, `src/lessons/miniShortest.js` finds the shortest solution, which never needs more than 11 moves. It searches from the scrambled cube and from the solved cube at the same time, until they meet. That takes a few milliseconds.

For a 4×4, `src/lessons/bigShortest.js` finds about 60 turns in about half a second on a computer. First it makes the 4×4 into a 3×3 in about 38 turns, and Kociemba's algorithm does the rest:

1. The centres of two opposite colours come to the left and the right.
2. The other centres come to the right pair of opposite sides. From here on, no edge can end up flipped.
3. The centres are finished and all the edges are paired. The two inner layers only make half turns now, so nothing from before gets lost. There are too many positions to know them all. So after each move, the solver goes on with the 1,000 best ones, until one is at most five moves away from the end. It also knows the short algorithms that people use for the last edges. It only accepts an end that a 3×3 can have, so no two edges stay swapped.

The tables for this (`bigTables.js`) are made when somebody asks for such a solution for the first time. The solutions only turn faces and the two layers on the right, on top and in front, so that nobody has to hold the cube in another way.

For a 5×5, `src/lessons/hugeShortest.js` finds about 85 turns in the same three parts, but an edge has a middle there, and a centre has two kinds of pieces. Tables for each kind alone say little, as nearly every move changes both. So the first five moves only go on with the best 2,000 positions, and from those the solver tries everything. In the third part, the tables look at both kinds of an axis together, and it goes on with the best 3,000 positions. It knows every position that is at most five moves away from the end. The solutions also turn the two layers on the left, below and at the back, as holding the cube in another way does not save them on a 5×5.

That takes one or two seconds on a computer, and several on a phone. The first time takes much longer, because of the tables. So it runs in a worker (`hugeWorker.js`), and the app can still move. It gets ready as soon as somebody chooses this method or enters a real 5×5.

## Scrambles

| Cube size | Scramble                                                | Solution                                                                                           |
| --------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **3×3**   | WCA-style face turns ([Singmaster notation](#notation)) | [Kociemba two-phase algorithm](#the-computer-solver) in `src/logic/twoPhase.js`                    |
| **2×2**   | The same as for the 3×3                                 | [The shortest one](#the-computer-solver)                                                           |
| **4×4**   | Random slice moves                                      | [The way of the lessons](#solutions-like-a-person), or the [computer solver](#the-computer-solver) |
| **5×5**   | Random slice moves                                      | The same as for the 4×4                                                                            |

For 3×3, the solver replays the scramble on an internal cube model, runs Kociemba search, and returns a move sequence (typically 19–21 face turns). Scrambles and solutions are logged to the browser console in Singmaster notation (e.g. `R U R' U'`).

The playground only solves a 3×3. For the other sizes it plays the scramble backwards.

If the solver fails, the app falls back to reversing the scramble.

The [solve timer](timer.md) scrambles in another way, in which every position of the cube is equally likely.

## Links

### Cube & notation

- [Rubik's Cube — Wikipedia](https://en.wikipedia.org/wiki/Rubik%27s_Cube)
- [Singmaster notation (WCA)](https://www.worldcubeassociation.org/regulations/#article-12-notation)
- [Rubik's Cube notation — Ruwix](https://ruwix.com/the-rubiks-cube/notation/)
- [Advanced Rubik's Cube notation — Ruwix](https://ruwix.com/the-rubiks-cube/notation/advanced/)

### Algorithms & solvers

- [Kociemba's two-phase algorithm](https://kociemba.org/cube.htm)
- [rubik-solver (npm)](https://www.npmjs.com/package/rubik-solver) — used in the tests

### Visualisation

- [three.js documentation](https://threejs.org/docs/index.html)
- [KeyframeTrack docs](https://threejs.org/docs/index.html#api/animation/KeyframeTrack)
- [AnimationClipCreator](https://github.com/mrdoob/three.js/blob/master/examples/jsm/animation/AnimationClipCreator.js)
