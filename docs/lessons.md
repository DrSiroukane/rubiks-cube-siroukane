# Lessons

[← Back to the README](../README.md)

There are four levels:

- **Level 0** — how the cube works, and how moves are written.
- **Level 1** — the beginner (layer by layer) method, in seven stages.
- **Level 2** — a faster method in six stages: the cross, corner and edge pairs (F2L), and the last layer in four short stages with 16 algorithms. It ends with two lessons for a smoother solve: pairs at all four places, and looking ahead.
- **Level 3** — finish the last corners and edges in one go (PLL). The algorithms come in five packs that belong together, and use as few new parts as possible. For a case that the learner does not know yet, the two steps of Level 2 always work.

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
| `src/lessons/fastSolver.js`     | The same for Level 2 and Level 3                                |
| `src/lessons/shortCross.js`     | The white cross in the fewest moves                             |
| `src/PauseMeter.jsx`            | Counts the moves and measures the longest pause                 |

## Add a step

1. Add the step to its lesson in `src/lessons/lessons.js`. `moves` is a list of parts to watch, `cases` is a list of algorithms to practise, and `mixedStage` starts from a random cube where only the earlier stages are done. `showPauses` tells the user how long they stopped between two moves.
2. Add its words to `src/lessons/en.js`, under the same ids. Write moves between backticks. A step with `moves` needs one note for each part.
3. Run `npm test`. The tests check that every step has words, that its moves reach the goal, and that what the lessons say about the cube is true.

## Add a pack

1. Choose algorithms that have something in common, so that there is little to remember. [SpeedCubeDB](https://speedcubedb.com/a/3x3) is a good place to compare them.
2. Add them to `LAST_PIECES` in `src/lessons/algorithms.js`. The solver, the trainer and the random cubes then use them too.
3. Add the pack to `PACKS` and `LESSONS` in `src/lessons/lessons.js`, its words to `src/lessons/en.js`, and the names of the cases to `trainer.cases`. The help in a pack only uses the algorithms up to that pack.
4. Write your own words, and add a test for what they say about the cube.

## Add a language

Translate the values in `src/lessons/en.js`. The app only has English for now, so a second language also needs a way to choose it.
