// The words of the extra level. They belong to en.js, which would be too long with
// them.
import { TOP_CORNERS } from "./topCorners.js";

const TWO_SIDES =
  "No corner is yellow on top. Hold the two sides with two yellow stickers on the left and on the right.";
const LIGHTS_IN_FRONT = "Hold the headlights in front.";
const LIGHTS_BEHIND = "Hold the headlights at the back this time.";
const T_ON_THE_RIGHT = "Hold the two yellow corners of the T on the right.";
const ONE_SIDE =
  "No corner is yellow on top. Hold the side with two yellow stickers";
const NO_YELLOW = "Hold the side without a yellow sticker";

// hold: how the case looks when the cube is held for its algorithm.
export const cornerCases = {
  twoSame: {
    title: "Two sides: same and same",
    hold: `${TWO_SIDES} In front, both corners show the same colour, and at the back too.`,
  },
  twoNeighbours: {
    title: "Two sides: only neighbours",
    hold: `${TWO_SIDES} In front, the two colours are neighbours, and at the back too. On the left, the corners show the same colour in front and at the back.`,
  },
  twoMixed: {
    title: "Two sides: opposite and same",
    hold: `${TWO_SIDES} In front, the two colours are opposite. At the back, both corners show the same colour.`,
  },
  lightsTurned: {
    title: "Headlights: the other way",
    hold: `${LIGHTS_BEHIND} Every other side shows neighbours. The corner in front on the left has the same colour in front as the back corner has on the left side.`,
  },
  lightsBelow: {
    title: "Headlights: opposite behind",
    hold: `${LIGHTS_IN_FRONT} At the back, the two colours are opposite. On the right side, they are neighbours.`,
  },
  lightsSunes: {
    title: "Headlights: same behind",
    hold: `${LIGHTS_IN_FRONT} At the back, both corners show the same colour. On the right side, the two colours are neighbours.`,
  },
  lightsBowTie: {
    title: "Headlights: same behind, opposite sides",
    hold: `${LIGHTS_IN_FRONT} At the back, both corners show the same colour. On the right side, the two colours are opposite.`,
  },
  lightsLong: {
    title: "Headlights: all opposite",
    hold: `${LIGHTS_BEHIND} In front, the two colours are opposite, and on the right side too.`,
  },
  tTurned: {
    title: "T: the end comes first",
    hold: `${T_ON_THE_RIGHT} On the left and on the right side, the two colours are neighbours. The corner in front on the left has the same colour on its left side as the other front corner has in front.`,
  },
  tMixed: {
    title: "T: opposite in front, same behind",
    hold: "Hold the two yellow corners of the T in front. There, the two colours are opposite. At the back, both corners show the same colour.",
  },
  tSame: {
    title: "T: same and same",
    hold: `${T_ON_THE_RIGHT} On the right side, both corners show the same colour, and on the left side too.`,
  },
  tAntisunes: {
    title: "T: same in front, opposite behind",
    hold: "Hold the two yellow corners of the T in front. There, both corners show the same colour. At the back, the two colours are opposite.",
  },
  tOpposite: {
    title: "T: opposite and opposite",
    hold: `${T_ON_THE_RIGHT} On the right side, the two colours are opposite, and on the left side too.`,
  },
  bowLights: {
    title: "Bow tie: headlights backwards",
    hold: "The corner in front on the left shows yellow in front, and the one at the back on the right shows it on the right side. On the left side, the two colours are opposite. The one near the front is also the colour that you see in front.",
  },
  bowLightsTurned: {
    title: "Bow tie: the other way",
    hold: "The corner in front on the right shows yellow on the right side, and the one at the back on the left shows it at the back. On the left side, the two colours are opposite. The one near the front is also the colour of the other corner in front.",
  },
  bowQuarter: {
    title: "Bow tie: quarter turns",
    hold: "The corner in front on the right shows yellow in front, and the one at the back on the left shows it on the left side. On the right side, the two colours are opposite. The one near the back is also the colour that you see in front.",
  },
  bowTwice: {
    title: "Bow tie: two equal sides",
    hold: "The corner in front on the right shows yellow in front, and the one at the back on the left shows it on the left side. The right side and the back show the same two colours, in the same order.",
  },
  bowLong: {
    title: "Bow tie: four colours",
    hold: "The corner in front on the left shows yellow on the left side, and the one at the back on the right shows it at the back. In front and on the right side, you see four different colours.",
  },
  oneOpen: {
    title: "One side: same behind",
    hold: `${ONE_SIDE} in front. At the back, both corners show the same colour. The colours on the left and on the right side are opposite.`,
  },
  oneAntisune: {
    title: "One side: opposite everywhere",
    hold: `${ONE_SIDE} on the right. On the left side, the two colours are opposite. The colours in front and at the back are opposite too.`,
  },
  oneSuneBack: {
    title: "One side: neighbours in front",
    hold: `${ONE_SIDE} at the back. In front, the two colours are neighbours. The one on the right is also the colour that you see on the left side.`,
  },
  oneSune: {
    title: "One side: neighbours behind",
    hold: `${ONE_SIDE} in front. At the back, the two colours are neighbours. The corner at the back on the right shows the colour that you also see on the left side.`,
  },
  oneMixed: {
    title: "One side: same in front",
    hold: `${ONE_SIDE} at the back. In front, both corners show the same colour. The colours on the left and on the right side are the same too.`,
  },
  suneCorners: {
    title: "Sune: the corner moves",
    hold: `${NO_YELLOW} on the left. Its two colours are neighbours. The colours in front and at the back are opposite.`,
  },
  suneOpen: {
    title: "Sune: opened in the middle",
    hold: `${NO_YELLOW} on the right. Its two colours are neighbours. The colours at the back and on the left are opposite.`,
  },
  suneLights: {
    title: "Sune: into the headlights",
    hold: `${NO_YELLOW} on the right. Its two colours are opposite. The colours at the back and on the left are the same.`,
  },
  suneLightsFirst: {
    title: "Sune: out of the headlights",
    hold: `${NO_YELLOW} on the right. Its two colours are neighbours. The colours in front and at the back are the same.`,
  },
  suneLong: {
    title: "Sune: quarter turns",
    hold: `${NO_YELLOW} in front. Its two colours are opposite. The colours on the left and on the right are the same.`,
  },
  antisuneCorners: {
    title: "Antisune: the corner moves",
    hold: `${NO_YELLOW} on the right. Its two colours are neighbours. The colours in front and at the back are opposite.`,
  },
  antisuneOpen: {
    title: "Antisune: opened in the middle",
    hold: `${NO_YELLOW} on the right. Its two colours are neighbours. The colours in front and on the left are opposite.`,
  },
  antisuneLights: {
    title: "Antisune: into the headlights",
    hold: `${NO_YELLOW} on the right. Its two colours are opposite. The colours in front and on the left are the same.`,
  },
  antisuneLightsFirst: {
    title: "Antisune: out of the headlights",
    hold: `${NO_YELLOW} on the right. Its two colours are neighbours. The colours in front and at the back are the same.`,
  },
  antisuneLong: {
    title: "Antisune: quarter turns",
    hold: `${NO_YELLOW} on the right. Its two colours are opposite. The colours in front and at the back are the same.`,
  },
};

