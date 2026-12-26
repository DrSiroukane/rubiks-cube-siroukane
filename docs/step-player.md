# Step player

[← Back to the README](../README.md)

On every cube screen but the playground, **Scramble** scrambles the cube and finds a solution, then waits for you to go through it at your own pace. The 3×3 has four methods:

- **Beginner** — the seven stages of Level 1 of the [lessons](lessons.md), with the reason for each part and buttons to jump to a stage. It takes about 170 moves.
- **Faster** — the same with the six stages of Level 2, in about 75 moves.
- **Expert** — the four stages of Level 4: cross, pairs, the yellow top and the last pieces (CFOP), in about 60 moves.
- **Computer** — [Kociemba's algorithm](solving.md#the-computer-solver), in about 20 moves.

The 2×2 has three of them: **Beginner** in about 85 moves, **Faster** in about 25, and **Computer**, which finds the shortest way and never needs more than 11. The 4×4 has **Beginner** in about 340, **Faster** in about 200 and **Computer** in about 60. The 5×5 has **Beginner** in about 430, **Faster** in about 340 and **Computer** in about 85. The browser remembers the method for each size of cube (`src/solveMethods.js`).

You can also turn the cube yourself. If you make the next move of the solution, it moves on. If you swipe another way, **Solve** finds a new solution from there.

## Swipe

Swipe on the cube to turn the layer under your finger, in the direction of the swipe. One swipe is a quarter turn. Drag beside the cube to look at it from another side, and pinch beside it to zoom.

On the 3×3, the button beside the cube, in the corner near its front, chooses what a swipe turns, at any moment:

| Button      | A swipe turns                                              |
| ----------- | ---------------------------------------------------------- |
| Closed lock | The faces only, so that the middle cannot turn by accident |
| Open lock   | Any layer, also the middle                                 |
| **Rw**      | Two layers together: a swipe that would do `R` does `Rw`   |

With **Rw**, the turn buttons and the keyboard turn two layers too. The keyboard and the **M** button always turn the middle. The browser remembers your choice.

The exercises and the trainer have the same button as soon as it is your turn. There the middle starts locked wherever it is not needed, which is everywhere before the last edges of Level 2. Another choice lasts until the next lesson. The first lesson about the cube has no such button.

The 4×4 and the 5×5 have only the last two, as nobody can solve them with the faces alone. With the open lock, a swipe on the layer next to a face takes that face along: it does `r`, and not the inner layer alone. The middle layer of a 5×5 turns alone. The rules are in `src/turnModes.js`.

In a lesson you can swipe when it is your turn. While you watch the moves, dragging only looks around.

### `r` or `Rw`

A turn of two layers has two names. The app writes `r`, and in the settings you can choose `Rw` instead, which is harder to mix up with `R`. That changes the moves, the keys and the texts of the lessons. The scrambles of the timer always have `Rw`, like in competitions. The app itself works with `r`, and `writeMoves` in `src/wideLetters.js` changes only what you read.

## Keys that turn the cube

The keys **U**, **U'**, **D**… open and close like the keyboard of a phone, with the button beside **Next move**:

- On a cube that gets solved they start closed, and close again for each new solution. Next to its moves they are easily taken for those moves. If you open them, the key of the next move stands out, and pressing it goes on with the solution. For a half turn, press it twice. The other keys only say which move is next, as one wrong key would be the end of the solution. To go another way, swipe on the cube.
- In the exercises and in the trainer they start open, as it is your turn. If you close them, the browser remembers that, and you have more room for the text.

The two must not look alike. The moves of a solution are a flat line to read, and the keys are raised and lie in a tray of their own, below the play buttons.

`src/turnKeys.js` knows when they are open, and `src/TurnButtons.jsx` draws them. You can always swipe instead.

## Controls

The cube is held with white below and yellow on top.

| Control                          | Keyboard                                        | Action                                                                                   |
| -------------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Previous move**                | `←`                                             | Undo the last move                                                                       |
| **Next move**                    | `→`                                             | Make the next move                                                                       |
| **Play / Pause**                 | `Space`                                         | Play the rest of the solution, or stop                                                   |
| **Restart**                      |                                                 | Go back to the scrambled cube                                                            |
| A move in the list               |                                                 | Jump to just before that move                                                            |
| **Slow** → **Normal** → **Fast** |                                                 | How fast the app turns: 1200, 400 or 150 ms per quarter turn                             |
| **U**, **U'**, **D**… **z'**     | `u` `d` `l` `r` `f` `b` `m` `e` `s` `x` `y` `z` | Turn a face, a middle layer or the whole cube. Hold `Shift` to turn it counter-clockwise |

The app starts slowly, so that you can follow the pieces, and the browser remembers another speed. Your own turns never take longer than 400 ms.

Each turn ends with a soft click, like a real cube. `src/turnSound.js` makes it, so there is no sound file. It is silent when the whole cube is turned, while a lesson repeats a few moves by itself, and if it is switched off in the settings.

## Pieces that light up, and arrows

While the app makes the moves, the pieces that the current part is about get a bright rim. The centres and all the other pieces that matter keep a softer colour from the beginning to the end, as they show where the pieces belong. Everything else gets grey in the lessons and in the trainer. On a whole cube that gets solved it gets dim colours instead, as a real cube has nothing grey to compare with. Arrows on the cube show which layers turn next and in which direction, and an arrow with two heads is a half turn. They turn along with the layers. While playing, each move waits a little, so that you can see its arrow first.

The light bulb at the top opens a menu to choose what you see of this: pieces and arrows, only the pieces, only the arrows, or nothing. The browser remembers it (`src/watching.js`). It works in the lessons, in the trainer after **Show me**, and for every solution. The one of the computer has only arrows, as it is not about certain pieces. So with “only the pieces” it shows nothing. In an exercise, the second tap on the light bulb still shows an arrow.

**Always dim colours** in the settings uses the dim colours also in the lessons and in the trainer. Only Level 0 keeps its grey, as its texts are about it.

In an exercise, the light bulb is a hint: it lights up the pieces to solve next, but does not say how. A second tap shows the arrow of the next move, until you turn. If you went another way, the arrow leads back or shows a shorter way from there. A third tap turns the hint off. When the pieces are in place, it goes on to the next ones. In the middle of an algorithm, or after a wrong turn, it stays with the same stage and leads back. The last corners can be twisted at any place on top, and it follows the way that you do it. The exercises of Level 1 start with the light on, so that beginners get used to what they have to look at. When they have solved an exercise once, its next cubes start without the light. In all other levels each new cube starts without it. An exercise that you solve with a hint counts. There is no hint while the clock of the trainer is running.

### A clock on the face

The lesson “Read the moves” draws a clock on the face that turns. The numbers stay where they are, and the hand turns along with the face: 12 goes to 3 for `R`, to 9 for `R'` and to 6 for `R2`. That is the same for every face, if you look straight at it. On the sides 12 is at the top, on `U` it is at the back and on `D` at the front. Some questions ask where 12 goes, first with the numbers and then without them.

A step has the clock if it says `hasClock`. `src/lessons/clock.js` knows where the numbers are, and `src/turnClock.js` draws them.

### Algorithms in parts

While you watch, the moves are written the way cubers do it: `F (R U R' U') F'`. The parts in brackets are the ones to remember, and those that come back in many algorithms always have the same colour. Moves that are repeated are only shown once, with a number that counts along: ×5, 1 / 5, 2 / 5. The algorithms of the beginner lessons also have a name, such as the sandwich or the Sune. If a step uses several, only the current one shows its moves. The texts get the same brackets.

In the exercises of the lessons, your own moves are counted in the same way: `R U R' U'` becomes “The right hand ×1”, and then ×2. While you are in the middle of one more time, its bracket stays open. A tap on the name goes back to before the last time. Only names that an earlier step has shown are used.

`src/lessons/algorithmParts.js` finds the parts. A longer algorithm is split like the `moves` of the lesson that teaches it.

### The side that you see

The front and the top can always be seen, and also the right side or the left one. The camera goes to the side where most happens: to the left for `L' U L`, and to the right for `R U R'`. For a piece at the back it goes a bit further around. It only does so between two parts, never in the middle of an algorithm, and it is only the camera that moves, so every layer keeps its letter. When you make the moves yourself, it follows your turns, but not while the clock of the trainer is running. If you turn the cube to look from another side, that view stays until the next cube. Only a hint about pieces that you cannot see from there turns it again.

On the last layer, what to do often depends on the back. So in those lessons the cube slowly shows all its sides once before the moves are played, with a short stop at each, and **Play** waits for it. In some steps it does that again before a later part. **Next move** does not wait. The exercises that start on the last layer begin with the same look, and your first turn ends it.

In the other corner, a flat picture shows the top layer from above, like cubers draw it. If the step is about the yellow face, it has a yellow bar for each yellow sticker on the sides. If pieces have to change places, arrows show where they go. It follows the cube, and stays as it was in the middle of an algorithm. The exercises and the algorithm trainer have it too, but not the questions, as it would answer them. `src/lessons/caseFigure.js` finds what is on it, and `src/CaseFigure.jsx` draws it.

For beginners, a small label says which side is the front. It is in Level 0, in both first solves with the beginner method, and for a real cube. `src/frontLabel.js` puts it at the edge of the front face, wherever the camera is.

The button in the corner beside the cube shows the other side at any time, and you can still drag beside the cube.

`src/lessons/viewSide.js` picks the side. The solvers help too: the first cross and the pairs of `src/lessons/beginnerSolver.js` and `src/lessons/fastSolver.js` never end where nobody can see them, and `src/lessons/shortCross.js` picks the shortest way that is the easiest to see.

`src/lessons/focus.js` finds the pieces by comparing the cube before and after each part. `src/pieceFocus.js` connects it to the screens. `src/turnArrows.js` draws the arrows, and `src/lessons/nextMove.js` finds the next move of a hint.

On a computer, these keys are also beside the cube (`src/KeysHelp.jsx`).

On the playground, which has no step player, other keys apply: see [URL options](url-options.md#keyboard-shortcuts).
