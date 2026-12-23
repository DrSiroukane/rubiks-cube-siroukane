# Lessons

[← Back to the README](../README.md)

There are three levels:

- **Level 0** — how the cube works, and how moves are written.
- **Level 1** — the beginner (layer by layer) method, in seven stages.
- **Level 2** — a faster method in six stages: the cross, corner and edge pairs (F2L), and the last layer in four short stages with 16 algorithms.

Each stage shows its goal, explains how to recognise each case, plays the moves with a short reason for each part, and then lets you practise. Stickers that do not matter yet are grey, and the app notices when you reach the goal.

Your progress is saved in the browser. A step gets a tick when you have read it or, for an exercise, when you have solved it yourself. The list of lessons says how many exercises are left.

## Files

| File                            | Contents                                                        |
| ------------------------------- | --------------------------------------------------------------- |
| `src/lessons/lessons.js`        | The steps: cubes, moves and practice cases                      |
| `src/lessons/en.js`             | All the words. Translate this file to add a language            |
| `src/lessons/stages.js`         | The stages of both methods, and how to tell if each one is done |
| `src/lessons/algorithms.js`     | The algorithms that the lessons and the solvers use             |
| `src/lessons/progress.js`       | What the browser remembers                                      |
| `src/lessons/beginnerSolver.js` | Solves any cube like Level 1, and says why for each part        |
| `src/lessons/fastSolver.js`     | The same for Level 2                                            |

## Add a step

1. Add the step to its lesson in `src/lessons/lessons.js`. `moves` is a list of parts to watch, `cases` is a list of algorithms to practise, and `mixedStage` starts from a random cube where only the earlier stages are done.
2. Add its words to `src/lessons/en.js`, under the same ids. Write moves between backticks. A step with `moves` needs one note for each part.
3. Run `npm test`. The tests check that every step has words, that its moves reach the goal, and that what the lessons say about the cube is true.

## Add a language

Translate the values in `src/lessons/en.js`. The app only has English for now, so a second language also needs a way to choose it.
