// The words of the second extra level. They belong to en.js.
import { WINTER_TOP } from "./winterTop.js";

// "rightRightUp" has a part for each corner: in front on the right, at the back on
// the right, and at the back on the left.
const describeCorners = (name) =>
  name
    .match(/[A-Za-z][a-z]*/g)
    .map((part) => part.toLowerCase())
    .join(", ");

const capitalise = (text) => text[0].toUpperCase() + text.slice(1);

export const winterCases = Object.fromEntries(
  Object.keys(WINTER_TOP).map((name) => [
    name,
    {
      title: capitalise(describeCorners(name)),
      hold: `Hold the pair in front, on the left. The other corners, from in front on the right around the back, show yellow like this: ${describeCorners(name)}.`,
    },
  ])
);

export const winterExplanations = {
  winterTop: ({ name }) =>
    `The last pair is joined and the yellow cross is there, so one algorithm does both. ${winterCases[name].hold} Do \`${WINTER_TOP[name]}\`.`,
  winterPlain: () =>
    "The last pair is joined. The three corners show yellow in front, on top and on top, so `R U' R'` alone makes the whole top yellow.",
};

const teach = (name, why, notes) => [
  name,
  {
    title: winterCases[name].title,
    text: [winterCases[name].hold, `\`${WINTER_TOP[name]}\``, why],
    notes,
  },
];

const makePack = ({ title, steps, practice, known }) => ({
  title,
  steps: {
    ...Object.fromEntries(steps),
    practice: { title: "Practise", text: practice },
    mixed: {
      title: "Practise: random cubes",
      text: [
        `Any of the 27 cases can come, and you know ${known} of them now.${
          known < 27
            ? " For the others, put the pair in with `R U' R'` and turn the top yellow after it."
            : " That is all of them!"
        }`,
      ],
    },
  },
});

