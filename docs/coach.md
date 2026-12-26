# Coach mode

[← Back to the README](../README.md)

Coach mode shows any lesson to a whole room, like slides, but with a cube that really turns. Open a lesson on a computer or a tablet, and press the button with the screen and the arrow at the top (**Show this lesson to a class**). It starts at the step that is open. On a phone there is no such button, as the screen is too small to show to others.

There is only what the class needs: a big cube, the title, one sentence at a time, and the moves. The words are big enough for the last row, and the longest ones get a bit smaller to fit.

## Keys

| Key                                                 | What it does                                                       |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| `→`, `Page down`, `Enter`, or next on a remote      | The next sentence, then one move at a time, and then the next step |
| `←`, `Page up`, or back on a remote                 | The same way back                                                  |
| `Space`                                             | Plays all the moves of the step, or pauses                         |
| `↓` and `↑`                                         | Straight to the next or the previous step                          |
| `F5`, which some remotes send to start              | Fills the screen, or goes back to the window                       |
| Letters such as `R`, with `Shift` for the other way | Turn the cube, see the [step player](step-player.md)               |

**Questions**: the first press asks, and the class answers. Tap the piece that they say, or press again to light up the answer. One more press asks the next question.

**Exercises**: turn the cube with the mouse, a finger or the letters, or let somebody from the class do it. The light bulb shows which pieces come next, **Show me** solves it from there, and **Try another** mixes a new one. Going on leads to the next step.

Nothing is saved: no ticks, no days of practice, and the lesson of the coach stays where it was.

## For developers

- `src/coach/coachSteps.js` decides where the next press leads to, and `useCoachKeys.js` has the keys.
- `CoachPanel.jsx` takes the place of `LessonPanel.jsx` beside the same cube. Both use `src/useCaseOnCube.js` to show a case, and `src/LessonNavigation.jsx` to choose the lesson and the step.
- The words are those of the lessons, so a new lesson can be presented at once.
