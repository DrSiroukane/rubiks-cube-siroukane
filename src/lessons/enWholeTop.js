// The words of Level 4. They belong to en.js, which would be too long with them.
import { WHOLE_TOP } from "./wholeTop.js";

// hold: how the case looks when the cube is held for its algorithm.
export const topCases = {
  tLeft: {
    title: "T: yellow on the left",
    hold: "The yellow T lies on its side, with its bar on the right. The other two corners show yellow on the left side.",
  },
  tFrontBack: {
    title: "T: yellow in front",
    hold: "The yellow T lies on its side, with its bar on the right. The other two corners show yellow in front and at the back.",
  },
  pRight: {
    title: "P: left side yellow",
    hold: "Five yellow stickers make a P, three of them on the right. On the left side, the whole top row is yellow.",
  },
  pLeft: {
    title: "P: right side yellow",
    hold: "Five yellow stickers make a P, three of them on the left. On the right side, the whole top row is yellow.",
  },
  longLine: {
    title: "Line: two at one end",
    hold: "A yellow line goes from left to right, and no corner is yellow. At the left end, both corners show yellow on the left side. The others show it in front and at the back.",
  },
  smallLeft: {
    title: "L: two on the left",
    hold: "The yellow L is at the back and on the left, and no corner is yellow. Both corners on the left show yellow on the left side, and the others in front and at the back.",
  },
  smallRight: {
    title: "L: two on the right",
    hold: "The yellow L is at the back and on the right, and no corner is yellow. Both corners on the right show yellow on the right side, and the others in front and at the back.",
  },
  wideSune: {
    title: "Wide Sune",
    hold: "The yellow L is at the back and on the left, and the corner in front on the left is yellow too. In front on the right, yellow faces you.",
  },
  wideAntisune: {
    title: "Wide Antisune",
    hold: "A yellow square is at the back on the right. In front on the left, yellow faces you.",
  },
  wideTwoSides: {
    title: "Wide two sides",
    hold: "The yellow L is at the back and on the right, and no corner is yellow. Two corners show yellow on the left side, and two on the right side.",
  },
  wideSuneBack: {
    title: "Wide Sune, other way",
    hold: "The yellow L is in front and on the left, and the corner at the back on the left is yellow too. In front on the left, yellow faces you.",
  },
  wideAntisuneBack: {
    title: "Wide Antisune, other way",
    hold: "A yellow square is in front on the right. The corner in front on the left shows yellow on the left side.",
  },
  wideTwoSidesBack: {
    title: "Wide two sides, other way",
    hold: "The yellow L is in front and on the right, and no corner is yellow. Two corners show yellow on the left side, and two on the right side.",
  },
  dotDouble: {
    title: "Dot: no corner",
    hold: "Only the centre is yellow. On the left side the whole top row is yellow, and the corners on the right show yellow in front and at the back.",
  },
  dotRight: {
    title: "Dot: corner at the back",
    hold: "Only the centre and the corner at the back on the right are yellow. In front on the right, yellow faces right.",
  },
  dotFront: {
    title: "Dot: corner in front",
    hold: "Only the centre and the corner in front on the right are yellow. In front on the left, yellow faces left.",
  },
  lightningDouble: {
    title: "Two yellow crosses",
    hold: "The yellow L is in front and on the right, and the corner at the back on the right is yellow too. In front on the left, yellow faces you.",
  },
  fishFront: {
    title: "Fish: square in front",
    hold: "A yellow square is in front on the right, and the corner at the back on the left is yellow too. In front on the left, yellow faces you.",
  },
  fishSune: {
    title: "Fish in a Sune",
    hold: "The yellow L is in front and on the left, and the corner at the back on the right is yellow too. In front on the right, yellow faces you.",
  },
  wideFishSune: {
    title: "Fish in a wide Sune",
    hold: "The yellow L is at the back and on the left, and the corner at the back on the right is yellow too. In front on the right, yellow faces you.",
  },
  fishTwoTs: {
    title: "Fish from two Ts",
    hold: "The yellow L is at the back and on the left, and the corner in front on the right is yellow too. In front on the left, yellow faces you.",
  },
  fishBack: {
    title: "Fish: square at the back",
    hold: "A yellow square is at the back on the left, and the corner in front on the right is yellow too. In front on the left, yellow faces you.",
  },
  lightningRight: {
    title: "Lightning, right hand",
    hold: "A yellow line goes from left to right. The corners at the back on the left and in front on the right are yellow too. In front on the left, yellow faces left.",
  },
  lightningLeft: {
    title: "Lightning, left hand",
    hold: "A yellow line goes from left to right. The corners at the back on the right and in front on the left are yellow too. In front on the right, yellow faces right.",
  },
  pBackRight: {
    title: "P: bar on the right",
    hold: "Five yellow stickers make a P: three on the right, one at the back and the centre. The corners on the left show yellow in front and at the back.",
  },
  pBackLeft: {
    title: "P: bar on the left",
    hold: "Five yellow stickers make a P: three on the left, one at the back and the centre. The corners on the right show yellow in front and at the back.",
  },
  wRight: {
    title: "W, right hand",
    hold: "The yellow W has its L at the back and on the left. It ends in the corners at the back on the right and in front on the left. In front on the right, yellow faces right.",
  },
  wLeft: {
    title: "W, left hand",
    hold: "The yellow W has its L at the back and on the right. It ends in the corners at the back on the left and in front on the right. In front on the left, yellow faces left.",
  },
  cRight: {
    title: "C: right side yellow",
    hold: "A yellow line goes from the front to the back, and both corners on the left are yellow too. On the right side, the whole top row is yellow.",
  },
  cBack: {
    title: "C: open at the back",
    hold: "A yellow line goes from left to right, and both corners in front are yellow too. The corners at the back show yellow on the left and right sides.",
  },
  knightWide: {
    title: "Knight, wide",
    hold: "A yellow line goes from left to right, and the corner at the back on the right is yellow too. The corner at the other end of the line, at the back, shows yellow on the left side.",
  },
  knightWideBack: {
    title: "Knight, wide, other way",
    hold: "A yellow line goes from left to right, and the corner in front on the right is yellow too. In front on the left, yellow faces left.",
  },
  knightLeft: {
    title: "Knight, corner on the left",
    hold: "A yellow line goes from left to right, and the corner in front on the left is yellow too. In front on the right, yellow faces you.",
  },
  knightRight: {
    title: "Knight, corner on the right",
    hold: "A yellow line goes from left to right, and the corner in front on the right is yellow too. In front on the left, yellow faces you.",
  },
  edgesOpposite: {
    title: "Two opposite edges",
    hold: "All four corners are yellow, and a yellow line goes from left to right.",
  },
  edgesNear: {
    title: "Two edges side by side",
    hold: "All four corners are yellow, and the yellow L is at the back and on the left.",
  },
  noEdges: {
    title: "Only the corners",
    hold: "All four corners are yellow, but no edge is. Hold any side in front.",
  },
  lineEnds: {
    title: "Line: two at each end",
    hold: "A yellow line goes from left to right, and no corner is yellow. Two corners show yellow on the left side, and two on the right side.",
  },
  lineBetween: {
    title: "Line between two sides",
    hold: "A yellow line goes from the front to the back, and no corner is yellow. On the left and right sides, the whole top row is yellow.",
  },
  lineRight: {
    title: "Line: right side yellow",
    hold: "A yellow line goes from the front to the back, and no corner is yellow. On the right side the whole top row is yellow, and the corners on the left show yellow in front and at the back.",
  },
  bigBack: {
    title: "L at the back, wide",
    hold: "The yellow L is at the back and on the right, and no corner is yellow. On the left side the whole top row is yellow, and the corners on the right show yellow in front and at the back.",
  },
  bigFront: {
    title: "L in front, wide",
    hold: "The yellow L is in front and on the right, and no corner is yellow. On the left side the whole top row is yellow, and the corners on the right show yellow in front and at the back.",
  },
  suneCross: {
    title: "Sune and yellow cross",
    hold: "The yellow L is at the back and on the left, and both corners in front are yellow too. The other two corners show yellow at the back.",
  },
  suneBackCross: {
    title: "Backwards Sune and cross",
    hold: "The yellow L is in front and on the left, and both corners at the back are yellow too. The other two corners show yellow in front.",
  },
  awkwardFront: {
    title: "Two corners in front",
    hold: "The yellow L is at the back and on the left, and both corners in front are yellow too. The other two corners show yellow on the left and right sides.",
  },
  awkwardRight: {
    title: "Two corners on the right",
    hold: "The yellow L is at the back and on the left, and both corners on the right are yellow too. The other two corners show yellow in front and at the back.",
  },
  dotTwoSunes: {
    title: "Dot: two wide Sunes",
    hold: "Only the centre and both corners at the back are yellow. In front, the whole top row is yellow.",
  },
  dotDiagonal: {
    title: "Dot: diagonal corners",
    hold: "Only the centre and two corners are yellow: at the back on the left, and in front on the right. In front on the left, yellow faces left.",
  },
  dotSides: {
    title: "Dot: two yellow sides",
    hold: "Only the centre is yellow. On the left and right sides, the whole top row is yellow.",
  },
  dotMiddle: {
    title: "Dot: with the middle layer",
    hold: "Only the centre and both corners at the back are yellow. The corners in front show yellow on the left and right sides.",
  },
};

