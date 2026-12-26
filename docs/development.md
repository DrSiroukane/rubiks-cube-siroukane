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
| `src/pyramid/`                          | The [pyramid](lessons.md#how-the-pyramid-works): moves, shape and lessons |
| `src/trainer/`                          | The [algorithm trainer](trainer.md)                                       |
| `src/own/`                              | [My own cube](own-cube.md): its colours, and if they can be right         |
| `src/signs/`                            | The sign of each colour, on the cube and in the drawings                  |
| `src/timer/`                            | The [solve timer](timer.md) for a real cube                               |
| `src/coach/`                            | [Coach mode](coach.md), which shows a lesson to a class                   |
| `src/sheet/`                            | The [cheat sheets](lessons.md#cheat-sheets), with their pictures          |
| `src/home/`                             | The four tabs of the main menu                                            |
| `src/offline/`                          | Keeps the app on the device, see [below](#without-internet)               |
| `src/LessonPanel.jsx`, `MovePlayer.jsx` | What is next to the cube, in a lesson and on the cube screens             |
| `src/Screen.styles.js`                  | The layout of the screens with a cube                                     |
| `src/wide.js`                           | When a screen counts as wide, see [below](#phones-tablets-and-computers)  |
| `src/LessonContents.jsx`                | The lessons and steps beside the cube, on a computer                      |
| `src/home/LevelList.jsx`                | The levels beside their lessons or exercises, on a computer               |
| `src/appearance.js`, `appearance.css`   | Light and dark colours, and the size of the text                          |
| `src/navigation.js`                     | The open tab and screen, kept in the browser history                      |
| `public/cube-bevelled.glb`              | The shape of one piece, made in Blender (`cube-bevelled.blend`)           |

Colours that do not come from MUI are variables in `src/appearance.css`, once for dark and once for light. Use those instead of fixed colours, and look at a new screen in both, and with very large text on a small phone.

Some people see red, orange and green alike. They can turn on a sign for each colour in the settings. So whatever draws stickers needs `Sign` from `src/signs/Sign.jsx`, which only shows it when it is on. The names of the colours in the lessons get theirs from `LessonPanel.styles.js`.

The code of the original project is mostly in `src/three-app.js` and `src/logic/`. Changes there are kept small.

## Phones, tablets and computers

The styles are made for a phone first. `src/wide.js` has the sizes from which on something else comes on top, so that a change for a computer cannot reach a phone:

| Name      | When                                                | What it is for                                                                      |
| --------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `WIDE`    | A tablet or a computer                              | The tabs are at the side, cards are beside each other, and the words are larger     |
| `DESKTOP` | At least 1200 pixels wide                           | The tabs have more room, and a lesson has its contents beside the cube              |
| `LARGE`   | 1600 pixels or more                                 | The pages use more of the width, and all four cubes of the Learn tab are in one row |
| `BESIDE`  | On its side: the cube, the timer and one's own cube | Two parts beside each other: what to look at, and what to do                        |
| `UPRIGHT` | A tablet that is held upright                       | One part above the other, with a bigger cube than on a phone                        |

A phone that is held sideways is wide but low. It has `LOW` in `src/Screen.styles.js`, and none of these.

On the main tabs, `StyledCards` puts cards beside each other. On a phone it is `display: contents`, as if it was not there. Use a hook such as `useIsDesktop` only for what must not be in the page at all otherwise.

## A quick first visit

Somebody who only wants to have a look does not wait for the whole app:

- The first file has the home screen only. `src/screens.js` lists the other screens, such as the cube with three.js. They come right after the home screen is there, so opening one is usually instant. `src/laterScreen.jsx` shows a sign while one is on its way, and a button to try again without internet.
- The computer solvers run beside the app, in a worker (`src/logic/askWorker.js`). The one of the 3x3 has to make its tables first, and a lesson could not move in that time.
- The app needs four small things for its matrices, which are in `src/logic/matrices.js`. mathjs is only used to test them.
- The words of the language are asked for before the app itself is there, by the script that `scripts/pagesPlugin.js` puts in the page.

## Search engines and shared links

`scripts/pagesPlugin.js` makes a page for each language: `/` speaks the language of the browser, `/fr/` French and `/ar/` Arabic. They are all the same app, and what the user chose always wins. Each page has its own title and description, from `src/lessons/pageWords.js`, and its own picture for links that somebody shares, `public/share-en.png` and so on. To add a language, add it there as well, with a picture of 1200x630.

## Without internet

Until the code of the app is there, `index.html` shows a small cube that glows, as the first visit can take some seconds on a slow connection.

After the first visit, the app also opens without internet. `npm run build` writes `dist/sw.js` for that: `scripts/offlinePlugin.js` puts the list of files in front of `src/offline/serviceWorker.js`, a service worker. The browser runs it in the background, and it keeps the files on the device.

- With internet, the page always comes from the site, so a new version shows at the next visit. The page on the device is only for when there is no internet, or no answer within three seconds.
- An installed app can stay open for days, and has no button of the browser to load the page again. So the main pages have one at the top. When the app comes back to the front, `src/offline/newVersion.js` compares the name of its script with the one on the site, and then a message offers the new version.
- A new file in `public/` or `src/` is added to the list by itself. `NOT_NEEDED` in the plugin has the ones to leave out.
- `npm run dev` does not use it. To try it, use `npm run build` and `npm run preview`, open the app, stop the preview and reload.
- Never just delete it: the devices of learners would keep the old one. To switch it off, publish a `sw.js` that deletes its caches and calls `self.registration.unregister()`.

## Installing

`public/manifest.webmanifest` lets browsers install the site, with its own icon and window. It is still the same website. `src/home/install.js` knows if the browser can do it: Chrome and Edge can show their question after a tap on our button, and on an iPhone or iPad the card explains how to do it by hand. `scripts/generate-favicons.py` makes the icons.

An installed app on an iPhone or iPad does not share its data with Safari, so the card also says how to take the progress along.

## Deployment

Every push to `main` runs the checks in `.github/workflows/ci-cd.yml`. If they pass, the app is built and published to the [live demo](https://drsiroukane.github.io/rubiks-cube-siroukane/) with GitHub Pages.
