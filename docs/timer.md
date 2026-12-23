# Solve timer

[← Back to the README](../README.md)

The timer is on the **Practise** tab. It is for a real 3×3 cube.

## How to use it

1. Hold your cube with white on top and green in front, and do the turns on the screen. The picture shows how the cube should look after them.
2. Hold the big area, or the space bar, until the numbers are green. Let go to start.
3. Solve the cube. Touch anywhere, or press any key, to stop.

The screen of a phone stays on while the timer is open, if the browser allows it.

## Mixes

Every position of the cube is equally likely, like at a competition. The app picks a random position, solves it with the [computer solver](solving.md#the-computer-solver), and shows the solution backwards. That takes at most 22 turns. If the solver cannot be loaded, it uses 25 random turns instead.

## Results

| Result            | Meaning                                                                  |
| ----------------- | ------------------------------------------------------------------------ |
| **Time**          | Your last solve, and your best one                                       |
| **Average of 5**  | The last 5 solves without the fastest and the slowest one, and your best |
| **Average of 12** | The same for 12 solves                                                   |

You can change your last solve:

- **+2 s** adds two seconds. At a competition you get this when one turn is missing at the end.
- **Not solved** keeps the solve without a time. It is shown as **DNF**, "did not finish", and counts as the slowest one. An average with two of them is a DNF too.
- **Delete** removes it.

The browser remembers the last 5000 solves. **Clear progress** on the **Me** tab removes them.

## What to learn next

After five solves, the card on the **Practise** tab says what would save the most time, and opens the lesson:

| Average of the last 5 | What it suggests                                                    |
| --------------------- | ------------------------------------------------------------------- |
| 2 minutes or more     | The first lesson that is not done, from Level 1                     |
| 45 seconds or more    | The same from Level 2, as fewer moves count the most now            |
| Less                  | The algorithms of Level 3 and Level 4, and then the rest of Level 2 |

The limits are in `src/timer/advice.js`.

## Files

| File                         | Contents                       |
| ---------------------------- | ------------------------------ |
| `src/timer/solveTimer.js`    | Holding, starting and stopping |
| `src/timer/timerScramble.js` | The turns to mix the cube      |
| `src/timer/timerStats.js`    | Best times and averages        |
| `src/timer/timerSolves.js`   | What the browser remembers     |
| `src/timer/TimerScreen.jsx`  | The screen                     |
| `src/timer/advice.js`        | What to learn next             |
| `src/timer/CubeNet.jsx`      | The picture of the mixed cube  |
| `src/timer/TimerCard.jsx`    | The card on the Practise tab   |
