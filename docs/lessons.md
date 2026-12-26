# Lessons

[← Back to the README](../README.md)

On the **Learn** tab, each puzzle shows only the lesson to go on with. **Show all lessons** opens its levels, where the lessons are on a winding path. The exercises on the **Practise** tab and the levels on the **Me** tab are short in the same way (`src/home/ShowAllButton.jsx`). A green button is done, a ring shows how much of a lesson is done, and the star is where to go on: with the last lesson, or with the next one if that is done. A small tag has the name that cubers use, such as F2L or 2-look OLL, for who wants to search for more. Nothing is locked, as some people already know the first lessons. `src/home/LessonPath.jsx` draws it, and `findNextLesson` in `src/lessons/lessons.js` finds the star.

The 3×3 has five levels, and two extra ones:

- **Level 0** — how the cube works, and how moves are written. It needs no knowledge at all: it explains what a piece, a sticker, a centre, an edge, a corner and a layer are, and ends with exercises of one and two moves.
- **Level 1** — the beginner (layer by layer) method, in seven stages.
- **Level 2** — a faster method in six stages: the cross, corner and edge pairs (F2L), and the last layer in four short stages with 16 algorithms. It ends with two lessons for a smoother solve: pairs at all four places, and looking ahead.
- **Level 3** — finish the last corners and edges in one go (PLL). The algorithms come in five packs that belong together, and use as few new parts as possible. For a case that the learner does not know yet, the two steps of Level 2 always work.
- **Level 4** — turn the whole top yellow in one go (OLL). All 57 cases, in eleven packs that are made from the same parts: the four moves, a Sune with two layers, two yellow crosses, and so on. It ends with a full solve.
- **Extra** — when the yellow cross is already there, turn the top yellow and solve its corners in one go (COLL). All 40 cases, of which seven are known from Level 2. The others come in seven packs, one for each shape. Most of them are made from the Sune, the headlights and the corner moves of Level 1. Nobody needs this level, so it does not count for the progress of the 3×3.
- **Extra** — when the last pair is joined on top and the yellow cross is already there, put the pair in and turn the whole top yellow at once (Winter Variation). All 27 cases, of which one is the usual `R U' R'`. The others come in four packs: only inserts, an insert and a Sune, and two where another side helps. This level does not count either.

The 2×2 has two:

- **Your first solve** — the white layer, then the yellow corners, with the moves of Level 1. New is that there are no centres, so the corners have to match each other.
- **Solve faster** — the Ortega method in three stages: a white face, a yellow face, and then the sides of both layers together. It has 12 algorithms, and most of them are known from the 3×3.

The 4×4 has two:

- **Your first solve** — make it a 3×3 by building the centres and pairing the edges, and then solve it like in Level 1. Two lessons are about what can go wrong at the end: one edge is flipped, or two edges are swapped.
- **Solve faster** — the Yau method: three white edges come before the other centres, so that the white cross is finished on the way. The other edges get paired two at a time with one short move, and the rest is like Level 2.

The 5×5 has two as well:

- **Your first solve** — the same plan. The centres get two moves for single pieces, which only differ in one layer. Nine edges are joined with one short move, and the last three with the algorithms of the 4×4.
- **Solve faster** — the Yau method again. New are a move for single centre pieces that leaves the white edges alone, joins from the left, what to do when two parts are swapped at the end, and the last edges of Level 2 without the middle layer.

**Blindfolded** is for people who can already solve a cube. Each size of cube has a section of its own there, with its own progress. Nothing is locked, but the 3×3 needs what the 2×2 teaches, and the 4×4 needs M2.

The 2×2 blindfolded has two levels:

- **Letters** — every sticker has a letter, from A to X, like cubers use everywhere (Speffz). They stay the same in all languages. The learner finds out where a sticker belongs, and follows the letters through a scrambled cube until they are back at the start.
- **A 2×2** — one algorithm swaps two corners and leaves the others alone (the Old Pochmann method). Each letter needs a turn or two, the swap, and the same turns back. Then come cycles that end too early, a simple way to remember letters (two of them make a word, and the words a story), and the first solves with a covered cube.

