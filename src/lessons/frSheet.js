export const sheet = {
  open: "Aide-mémoire du niveau 1",
  title: "Aide-mémoire : ta première résolution",
  print: "Imprimer ou enregistrer en PDF",
  cube: "Le cube avant les mouvements",
  pages: {
    firstLayers: "Les deux premiers étages",
    lastLayer: "Le dernier étage",
  },
  legend: [
    "Tiens le cube avec le jaune en haut, jusqu'à la fin.",
    "`R` est à droite, `L` à gauche, `U` en haut, `D` en bas, `F` devant et `B` derrière : un quart de tour, comme une horloge vue de ce côté. `R'` va dans l'autre sens, et `R2` tourne deux fois.",
    "Les dessins plats montrent le haut vu d'en haut, avec l'avant en bas. Une barre jaune est un autocollant jaune sur le côté, et une flèche montre où va une pièce.",
  ],
  stages: {
    cross: {
      cases: {
        up: "D'abord les quatre autour du jaune",
        down: "Puis chacune descend",
      },
      points: [
        "Monte les quatre arêtes blanches autour du centre jaune.",
        "Tourne le haut jusqu'à ce que la couleur de côté d'une arête soit au-dessus de son centre.",
        "Tourne ce côté deux fois, et l'arête descend.",
      ],
    },
    corners: {
      cases: {
        right: "Blanc à droite",
        top: "Blanc en haut",
        front: "Blanc devant",
      },
      points: [
        "Tourne le haut jusqu'à ce que le coin soit juste au-dessus de sa place finale. Tiens-le devant à droite.",
        "Répète les quatre mouvements jusqu'à ce que le blanc soit en bas.",
        "Coincé en bas ? Fais-les une fois, et le coin sort.",
      ],
    },
    middle: {
      cases: {
        right: "Sa couleur du haut est à droite",
        left: "Sa couleur du haut est à gauche",
      },
      points: [
        "Prends une arête du haut sans jaune.",
        "Aligne sa couleur de côté avec le centre de devant.",
        "Coincée ? Mets une autre arête à cet endroit, et elle sort.",
      ],
    },
    yellowCross: {
      cases: {
        line: "Une ligne : de gauche à droite",
        angle: "Un L : derrière et à gauche",
        dot: "Seulement le centre : ensuite c'est un L",
      },
      points: [
        "Regarde seulement les arêtes jaunes en haut.",
        "Les côtés n'ont pas encore besoin de correspondre.",
      ],
    },
    yellowEdges: {
      cases: {
        neighbours: "Côte à côte : tiens-les derrière et à droite",
        opposite: "Face à face : ensuite, tu as le premier cas",
      },
      points: [
        "Tourne le haut jusqu'à ce qu'exactement deux arêtes correspondent à leurs centres.",
        "À la fin, tourne le haut jusqu'à ce que les quatre correspondent.",
      ],
    },
    placeCorners: {
      cases: {
        cycle: "Un coin est bon : tiens-le devant à droite",
      },
      points: [
        "Un coin est bon s'il est entre les centres de ses trois couleurs, même mal orienté.",
        "Pas encore tous bons ? Les mêmes mouvements encore une fois, avec le même coin.",
        "Aucun n'est bon ? Fais les mouvements une fois, et il y en aura un.",
      ],
    },
    twistCorners: {
      cases: {
        right: "Jaune à droite",
        front: "Jaune devant",
      },
      points: [
        "Tiens un coin mal orienté devant à droite. Répète jusqu'à ce que son jaune soit en haut.",
        "Pour le coin suivant, tourne seulement le haut.",
        "Le cube a l'air cassé jusqu'à la fin. Termine toujours les quatre mouvements, et tiens-le de la même façon.",
      ],
    },
  },
};
