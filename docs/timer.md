# Solve timer

[← Back to the README](../README.md)

The timer is on the **Practise** tab. It is for a real cube, a 2×2, 3×3, 4×4 or 5×5, and for a Pyraminx. Each of them has its own times and averages.

## How to use it

1. Choose your cube and start the timer.
2. Hold your cube with white on top and green in front, and do the turns on the screen. A pyramid has yellow at the bottom and green in front. The picture shows how the cube should look after them.
3. Hold the big area, or the space bar, until the numbers are green. Let go to start.
4. Solve the cube. Touch anywhere, or press any key, to stop.

The screen of a phone stays on while the timer is open, if the browser allows it.

## Inspection

At a competition, you may look at your cube for 15 seconds before you start. Switch on **Inspection** under **More**, and the timer works like that:

1. Touch the big area, or press the space bar. The seconds count down.
2. Look at your cube and plan the beginning. There is one beep after 8 seconds, and two after 12, when a judge would call out the time. The setting for the sound switches them off too.
3. Hold, and let go to start, as always.

If you start after 15 seconds, the solve gets **+2**, and after 17 seconds it is a **DNF**. **Cancel the inspection**, or the Escape key, goes back without a solve.

## Scrambles

| Puzzle   | How it is scrambled                                                         |
| -------- | --------------------------------------------------------------------------- |
| 2×2      | 100 random turns, then the shortest way to the same position: 4 to 11 turns |
| 3×3      | A random position                                                           |
| 4×4      | 40 random turns, of one or two layers                                       |
| 5×5      | 60 random turns, of one or two layers                                       |
| Pyraminx | A random position, always 11 turns away, and then the tips                  |

Like at a competition, a pyramid that would only need 5 turns or fewer without its tips is not used.

