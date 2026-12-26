// The words of the cheat sheet. The names of the stages come from their lessons.
export const sheet = {
  open: "Cheat sheets to print",
  choose: "Which sheet",
  print: "Print or save as PDF",
  cube: "The cube before the moves",
  goal: "Done",
  goalBelow: "Done, seen from below",
  pages: {
    firstLayers: "The first two layers",
    lastLayer: "The last layer",
    fastLayers: "The first two layers",
    miniWhole: "The whole method",
    pyraWhole: "The whole method",
    bigParts: "Make it as simple as a 3x3",
    bigEnd: "Solve it like a 3x3",
    hugeParts: "The centres",
    hugeEnd: "The edges, and then a 3x3",
    yauParts: "The white cross and the centres",
    yauEnd: "The other edges, and then a 3x3",
    hugeYauParts: "The white cross and the centres",
    hugeYauEnd: "The other edges, and then a 3x3",
  },
  letters: {
    U: "top",
    D: "bottom",
    F: "front",
    B: "back",
    R: "right",
    L: "left",
  },
  moves: {
    once: "`R` a quarter turn, like a clock seen from the right",
    back: "`R'` the other way",
    twice: "`R2` twice",
  },
  // Where a pyramid needs others.
  pyramid: {
    picture: "The pyramid before the moves",
    moves: {
      corner: "`R` the right corner, clockwise when you look at its tip",
      back: "`R'` the other way",
      tip: "`r` only the tip",
    },
  },
  otherLetters: {
    r: "the right side and the layer next to it, together",
    l: "the left side and the layer next to it, together",
    f: "the front and the layer behind it, together",
    u: "the top and the layer below it, together",
    d: "the bottom and the layer above it, together",
    M: "the middle layer between left and right, in the direction of `L`",
    x: "the whole cube, in the direction of `R`",
    y: "the whole cube, in the direction of `U`",
    E: "the middle layer between top and bottom, in the direction of `D`",
    "2R": "only the layer next to the right side, in the direction of `R`. `2L`, `2U`, `2D` and `2F` are the same on the other sides.",
  },
  // For the sheets with a table of letters.
  blind: {
    plan: {
      holdCorner:
        "Hold the cube with the white, blue and red corner below, at the back on the left, with white facing down. It stays like this until the end.",
      holdCentres:
        "Hold the cube with the yellow centre on top and the green one in front, until the end.",
      follow:
        "Look at the sticker at the buffer, the place where you begin. Where does it belong? Write that letter. Go to that place, and read the next one there. Stop when you find a sticker of the buffer.",
      loop: "Are other pieces still wrong? Go on with a letter of any wrong one. That cycle ends when you come back to the same piece, and you write that last letter too.",
      remember:
        "Make a word from every two letters, and a story from the words. Say it twice in your head, and close your eyes.",
      solveMini: "For every letter: go there, make the swap, and go back.",
      solveWhole:
        "Remember the corners first, and then the edges. Solve them the other way round: the edges, the parity algorithm if their number is odd, and then the corners.",
      solveBig:
        "Remember the corners, the wings, and then the centres. Solve them the other way round: the centres, the wings, and then the corners.",
      solveHuge:
        "Remember the corners first, and the corner centres last. Solve them the other way round, in the order of these pages.",
      count:
        "Count the letters of each kind. After an odd number comes the parity algorithm of that kind.",
      solveCornerPairs:
        "Remember the corners first, and then the edges. Solve them the other way round: the edges, the parity algorithm if their number is odd, and then the corners in pairs.",
      solveEdgePairs:
        "Remember the corners first, and then the edges. Solve them the other way round: the edges in pairs, the parity algorithm if their number is odd, and then the corners.",
    },
    pairs: {
      title: "Two letters with one algorithm",
      points: [
        "Between the square brackets are two parts. Make the first one and then the second one. Then undo the first one, and undo the second one.",
        "Moves before the brackets are the setup. Make them first, and undo them at the very end.",
        "Each algorithm is in the list once, under the letter that comes first in the alphabet. Is your word the other way round? Exchange the two parts in the brackets.",
        "Do not learn moves, look for the idea. One part is a single move: the turn. It takes one of the three pieces to the place of another. The other part is the fetch, which brings the third one there.",
        "One letter left at the end, two letters of the same piece, or a word that you do not know yet? Solve it letter by letter, with the tables of the M2 sheet.",
        "Are exactly three pieces wrong at the end? A pair went the wrong way round. Almost everything is scrambled? A part was not undone.",
        "Learn at most five new pairs a day, and scramble a cube every day.",
      ],
      written: "How to read them",
      start: (start) => `The buffer is {${start}}.`,
      table:
        "Make both parts, and then undo both, in the same order. For the letters the other way round, exchange the parts.",
    },
    table:
      "The tables show how to go there. Then make the swap, and go back: the same turns in the opposite order, each of them the other way. After `F R'`, that is `R F'`.",
    places: (start, spot) =>
      `The buffer is {${start}}, and the swap spot is {${spot}}.`,
    notes: {
      centres:
        "The colour only tells you the side. Write a letter of that side where this colour is still missing. Is the buffer yellow too early? Go on at any wrong place, first on top.",
      edgeCentres: "They follow the same rules as the corner centres.",
    },
    swap: "The swap:",
    onlySwap: "only the swap",
    own: "These have all their moves here, without the swap.",
    trade: "As the second letter of a word, two of them trade their moves:",
    repair: "After an odd number of letters:",
  },
  openSide:
    "A sticker beside a cube is on a hidden side, folded out like the page of a book.",
  tick: "Tick the box when you can do it without looking.",
  // What to know for the lists of cases.
  lists: {
    lastLayer: [
      "When the first two layers are done, these four parts finish the last one. Take them one after the other.",
      "The pictures show the top from above, with the front below. Turn only the top until it looks like one of them, and then make the moves. A yellow bar is a yellow sticker on the side.",
      "An arrow shows a piece that has to change its place. Before the last edges, turn only the top until the corners match their centres. Then turn the whole cube until it looks like the picture.",
    ],
    lastPieces: [
      "When the whole top is yellow, one of these 21 algorithms does the rest.",
      "The pictures show the top from above, with the front below. An arrow shows a piece that has to change its place. Your colours can be others, but the pattern of the bars is the same.",
      "Turn only the top until it looks like the picture, make the moves, and turn the top again until all sides match.",
    ],
    wholeTop: [
      "When the first two layers are done, one of these 57 algorithms makes the whole top yellow.",
      "The pictures show the top from above, with the front below. A yellow bar is a yellow sticker on the side, and grey is any other colour.",
      "Turn only the top until it looks like the picture, and then make the moves.",
    ],
    topCorners: [
      "When the first two layers are done and there is a yellow cross on top, one of these makes the top yellow and brings the corners to their places. Only the edges are left.",
      "First find the yellow stickers, then compare the bars next to the corners. Your colours can be others. Green and blue are opposite, and orange and red too. All the others are neighbours.",
      "Does no picture fit? Then the corners are in their places after the algorithm that you know for the yellow top.",
    ],
    winterTop: [
      "When only the last pair is missing, it is joined on top and there is a yellow cross, one of these puts the pair in and makes the whole top yellow.",
      "Turn only the top until the pair is in front on the left. Its place is below, in front on the right.",
      "The names say where the other three corners show yellow: in front on the right, then at the back on the right, then at the back on the left.",
    ],
    mini: [
      "For a 2x2 with four white stickers below. The sides do not have to match yet. First make the top yellow, and then finish all the sides.",
      "The pictures show the top from above, with the front below. Turn only the top until it looks like the picture.",
      "With two rows of bars, the inner ones are the top layer and the outer ones the layer below. Two equal colours next to each other are a pair. Your colours can be others.",
    ],
  },
  legends: {
    firstLayers: [
      "Hold the cube with yellow on top, until the end. “Turn the whole cube” means: yellow stays on top, and another side comes to the front.",
      "Grey stickers do not matter yet. ×2 means: do all the moves twice.",
    ],
    lastLayer: [
      "The flat pictures show the top from above, with the front below. A yellow bar is a yellow sticker on the side.",
      "The sign ✓ is on a piece that is already correct. The arrows show the pieces that have to change places.",
    ],
    fastLayers: [
      "The first two layers with far fewer moves than in Level 1. You should already be able to solve a cube.",
      "Every picture shows the cube before the moves. Yellow stays on top, and grey stickers do not matter yet.",
    ],
    miniWhole: [
      "Hold the cube with yellow on top, until the end. “Turn the whole cube” means: yellow stays on top, and another side comes to the front.",
      "Grey stickers do not matter yet. ×2 means: do all the moves twice.",
      "The flat picture shows the top from above, with the front below. The sign ✓ is on a corner that is already correct, and the arrows show where the others belong.",
    ],
    pyraWhole: [
      "Hold the pyramid with yellow at the bottom, until the end. “Turn the whole pyramid” means: yellow stays there, and another side comes to the front.",
      "The pictures of the stages show it from above, with the front below. Grey stickers do not matter yet. ×2 means: do all the moves twice.",
      "Does yours have the colours in other places? Any side can take the place of yellow.",
    ],
    bigParts: [
      "First make the 4x4 as simple as a 3x3: complete the centres, and then join the two halves of every edge. You should know how to solve a 3x3.",
      "Every picture shows the cube before the moves. Grey stickers do not matter yet.",
    ],
    bigEnd: [
      "From now on turn only single sides, as on a 3x3. Two things can go wrong here that never happen on a 3x3: OLL parity and PLL parity. Each has its own moves.",
    ],
    hugeParts: [
      "First make the 5x5 as simple as a 3x3: complete the centres, and then join the three parts of every edge. It helps if you know the 4x4.",
      "Every picture shows the cube before the moves. Grey stickers do not matter yet.",
    ],
    hugeEnd: [
      "Now join the three parts of every edge. In the pictures of the nine edges, only the parts that belong together have colours. After that, the cube works like a 3x3.",
    ],
    yauParts: [
      "The faster way for a 4x4, once you can solve one: three white edges come before the other centres. Stage 1 is as before: the white and the yellow centre.",
      "Every picture shows the cube before the moves. The first two stages are seen from the left, as white is there. Grey stickers do not matter yet.",
    ],
    yauEnd: [
      "White stays below now. In the pictures of the edges, only the halves that count have colours.",
    ],
    hugeYauParts: [
      "The faster way for a 5x5, once you can solve one: three white edges come before the other centres. Stage 1 is as before: the white and the yellow centre.",
      "Every picture shows the cube before the moves. The first two stages are seen from the left, as white is there. Grey stickers do not matter yet.",
    ],
    hugeYauEnd: [
      "White stays below now. In the pictures of the edges, only the parts that count have colours. The flat pictures show the top from above, with the front below.",
    ],
  },
  stages: {
    cross: {
      cases: {
        up: "First: all four around yellow",
        down: "Then: each one down",
      },
      points: [
        "Bring a white edge up, around the yellow centre. In the middle layer, turn the side next to it until it is up, with white on top. At the bottom, turn its side twice.",
        "Is another white edge above it? Turn the top first.",
        "White looks to the side, at the top or at the bottom? Turn that side once, and the edge is in the middle layer.",
        "Are all four up? Turn only the top until the side colour of an edge is above its own centre. Then turn that side twice.",
      ],
    },
    corners: {
      cases: {
        right: "White on the right",
        top: "White on top",
        front: "White in front",
      },
      points: [
        "A white corner belongs at the bottom, between the centres of its two other colours.",
        "Turn only the top until it is directly above that place. Then turn the whole cube until it is in front on the right.",
        "Repeat the four moves until white is below.",
        "Stuck at the bottom? Hold it in front on the right and do them once. Then it is on top.",
      ],
    },
    middle: {
      cases: {
        right: "Its top colour is on the right:",
        left: "Its top colour is on the left:",
      },
      points: [
        "Take an edge on top without yellow. Turn only the top until its side colour matches the centre below it.",
        "Turn the whole cube until that side is in front.",
        "All edges on top have yellow, but the layer is not done? Put one of them where the wrong edge is, and that one comes out.",
      ],
    },
    yellowCross: {
      cases: {
        line: "A line, from left to right",
        angle: "An L, at the back and on the left",
        dot: "Only the centre: do it once, and you get an L",
      },
      points: [
        "Look only at the yellow edges on top. The sides do not have to match yet.",
        "Turn only the top until it looks like one of the pictures.",
      ],
    },
    yellowEdges: {
      cases: {
        neighbours: "Next to each other: ✓ at the back and on the right",
        opposite:
          "Opposite each other: do it once, then start this stage again",
      },
      points: [
        "Turn only the top until exactly two edges match their centres.",
        "Turn the whole cube until these two are where the picture has a ✓.",
        "At the end, turn only the top until all four match.",
      ],
    },
    placeCorners: {
      cases: {
        cycle: "✓ in front on the right",
      },
      points: [
        "A corner is correct if it is between the centres of its three colours, even if it is twisted.",
        "Turn the whole cube, not only the top, until a correct corner is in front on the right.",
        "Not all correct yet? The same moves again, with the same corner.",
        "None is correct? Do the moves once, and then one is.",
      ],
    },
    twistCorners: {
      cases: {
        right: "Yellow on the right",
        front: "Yellow in front",
      },
      points: [
        "Turn the whole cube until a twisted corner is in front on the right. Repeat the four moves until its yellow is on top.",
        "Now keep holding it like this. For the next corner, turn only the top.",
        "The cube looks broken in between. That is normal, if you always finish the four moves.",
        "At the end, turn only the top until all sides match. Your cube is solved!",
      ],
    },
    shortCross: {
      cases: {
        middle: "In the middle layer, one turn each:",
        flippedTop: "On top, with white in front:",
        flippedBottom: "Below, with white in front:",
      },
      points: [
        "Send the white edges straight to the bottom. That takes about 6 turns instead of 11.",
        "White looks to the side, at the top or at the bottom? Send the edge through the middle layer.",
        "They do not have to match at once. Going round to the right, the order is always green, orange, blue, red. Turn the bottom only once, at the end.",
        "Before the first turn, find all four and plan the first two.",
      ],
    },
    pairs: {
      cases: {
        joinedFront: "Joined, in front:",
        joinedRight: "Joined, on the right:",
        apartBack: "White on the right:",
        apartLeft: "White in front:",
      },
      points: [
        "A pair is a white corner and the edge with its two other colours. Hold its place below, in front on the right.",
        "Joined means: next to each other, with the same colours on both sides.",
        "In the other two pictures, the colours on top of the corner and the edge are different. The moves join them and put them in.",
        "Turn only the top until it looks like one of the pictures. None fits? Look at the next part, or start with another pair.",
      ],
    },
    freePairs: {
      cases: {
        whiteUp: "White on top:",
        cornerIn: "The corner is already in:",
        edgeIn: "The edge is already in:",
        bothIn: "Both are in, but the edge is flipped:",
      },
      points: [
        "These are longer, but always the same idea: take the pieces out, join them, and put them in.",
        "A piece is stuck below at another place? Hold that place in front on the right. `R U R'` brings the piece to the top.",
        "The other places work too, without turning the whole cube. A joined pair in front goes in on the left with `L' U L`. A joined pair at the back goes in with `R' U R` on the right, or with `L U' L'` on the left.",
      ],
    },
    miniLayer: {
      cases: {
        right: "White on the right",
        top: "White on top",
        front: "White in front",
      },
      points: [
        "Take any white corner and hold it with white below. It is always right, and the other three go next to it.",
        "Hold an empty place below, in front on the right. It needs the white corner with the same two colours as the sides next to it.",
        "Turn only the top until this corner is directly above that place. Repeat the four moves until white is below.",
        "Stuck at the bottom? Hold it in front on the right and do them once. Then it is on top.",
      ],
    },
    miniPlaces: {
      cases: {
        cycle: "✓ in front on the right",
      },
      points: [
        "A corner is correct if it is above the white corner with the same two side colours, even if it is twisted.",
        "Turn only the top until exactly one corner is correct. Two are not what you want: turn on.",
        "Turn the whole cube until this corner is in front on the right, and do the moves. Not all correct yet? The same moves again, with the same corner.",
        "Never exactly one? Do the moves once, and then look again.",
      ],
    },
    miniTwist: {
      cases: {
        right: "Yellow on the right",
        front: "Yellow in front",
      },
      points: [
        "Turn the whole cube until a twisted corner is in front on the right. Repeat the four moves until its yellow is on top.",
        "Now keep holding it like this. For the next corner, turn only the top.",
        "The cube looks broken in between. That is normal, if you always finish the four moves.",
        "At the end, turn only the top until all sides match. Your cube is solved!",
      ],
    },
    pyraTips: {
      cases: {
        tip: "The tip does not match:",
        front: "Yellow in front:",
        right: "Yellow on the right:",
      },
      points: [
        "On each side, a tip and the centre just below it must have the same colour. If not, turn the tip.",
        "Then turn the left, the right and the back corner until their yellow is at the bottom.",
        "Not right after one turn? Turn once more in the same direction.",
      ],
    },
    pyraBottom: {
      cases: {
        left: "The edge is on the left:",
        right: "The edge is on the right:",
      },
      points: [
        "Hold a gap below in front. It needs the edge with yellow and the colour of the two centres beside the gap.",
        "Turn only the top until that colour faces you on the edge, and not yellow. Then it looks like one of the pictures.",
        "Already below, but wrong? Hold it in front, and `R U' R'` brings it to the top.",
        "Turn the whole pyramid to the next gap.",
      ],
    },
    pyraPlaces: {
      cases: {
        once: "They have to go round this way",
        twice: "They have to go the other way",
      },
      points: [
        "Turn only the top until its centre matches the sides below.",
        "Is each edge on top between the two sides with its colours? Then go on with the next stage, even if some are flipped.",
        "If not, do the moves, with any side in front. Not sure which way? Do them once, and look again.",
      ],
    },
    pyraFlip: {
      cases: {
        two: "✓ at the back",
      },
      points: [
        "Now either the pyramid is solved, or exactly two edges are flipped.",
        "Turn the whole pyramid until these two are on the left and on the right of the front.",
        "Do all eight moves without a break, and your pyramid is solved!",
      ],
    },
    bigFirst: {
      cases: {
        lift: "White on top, two at once:",
        two: "Yellow on top, two at once:",
        one: "Only one is missing:",
      },
      points: [
        "Only the colours count: every white piece can go anywhere in the white centre. Build one half of it on top, on the left.",
        "Bring two more white pieces to the front, one above the other on the right. `r` takes both up.",
        "Now turn the whole cube over, and build yellow on top. `r'` at the end makes white below complete again.",
        "Turn only the top first: for two pieces, the free places are on the left. For one, the free place is at the back on the left.",
      ],
    },
    bigSides: {
      cases: {
        two: "Two at once:",
        one: "Only one is missing:",
      },
      points: [
        "Hold white on the left and yellow on the right. Then `r` cannot break them. `x` brings the next centre to the top.",
        "The order matters. With white below and green in front, orange is on the right, blue at the back and red on the left. A corner shows it too.",
        "At the end, hold the last two centres on top and in front. Every piece that goes up sends a wrong one down.",
      ],
    },
    bigEdges: {
      cases: {
        pair: "Both halves are up: do the moves",
        over: "One is up, one is down: first these",
      },
      points: [
        "Two halves with the same two colours belong together. Only those have colours in the pictures. Bring one to the front on the left, and the other to the front on the right.",
        "Turn only single sides for that. They never break a centre or a finished edge.",
        "Both edges in front must not be finished yet. The moves join the halves on the right.",
        "The last two edges get finished together.",
      ],
    },
    bigRest: {
      cases: {},
      points: [
        "All centres are complete, and the two halves of every edge are equal.",
        "Now it is a 3x3 with big centres: the white cross, the white corners, the middle layer, and then the top. The cheat sheet of the 3x3 shows every stage.",
        "Something looks impossible at the yellow cross or at the yellow corners? Then look below.",
      ],
    },
    bigFlip: {
      cases: {
        edge: "The edge in front is upside down",
      },
      points: [
        "One or three edges are yellow on top at the yellow cross? Then one edge is upside down. That happens in half of all solves.",
        "Three are yellow: hold the wrong one in front. Only one is yellow: hold any other one in front.",
        "Do all the moves. The layers below look broken in between, and come back at the end.",
      ],
    },
    bigSwap: {
      cases: {
        edges: "The edges in front and at the back have to change places",
      },
      points: [
        "Exactly two yellow corners are correct, or none even after the moves of that stage? Then two edges are swapped. That happens in half of all solves too.",
        "Do these moves anyway. Then match the yellow edges again, and go on.",
        "Only two opposite edges are wrong at the very end? Hold them in front and at the back, and these moves solve the cube.",
      ],
    },
    hugeFirst: {
      cases: {
        three: "Three at once:",
        two: "Two at once:",
        corner: "One corner piece:",
        side: "One side piece:",
      },
      points: [
        "The piece in the middle of each side never moves. It shows the colour of its centre. Build white first, and then yellow on the other side.",
        "Hold the centre that you build on top. The new pieces are in front, to the right of the middle.",
        "Turn the front and the top until the cube looks like one of the pictures. Then the centre below stays complete.",
        "Corner pieces and side pieces never change places with each other.",
      ],
    },
    hugeSides: {
      cases: {
        hold: "White on the left:",
        last: "The last two: one on top, one in front",
      },
      points: [
        "Hold white on the left and yellow on the right. Then `r`, `l` and `M` cannot break them. `x` brings the next centre to the top.",
        "Use the four kinds of moves of the first stage.",
        "Every piece that goes up sends a wrong one down, so the last two centres get complete together.",
      ],
    },
    hugeEdges: {
      cases: {
        upper: "The outer part is up:",
        lower: "The outer part is down:",
        over: "The same colour in front: first these",
      },
      points: [
        "An edge is a middle and two outer parts with the same two colours. Hold a middle in front on the right, and one of its outer parts in front on the left.",
        "In front, both must show different colours. If not, turn the edge on the right over first.",
        "The joined parts go to the top, and an edge from the top comes down. It must not be finished yet: with `u'` it is the one on the right, and with `d` the one at the back.",
        "Go on until nine of the twelve edges are complete.",
      ],
    },
    hugeLast: {
      cases: {
        exchange:
          "The parts up on the left and down on the right change places:",
        flip: "One edge is left, and its outer parts are upside down:",
      },
      points: [
        "Now there is often no edge on top that is free. So exchange parts between the two edges in front.",
        "The rest of the edge on the right turns over. Go on until all twelve edges are complete.",
        "Only one edge is left, and nothing helps? That happens in half of all solves. Hold it in front on top, and do the long moves.",
      ],
    },
    hugeRest: {
      cases: {},
      points: [
        "All centres and all edges are complete. From now on turn only single sides.",
        "Solve it like a 3x3: the white cross, the white corners, the middle layer, and then the top. The cheat sheet of the 3x3 shows every stage.",
      ],
    },
    yauThree: {
      cases: {
        pair: "Both halves are in front:",
        turnFirst: "One is on the right side:",
        order: "The free place is not in front:",
      },
      points: [
        "Hold white on the left and yellow on the right. Join three white edges, and put them around the white centre. The fourth place stays empty.",
        "`r` moves only right halves. It reaches them in front and at the back, on top and below. Bring other halves there first.",
        "They must follow each other as on a solved cube: with green in front, red is on top, blue at the back and orange below.",
      ],
    },
    yauSides: {
      cases: {
        gap: "The gap is on top:",
        bring: "The front has to turn:",
      },
      points: [
        "Keep the empty place on top, on the left. Then `U` breaks nothing. Use only `r` and `U`, as for your first centres.",
        "`x L` brings the next side to the top, and `x' L'` goes back. The gap stays on top.",
        "The order of the centres is that of the white edges: green, orange, blue, red.",
      ],
    },
    yauCross: {
      cases: {
        right: "Up on the left, down on the right:",
        left: "Up on the right, down on the left:",
      },
      points: [
        "All centres are complete, so `r` does not turn alone any more. Hold white below, with the gap in front.",
        "Bring one half to the front on the left, and the other to the front on the right. One has to be up, and the other one down.",
        "Then turn the finished edge above the gap, and send it down with `F2`.",
      ],
    },
    yauEdges: {
      cases: {
        join: "Up on the left, down on the right:",
        left: "Up on the right, down on the left:",
        choose: "Two edges with one join:",
        lastTwo: "Only two edges are left:",
      },
      points: [
        "Eight edges are left. The same moves join them.",
        "The edge on top on the right comes down, and `u` takes it apart. So it must not be finished yet.",
        "Look at the two halves that stay behind. An edge on top that has exactly these two gets joined too. Turn it to the right first.",
        "After you turn a side, always turn it back. Then the white cross stays.",
      ],
    },
    yauRest: {
      cases: {
        single: "The L of the yellow cross:",
        flipped: "One edge is upside down:",
        swapped: "Two edges are swapped:",
      },
      points: [
        "Go on as on a 3x3: the pairs of Level 2, and then the last layer.",
        "One or three edges are yellow at the yellow cross? Hold the wrong one in front, and do the long moves.",
        "The last edges fit no case that you know? Do the moves for two swapped edges, and then they do.",
        "For the last edges, `M` turns both inner layers together.",
      ],
    },
    hugeYauThree: {
      cases: {
        middle: "Two parts are in front, below:",
        turnFirst: "Two parts are on the right side:",
      },
      points: [
        "Hold white on the left and yellow on the right. Complete three white edges, and put them around the white centre. The fourth place stays empty.",
        "Begin with the outer part on the left, next to the white side. `M` brings the middle to it, and `r` the other outer part.",
        "They must follow each other as on a solved cube: with green in front, red is on top, blue at the back and orange below.",
      ],
    },
    hugeYauSides: {
      cases: {
        corner: "One corner piece:",
        side: "One side piece:",
      },
      points: [
        "Keep the empty place on top, on the left. Then `U` breaks nothing.",
        "Three pieces at once: `r U2 r'`. Two: `r U r'`. The left side never turns here, so one corner piece has new moves.",
        "`x L` brings the next side to the top, and `x' L'` goes back. The gap stays on top.",
      ],
    },
    hugeYauCross: {
      cases: {
        upper: "The outer part is on the left, up:",
        lower: "On the left, down:",
        upperLeft: "On the right, up:",
        lowerLeft: "On the right, down:",
      },
      points: [
        "All centres are complete, so `r` and `M` stay still now. Hold white below, with the gap in front.",
        "The middle stays where it is, and the outer part comes to it from the other side.",
        "Then turn the finished edge above the gap, and send it down with `F2`.",
      ],
    },
    hugeYauEdges: {
      cases: {
        choose: "Three edges with one join:",
        over: "The same colour in front: first these",
      },
      points: [
        "Eight edges are left. Join their parts with the four moves of the stage before, until only two edges are open.",
        "The edge on top on the right comes down and gets the parts that stay behind. So choose one that has the same colours, and turn it to the right first.",
        "After you turn a side, always turn it back. Then the white cross stays.",
      ],
    },
    hugeYauLast: {
      cases: {
        exchange: "One is up, one is down:",
        flip: "One edge is left:",
        swapped: "Both are up: no exchange helps",
      },
      points: [
        "Hold the two open edges in front, and exchange parts. Not done? Turn the right one over with `R U R' F R' F' R`, and try again.",
        "Both parts are up, or both are down? Then do `R U R'`, the long moves, `R U' R'`, and the exchange at the end.",
      ],
    },
    hugeYauRest: {
      cases: {
        frontToRight: "The one in front goes right:",
        frontToLeft: "The one in front goes left:",
        opposite: "All go to the opposite side:",
        neighbours: "Neighbours change places:",
      },
      points: [
        "Go on as on a 3x3: the pairs of Level 2, and then the last layer.",
        "On a 5x5, `M` is only one thin layer. So the last edges have moves with single sides.",
        "Start with the first two. With them you can solve the others too, if you do two of them.",
      ],
    },
  },
};