The 3×3 blindfolded has three, and two more for who wants to be faster:

- **The edges** — the edges of a 3×3 in the same way. Their swap is an algorithm of Level 2 (the T perm), which also swaps two corners. So the corners are grey here, as every second letter puts them back. Most letters need one or two turns, and each of the others becomes one of those after a first turn.
- **The surprises** — the corners of a 3×3, where also the corner below at the back left can be wrong. Then an odd number of letters: each swap takes two other pieces along, and after an odd number that is left over. One algorithm for this parity repairs it (an R perm of Level 3), after the edges and before the corners.
- **The whole 3×3** — the corners go into the head first and the edges second, and they are solved the other way round. The learner writes both lists with the cube covered, then turns the covered cube, and then tries a real one. The last step says what can come next (M2 and 3-style).
- **Faster edges** — an optional level about M2, which does not count for the percentage. The swap is half a turn of the middle layer, with another buffer (U) and another swap spot (A). Three rules cover sixteen letters, and one letter is the swap spot itself. The four letters in the middle layer have moves of their own, and trade them when they are the second letter of a word. The parity algorithm after an odd number has seven moves.
- **Two corners at once** — an optional level about 3-style. The learner does not get a list of 378 algorithms, but the idea behind them: a turn takes one corner to its place, a fetch of three moves brings the next one, and then both are undone. It starts with one of the letters on top, then the same the other way round, then the left side and the back, and at last the pairs that need a move before. A step gives the moves for any two letters. A letter that is left over, and two letters of the same corner, are solved the old way.
- **Two edges at once** — an optional level about 3-style for the edges. It starts with what the learner knows already: with A as the first letter, the fetch is what M2 has taught. Then the middle layer turns to I and S, then the front or the bottom turns and the middle layer is in the fetch, and at last the pairs that need a move before. A letter that is left over goes with M2. A whole 3×3 in pairs takes about 110 moves.

The 4×4 blindfolded has two levels so far:

- **The wings** — a 4×4 has 24 wings, and each of them needs only one letter. They are solved like the edges with M2, but the swap is half a turn of the right inner layer alone (`2R2`). Most letters have the same moves as with M2. The four in the left inner layer all go by way of Q, and only I and S have moves of their own. The centres are solved here already. For about 22 letters, the learner makes a walk through their own home in the head, and puts a small story at each place.
- **The centres** — the four centre pieces of a side have the letters of its corners. They look the same, so there is often a choice, and any wrong place of the right side will do. The swap is `U2`. For most letters, one inner layer takes the swap spot down, another one brings the piece, and the first one goes back up. After an odd number of letters, one more `U2` ends it. Here the corners and the edges are solved already, and the corners show the colour of each side.
- **The whole 4×4** — first the centres, then the wings, and at last the corners, so that nothing gets lost on the way. Each of the three can be odd alone. The centres need one more `U2`, and the wings and the corners each have a parity algorithm (`BIG_HALF_REPAIR` and `BIG_CORNER_REPAIR`). About 47 letters are remembered as two walks and a short story.

And two about a 5×5:

- **The edge centres** — a 5×5 has five kinds of pieces to solve, and only one is new: the centre pieces next to an edge. They have the letters of the edges. The swap is `U2` again, and the moves are those of the 4×4 with `E` and `M` instead of some inner layers.
- **The whole 5×5** — first a short lesson about each kind that is known: the corner centres and the wings from the 4×4, and the middle edges from M2. Four letters of M2 have other moves here (`BLIND_WAYS.middleEdges`), as no side may stay turned while the edge centres in the middle layer are on the wrong side. Then come the plan, with the parity algorithms of M2 and of the 4×4, and the whole cube with about 76 letters.

Each stage shows its goal, explains how to recognise each case, plays the moves with a short reason for each part, and then lets you practise. Stickers that do not matter yet are grey, and the app notices when you reach the goal.

