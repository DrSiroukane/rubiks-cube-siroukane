# Algorithm trainer

[← Back to the README](../README.md)

The trainer is on the **Practise** tab. Choose the 3x3 or the 2x2. It shows a random case of the last layer, and you solve it on the cube by swiping or with the buttons.

## Which cases

There are 115 cases of the 3x3, the ones that [Level 2 to Level 4 and the extra level](lessons.md) teach, and the 12 cases of the faster method of the 2x2. Choose the ones to train under **Choose the cases**, one by one or a whole pack at once. Until you choose, it trains the cases that you have seen in the lessons, or the first pack if you have not seen any. Each cube has its own choice.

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

Each time you solve a case without help, it takes longer to come back: 1 day, then 3, 7, 14, 30 and 60 days. If you ask for help, it comes again on the same day and starts again at 1 day. Practising more on the same day does not change this. At most 5 cases are new on a day.

One review can have cases of both cubes. It stays with one cube as long as there is another case of it, then the cube on the screen changes.

Clearing your progress on the **Me** tab also clears the reviews.

## Files

| File                            | Contents                                          |
| ------------------------------- | ------------------------------------------------- |
| `src/trainer/trainerCases.js`   | The cases, and how the next one is picked         |
| `src/trainer/trainerResults.js` | What the browser remembers                        |
| `src/trainer/TrainerPanel.jsx`  | The exercise next to the cube                     |
| `src/trainer/reviews.js`        | When each case comes back                         |
| `src/trainer/ReviewCard.jsx`    | The card on the Learn tab                         |
| `src/trainer/TrainerCard.jsx`   | The card on the Practise tab, to choose the cases |
