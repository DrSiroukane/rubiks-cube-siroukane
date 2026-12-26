// Everything for a coach. Said to the coach, but the tasks are for the class.
export const coach = {
  iTeach: "I teach others",
  start: {
    title: "Do you teach others?",
    text: "Then there is another first page for you, with ready-made sessions for a class or a club, and lessons as big as slides. Your own progress stays as it is.",
    button: "Open the pages for coaches",
  },
  stop: {
    title: "These are the pages for coaches",
    text: "Your own lessons and your progress are still there.",
    button: "Go back to learning",
  },
  intro:
    "Show a little, let everybody try, and look at the cubes. Each session has all of that ready for you.",
  before: {
    title: "Before the first session",
    tips: [
      "Best is one cube for each person. Two can also share one: one turns, and the other says the next move.",
      "Look at the colours of the cubes. Yellow must be opposite white, green opposite blue, and red opposite orange.",
      "A cube that somebody took apart may be impossible to solve. Type its colours in under Solve, and the app tells you.",
      "Print the cheat sheet for everybody. It is also good for practising at home.",
      "The times are only a start. Stay with a part until most of them can do it.",
    ],
  },
  minutes: (count) => `About ${count} minutes`,
  wasHere: "You were here last",
  atTheEnd: "At the end",
  part: (number, total) => `Part ${number} of ${total}`,
  show: "Show it",
  showButton: "Show it to the class",
  needsBigScreen:
    "To show it to everybody, open this page on a computer or a tablet. On your phone, you can keep this plan in your hand.",
  tryIt: "Everybody tries",
  check: "Look at each cube",
  help: "If somebody is stuck",
  nextSession: "Next session",
  more: {
    title: "More for your class",
    text: "Show any other lesson, also about the bigger cubes and about solving blindfolded.",
    timer: "Timer for a contest",
  },
  // On the big screen, for everybody.
  yourTurn: "Your turn!",
  helpOthers:
    "Finished? Help somebody else, with words and not with your hands.",
  clock: {
    label: "Time left",
    start: "Start the clock",
    pause: "Pause the clock",
    more: "One minute more",
    less: "One minute less",
    over: "Time is up. Hands off the cube!",
  },
  sessions: {
    meet: {
      title: "Meet the cube",
      goal: "Everybody knows the pieces and can read a move.",
      rounds: [
        {
          title: "The pieces",
          task: "Hold your cube with the yellow centre on top and the green centre in front. Find the edge with white and red. Then find the corner with white, red and green.",
          checks: [
            "They look for a piece by its colours, and know an edge from a corner.",
            "Ask: can a centre go to another place? No, it only turns on the spot.",
          ],
          help: "Put your finger on a sticker, and ask what other colours this piece has. Then turn the cube together to see them.",
        },
        {
          title: "The moves",
          task: "Look well at your cube. Then make `R U R' U'` six times, slowly, and say each letter. Does it look like before?",
          checks: [
            "The cube stays the same way in their hands, and only one face turns.",
            "With `R` the right side goes up, and with `R'` it comes down again.",
          ],
          help: "Say it in words: right side up, top to the left, right side down, top to the right. Make it together, one move at a time.",
        },
      ],
    },
    cross: {
      title: "The white cross",
      goal: "Everybody has a white cross that matches the centres.",
      rounds: [
        {
          title: "White edges around yellow",
          task: "Hold the yellow centre on top. Put the four white edges around it.",
          checks: [
            "The centre between the four white edges is yellow, and not white.",
            "The white stickers of all four edges face up.",
          ],
          help: "Often a new edge pushes away one that was already on top. Turn the top first, so that there is a free spot.",
        },
        {
          title: "Down to the white centre",
          task: "Take one white edge. Turn the top until its side colour matches the centre below it. Then turn that face twice. Do the same with the other three.",
          checks: [
            "There is a white cross below.",
            "The side colour of each edge matches its centre.",
          ],
          help: "The cross is white, but a side does not match? Bring that edge back to the top with a half turn, and match it first.",
        },
      ],
    },
    corners: {
      title: "The white corners",
      goal: "Everybody can finish the white layer.",
      rounds: [
        {
          title: "The first corner",
          task: "Find a white corner on top, and turn the top until it is above its final place. Hold it in front on the right. Repeat `R U R' U'` until it is right.",
          checks: [
            "White is below, and the two side colours match.",
            "They always finish all four moves before they look.",
          ],
          help: "Count the four moves aloud together. Somebody who stops in the middle loses the cross.",
        },
        {
          title: "The whole layer",
          task: "Finish the white layer. Is a corner stuck below? Bring it to the top first.",
          checks: [
            "All four corners are right, also at the sides.",
            "They turn the whole cube to the next empty slot, and keep white below.",
          ],
          help: "Let them show you one corner. Most mistakes are at the start: the corner is not above its own place yet.",
        },
      ],
    },
    middle: {
      title: "The middle layer",
      goal: "Everybody can put an edge in the middle layer, on both sides.",
      rounds: [
        {
          title: "Left or right",
          task: "Find an edge on top without yellow. Match its side colour with the centre below it. Does it go to the right or to the left? Say it first, and then do the moves.",
          checks: [
            "They match the side colour before they start.",
            "The colour on top tells them the side, and they can say why.",
          ],
          help: "Do the first moves together, and look where the edge goes: first away from its place. That surprises everybody.",
        },
        {
          title: "All four edges",
          task: "Finish the middle layer. No edge without yellow on top? Then one is stuck: take it out first.",
          checks: [
            "The first two layers are finished on all sides.",
            "They still know what to do when an edge is stuck.",
          ],
          help: "Is the white layer broken after a wrong turn? Repair it first with the moves of the last session. It is good practice.",
        },
      ],
    },
    yellow: {
      title: "The yellow cross",
      goal: "Everybody has a yellow cross that matches the centres.",
      rounds: [
        {
          title: "Line, L or only the centre",
          task: "What do the yellow edges on top show: a line, an L or only the centre? Hold it the right way, and do `F R U R' U' F'`. Then look again.",
          checks: [
            "They hold a line from left to right, and an L at the back and on the left.",
            "The first two layers are still finished.",
          ],
          help: "Only the edges count here. Cover the corners with your fingers, and ask again what they see.",
        },
        {
          title: "Match the edges",
          task: "Turn the top until two edges match their centres. Hold these two at the back and on the right, and do `R U R' U R U2 R'`. Then turn the top until all four match.",
          checks: [
            "All four yellow edges match the centres on their sides.",
            "They know what to do if the two edges are opposite each other.",
          ],
          help: "Hold a finger on each of the two edges that match, and turn the whole cube until the fingers are at the back and on the right.",
        },
      ],
    },
    last: {
      title: "The last corners",
      goal: "Everybody has solved a cube with your help.",
      rounds: [
        {
          title: "Each corner to its place",
          task: "Find a corner that is already in its final place, also if it is twisted. Hold it in front on the right, and do `U R U' L' U R' U' L`. Is it not right yet? Do it again.",
          checks: [
            "Each corner has the three colours of the centres around it.",
            "They do not worry about twisted corners yet.",
          ],
          help: "Read the three colours of a corner aloud, and then the three centres around it. Are they the same? Then it is in its place.",
        },
        {
          title: "Twist them, and it is solved",
          task: "Hold a twisted corner in front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top, and take the next corner.",
          checks: [
            "Between two corners they turn only the top, and never the whole cube.",
            "They always finish the four moves, also when yellow is already on top.",
          ],
          help: "Say it before they start: the cube will look broken, and that is right. Stay beside them until the last corner.",
        },
      ],
    },
    whole: {
      title: "A whole cube, alone",
      goal: "Everybody has solved a whole cube, with or without the sheet.",
      rounds: [
        {
          title: "From scrambled to solved",
          task: "Scramble your cube well, and solve it. Look at your sheet when you do not know how to go on.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the cube out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    miniLayer: {
      title: "The white layer",
      goal: "Everybody can make the first layer of a 2x2.",
      rounds: [
        {
          title: "Four corners",
          task: "Start with any white corner, and hold it with white below. Find the corner that goes next to it, and bring it there with `R U R' U'`.",
          checks: [
            "The colours around the side match too, and not only white.",
            "They always finish all four moves before they look.",
          ],
          help: "There are no centres here. Put a finger on the first corner, and let them read its side colours: the next corner must match them.",
        },
      ],
    },
    miniPlaces: {
      title: "The yellow corners",
      goal: "Everybody can bring the yellow corners to their places.",
      rounds: [
        {
          title: "Each corner to its place",
          task: "Turn the top until only one corner is in its final place. Hold it in front on the right, and do `U R U' L' U R' U' L`.",
          checks: [
            "Each yellow corner has the same side colours as the white one below it.",
            "They do not worry about twisted corners yet.",
          ],
          help: "Never only one? Then do the moves once from any side, and look again.",
        },
      ],
    },
    miniTwist: {
      title: "The last twist",
      goal: "Everybody has solved a whole 2x2.",
      rounds: [
        {
          title: "Yellow to the top",
          task: "Hold a twisted corner in front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top, and take the next corner.",
          checks: [
            "Between two corners they turn only the top, and never the whole cube.",
            "They always finish the four moves, also when yellow is already on top.",
          ],
          help: "Say it before they start: the white layer will look broken, and that is right. It repairs itself at the end.",
        },
        {
          title: "A whole 2x2",
          task: "Scramble your 2x2 well, and solve it from the start.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the cube out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
  },
};