The cube shows what the words are about. While you read, the camera moves around it, and it looks from below if the step is about white. Short moves play over and over with a note for each part, until you touch the buttons of the player. The names of the colours have their own colour, and the words that a beginner has to learn are bold where a step uses them first. A blue glow under the text means that there is more to read. For people who ask their device for less motion, nothing moves by itself.

Most lessons of Level 0 and Level 1 have a step with small questions, such as "Tap a corner" or "Where is it when the cube is solved? Tap that place.". You answer by tapping the cube, and dragging still looks around it. A wrong answer says what you tapped and what to look for. After two wrong answers, or with **Show me**, the right one lights up, and the question comes back at the end with another cube.

Each lesson that teaches an algorithm with a name asks for it once **from memory**: all of them in Level 1, and the big sandwich and Antisune in Level 2. Its moves are not written anywhere. There is an empty place for each one, which fills in with every right move. A wrong move is told at once, and you take it back. There, the light bulb shows the next move with the first tap. In the code, such a step has `isMemory`, and its `cases` are only the algorithms themselves.

Who solves a whole cube without the light and without **Show me** gets a trophy next to the tick, in the lesson and on the road of the Learn tab. The light at the start of the first solve does not matter if it is off before the first turn.

Your progress is saved in the browser. A step with moves gets a tick when you have watched all of them. Going straight to the last one does not count. A step that only has words gets it when you open it, and an exercise when you have solved it yourself. You can always go on without a tick. Questions get their tick when you have answered them all without help. The list of lessons says how many exercises are left.

## How the pyramid works

The Pyraminx has its own files in `src/pyramid/`, so that the code of the cubes stays as it is. Where a cube has its size, it has the name `PYRAMID`.

- `pyramidMoves.js` has the pieces and the moves, in the same form as those of a cube. The four corners are every second corner of a cube, and the six edges are in the middle of its faces, so a third of a turn only needs whole numbers. `U`, `L`, `R` and `B` turn a corner, a small letter only its tip, and `y` the whole pyramid. A turn only has `'` behind it, as two turns are one turn the other way.
- `pyramidShape.js` is all that `three-app.js` asks when it does not show a cube: how the pieces look, where the arrows and signs go, what a swipe turns, and from where the camera looks. Each piece is a block of its own with round edges. The space between two stickers is as wide as on a cube, so that both look as if they were made in the same way.
- `pyramidStages.js`, `pyramidSolver.js` and `pyramidLessons.js` have the four stages, a solution with a reason for each part, and the lessons. The words are in `src/lessons/enPyramid.js`, `frPyramid.js` and `arPyramid.js`.

`pyramidLessons.test.js` checks that what the lessons say is true for the pyramid beside them.

## How the blindfolded course works

In `lessons.js`, `blind2` and `blind3` are puzzles like the 2×2 and the 3×3, with levels of their own in `PUZZLE_LEVELS`. For another size, add it to `BLIND_SIZES`, give it levels, and add its screen to the words. If it needs another puzzle first, `LEVELS_BEFORE` in `LearnTab.jsx` says which levels.

`src/lessons/blindLetters.js` knows which letter belongs to which sticker, and follows them. The corners and the edges have the same letters, so each of them has its own set in `LETTER_SETS`. For the corners, the buffer is the one with A, E and R, and the swap spot is P. For the edges, the buffer has B and M, and the swap spot is D. `letterKind` of a lesson says which ones it is about. It can also be `both`, and the lessons with a 2×2 do not have it. `BLIND_WAYS` in `blindSolver.js` has the swap and the turns of each letter. There are many right orders of letters, because a learner chooses where a new cycle begins. So `checkLetters` does what the letters say, and looks at how many corners come right. It accepts every way that solves the cube, and it can name the first wrong letter.

The scrambles of a 2×2 only turn the right, the top and the front side. So the white, blue and red corner stays where it is, which is also how a learner holds a real 2×2.