export const topExplanations = {
  wholeTop: ({ name }) => `${topCases[name].hold} Do \`${WHOLE_TOP[name]}\`.`,
};

// A step that teaches a case: how to hold it, what it is made of, and a note for
// each part.
const teach = (name, why, notes) => [
  name,
  {
    title: topCases[name].title,
    text: [topCases[name].hold, `\`${WHOLE_TOP[name]}\``, why],
    notes,
  },
];

const FOUR = "The four moves that you know.";
const FOUR_LEFT = "The four moves with the left hand.";
const CORNER_OUT = "`R' F R F'`, the end of the second T.";

const makePack = ({ title, steps, practice, mixed }) => ({
  title,
  steps: {
    ...Object.fromEntries(steps),
    practice: { title: "Practise", text: practice },
    mixed: { title: "Practise: random cubes", text: mixed },
  },
});

const twoSteps = "For the others, make the yellow cross first, as before.";

export const topLessons = {
  wholeTop: {
    title: "The yellow top in one go",
    steps: {
      goal: {
        title: "One algorithm instead of two",
        text: [
          "You turn the top yellow in two steps: first the cross, then the corners. One algorithm can do both. Cubers call these the OLL algorithms.",
          "There are 57 of them. That sounds like a lot, but you know ten already, and most of the others are made from parts that you know.",
          "This level is for people who enjoy it. You can stop at any pack, because your two steps always work.",
        ],
      },
      shapes: {
        title: "Look at the edges first",
        text: [
          "Do not try to see everything at once. Count the yellow edges on top: none is a dot, two side by side are an L, two opposite each other are a line, and four are the cross.",
          "Then look at the yellow corners. Together they make a shape, like a T, a P or a fish.",
          "Some cases have the same shape. Then look where the other corners show yellow. Here you see a T whose other corners show yellow on the left.",
        ],
      },
    },
  },

  fourMoves: makePack({
    title: "Top 1: only the four moves",
    steps: [
      teach(
        "tLeft",
        "This is your algorithm for the yellow cross. In this case it turns the corners too, so it does everything.",
        ["`F` starts.", FOUR, "`F'` ends."]
      ),
      teach(
        "tFrontBack",
        "The four moves, and then a short end. It is also the start of the T from Level 2, with another last move.",
        [
          FOUR,
          "The end: `R' F R F'`. You will see these four again in many cases.",
        ]
      ),
      teach(
        "pRight",
        "This is your other algorithm for the yellow cross, with two layers in front.",
        ["`f` turns the two front layers.", FOUR, "`f'` takes them back."]
      ),
      teach("pLeft", "The same in a mirror, with the left hand.", [
        "`f'` turns the two front layers.",
        FOUR_LEFT,
        "`f` takes them back.",
      ]),
      teach(
        "longLine",
        "Like the P with the left side yellow, but with the four moves twice.",
        ["`f` turns the two front layers.", FOUR, "And again.", "`f'` ends."]
      ),
      teach(
        "smallLeft",
        "Like your first yellow cross, but with the four moves twice.",
        ["`F` starts.", FOUR, "And again.", "`F'` ends."]
      ),
      teach("smallRight", "The same in a mirror, with the left hand.", [
        "`F'` starts.",
        FOUR_LEFT,
        "And again.",
        "`F` ends.",
      ]),
    ],
    practice: [
      "First name the shape: T, P, line or L. Then look at the corners that are not yellow on top.",
      "Hold a T with its bar on the right. Hold a P with its bar on the left or on the right, and the completely yellow side opposite it.",
    ],
    mixed: [`Any case can come. You know 14 of the 57 now. ${twoSteps}`],
  }),

  wideSunes: makePack({
    title: "Top 2: wide Sunes",
    steps: [
      teach(
        "wideSune",
        "It is the Sune, but the first and the last turn take two layers. The corners look like a Sune too.",
        [
          "Start like the Sune, but with `r`.",
          "End like the Sune, but with `r'`.",
        ]
      ),
      teach(
        "wideAntisune",
        "It is the Antisune with two layers in the first and the last turn.",
        [
          "Start like the Antisune, but with `r`.",
          "End like the Antisune, but with `r'`.",
        ]
      ),
      teach(
        "wideTwoSides",
        "It is the long one with two sides, again with two layers in the first and the last turn.",
        ["`r U R' U`", "`R U' R' U`", "The end of the Sune, with `r'`."]
      ),
      teach(
        "wideSuneBack",
        "Take the wide Sune and turn everything the other way.",
        ["`r' U' R U'`", "`R' U2 r`"]
      ),
      teach(
        "wideAntisuneBack",
        "Take the wide Antisune and turn everything the other way.",
        ["`r' U2 R U`", "`R' U r`"]
      ),
      teach(
        "wideTwoSidesBack",
        "Take the wide one with two sides and turn everything the other way.",
        ["`r' U' R U'`", "`R' U R U'`", "`R' U2 r`"]
      ),
    ],
    practice: [
      "A square: hold it on the right and look at the corner in front on the left. If yellow faces you, the square belongs at the back. If yellow faces left, it belongs in front.",
      "An L with one corner at its end: hold that end on the left. An L without a corner: hold the completely yellow side on the left. Then see if it is the first way or the other way.",
    ],
    mixed: [
      `Any case can come. You know 20 of the 57 now. ${twoSteps}`,
      "A square is always one of these two cases, so you can finish every square now.",
    ],
  }),

  twoCrosses: makePack({
    title: "Top 3: two yellow crosses",
    steps: [
      teach(
        "dotDouble",
        "You know it from Level 2: both algorithms for the yellow cross, one after the other. In this case they turn the corners too.",
        ["The first yellow cross.", "The one with two layers."]
      ),
      teach(
        "dotRight",
        "Now the one with two layers comes first, and there is a `U` in between.",
        ["The yellow cross with two layers.", "`U`", "The first yellow cross."]
      ),
      teach("dotFront", "The same again, but with `U'` in between.", [
        "The yellow cross with two layers.",
        "`U'`",
        "The first yellow cross.",
      ]),
      teach(
        "lightningDouble",
        "Your first yellow cross two times, with a `U` in between.",
        ["The first yellow cross.", "`U`", "And once more."]
      ),
    ],
    practice: [
      "A dot with one corner: hold that corner at the back on the right, and look at the corner in front on the right. If yellow faces right there, start.",
      "If yellow faces you there, turn the top once, so that the yellow corner is in front on the right.",
    ],
    mixed: [`Any case can come. You know 24 of the 57 now. ${twoSteps}`],
  }),

  fish: makePack({
    title: "Top 4: fish",
    steps: [
      teach(
        "fishFront",
        "It is `R U2 R'` two times, with `R' F R F'` in between. `R'` and `R'` together make the `R2`.",
        ["`R U2 R2`", "`F R F'`", "`R U2 R'`"]
      ),
      teach("fishSune", "Open a Sune in the middle, and put `R' F R F'` in.", [
        "The first half of the Sune.",
        CORNER_OUT,
        "The second half of the Sune.",
      ]),
      teach(
        "wideFishSune",
        "The same with a wide Sune: only the first and the last turn change.",
        [
          "The first half of the wide Sune.",
          CORNER_OUT,
          "The second half of the wide Sune.",
        ]
      ),
      teach(
        "fishTwoTs",
        "These are your two Ts, one after the other. The first one ends with `F'` and the second one starts with `F`, so you can leave both out.",
        [
          FOUR,
          "The second T goes on, but without its `F'`. The `R2` is already the start of the next four moves.",
          "The rest of the four moves.",
          "`F'` ends the first T.",
        ]
      ),
      teach(
        "fishBack",
        "It is the start of your algorithm for corners without a matching side, up to the first `F'`.",
        ["`F R U' R'`", "`U' R U`", "`R' F'`"]
      ),
    ],
    practice: [
      "A square and one more corner: hold the square in front on the right, and look at the corner in front on the left. If yellow faces you, it is the first fish. If yellow faces left, hold the square at the back on the left.",
      "The other three have an L with one corner that is not between its arms.",
    ],
    mixed: [
      `Any case can come. You know 29 of the 57 now, so more than half. ${twoSteps}`,
    ],
  }),

  fourForOne: makePack({
    title: "Top 5: four for the price of one",
    steps: [
      teach(
        "lightningRight",
        "Your yellow cross is in the middle. Before it comes `R'`, and after it `U R`.",
        ["`R'`", "The whole yellow cross.", "`U R`"]
      ),
      teach("lightningLeft", "The same in a mirror, with the left hand.", [
        "`L`",
        "The yellow cross in the mirror.",
        "`U' L'`",
      ]),
      teach(
        "pBackRight",
        "This is the first lightning played backwards: the last move comes first, and every move turns the other way.",
        ["`R' U'`", "The yellow cross backwards.", "`R`"]
      ),
      teach(
        "pBackLeft",
        "The same in a mirror. So you have learned one algorithm and got four cases.",
        ["`L U`", "The mirrored yellow cross backwards.", "`L'`"]
      ),
    ],
    practice: [
      "A line with two diagonal corners is a lightning. The yellow corner in front tells you which hand to use. Next to it, yellow must face the side and not you.",
      "A P with yellow in front and at the back: hold its bar on the right or on the left, and the single edge at the back.",
    ],
    mixed: [
      `Any case can come. You know 33 of the 57 now. ${twoSteps}`,
      "You can finish every P now. Look at the other two corners: do they show yellow on the same side or not?",
    ],
  }),

  wAndC: makePack({
    title: "Top 6: W and C",
    steps: [
      teach(
        "wRight",
        "The first four moves are from the Sune. Then come the four moves with `U'`, and the end of the second T.",
        ["The start of the Sune.", "`R U' R' U'`", CORNER_OUT]
      ),
      teach("wLeft", "The same in a mirror, with the left hand.", [
        "The start of the Sune in the mirror.",
        "`L' U L U`",
        "`L F' L' F`, the mirrored end.",
      ]),
      teach(
        "cRight",
        "A short one: `R' F R F'` in the middle, with `R' U'` before it and `U R` after it.",
        ["`R' U'`", CORNER_OUT, "`U R`"]
      ),
      teach(
        "cBack",
        "This one is new, so take it slowly. The right hand does almost everything.",
        ["`R U R2 U'`", "`R' F R U`", "`R U' F'`"]
      ),
    ],
    practice: [
      "The W looks like stairs. Hold its L at the back and on the left, and look at the corner in front on the right. If yellow faces right, use the right hand. If yellow faces you, turn the top once and use the left hand.",
      "A C is a line with two corners on one of its long sides. Is the side opposite those corners completely yellow or not?",
    ],
    mixed: [`Any case can come. You know 37 of the 57 now. ${twoSteps}`],
  }),

  knightMoves: makePack({
    title: "Top 7: the knight",
    steps: [
      teach(
        "knightWide",
        "A line with one corner looks like the jump of a knight in chess. Here the four moves are in the middle.",
        ["`r U r'` starts.", FOUR, "`r U' r'` takes the start back."]
      ),
      teach("knightWideBack", "The same, but every turn goes the other way.", [
        "`r' U' r`",
        "`R' U' R U`",
        "`r' U r`",
      ]),
      teach(
        "knightLeft",
        "It begins with `F` and ends with `F'`, like many of the others. Between them, only the right side and the top turn.",
        ["`F U R U2`", "`R' U' R U`", "`R' F'`"]
      ),
      teach(
        "knightRight",
        "The three parts are like a short dance of `R`, `F` and `U`. Do it slowly until your hands know it.",
        ["`R' F R U`", "`R' F' R`", "`F U' F'`"]
      ),
    ],
    practice: [
      "Go along the line, from the yellow corner to the other end. Does that corner show yellow at the end of the line? Then it is a wide one: hold the yellow corner on the right.",
      "Does it show yellow beside the line? Then hold it in front, so that yellow faces you.",
    ],
    mixed: [`Any case can come. You know 41 of the 57 now. ${twoSteps}`],
  }),

  cornersDone: makePack({
    title: "Top 8: only the edges",
    steps: [
      teach(
        "edgesOpposite",
        "The four moves at the start and almost the same at the end. The middle layer turns in between, and `r'` brings it back.",
        [FOUR, "`M'`, the middle layer.", "`U R U' r'`"]
      ),
      teach(
        "edgesNear",
        "The same idea, but now the two layers turn at the start.",
        ["`r U R' U'`", "`M`", "`U R U' R'`"]
      ),
      teach(
        "noEdges",
        "It starts like the last one. With `M2` in the middle and a short end, it turns all four edges.",
        ["`r U R' U'`", "`M2`", "`U R U' R'`", "The end: `U' M'`."]
      ),
    ],
    practice: [
      "All corners are yellow, so only look at the edges. Two side by side: hold the yellow L at the back and on the left. Two opposite: hold the line from left to right.",
    ],
    mixed: [`Any case can come. You know 44 of the 57 now. ${twoSteps}`],
  }),

  noCorners: makePack({
    title: "Top 9: no yellow corner",
    steps: [
      teach(
        "lineEnds",
        "`U R U' R'` comes twice in the middle. `r U r'` starts, and `r U' r'` ends, like in the wide knight.",
        ["`r U r'` starts.", "`U R U' R'`", "And again.", "`r U' r'` ends."]
      ),
      teach(
        "lineBetween",
        "It starts like the algorithm for one side with two yellow stickers, and ends with `F R F'`.",
        ["`R U2 R2 U'`", "`R U' R' U2`", "The end: `F R F'`."]
      ),
      teach(
        "lineRight",
        "It starts with the backwards Sune. At the end, `F' U F` puts a pair in, like in Level 2.",
        ["`R' U' R U'`", "`R' U`", "`F' U F`, and `R` ends."]
      ),
      teach(
        "bigBack",
        "Only `r` and `U` turn. After the first move, `r2` comes three times. Watch the direction of `U`.",
        ["`r U' r2 U`", "`r2 U r2`", "`U' r`"]
      ),
      teach("bigFront", "The same, but every turn goes the other way.", [
        "`r' U r2 U'`",
        "`r2 U' r2`",
        "`U r'`",
      ]),
    ],
    practice: [
      "Is it a line or an L? Then find the sides where the whole top row is yellow.",
      "For the L, hold such a side on the left. The L is then at the back or in front.",
    ],
    mixed: [
      `Any case can come. You know 49 of the 57 now. ${twoSteps}`,
      "Every line without a yellow corner is one of yours now, and every L without a yellow corner too.",
    ],
  }),

  awkward: makePack({
    title: "Top 10: an L with two corners",
    steps: [
      teach(
        "suneCross",
        "A Sune, and then your first yellow cross. You know both, so there is nothing new to learn.",
        ["The whole Sune.", "The first yellow cross."]
      ),
      teach(
        "suneBackCross",
        "The Sune with every turn the other way, and then the yellow cross.",
        ["The Sune, the other way.", "The first yellow cross."]
      ),
      teach(
        "awkwardFront",
        "`F U` starts and `U' F'` takes it back. In the middle, `R U2 R'` comes twice with `U'` in between.",
        ["`F U`", "`R U2 R' U'`", "`R U2 R'`", "`U' F'`"]
      ),
      teach(
        "awkwardRight",
        "These look like pairs from Level 2: something goes out and in again on the right, in front, and on the right.",
        [FOUR, "`R U' R'`", "`F' U' F`", "`R U R'`"]
      ),
    ],
    practice: [
      "Hold the two yellow corners in front. Do the other two both show yellow at the back? Then it is a Sune with a cross. If the L is not at the back and on the left, hold the corners at the back.",
      "Do they show yellow on the left and right sides? Then the L tells you which one it is. At the back and on the left, it is the one with the corners in front. If not, hold the corners on the right.",
    ],
    mixed: [`Any case can come. You know 53 of the 57 now. ${twoSteps}`],
  }),

  lastDots: makePack({
    title: "Top 11: the last dots",
    steps: [
      teach(
        "dotTwoSunes",
        "A wide Sune, and then the wide Sune the other way. `r'` and `r'` in the middle make the `r2`.",
        ["The wide Sune.", "The wide Sune, the other way."]
      ),
      teach(
        "dotDiagonal",
        "It starts like a Sune. Then `R' F R F'` comes twice, with `U2` in between.",
        ["The first half of the Sune.", CORNER_OUT, "`U2`", "And once more."]
      ),
      teach(
        "dotSides",
        "Almost the same: only the start is `R U2 R'`. It goes into the next `R'`, so you see `R2`.",
        ["`R U2 R2`", "`F R F'`", "`U2`", CORNER_OUT]
      ),
      teach(
        "dotMiddle",
        "The four moves and `R' F R F'` are the second T. Only the middle layer is new.",
        ["`M U`", FOUR, "`M'` brings the middle layer back.", CORNER_OUT]
      ),
    ],
    practice: [
      "No edge is yellow, so count the yellow corners. Two at the back: is the whole top row in front yellow or not? Two diagonal: hold one of them in front on the right.",
      "No corner: hold a completely yellow side on the left.",
    ],
    mixed: [
      "You know all 57 cases now. Every top turns yellow in one go!",
      "You do not have to remember them all today. The daily review brings them back when it is time.",
    ],
  }),

  solveFully: {
    title: "Your full solve",
    steps: {
      full: {
        title: "Solve with everything you know",
        text: [
          "Cross, pairs, the yellow top, and the last pieces: four stages, and only two algorithms at the end. Cubers call this method CFOP, and many of the fastest people in the world use it.",
          "From here on, there is no new method to learn. Look ahead, keep your pauses short, and use the solve timer to see how you get faster.",
        ],
      },
    },
  },
};
