# Step player

[← Back to the README](../README.md)

On the 3×3×3 screen, **Scramble** mixes the cube and finds a solution, then waits for you to go through it at your own pace. There are three methods:

- **Beginner** — the seven stages of Level 1 of the [lessons](lessons.md), with the reason for each part and buttons to jump to a stage. It takes about 170 moves.
- **Faster** — the same with the six stages of Level 2, in about 80 moves.
- **Computer** — [Kociemba's algorithm](solving.md#the-computer-solver), in about 20 moves.

You can also turn the cube yourself. If you make the next move of the solution, it moves on. If you make another move, **Solve** finds a new solution from there.

## Swipe

Swipe on the cube to turn the layer under your finger, in the direction of the swipe. One swipe is a quarter turn. Drag beside the cube to look at it from another side, and pinch beside it to zoom.

The lock at the top is for the middle layers. While it is closed, a swipe does not turn them, so that it cannot happen by accident. The keyboard and the **M** button still do. The browser remembers your choice. In the lessons and the trainer, the middle layers are locked by themselves wherever they are not needed, which is everywhere before the last edges of Level 2.

In a lesson you can swipe when it is your turn. While you watch the moves, dragging only looks around.

## Controls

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

On the playground, which has no step player, other keys apply: see [URL options](url-options.md#keyboard-shortcuts).