A step with `letters` shows those letters on the stickers. A step with `task` asks for letters: `write` along the cube, `blind` from memory with the cube covered, and `remember` without a cube. `count` is how many letters it takes, `minLoops` how many cycles there are at least, and `isGuided` lights up the corner to look at. In a step with `hasCover`, the learner makes the turns while the cube is covered, and `hasSwap` gives a button for the whole swap. For a whole 3×3, `count` is `{ edges, corners }` or a list of those. In the texts, `{A}` is the sign of a letter, and a move stays between backticks.

`solveBlindWhole` solves the edges, does the parity algorithm if they had an odd number of letters, and solves the corners. When the edges are done, nothing on the cube says that their number was odd. So it also gets the cube of the start, and "Show me" does not forget the parity algorithm.

With M2, `letterKind` is `m2` or `bothM2`. The letters are the same, and only the start of `LETTER_SETS.m2` is another one. After an odd number of letters, the middle layer is turned over, so `getLetterMoves` also needs to know how many letters came before. The exercises for the edges alone always have an even number. When the learner asks for help between two letters, the solver finds out from the corners how the cube is held, as the centres can be turned over then.

For a 4×4, `letterKind` is `halves` or `centres`. A wing can never be turned over in its place, so only one of its stickers has a letter: the one on the second half of the edge, going round the side like a clock. `halfEdges.js` finds it, and reads all of them from the colours. `blindBigSolver.js` solves them. After a wrong turn, it leads back to where the learner was still right. These lessons have keys for one inner layer alone, such as `2R`, and a swipe turns only the layer under the finger. In a step with moves, `places` has the letters whose pieces light up. For the centres, `LETTER_SETS.centres` only knows which colour is at each place (`hasOnlyColours`), so several letters can be right.

For a whole 4×4, `letterKind` is `big`, and for a whole 5×5 it is `huge`. `KINDS_OF_WHOLE` in `blindLetters.js` lists which letters each kind of whole cube has, in the order in which they are solved. Every place of a big cube has the kind of its piece (`getKindOfPart` in `bigCube.js`). While the letters of one kind are solved, all the other pieces stay as they were, and that is how the solver finds out where the learner is.

The pairs of 3-style are in `cornerPairs.js` and `edgePairs.js`, written like cubers do: `[U2, R' D R]` is the turn and the fetch, and `F: […]` has a move before. `blindPairs.js` makes the moves from that, and the other way round of a pair is the same with its parts exchanged. `blindPairLessons.js` and `blindEdgePairLessons.js` have the lessons, with what they share in `pairSteps.js`. `blindPairs.test.js` and `blindEdgePairs.test.js` check that every pair works and that the texts are true. Unlike the others, the solver can go on in the middle of an algorithm: from the cube of the start it finds out how far the learner is.

## Keeping the progress safe

**Clear progress** on the **Me** tab removes everything that the learner did, and where they stopped. The app then greets them like at the first visit.

A new phone or a cleared browser does not have your progress, and some browsers clear it by themselves when you have not opened the app for a while. So the **Me** tab has two buttons:

- **Save my progress** puts it in a small file, such as `rubiks-cube-2026-12-24.json`. It has the ticks and trophies of the lessons, the algorithms and reviews of the trainer, the times of the timer, the days of practice and the colours of your own cube. The settings, such as the language, stay with the device. The file goes to your downloads and is not sent to anybody.
- **Bring it back** adds a file to what is already there. Nothing gets lost: a step that is done in one of them is done, the better time counts, and the same file can be brought back twice.

The settings are in the file too. A device that already has a choice of its own keeps it. The same backup can also go to the Google Drive of the user: see [Backups in Google Drive](drive.md).

If the browser cannot save something, such as when the storage of the phone is full, everything stays in memory until the app is closed (`src/lessons/savedState.js`). A message says so, with a button to save the progress in a file. The app tries again with the next change, and when the user comes back to it.

## Days of practice

An exercise, moves that were watched to the end, a case of the trainer or a solve with the timer make a day of practice. The Learn tab shows the number and the last seven days. It is not a streak that breaks: the number never goes down, and the words never say what was missed. After a long break they say that everything is still there. The browser only remembers the number and the last seven of these days (`src/home/practiceDays.js`).

