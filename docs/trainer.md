# Algorithm trainer

[← Back to the README](../README.md)

The trainer is on the **Practise** tab. It shows a random case of the last layer, and you solve it on the cube by swiping or with the buttons.

## Which cases

There are 16 cases, the ones that [Level 2](lessons.md) teaches. Choose the ones to train under **Choose the cases**. Until you choose, it trains the cases that you have seen in the lessons, or the yellow cross if you have not seen any.

Each case has a level from 0 to 4:

| What happens                                           | Level     |
| ------------------------------------------------------ | --------- |
| You solve it without help and without many extra turns | Goes up   |
| You solve it, but with more than 4 extra turns         | Stays     |
| You ask for help with **Show me**                      | Back to 0 |

A case at level 0 comes up 8 times as often as one at level 4. The same case never comes twice in a row, unless it is the only one.

## Time

The clock starts when the case appears, so it includes the time to recognise it. It ends with your last turn, not with its animation, and it stops while the app is in the background. Your best time only counts solves that make the level go up.

## Files

| File                            | Contents                                          |
| ------------------------------- | ------------------------------------------------- |
| `src/trainer/trainerCases.js`   | The cases, and how the next one is picked         |
| `src/trainer/trainerResults.js` | What the browser remembers                        |
| `src/trainer/TrainerPanel.jsx`  | The exercise next to the cube                     |
| `src/trainer/TrainerCard.jsx`   | The card on the Practise tab, to choose the cases |
