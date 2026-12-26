export const sheet = {
  open: "Aide-mémoire du niveau 1",
  title: "Aide-mémoire : ta première résolution",
  print: "Imprimer ou enregistrer en PDF",
  cube: "Le cube avant les mouvements",
  goal: "Terminé",
  goalBelow: "Terminé, vu d'en dessous",
  pages: {
    firstLayers: "Les deux premiers étages",
    lastLayer: "Le dernier étage",
  },
  letters: {
    U: "haut",
    D: "bas",
    F: "devant",
    B: "derrière",
    R: "droite",
    L: "gauche",
  },
  moves: {
    once: "`R` un quart de tour, comme une horloge vue de droite",
    back: "`R'` dans l'autre sens",
    twice: "`R2` deux fois",
  },
  legends: {
    firstLayers: [
      "Tiens le cube avec le jaune en haut, jusqu'à la fin. « Tourne tout le cube » veut dire : le jaune reste en haut, et un autre côté vient devant.",
      "Les autocollants gris ne comptent pas encore. ×2 veut dire : fais tous les mouvements deux fois.",
    ],
    lastLayer: [
      "Les dessins plats montrent le haut vu d'en haut, avec l'avant en bas. Une barre jaune est un autocollant jaune sur le côté.",
      "Le signe ✓ est sur une pièce qui est déjà bonne. Les flèches montrent les pièces qui doivent changer de place.",
    ],
  },
  stages: {
    cross: {
      cases: {
        up: "D'abord : les quatre autour du jaune",
        down: "Puis : chacune descend",
      },
      points: [
        "Monte une arête blanche autour du centre jaune. À l'étage du milieu, tourne le côté à côté d'elle pour qu'elle monte, avec le blanc en haut. En bas, tourne son côté deux fois.",
        "Une autre arête blanche est au-dessus ? Tourne d'abord le haut.",
        "Le blanc regarde sur le côté, en haut ou en bas ? Tourne ce côté une fois, et l'arête est à l'étage du milieu.",
        "Les quatre sont en haut ? Tourne seulement le haut jusqu'à ce que la couleur de côté d'une arête soit au-dessus de son centre. Puis tourne ce côté deux fois.",
      ],
    },
    corners: {
      cases: {
        right: "Blanc à droite",
        top: "Blanc en haut",
        front: "Blanc devant",
      },
      points: [
        "La place d'un coin blanc est en bas, entre les centres de ses deux autres couleurs.",
        "Tourne seulement le haut jusqu'à ce qu'il soit juste au-dessus. Puis tourne tout le cube pour qu'il soit devant à droite.",
        "Répète les quatre mouvements jusqu'à ce que le blanc soit en bas.",
        "Coincé en bas ? Tiens-le devant à droite et fais-les une fois. Il est alors en haut.",
      ],
    },
    middle: {
      cases: {
        right: "Sa couleur du haut est à droite :",
        left: "Sa couleur du haut est à gauche :",
      },
      points: [
        "Prends une arête du haut sans jaune. Tourne seulement le haut jusqu'à ce que sa couleur de côté corresponde au centre en dessous.",
        "Tourne tout le cube pour que ce côté soit devant.",
        "Toutes les arêtes du haut ont du jaune, mais l'étage n'est pas fini ? Mets-en une là où l'arête est fausse, et celle-ci sort.",
      ],
    },
    yellowCross: {
      cases: {
        line: "Une ligne, de gauche à droite",
        angle: "Un L, derrière et à gauche",
        dot: "Seulement le centre : fais-le une fois, et tu obtiens un L",
      },
      points: [
        "Regarde seulement les arêtes jaunes en haut. Les côtés n'ont pas encore besoin de correspondre.",
        "Tourne seulement le haut jusqu'à ce qu'il ressemble à un des dessins.",
      ],
    },
    yellowEdges: {
      cases: {
        neighbours: "Côte à côte : ✓ derrière et à droite",
        opposite: "Face à face : fais-le une fois, puis recommence cette étape",
      },
      points: [
        "Tourne seulement le haut jusqu'à ce qu'exactement deux arêtes correspondent à leurs centres.",
        "Tourne tout le cube pour que ces deux-là soient où le dessin a un ✓.",
        "À la fin, tourne seulement le haut jusqu'à ce que les quatre correspondent.",
      ],
    },
    placeCorners: {
      cases: {
        cycle: "✓ devant à droite",
      },
      points: [
        "Un coin est bon s'il est entre les centres de ses trois couleurs, même mal orienté.",
        "Tourne tout le cube, pas seulement le haut, pour qu'un bon coin soit devant à droite.",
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
        "Tourne tout le cube pour qu'un coin mal orienté soit devant à droite. Répète les quatre mouvements jusqu'à ce que son jaune soit en haut.",
        "Continue à tenir le cube comme ça. Pour le coin suivant, tourne seulement le haut.",
        "Entre-temps, le cube a l'air cassé. C'est normal, si tu termines toujours les quatre mouvements.",
        "À la fin, tourne seulement le haut jusqu'à ce que tous les côtés correspondent. Ton cube est résolu !",
      ],
    },
  },
};