## Files

| File                            | Contents                                                          |
| ------------------------------- | ----------------------------------------------------------------- |
| `src/lessons/lessons.js`        | The steps: cubes, moves and practice cases                        |
| `src/lessons/words.js`          | The languages, and the words of the one that is used              |
| `src/lessons/en.js`             | All the English words                                             |
| `src/lessons/fr.js`, `ar.js`    | The same in French and Arabic. Each has its own `Mini`, `Big` …   |
| `src/lessons/frenchSigns.js`    | Puts the right spaces and apostrophes in the French words         |
| `src/lessons/enWholeTop.js`     | The words of Level 4, which belong to `en.js`                     |
| `src/lessons/enCorners.js`      | The words of the first extra level, which belong to `en.js`       |
| `src/lessons/enWinter.js`       | The words of the second extra level, which belong to `en.js`      |
| `src/lessons/enMini.js`         | The words of the 2×2, which belong to `en.js`                     |
| `src/lessons/wholeTop.js`       | The algorithms of Level 4, split into their parts                 |
| `src/lessons/topCorners.js`     | The algorithms of the first extra level, split into their parts   |
| `src/lessons/winterTop.js`      | The same for the second extra level                               |
| `src/lessons/realNames.js`      | What cubers call the methods and their parts                      |
| `src/lessons/stages.js`         | The stages of each method, and how to tell if one is done         |
| `src/lessons/algorithms.js`     | The algorithms that the lessons and the solvers use               |
| `src/lessons/memory.js`         | How far a learner got with an algorithm from memory               |
| `src/MemoryRow.jsx`             | Shows that, with an empty place for each move                     |
| `src/lessons/progress.js`       | What the browser remembers                                        |
| `src/lessons/beginnerSolver.js` | Solves any cube like Level 1, and says why for each part          |
| `src/lessons/fastSolver.js`     | The same for Level 2 to Level 4 and the extra levels              |
| `src/lessons/miniSolver.js`     | Both ways to solve a 2×2, with the reasons                        |
| `src/lessons/miniShortest.js`   | The shortest solution of a 2×2                                    |
| `src/lessons/enBig.js`          | The words of the 4×4, which belong to `en.js`                     |
| `src/lessons/enYau.js`          | The words of the faster 4×4, which belong to `en.js`              |
| `src/lessons/enHuge.js`         | The words of the 5×5, which belong to `en.js`                     |
| `src/lessons/enHugeYau.js`      | The words of the faster 5×5, which belong to `en.js`              |
| `src/lessons/enBlind.js`        | The words of the blindfolded course, which belong to `en.js`      |
| `src/lessons/blindLetters.js`   | The letters of the stickers, and how to follow them               |
| `src/lessons/blindSolver.js`    | Solves corners, edges or a whole 3×3, letter by letter            |
| `src/lessons/halfEdges.js`      | Which wings of a big cube have which letter                       |
| `src/lessons/cornerPieces.js`   | Reads the corners of a big cube, and the middle edges of a 5×5    |
| `src/lessons/centrePieces.js`   | Which colour is at the place of each centre letter                |
| `src/lessons/blindBigSolver.js` | Solves a 4×4 or a 5×5 letter by letter, or only one kind of piece |
| `src/lessons/blindCases.js`     | Makes the cubes for the exercises with letters                    |
| `src/blind/LetterTask.jsx`      | The exercises where the learner writes letters                    |
| `src/blind/blindWords.js`       | The words that are different for the edges or a whole 3×3         |
| `src/blind/WholeTask.jsx`       | Both lists of letters of a whole 3×3, from memory                 |
| `src/blind/SwapButtons.jsx`     | The buttons that make a whole algorithm                           |
| `src/blind/LetterMap.jsx`       | The button "Letters", which shows all of them                     |
| `src/blind/stickerLetters.js`   | Puts the letters on the stickers of the 3D cube                   |
| `src/lessons/bigCube.js`        | What counts as a finished centre or edge on a big cube            |
| `src/lessons/bigCentres.js`     | Builds the centres of both big cubes                              |
| `src/lessons/hugeSolver.js`     | Solves a 5×5, with the reasons                                    |
| `src/lessons/bigSolver.js`      | Solves a 4×4, with the reasons                                    |
| `src/lessons/yauSolver.js`      | Solves a 4×4 the faster way, with the reasons                     |
| `src/lessons/hugeYauSolver.js`  | Solves a 5×5 the faster way, with the reasons                     |
| `src/lessons/yauTools.js`       | What both faster solvers of the big cubes share                   |
| `src/lessons/whiteEdges.js`     | How the white edges of a big cube fit together                    |
| `src/lessons/focus.js`          | Finds the pieces that a part of a solution is about               |
| `src/lessons/nextMove.js`       | Finds the next move for a hint, also after a wrong one            |
| `src/lessons/viewSide.js`       | Picks the side from which the cube is seen best                   |
| `src/lessons/shortCross.js`     | The white cross in the fewest moves                               |
| `src/lessons/markWords.js`      | Finds the colours and the words to learn in a text                |
| `src/lessons/questions.js`      | The questions: which cube they need, and what is right            |
| `src/lessons/questionCase.js`   | Makes a cube for a question                                       |
| `src/lessons/enQuestions.js`    | The words of the questions, which belong to `en.js`               |
| `src/useDemo.js`                | Plays short moves over and over                                   |
| `src/useQuestion.js`            | Remembers the answer, and lights up the pieces                    |
| `src/QuestionBox.jsx`           | Shows the question and what to know about the answer              |
| `src/taps.js`                   | Tells a tap on the cube from a drag                               |
| `src/PauseMeter.jsx`            | Counts the moves and measures the longest pause                   |