export const cornerExplanations = {
  topCorners: ({ name }) =>
    `${cornerCases[name].hold} Do \`${TOP_CORNERS[name]}\`. At the end, turn the top if the corners do not match yet.`,
};

// A step that teaches a case: how to hold it, what it is made of, and a note for
// each part.
const teach = (name, why, notes) => [
  name,
  {
    title: cornerCases[name].title,
    text: [cornerCases[name].hold, `\`${TOP_CORNERS[name]}\``, why],
    notes,
  },
];

const makePack = ({ title, steps, practice, known }) => ({
  title,
  steps: {
    ...Object.fromEntries(steps),
    practice: {
      title: "Practise",
      text: [...practice, "At the end, turn the top until the corners match."],
    },
    mixed: {
      title: "Practise: random cubes",
      text: [
        `Any of the seven shapes can come. You know ${known} of the 40 cases now.${
          known < 40
            ? " For the others, turn the top yellow and then swap the corners, as before."
            : ""
        }`,
      ],
    },
  },
});

export const cornerLessons = {
  topCorners: {
    title: "Top and corners at once",
    steps: {
      goal: {
        title: "Skip a step",
        text: [
          "When the yellow cross is there, one algorithm can turn the top yellow and also put the corners in their places. Then only the edges are left, with the four cases that you know from Level 2. Cubers call this COLL.",
          "The cross is there by itself in one of eight solves. If you always make the cross first, you can use this in every solve.",
          "This level is an extra. You do not need it to be fast, and it does not count for your progress. Each pack also helps without the others.",
        ],
      },
      colours: {
        title: "Same, opposite or neighbours",
        text: [
          "First find the shape, like in Level 2: Sune, Antisune, headlights, T, bow tie, two sides or one side. Then compare the colours on the sides of the corners.",
          "Two colours can be the same. They can be opposite: green and blue, or orange and red. All the others are neighbours, like green and red.",
          "Look at the cube: in front the two colours are opposite, and at the back they are the same.",
          "Each shape has one case that your algorithm from Level 2 already solves. So you know 7 of the 40 cases before you start.",
        ],
      },
    },
  },

  cornersTwoSides: makePack({
    title: "Corners 1: two sides",
    steps: [
      teach(
        "twoSame",
        "You know these moves. They are the corner moves of Level 1 in a mirror, two times.",
        ["The corner moves in a mirror.", "The same again."]
      ),
      teach(
        "twoNeighbours",
        "It is a Sune, and then the corner moves of Level 1. Where they meet, `U2 R' R U'` is just `U`.",
        [
          "The Sune, up to its last `R`.",
          "The two meet.",
          "The corner moves, without their first `R U'`.",
        ]
      ),
      teach(
        "twoMixed",
        "`F` opens and `F'` closes, like in the first yellow cross. In between, only the right side and the top turn.",
        [
          "`F` opens.",
          "`R U' R' U`",
          "`R U2 R' U'`",
          "The four moves that you know.",
          "`F'` closes.",
        ]
      ),
    ],
    practice: [
      "Hold the yellow sides on the left and on the right, then look in front and at the back.",
      "Are the colours opposite on both sides? Then your algorithm from Level 2 already does everything.",
    ],
    known: 10,
  }),

  cornersLights: makePack({
    title: "Corners 2: headlights",
    steps: [
      teach(
        "lightsTurned",
        "Take the headlights of Level 2 and turn everything the other way.",
        ["Up to the first `U2`.", "From here to the end."]
      ),
      teach(
        "lightsBelow",
        "`D'` takes a white corner out of the way at the start, and `D` brings it back at the end. In between, the top and the right side do the work.",
        ["The white layer opens.", "`U R U R' U2`", "The white layer closes."]
      ),
      teach(
        "lightsSunes",
        "The Sune, and then the Sune the other way. `R'` and `R'` together make the `R2`.",
        ["The Sune. Its end becomes `R2`.", "The Sune, the other way."]
      ),
      teach(
        "lightsBowTie",
        "Two that you know from Level 2: the bow tie, and then the headlights. Where they meet, `R` and `R2` together are `R'`.",
        [
          "The bow tie, without its last `R`.",
          "The start of the headlights, with `R'`.",
          "The end of the headlights.",
        ]
      ),
      teach(
        "lightsLong",
        "`F` opens and `F'` closes again. In between, only quarter turns of the right side and the top.",
        [
          "`F` opens.",
          "`R U' R' U`",
          "The start of a Sune.",
          "`R U' R'`",
          "`F'` closes.",
        ]
      ),
    ],
    practice: [
      "Hold the lights in front, then look at the back and on the right side.",
      "Opposite on both? Turn the lights to the back.",
      "Neighbours on both? Turn the lights to the back too. Then compare the corner in front on the left with the back corner on the left side. If they show the same colour, do the one that goes the other way. If the colours are opposite, your algorithm from Level 2 already does everything.",
    ],
    known: 15,
  }),

  cornersT: makePack({
    title: "Corners 3: the T",
    steps: [
      teach(
        "tTurned",
        "It is the T of Level 2, but its last three moves come first.",
        ["The end of the T.", "The start of the T."]
      ),
      teach(
        "tMixed",
        "The case that you just learned, and then the corner moves of Level 1.",
        ["The T whose end comes first.", "The corner moves."]
      ),
      teach(
        "tSame",
        "The bow tie of Level 2, and then the Sune the other way. Where they meet, `R` and `R'` cancel out.",
        [
          "The bow tie, without its last `R`.",
          "The Sune, the other way, without its first `R'`.",
        ]
      ),
      teach(
        "tAntisunes",
        "The Antisune, and then the Antisune the other way. `R'` and `R'` together make the `R2`.",
        ["The Antisune. Its end becomes `R2`.", "The Antisune, the other way."]
      ),
      teach(
        "tOpposite",
        "The top only makes half turns. The same five moves come twice, but the left side turns the other way the second time.",
        ["Starts with `L'`.", "`U2`", "Starts with `L`."]
      ),
    ],
    practice: [
      "Hold the T on the right, then compare the left and the right side.",
      "Same on one side and opposite on the other? Then turn the two yellow corners of the T to the front.",
      "Neighbours on both? Compare the two corners in front: what the left one shows on its left side, and what the right one shows in front. If it is the same colour, the end comes first. If the colours are opposite, your T from Level 2 already does everything.",
    ],
    known: 20,
  }),

  cornersBowTie: makePack({
    title: "Corners 4: the bow tie",
    steps: [
      teach("bowLights", "It is the headlights of Level 2, backwards.", [
        "`R U2 R D`",
        "`R' U2 R D' R2`",
      ]),
      teach("bowLightsTurned", "The same with every turn the other way.", [
        "`R' U2 R' D'`",
        "`R U2 R' D R2`",
      ]),
      teach(
        "bowQuarter",
        "Like the headlights, but `U` and `U'` take the place of the two `U2`.",
        ["The first quarter turn is `U`.", "The second one is `U'`."]
      ),
      teach(
        "bowTwice",
        "`R U R'` comes twice, and the left side steps out of the way in between.",
        [
          "The first time.",
          "The left side steps back.",
          "The second time.",
          "The left side comes home.",
        ]
      ),
      teach(
        "bowLong",
        "It is the long one with two sides, but `R U' R' U` comes twice.",
        [
          "The start of a Sune.",
          "`R U' R' U`",
          "And again.",
          "The end of a Sune.",
        ]
      ),
    ],
    practice: [
      "Hold a side with two opposite colours on the left. Compare its colour near the front with the corner in front on the right. The same? Then it is one of the two with the headlights.",
      "Opposite? If yellow faces you in front on the left, your bow tie from Level 2 already does everything. If not, it is the one with the quarter turns.",
      "If no side has opposite colours, look for two sides with the same two colours.",
    ],
    known: 25,
  }),

  cornersOneSide: makePack({
    title: "Corners 5: one side",
    steps: [
      teach(
        "oneOpen",
        "Open a Sune in the middle, and put eight moves in. There, the left and the right side take turns, with a turn of the top after each.",
        [
          "The first half of the Sune.",
          "`L' U R U'`",
          "`L U' R' U`",
          "The second half of the Sune.",
        ]
      ),
      teach(
        "oneAntisune",
        "The corner moves of Level 1 in a mirror, and then the Antisune. Where they meet, `U R' R U2` is just `U'`.",
        [
          "The corner moves in a mirror, without the end.",
          "The two meet.",
          "The Antisune, without its first `R U2`.",
        ]
      ),
      teach(
        "oneSuneBack",
        "The corner moves in a mirror again, and then the Sune the other way.",
        [
          "The corner moves in a mirror. Their end becomes `R2`.",
          "The Sune, the other way.",
        ]
      ),
      teach(
        "oneSune",
        "The case that you just learned, with every turn the other way. So it ends with the Sune that you know.",
        ["The corner moves, the other way.", "The Sune."]
      ),
      teach(
        "oneMixed",
        "You know the middle from the first pack. There, `U'` came before the last `F'`. Here, `U` comes after the first `F`.",
        [
          "`F` opens, and `U` follows.",
          "`R U' R' U`",
          "`R U2 R' U'`",
          "`R U R'`",
          "`F'` closes.",
        ]
      ),
    ],
    practice: [
      "Look at the side opposite the two yellow stickers: are its colours the same, opposite or neighbours?",
      "Opposite, and the last two colours are the same? Then your algorithm from Level 2 already does everything.",
    ],
    known: 30,
  }),

  cornersSune: makePack({
    title: "Corners 6: the Sune",
    steps: [
      teach(
        "suneCorners",
        "These are the corner moves of Level 1, without the `U` at the start. They are as short as the Sune.",
        ["`R U' L' U`", "`R' U' L`"]
      ),
      teach(
        "suneOpen",
        "Start a Sune, and then do the corner moves in a mirror. Only their last `U` becomes `U2`.",
        ["The start of a Sune.", "The corner moves in a mirror, with a `U2`."]
      ),
      teach("suneLights", "Start a Sune, and then go on like the headlights.", [
        "The start of a Sune.",
        "The start of the headlights.",
        "`R D' R2`",
      ]),
      teach(
        "suneLightsFirst",
        "This time the headlights the other way come first, and the end of a backwards Antisune follows.",
        [
          "The start of the headlights, the other way.",
          "`R' D R2`",
          "`U R' U R`",
        ]
      ),
      teach("suneLong", "Start a Sune, and then only make quarter turns.", [
        "The start of a Sune.",
        "`R U' R D`",
        "`R' U' R D' R2`",
      ]),
    ],
    practice: [
      "Find the side without yellow, and compare its two colours. Then compare the single colours on the other three sides: two of them are the same or opposite.",
      "Neighbours, and the same colour on two sides next to each other? Then your Sune from Level 2 already does everything.",
    ],
    known: 35,
  }),

  cornersAntisune: makePack({
    title: "Corners 7: the Antisune",
    steps: [
      teach(
        "antisuneCorners",
        "The corner moves of Level 1 in a mirror. You used them in the packs before.",
        ["`L' U R U'`", "`L U R'`"]
      ),
      teach(
        "antisuneOpen",
        "The Sune that was opened in the middle, with every turn the other way.",
        ["`R' U' R U'`", "The corner moves, the other way, with a `U2`."]
      ),
      teach(
        "antisuneLights",
        "The Sune that goes into the headlights, with every turn the other way.",
        ["`R' U' R U'`", "The headlights, the other way.", "`R' D R2`"]
      ),
      teach(
        "antisuneLightsFirst",
        "The Sune that comes out of the headlights, with every turn the other way. So it starts like the headlights that you know.",
        ["The start of the headlights.", "`R D' R2`", "`U' R U' R'`"]
      ),
      teach("antisuneLong", "The Sune with the quarter turns, backwards.", [
        "`R2 D R' U R`",
        "`D' R' U R'`",
        "The end of an Antisune.",
      ]),
    ],
    practice: [
      "Always hold the side without yellow on the right. Compare its two colours, and then the single colours on the other three sides.",
      "Neighbours, and the colours in front and on the left are the same? Then your Antisune from Level 2 already does everything. Hold the side without yellow at the back for it.",
    ],
    known: 40,
  }),

  solveWithCorners: {
    title: "Your full solve, with corners",
    steps: {
      full: {
        title: "Use what the cube gives you",
        text: [
          "After the pairs, look at the top. Is the yellow cross already there? Then do the yellow top and the corners together, and only the edges are left. If not, solve it as in Level 4.",
          "Do not search for long. If you do not see the case at once, your algorithm for the yellow top is just as good.",
        ],
      },
    },
  },
};
