// The words of the cheat sheet. The names of the stages come from their lessons.
export const sheet = {
  open: "Cheat sheets to print",
  choose: "Which sheet",
  title: "Cheat sheet: your first solve",
  print: "Print or save as PDF",
  cube: "The cube before the moves",
  goal: "Done",
  goalBelow: "Done, seen from below",
  pages: { firstLayers: "The first two layers", lastLayer: "The last layer" },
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
  otherLetters: {
    r: "the right side and the layer next to it, together",
    l: "the left side and the layer next to it, together",
    f: "the front and the layer behind it, together",
    M: "the layer between left and right, in the direction of `L`",
    x: "the whole cube, in the direction of `R`",
    y: "the whole cube, in the direction of `U`",
  },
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
  },
};
