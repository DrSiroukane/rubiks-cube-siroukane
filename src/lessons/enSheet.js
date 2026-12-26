// The words of the cheat sheet. The names of the stages come from their lessons.
export const sheet = {
  open: "Cheat sheet for Level 1",
  title: "Cheat sheet: your first solve",
  print: "Print or save as PDF",
  cube: "The cube before the moves",
  pages: { firstLayers: "The first two layers", lastLayer: "The last layer" },
  legend: [
    "Hold the cube with yellow on top, until the end.",
    "`R` is right, `L` left, `U` top, `D` bottom, `F` front and `B` back: one quarter turn, like a clock seen from that side. `R'` goes the other way, and `R2` goes twice.",
    "The flat pictures show the top from above, with the front below. A yellow bar is a yellow sticker on the side, and an arrow shows where a piece goes.",
  ],
  stages: {
    cross: {
      cases: {
        up: "First all four around yellow",
        down: "Then each one down",
      },
      points: [
        "Bring the four white edges up, around the yellow centre.",
        "Turn the top until the side colour of an edge is above its own centre.",
        "Turn that side twice, and the edge goes down.",
      ],
    },
    corners: {
      cases: {
        right: "White on the right",
        top: "White on top",
        front: "White in front",
      },
      points: [
        "Turn the top until the corner is directly above its final place. Hold it in front on the right.",
        "Repeat the four moves until white is below.",
        "Stuck below? Do them once, and the corner comes out.",
      ],
    },
    middle: {
      cases: {
        right: "Its top colour is on the right",
        left: "Its top colour is on the left",
      },
      points: [
        "Take an edge on top without yellow.",
        "Match its side colour with the centre in front.",
        "Stuck? Put another edge in there, and it comes out.",
      ],
    },
    yellowCross: {
      cases: {
        line: "A line: from left to right",
        angle: "An L: at the back and on the left",
        dot: "Only the centre: then it is an L",
      },
      points: [
        "Look only at the yellow edges on top.",
        "The sides do not have to match yet.",
      ],
    },
    yellowEdges: {
      cases: {
        neighbours:
          "Next to each other: hold them at the back and on the right",
        opposite: "Opposite each other: after it, you have the first case",
      },
      points: [
        "Turn the top until exactly two edges match their centres.",
        "At the end, turn the top until all four match.",
      ],
    },
    placeCorners: {
      cases: {
        cycle: "One is correct: hold it in front on the right",
      },
      points: [
        "A corner is correct if it is between the centres of its three colours, even if it is twisted.",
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
        "Hold a twisted corner in front on the right. Repeat until its yellow is on top.",
        "For the next corner, turn only the top.",
        "The cube looks broken until the end. Always finish the four moves, and hold it the same way.",
      ],
    },
  },
};