## Add a step

1. Add the step to its lesson in `src/lessons/lessons.js`. `moves` is a list of parts to watch, `cases` is a list of algorithms to practise, and `mixedStage` starts from a random cube where only the earlier stages are done. `showPauses` tells the user how long they stopped between two moves. The app finds the pieces to light up by itself, among the stickers of `shown`. If it lights up the wrong ones, list the right ones in `focus`, or leave it empty (`[]`) for a step that solves nothing. `isDemo` plays the moves over and over, which is good for one or a few moves. On the last layer the camera shows all sides before the first part; `lookRound` lists other parts for that. `views` says where to look from in each part, and `tour` how the camera moves in a step without moves. The comment at the top of the file explains them all.
2. Add its words to `src/lessons/en.js`, and to the other languages, under the same ids. Write moves between backticks. A step with `moves` needs one note for each part.
3. For a step with questions, list their ids in `questions`. The questions themselves are in `src/lessons/questions.js`: which cube they need, and which pieces are right. Their words are in `src/lessons/enQuestions.js`, and in the same file of the other languages.
4. Run `npm test`. The tests check that every step has words, that its moves reach the goal, and that what the lessons say about the cube is true.

## How the 2×2 works

A 2×2 is a 3×3 of which only the corners count. So it uses the same moves, stages and solvers, and only the corners are drawn. The edges and the centres still exist in the data, but nothing may depend on them: `R L'` only turns the whole 2×2, while it scrambles the edges and the centres. `placeCentres` in `stages.js` puts the centres where they belong around one corner, and then the rest works like on a 3×3.

`PUZZLE_LEVELS` in `lessons.js` says which levels belong to which cube, and `EXTRA_LEVELS` which ones a cube is finished without.

## How the 4×4 and the 5×5 work

In the code, `big` is the 4×4 and `huge` is the 5×5. Their moves are in `src/logic/bigMoves.js`, with the same functions as those of the 3×3. Several of their pieces look the same, so the stages do not ask where a piece is. They look at the colours of all the places instead, which `readColours` gives as one text. When the edges are paired, `viewAsThree` in `bigCube.js` describes the cube as a 3×3, and all the stages of Level 1 work.

