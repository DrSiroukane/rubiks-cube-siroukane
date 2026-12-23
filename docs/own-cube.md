# My own cube

[← Back to the README](../README.md)

On the **Solve** tab, **My own cube** takes the colours of a real cube and then shows how to solve it. It works for a 3×3 and a 2×2 with the usual colours: yellow opposite white, green opposite blue, orange opposite red.

## Typing in the colours

The app asks for one side after the other: first around the cube, then the top and the bottom. For each side it says how to hold the cube. A tap on a colour fills the marked sticker and goes on to the next one. A tap on a sticker marks it, so that a mistake can be corrected. The number on each colour is how many of its stickers are left.

The small picture above shows all sides folded open. A tap on one of them goes there. The browser remembers the colours of both sizes.

A 3×3 is held with its centres in fixed places. A 2×2 has no centres, so any side can be the front.

## When something does not fit

Before solving, `findProblem` checks the colours, in this order:

1. Every sticker has a colour.
2. No colour is there too often.
3. Every piece exists. White and yellow, for example, are never on the same piece.
4. No piece is there twice.
5. Turns can reach this cube: no corner is twisted, no edge is flipped, and no two pieces have changed places.

The app marks the stickers and says what to compare. The last check only fails for a mistake in the colours, or for a cube that somebody has twisted or put together wrongly. So the text says how to put that right too.

## The solution

The [computer solver](solving.md#the-computer-solver) finds a solution first. Its moves backwards mix a solved cube in the same way, and the [step player](step-player.md) starts from there. So every method of the app works on this cube, and the beginner method with its reasons comes first.

For a 2×2, the corner at the back, on the left and at the bottom tells which colours the missing centres would have. The solver also needs edges, so it gets solved ones, with two of them swapped if the corners need that.

## Files

| File                        | What it does                                                |
| --------------------------- | ----------------------------------------------------------- |
| `src/own/facelets.js`       | The stickers, the checks, and the 2×2 as a 3×3              |
| `src/own/ownCube.js`        | What the browser remembers, and the moves that mix the cube |
| `src/own/OwnCubeScreen.jsx` | The screen                                                  |