For the 3×3, every position of the cube is equally likely, like at a competition. The app picks a random position, solves it with the [computer solver](solving.md#the-computer-solver), and shows the solution backwards. That takes at most 22 turns. If the solver cannot be loaded, it uses 25 random turns instead.

## Results

| Result                   | Meaning                                                                  |
| ------------------------ | ------------------------------------------------------------------------ |
| **Time**                 | Your last solve, and your best one                                       |
| **Average of 5 (Ao5)**   | The last 5 solves without the fastest and the slowest one, and your best |
| **Average of 12 (Ao12)** | The same for 12 solves                                                   |

You can change your last solve:

- **+2** adds two seconds. At a competition you get this when one turn is missing at the end.
- **DNF**, "did not finish", keeps the solve without a time, and counts as the slowest one. An average with two of them is a DNF too.
- **Delete** removes it. **Bring it back** undoes that until your next solve.

The scramble stays when you open another page, so you can look at your times with a scrambled cube in your hands.

## A hint for the start

**Hint**, beside the picture, helps you to plan the beginning. It says one thing at a time, so you can stop as soon as you see the rest yourself:

1. How many turns the white cross needs at least. The app looks at every way to make it, so there is no shorter one.
2. The edge to begin with. The picture shows where it is.
3. The turns.

For the 2×2, it is about a finished white side, with the right colours around it. For the pyramid, it is about the tips and then the lower centres, which the picture shows. For the 4×4 and the 5×5, it only says where to begin, as the first stage takes many more turns.

**Show me the whole solution** opens the 3D cube with this scramble, like for the times below. The scramble is still there when you come back.

## Another scramble, another timer, and a friend

**More**, at the top of the timer, has what is not needed for every solve:

- **Use another scramble**: type or paste the moves, such as those of a friend. The picture shows at once how the cube will look. Spaces may be missing, and `r` is the same as `Rw`. A 2×2 and a 3×3 only have turns of one layer here. For the pyramid, a small letter is a tip.
- **Type in a time**: from another timer or a watch. It can belong to the scramble on the screen, which then gives way to the next one.
- **Bring your solves from another timer**: from the backup file of [Twisty Timer](https://github.com/aricneto/TwistyTimer), an app for Android. In that app, choose **Export/Import**, **Export** and **For backup** in the menu. Each solve comes with its scramble, its date and its penalty, and takes its place among the others. The same file can be read again later, and only adds what is new. The solves of the Pyraminx come along too. Other puzzles, and other categories such as one-handed, are left out. The file stays on the device.
- **Challenge a friend**: a link with the scramble and the time of your last solve. The page of each older time has this button too.

The friend opens the link and gets the same scramble, without an account. After the solve, the timer says who was faster, and the friend can send their time back in the same way. Everything is in the link itself, such as `?challenge=3.2345.R2U-F2`: the cube (or `pyraminx`), the time in hundredths of a second, and the moves with `-` for `'`. No server knows about it.

## All your times

Touch the results below the timer, or **All your times** on the card of the **Practise** tab. The times are there day by day, the last ones first, and the fastest one of each day has a green line.

Touch a time to see when it was, with its scramble and picture. There you can correct it like your last solve, also when it is an old one. **Show me how to solve it** opens the 3D cube with this scramble, and solves it step by step. It uses the method that you chose for this cube on the **Solve** tab, and you can choose another one there.

### Your progress

From five solves on, there is a chart above the list: a pale dot for each solve, a line for the average of 12 (or of 5, with fewer than 24 solves), and a green dot for each personal best (PB). Touch it, or move the mouse over it, to see a single solve. Very slow solves are at the top edge, so that one of them does not squeeze the rest. What was not solved has no dot.

The sentence above the chart compares the last 30 days with the 30 days before. If one of them has fewer than five solves, it compares the last ten solves with the first ten.

### A new session

**Start a new session** is below the results on the same page. Then the results start again from zero, such as after a new cube or a long break. Nothing is lost: **This session** and **All times** at the top choose what the page shows. A new personal best is still one of all your times.

The browser remembers the last 5000 solves of each cube. **Clear progress** on the **Me** tab removes them.

## What to learn next

After five solves with a cube, the card on the **Practise** tab says what would save the most time, and opens the lesson. For the 3×3:

| Average of the last 5 | What it suggests                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------ |
| 2 minutes or more     | The first lesson that is not done, from Level 1                                            |
| 45 seconds or more    | The same from Level 2, as fewer moves count the most now                                   |
| Less                  | The algorithms of Level 3 and Level 4, then the rest of Level 2, and the extra levels last |

For the 2×2, it starts with the beginner lessons from 30 seconds, and with the faster method below that. For the 4×4 it does the same from 3 minutes, and for the 5×5 from 6 minutes. For the pyramid, it opens the lessons from 30 seconds. Below that it only gives advice, as there is no next level yet.

The limits are in `src/timer/advice.js`.

## Files

| File                             | Contents                                                    |
| -------------------------------- | ----------------------------------------------------------- |
| `src/timer/solveTimer.js`        | Holding, starting and stopping                              |
| `src/timer/timerScramble.js`     | The moves to scramble each cube, and the colours after them |
| `src/timer/timerStats.js`        | Best times and averages                                     |
| `src/timer/timerSolves.js`       | What the browser remembers                                  |
| `src/timer/TimerScreen.jsx`      | The screen                                                  |
| `src/timer/currentMix.js`        | The scramble that waits while another page is open          |
| `src/timer/inspection.js`        | The time before the start, and its penalties                |
| `src/timer/startHint.js`         | The best way to begin with a scramble                       |
| `src/timer/HintSheet.jsx`        | Shows it, one thing at a time                               |
| `src/timer/MoreSheet.jsx`        | Another scramble, a typed time, and the challenge           |
| `src/timer/BringForm.jsx`        | The solves from the file of another timer                   |
| `src/timer/twistyTimer.js`       | Reads that file                                             |
| `src/timer/readTurns.js`         | Reads the turns and the times that somebody types           |
| `src/timer/challenge.js`         | The link to a friend, and what came with one                |
| `src/timer/TimesScreen.jsx`      | All the times, day by day                                   |
| `src/timer/timerDays.js`         | Which solves belong to which day                            |
| `src/timer/timerProgress.js`     | What the chart shows, and who was faster when               |
| `src/timer/ProgressChart.jsx`    | The sentence and the chart                                  |
| `src/timer/SolveSheet.jsx`       | One solve, to look at it and to correct it                  |
| `src/timer/advice.js`            | What to learn next                                          |
| `src/timer/CubeNet.jsx`          | The picture of the scrambled cube                           |
| `src/timer/PyramidNet.jsx`       | The same for the pyramid                                    |
| `src/pyramid/pyramidScramble.js` | The moves to scramble a pyramid                             |
| `src/timer/TimerCard.jsx`        | The card on the Practise tab                                |