There are more layers than buttons that fit on a phone. So `BIG_LAYERS` in `lessons.js` says which ones each stage needs.

## Add a pack

1. Choose algorithms that have something in common, so that there is little to remember. [SpeedCubeDB](https://speedcubedb.com/a/3x3) and, in French, [Francocube](https://www.francocube.com/) are good places to compare them.
2. Add them to `LAST_PIECES` in `src/lessons/algorithms.js`. The solver, the trainer and the random cubes then use them too.
3. Add the pack to `PACKS` and `LESSONS` in `src/lessons/lessons.js`, its words to `src/lessons/en.js`, and the names of the cases to `trainer.cases`. The help in a pack only uses the algorithms up to that pack.
4. Write your own words, and add a test for what they say about the cube.

The packs of Level 4 are in `TOP_PACKS` in `src/lessons/wholeTop.js`. Their words need less, because each case has one description that the lesson, the solver and the trainer share. `wholeTop.test.js` checks that each description fits its case and no other one, out of all 215 ways the top can look. The packs of the first extra level work the same way, with `CORNER_PACKS` in `src/lessons/topCorners.js`, `enCorners.js` and `topCorners.test.js`. An algorithm for them must keep the yellow cross. Those of the second one are `WINTER_PACKS` in `src/lessons/winterTop.js`. There, the name of a case says where its three corners show yellow, and its title and description are made from the name.

Both sites have their own texts and licences, so only link to them. Francocube asks everything that uses its texts to have the same licence (CC BY-SA), which this project does not have.

## Languages

The app is in English, French and Arabic. Everything outside of `src/lessons` gets its words from `src/lessons/words.js`, which only loads the language that is used. It starts with the language of the browser, and the button at the top of the menu changes it.

To add a language:

1. Copy `en.js` and the ten files that belong to it, and translate the values. Moves stay the same, between backticks. `ar.js` and its files, for example, are the Arabic ones.
2. Add the names of the colours and the words to learn to `markWords.js`, with all their forms.
3. Add it to `LANGUAGES` in `words.js`. A language that is written from right to left needs `isRightToLeft`, which turns the whole layout around. Moves, times and the cube stay as they are, because they have their own `dir="ltr"`.
4. Run `npm test`. `words.test.js` checks that no text is missing or still in English, and that every text has the same moves and numbers as the English one.

When you change an English text, change it in the other languages too. The tests only notice when a text, a move or a number is missing, not when the meaning is different.

## Cheat sheets

**Cheat sheets to print**, in the card of a puzzle on the Learn tab, opens the sheets of that puzzle, starting with the one of the level where the learner is. The list at the top has the others, and the button beside it prints the sheet or saves it as a PDF. All pages fit on A4 and on letter paper, in all languages. On a phone, they adapt to the screen.

| Sheet                             | Pages | What is on it                                     |
| --------------------------------- | ----- | ------------------------------------------------- |
| 3×3, Level 1                      | 2     | The whole beginner method                         |
| 3×3, Level 2                      | 2     | Cross and pairs, then 2-look OLL and PLL          |
| 3×3, Level 3                      | 2     | The 21 PLL cases                                  |
| 3×3, Level 4                      | 3     | The 57 OLL cases                                  |
| 3×3, extra: corners               | 2     | COLL                                              |
| 3×3, extra: last pair             | 2     | Winter Variation                                  |
| 2×2, Level 1                      | 1     | The whole beginner method                         |
| 2×2, faster                       | 1     | Ortega                                            |
| Pyramid (Pyraminx)                | 1     | The whole beginner method                         |
| 4×4, beginner                     | 2     | Centres, edges, and the two cases a 3×3 never has |
| 4×4, faster                       | 2     | Yau                                               |
| 5×5, beginner                     | 2     | Centres, edges, and the cases of the last edges   |
| 5×5, faster                       | 2     | Yau                                               |
| 2×2 blindfolded                   | 1     | The plan, the letters, and the turns for each     |
| 3×3 blindfolded                   | 1     | The same for corners and edges (Old Pochmann)     |
| 3×3 blindfolded, M2               | 1     | The same with M2 for the edges                    |
| 3×3 blindfolded, 3-style: corners | 2     | How it works, and all pairs of corners            |
| 3×3 blindfolded, 3-style: edges   | 2     | The same for the edges                            |
| 4×4 blindfolded                   | 2     | The same for centres, wings and corners           |
| 5×5 blindfolded                   | 3     | The same for all five kinds of pieces             |

The sheet of Level 1 shows the whole beginner method on two pages: the first two layers, and the last layer. It is made for somebody who sits alone with a real cube. The first page starts with what the letters mean, in pictures. Each stage shows how the cube looks when it is done, its cases, the main moves with the brackets and colours of the lessons, how often to make them, and a few points to remember. They always say whether to turn the whole cube or only the top, and a ✓ marks the pieces that are already correct. It is one sheet of paper with two sides, so a coach can hand it out.

The sheet of the pyramid has all four stages on one page. Its pictures show the pyramid from above, so that all the stickers that count are in sight at once, and nothing has to fold out.

The beginner sheets of the 2×2, the 4×4 and the 5×5 work in the same way. Those of the big cubes expect that the reader can solve a 3×3, so they only explain the letters that are new. The faster ones start after the first two centres, which are solved as before.

The blindfolded sheets have the plan from the first letter to the last turn, the cube folded open with all its letters, and a table for each kind of piece: which turns go there, the swap, and what comes after an odd number of letters. The sheets for 3-style have all the 378 pairs of corners and the 440 of edges, on two sheets, as most people learn one of them at a time. The other way round, a pair is the same with its parts exchanged, so each algorithm is there once, under the letter that comes first in the alphabet. A letter that is left at the end needs the M2 sheet.

A picture opens a hidden side like the page of a book when a piece that has to move shows fewer than two of its colours otherwise. Only the sticker that is missing folds out, right beside its piece, and on a big cube the other coloured parts of its edge. Centres and solved pieces stay hidden, as everybody knows them. What the text or the picture tells already stays closed, so most pictures are simple cubes.

The others are lists of cases, in the order of their lessons: the picture, the name, the moves, and a box to tick on paper. Above them is only what is needed to use them: when, how to read the pictures, and what the letters mean.

- `src/sheet/sheetStages.js` has the cases, and says which stages are on which page. So a page always ends where a part of the method ends. Most cubes come from the steps of the lessons, and `sheetStages.test.js` checks that the moves do what the sheet says.
- `src/sheet/otherStages.js` has the same for the other sizes, `yauStages.js` for the faster way of the big ones, and `fastStages.js` for the first page of Level 2, with `otherStages.test.js`.
- `src/sheet/pyramidStages.js` has the same for the pyramid, with `pyramidStages.test.js`. `drawPyramid.js` finds out what is in sight, and `PyramidPicture.jsx` draws it.
- `src/sheet/openSides.js` says which pictures open which hidden sides. `drawCube.js` finds the stickers that matter there, and `sheets.test.js` checks that no side is open for nothing.
- `src/sheet/letterSheets.js` has the blindfolded sheets. The turns are those of `src/lessons/blindSolver.js`, the pairs those of `blindPairs.js`, and `letterSheets.test.js` solves cubes with nothing but what is on the sheets. `LetterPage.jsx` shows them.
- `src/sheet/sheets.js` has all the sheets, and says which lessons of a list are on which page. The cases come from the [trainer](trainer.md), so a new case there only needs its lesson on a page. `CaseList.jsx` shows them.
- `src/sheet/drawCube.js` draws a cube with flat shapes, so that it stays sharp on paper. The last layer uses the flat picture of the lessons (`src/FlatFigure.jsx`).
- The words are in `src/lessons/enSheet.js` and the same files of the other languages.
- `Sheet.styles.js` gives the pages their shape on a wide screen and on paper. After longer words, print it as a PDF and check that there are not more pages.
