# Development

[← Back to the README](../README.md)

You need the Node.js version in `.nvmrc`.

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm ci`          | Install the dependencies                   |
| `npm run dev`     | Start the app and reload it on each change |
| `npm test`        | Run all the tests                          |
| `npm run lint`    | Check the code and its formatting          |
| `npm run build`   | Build the app into `dist`                  |
| `npm run preview` | Look at the built app                      |

## Structure

| Path                                    | Contents                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------- |
| `src/three-app.js`                      | The 3D cube: drawing, animation and turning                               |
| `src/logic/`                            | The cube as data: pieces, moves, notation, solver and player              |
| `src/swipe.js`                          | Turns a swipe over the cube into a move                                   |
| `src/lessons/`                          | [Lessons](lessons.md), their words and the solvers with reasons           |
| `src/trainer/`                          | The [algorithm trainer](trainer.md)                                       |
| `src/timer/`                            | The [solve timer](timer.md) for a real cube                               |
| `src/home/`                             | The four tabs of the main menu                                            |
| `src/LessonPanel.jsx`, `MovePlayer.jsx` | What is next to the cube, in a lesson and on the 2×2, 3×3 and 4×4 screens |
| `src/Screen.styles.js`                  | The layout for phones, tablets and computers                              |
| `src/navigation.js`                     | The open tab and screen, kept in the browser history                      |
| `public/cube-bevelled.glb`              | The shape of one piece, made in Blender (`cube-bevelled.blend`)           |

The code of the original project is mostly in `src/three-app.js` and `src/logic/`. Changes there are kept small.

## Deployment

Every push to `main` runs the checks in `.github/workflows/ci-cd.yml`. If they pass, the app is built and published to the [live demo](https://drsiroukane.github.io/rubiks-cube-siroukane/) with GitHub Pages.
