# Algorithm trainer

[← Back to the README](../README.md)

The trainer is on the **Practise** tab. Choose a cube from 2x2 to 5x5. It shows a random case, and you solve it on the cube by swiping or with the buttons.

## Which cases

| Cube | Cases | What they are                                                                          |
| ---- | ----- | -------------------------------------------------------------------------------------- |
| 3x3  | 141   | The last layer, as [Level 2 to Level 4 and the extra levels](lessons.md) teach it      |
| 2x2  | 12    | Both stages of the faster method after the first face                                  |
| 4x4  | 5     | The last two edges, a flipped edge and two swapped edges                               |
| 5x5  | 11    | The last centre pieces, the last edges, and the end of the cube without a middle layer |

The big cubes only have what is special about them. Their last layer is the same as on the 3x3, so train that there.

Choose the ones to train under **Choose the cases**, one by one or a whole pack at once. Until you choose, it trains the cases that you have seen in the lessons, or the first pack if you have not seen any. Each cube has its own choice.

Each case has a level from 0 to 4:

| What happens                                           | Level     |
| ------------------------------------------------------ | --------- |
| You solve it without help and without many extra turns | Goes up   |
| You solve it, but with more than 4 extra turns         | Stays     |
| You ask for help with **Show me**                      | Back to 0 |

A case at level 0 comes up 8 times as often as one at level 4. The same case never comes twice in a row, unless it is the only one.

## Time

The clock starts when the case appears, so it includes the time to recognise it. It ends with your last turn, not with its animation, and it stops while the app is in the background. Your best time only counts solves that make the level go up.

## Daily review

The **Learn** tab shows a card when there are cases to repeat. A case takes part when its lesson is practised, or when you have solved it in the trainer.

The seven algorithms of the beginner method take part too, from Level 1 on. They come as an exercise from memory, with the words of their lesson and without a clock. Solving one from memory in its lesson counts as the first review, so it comes back the next day. When Level 2 teaches something faster for the same stage, the old one stops coming back.

Each time you solve a case without help, it takes longer to come back: 1 day, then 3, 7, 14, 30 and 60 days. If you ask for help, it comes again on the same day and starts again at 1 day. Practising more on the same day does not change this. At most 5 cases are new on a day.

One review can have cases of several cubes. It stays with one cube as long as there is another case of it, then the cube on the screen changes.

Clearing your progress on the **Me** tab also clears the reviews.

## Pairs of letters

The pairs of 3-style, for solving blindfolded, have cards of their own: one for the 378 pairs of corners, and one for the 440 pairs of edges. Each is there as soon as the learner opens the first lesson about it. The pairs are chosen by their first letters, which are 18 or 20 pairs each. At most five of them are being learned at a time, the easy ones first: another one comes when a pair has reached level 2. They take part in the daily review like all the other cases, once they were solved in their trainer without help.

## Files

| File                            | Contents                                          |
| ------------------------------- | ------------------------------------------------- |
| `src/trainer/trainerCases.js`   | The cases, and how the next one is picked         |
| `src/trainer/basicCases.js`     | The beginner algorithms, only for the review      |
| `src/trainer/bigIcon.js`        | The pictures of the cases of the big cubes        |
| `src/trainer/trainerResults.js` | What the browser remembers                        |
| `src/trainer/TrainerPanel.jsx`  | The exercise next to the cube                     |
| `src/trainer/reviews.js`        | When each case comes back                         |
| `src/trainer/ReviewCard.jsx`    | The card on the Learn tab                         |
| `src/trainer/TrainerCard.jsx`   | The card on the Practise tab, to choose the cases |
| `src/trainer/PairCard.jsx`      | The cards for the pairs of letters                |