export const winterLessons = {
  winterTop: {
    title: "The last pair does more",
    steps: {
      goal: {
        title: "Two steps in one",
        text: [
          "Three pairs are in, and the last one is joined on top. The yellow cross is there too. Then you can put the pair in and turn the whole top yellow at the same time. Cubers call this Winter Variation.",
          "After it, one algorithm of Level 3 solves the cube.",
          "The cross is there by itself in one of eight solves. This level is an extra: you do not need it to be fast, and it does not count for your progress.",
        ],
      },
      look: {
        title: "Look at three corners",
        text: [
          "Hold the cube so that the pair is in front on the left, and its place is in front on the right.",
          "Now look at the other three corners on top. Start in front on the right, and go around the back to the left. Where does each one show yellow?",
          "Here it is: right, right, up. Each case has a name like this.",
        ],
      },
      plain: {
        title: "One case is free",
        text: [
          "`R U' R'`",
          "You always put this pair in like that. If the corners say front, up, up, it already makes the whole top yellow.",
          "In every other case, `R U' R'` leaves some corners turned. The packs show what to do instead.",
        ],
        notes: [
          "`R` opens the place.",
          "`U'` moves the pair above it.",
          "`R'` closes it, and the top is yellow.",
        ],
      },
    },
  },

  winterInserts: makePack({
    title: "Last pair 1: only inserts",
    steps: [
      teach(
        "rightRightUp",
        "Only four moves. The pair goes to the left first, and then the top turns twice while the place is open.",
        ["The pair goes to the left.", "Open, turn twice, close."]
      ),
      teach(
        "upUpLeft",
        "The four moves that you know, and then the pair goes in as always.",
        ["The four moves. The pair stays joined.", "Put the pair in."]
      ),
      teach(
        "upRightBack",
        "`U R U' R'` first, and then the four moves of the first case.",
        ["The pair goes away and comes back.", "The first case: `U R U2 R'`."]
      ),
      teach(
        "rightBackLeft",
        "The four moves twice, and then the pair goes in as always.",
        ["The four moves.", "The same again.", "Put the pair in."]
      ),
      teach(
        "frontBackBack",
        "`U R U' R'` twice, and then the four moves of the first case.",
        ["`U R U' R'`", "The same again.", "The first case: `U R U2 R'`."]
      ),
      teach(
        "upUpBack",
        "Three times the right side opens and closes, with `U2` in between. Only the last one is different.",
        ["`U' R U' R'`", "`U2`, and the same again.", "`U2`, and now `R U R'`."]
      ),
    ],
    practice: [
      "Turn the top until the pair is in front on the left. Then read the three corners: in front on the right, at the back on the right, at the back on the left.",
      "All of these only use `R` and `U`.",
    ],
    known: 7,
  }),

  winterSunes: makePack({
    title: "Last pair 2: with a Sune",
    steps: [
      teach(
        "frontRightBack",
        "Put the pair in as always. Then one `U'`, and the Sune.",
        ["The pair goes in.", "The top turns once.", "The Sune."]
      ),
      teach(
        "upBackLeft",
        "The same with the Antisune: the pair, one `U'`, and the Antisune.",
        ["The pair goes in.", "The top turns once.", "The Antisune."]
      ),
      teach(
        "upBackUp",
        "Now the top turns the other way, and then comes the Sune with every turn the other way.",
        [
          "The pair goes in.",
          "The top turns once, clockwise.",
          "The Sune, the other way.",
        ]
      ),
      teach(
        "frontBackLeft",
        "The pair goes in, and the Sune the other way starts at once. `R'` and `R'` together make the `R2`.",
        [
          "The pair goes in, with an `R'` more.",
          "The rest of the Sune, the other way.",
        ]
      ),
      teach(
        "rightRightBack",
        "Here the Antisune starts at once, with every turn the other way.",
        [
          "The pair goes in, with an `R'` more.",
          "The rest of the Antisune, the other way.",
        ]
      ),
      teach(
        "frontUpLeft",
        "The pair goes in with `U R U2 R'`, and then comes the Sune the other way.",
        [
          "`U R U2 R'`, with an `R'` more.",
          "The rest of the Sune, the other way.",
        ]
      ),
      teach(
        "rightBackBack",
        "The pair goes in with `U R U2 R'`, and then comes the Antisune the other way.",
        [
          "`U R U2 R'`, with an `R'` more.",
          "The rest of the Antisune, the other way.",
        ]
      ),
    ],
    practice: [
      "Each of these puts the pair in and then does a Sune or an Antisune. What you win is that you do not have to stop and look again.",
      "These also use only `R` and `U`.",
    ],
    known: 14,
  }),

  winterLeft: makePack({
    title: "Last pair 3: the left side helps",
    steps: [
      teach(
        "upUpUp",
        "The three corners are already right, so only the fourth one needs help. `L'` opens, `R U R'` works in between, and `L` closes.",
        ["The left side opens.", "`R U R'` in the middle.", "And back again."]
      ),
      teach(
        "rightUpLeft",
        "The corner moves of Level 1 in a mirror, but without the last `U`.",
        [
          "The left side opens.",
          "The right side opens.",
          "Both close, first the left.",
        ]
      ),
      teach(
        "rightUpUp",
        "The same idea, but the left side turns the other way.",
        [
          "The left side opens.",
          "The right side opens.",
          "Both close, first the left.",
        ]
      ),
      teach(
        "rightUpBack",
        "Left, right, and left again. The right side closes last, with the pair inside.",
        [
          "The left side opens.",
          "The right side opens, the left one closes.",
          "`U2`, and the pair is in.",
        ]
      ),
      teach(
        "rightBackUp",
        "`L'` stays open for a long time. In between, only the right side and the top turn.",
        [
          "The left side opens.",
          "`R U' R' U' R U'`",
          "Both close, first the left.",
        ]
      ),
      teach(
        "rightRightLeft",
        "`R'` and `L` open, `L'` and `R'` close, and there is an `R2` in the middle. The top turns once between all of them.",
        [
          "`R'` and `L` open, with the top in between.",
          "The middle.",
          "`L'` and `R'` close.",
        ]
      ),
      teach(
        "frontUpBack",
        "The first moves take the pair apart. Then `L` joins it again, and `R U' R'` works as always.",
        [
          "The pair comes apart.",
          "The left side opens and joins it, and then `R U' R'`.",
          "The left side closes.",
        ]
      ),
    ],
    practice: [
      "All of these have an `L` or an `L'` that opens, and one that closes it again.",
      "In five of the seven, the corner at the back on the right already shows yellow on top.",
    ],
    known: 21,
  }),

  winterHelpers: makePack({
    title: "Last pair 4: helpers",
    steps: [
      teach(
        "upRightUp",
        "`D` moves the place away and `D'` brings it back. In between, `R' U' R` does the work.",
        ["The white layer opens.", "`R' U' R`", "The white layer closes."]
      ),
      teach("frontRightUp", "The other way: `D'` first and `D` later.", [
        "The white layer opens.",
        "The white layer closes.",
        "The pair is in.",
      ]),
      teach(
        "frontRightLeft",
        "The middle of the headlights from Level 2 is inside: `D R' U2 R D'`.",
        [
          "The place opens.",
          "The white layer opens, and `U2`.",
          "The white layer closes.",
        ]
      ),
      teach(
        "upBackBack",
        "Only `R` and `U` again, but with three `R2`. Do it slowly until your fingers know it.",
        [
          "The place opens, and an `R2`.",
          "Two more `R2`, with `U'` in between.",
          "`U2`, and the last `R`.",
        ]
      ),
      teach(
        "upRightLeft",
        "`F'` opens and `F` closes. In between, `U2` comes twice.",
        ["`F'` opens.", "`U2 R' U2`", "`F` closes."]
      ),
      teach(
        "frontBackUp",
        "After the first turn of the top, it is the last case backwards. So again `F'` opens and `F` closes.",
        ["`F'` opens.", "`U2 R U2`", "`F` closes."]
      ),
    ],
    practice: [
      "The first three use the white layer, and the last two the front. The one in between only uses `R` and `U`.",
    ],
    known: 27,
  }),

  winterSolve: {
    title: "The end of a solve",
    steps: {
      full: {
        title: "Decide, then finish",
        text: [
          "The last pair is joined. Is the yellow cross there? Then read the three corners and do both at once. If it is not, put the pair in with `R U' R'` and turn the top yellow as in Level 4.",
          "After that, finish with Level 3. Do not stop for a case that you do not see at once.",
        ],
      },
    },
  },
};
