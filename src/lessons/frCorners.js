// The French words of the first extra level. They belong to fr.js.
import { TOP_CORNERS } from "./topCorners.js";

const TWO_SIDES =
  "Aucun coin n'est jaune en haut. Tiens à gauche et à droite les deux côtés avec deux autocollants jaunes.";
const LIGHTS_IN_FRONT = "Tiens les phares devant.";
const LIGHTS_BEHIND = "Cette fois, tiens les phares derrière.";
const T_ON_THE_RIGHT = "Tiens les deux coins jaunes du T à droite.";
const ONE_SIDE =
  "Aucun coin n'est jaune en haut. Tiens le côté avec deux autocollants jaunes";
const NO_YELLOW = "Tiens le côté sans autocollant jaune";

export const cornerCases = {
  twoSame: {
    title: "Deux côtés : pareil et pareil",
    hold: `${TWO_SIDES} Devant, les deux coins montrent la même couleur, et derrière aussi.`,
  },
  twoNeighbours: {
    title: "Deux côtés : que des voisines",
    hold: `${TWO_SIDES} Devant, les deux couleurs sont voisines, et derrière aussi. À gauche, les coins montrent la même couleur devant et derrière.`,
  },
  twoMixed: {
    title: "Deux côtés : opposées et pareil",
    hold: `${TWO_SIDES} Devant, les deux couleurs sont opposées. Derrière, les deux coins montrent la même couleur.`,
  },
  lightsTurned: {
    title: "Phares : dans l'autre sens",
    hold: `${LIGHTS_BEHIND} Tous les autres côtés montrent des voisines. Le coin devant à gauche a devant la même couleur que le coin de derrière sur le côté gauche.`,
  },
  lightsBelow: {
    title: "Phares : opposées derrière",
    hold: `${LIGHTS_IN_FRONT} Derrière, les deux couleurs sont opposées. Sur le côté droit, elles sont voisines.`,
  },
  lightsSunes: {
    title: "Phares : pareil derrière",
    hold: `${LIGHTS_IN_FRONT} Derrière, les deux coins montrent la même couleur. Sur le côté droit, les deux couleurs sont voisines.`,
  },
  lightsBowTie: {
    title: "Phares : pareil derrière, côtés opposés",
    hold: `${LIGHTS_IN_FRONT} Derrière, les deux coins montrent la même couleur. Sur le côté droit, les deux couleurs sont opposées.`,
  },
  lightsLong: {
    title: "Phares : tout opposé",
    hold: `${LIGHTS_BEHIND} Devant, les deux couleurs sont opposées, et sur le côté droit aussi.`,
  },
  tTurned: {
    title: "T : la fin vient en premier",
    hold: `${T_ON_THE_RIGHT} Sur les côtés gauche et droit, les deux couleurs sont voisines. Le coin devant à gauche a sur son côté gauche la même couleur que l'autre coin de devant a devant.`,
  },
  tMixed: {
    title: "T : opposées devant, pareil derrière",
    hold: "Tiens les deux coins jaunes du T devant. Là, les deux couleurs sont opposées. Derrière, les deux coins montrent la même couleur.",
  },
  tSame: {
    title: "T : pareil et pareil",
    hold: `${T_ON_THE_RIGHT} Sur le côté droit, les deux coins montrent la même couleur, et sur le côté gauche aussi.`,
  },
  tAntisunes: {
    title: "T : pareil devant, opposées derrière",
    hold: "Tiens les deux coins jaunes du T devant. Là, les deux coins montrent la même couleur. Derrière, les deux couleurs sont opposées.",
  },
  tOpposite: {
    title: "T : opposées et opposées",
    hold: `${T_ON_THE_RIGHT} Sur le côté droit, les deux couleurs sont opposées, et sur le côté gauche aussi.`,
  },
  bowLights: {
    title: "Nœud papillon : phares à l'envers",
    hold: "Le coin devant à gauche montre du jaune devant, et celui de derrière à droite en montre sur le côté droit. Sur le côté gauche, les deux couleurs sont opposées. Celle près de l'avant est aussi la couleur que tu vois devant.",
  },
  bowLightsTurned: {
    title: "Nœud papillon : dans l'autre sens",
    hold: "Le coin devant à droite montre du jaune sur le côté droit, et celui de derrière à gauche en montre derrière. Sur le côté gauche, les deux couleurs sont opposées. Celle près de l'avant est aussi la couleur de l'autre coin de devant.",
  },
  bowQuarter: {
    title: "Nœud papillon : quarts de tour",
    hold: "Le coin devant à droite montre du jaune devant, et celui de derrière à gauche en montre sur le côté gauche. Sur le côté droit, les deux couleurs sont opposées. Celle près de l'arrière est aussi la couleur que tu vois devant.",
  },
  bowTwice: {
    title: "Nœud papillon : deux côtés égaux",
    hold: "Le coin devant à droite montre du jaune devant, et celui de derrière à gauche en montre sur le côté gauche. Le côté droit et l'arrière montrent les deux mêmes couleurs, dans le même ordre.",
  },
  bowLong: {
    title: "Nœud papillon : quatre couleurs",
    hold: "Le coin devant à gauche montre du jaune sur le côté gauche, et celui de derrière à droite en montre derrière. Devant et sur le côté droit, tu vois quatre couleurs différentes.",
  },
  oneOpen: {
    title: "Un côté : pareil derrière",
    hold: `${ONE_SIDE} devant. Derrière, les deux coins montrent la même couleur. Les couleurs des côtés gauche et droit sont opposées.`,
  },
  oneAntisune: {
    title: "Un côté : opposées partout",
    hold: `${ONE_SIDE} à droite. Sur le côté gauche, les deux couleurs sont opposées. Les couleurs de devant et de derrière sont opposées aussi.`,
  },
  oneSuneBack: {
    title: "Un côté : voisines devant",
    hold: `${ONE_SIDE} derrière. Devant, les deux couleurs sont voisines. Celle de droite est aussi la couleur que tu vois sur le côté gauche.`,
  },
  oneSune: {
    title: "Un côté : voisines derrière",
    hold: `${ONE_SIDE} devant. Derrière, les deux couleurs sont voisines. Le coin derrière à droite montre la couleur que tu vois aussi sur le côté gauche.`,
  },
  oneMixed: {
    title: "Un côté : pareil devant",
    hold: `${ONE_SIDE} derrière. Devant, les deux coins montrent la même couleur. Les couleurs des côtés gauche et droit sont pareilles aussi.`,
  },
  suneCorners: {
    title: "Sune : les mouvements des coins",
    hold: `${NO_YELLOW} à gauche. Ses deux couleurs sont voisines. Les couleurs de devant et de derrière sont opposées.`,
  },
  suneOpen: {
    title: "Sune : ouvert au milieu",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont voisines. Les couleurs de derrière et de gauche sont opposées.`,
  },
  suneLights: {
    title: "Sune : vers les phares",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont opposées. Les couleurs de derrière et de gauche sont pareilles.`,
  },
  suneLightsFirst: {
    title: "Sune : depuis les phares",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont voisines. Les couleurs de devant et de derrière sont pareilles.`,
  },
  suneLong: {
    title: "Sune : quarts de tour",
    hold: `${NO_YELLOW} devant. Ses deux couleurs sont opposées. Les couleurs de gauche et de droite sont pareilles.`,
  },
  antisuneCorners: {
    title: "Antisune : les mouvements des coins",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont voisines. Les couleurs de devant et de derrière sont opposées.`,
  },
  antisuneOpen: {
    title: "Antisune : ouvert au milieu",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont voisines. Les couleurs de devant et de gauche sont opposées.`,
  },
  antisuneLights: {
    title: "Antisune : vers les phares",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont opposées. Les couleurs de devant et de gauche sont pareilles.`,
  },
  antisuneLightsFirst: {
    title: "Antisune : depuis les phares",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont voisines. Les couleurs de devant et de derrière sont pareilles.`,
  },
  antisuneLong: {
    title: "Antisune : quarts de tour",
    hold: `${NO_YELLOW} à droite. Ses deux couleurs sont opposées. Les couleurs de devant et de derrière sont pareilles.`,
  },
};

export const cornerExplanations = {
  topCorners: ({ name }) =>
    `${cornerCases[name].hold} Fais \`${TOP_CORNERS[name]}\`. À la fin, tourne le haut si les coins ne correspondent pas encore.`,
};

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
      title: "Entraînement",
      text: [
        ...practice,
        "À la fin, tourne le haut jusqu'à ce que les coins correspondent.",
      ],
    },
    mixed: {
      title: "Entraînement : cubes au hasard",
      text: [
        `N'importe laquelle des sept formes peut venir. Tu connais maintenant ${known} des 40 cas.${
          known < 40
            ? " Pour les autres, rends le haut jaune, puis échange les coins, comme avant."
            : ""
        }`,
      ],
    },
  },
});

export const cornerLessons = {
  topCorners: {
    title: "Le haut et les coins ensemble",
    steps: {
      goal: {
        title: "Sauter une étape",
        text: [
          "Quand la croix jaune est là, un seul algorithme peut rendre le haut jaune et aussi mettre les coins à leur place. Il ne reste alors que les arêtes, avec les quatre cas que tu connais du niveau 2. Les cubeurs appellent ça le COLL.",
          "La croix est là toute seule dans une résolution sur huit. Si tu fais toujours la croix d'abord, tu peux t'en servir à chaque résolution.",
          "Ce niveau est un bonus. Tu n'en as pas besoin pour être rapide, et il ne compte pas dans ta progression. Chaque lot aide aussi sans les autres.",
        ],
      },
      colours: {
        title: "Pareilles, opposées ou voisines",
        text: [
          "Trouve d'abord la forme, comme au niveau 2 : Sune, Antisune, phares, T, nœud papillon, deux côtés ou un côté. Puis compare les couleurs sur les côtés des coins.",
          "Deux couleurs peuvent être pareilles. Elles peuvent être opposées : vert et bleu, ou orange et rouge. Toutes les autres sont voisines, comme vert et rouge.",
          "Regarde le cube : devant, les deux couleurs sont opposées, et derrière, elles sont pareilles.",
          "Chaque forme a un cas que ton algorithme du niveau 2 résout déjà. Tu connais donc 7 des 40 cas avant de commencer.",
        ],
      },
    },
  },

  cornersTwoSides: makePack({
    title: "Coins 1 : deux côtés",
    steps: [
      teach(
        "twoSame",
        "Tu connais ces mouvements. Ce sont les mouvements des coins du niveau 1 en miroir, deux fois.",
        ["Les mouvements des coins en miroir.", "Encore les mêmes."]
      ),
      teach(
        "twoNeighbours",
        "C'est un Sune, puis les mouvements des coins du niveau 1. Là où ils se rejoignent, `U2 R' R U'` devient juste `U`.",
        [
          "Le Sune, jusqu'à son dernier `R`.",
          "Les deux se rejoignent.",
          "Les mouvements des coins, sans leur premier `R U'`.",
        ]
      ),
      teach(
        "twoMixed",
        "`F` ouvre et `F'` ferme, comme dans la première croix jaune. Entre les deux, seuls le côté droit et le haut tournent.",
        [
          "`F` ouvre.",
          "`R U' R' U`",
          "`R U2 R' U'`",
          "Les quatre mouvements que tu connais.",
          "`F'` ferme.",
        ]
      ),
    ],
    practice: [
      "Tiens les côtés jaunes à gauche et à droite, puis regarde devant et derrière.",
      "Les couleurs sont opposées des deux côtés ? Alors ton algorithme du niveau 2 fait déjà tout.",
    ],
    known: 10,
  }),

  cornersLights: makePack({
    title: "Coins 2 : phares",
    steps: [
      teach(
        "lightsTurned",
        "Prends les phares du niveau 2 et tourne tout dans l'autre sens.",
        ["Jusqu'au premier `U2`.", "D'ici à la fin."]
      ),
      teach(
        "lightsBelow",
        "`D'` écarte un coin blanc au début, et `D` le ramène à la fin. Entre les deux, le haut et le côté droit font le travail.",
        ["L'étage blanc s'ouvre.", "`U R U R' U2`", "L'étage blanc se ferme."]
      ),
      teach(
        "lightsSunes",
        "Le Sune, puis le Sune dans l'autre sens. `R'` et `R'` ensemble font le `R2`.",
        ["Le Sune. Sa fin devient `R2`.", "Le Sune, dans l'autre sens."]
      ),
      teach(
        "lightsBowTie",
        "Deux que tu connais du niveau 2 : le nœud papillon, puis les phares. Là où ils se rejoignent, `R` et `R2` ensemble font `R'`.",
        [
          "Le nœud papillon, sans son dernier `R`.",
          "Le début des phares, avec `R'`.",
          "La fin des phares.",
        ]
      ),
      teach(
        "lightsLong",
        "`F` ouvre et `F'` referme. Entre les deux, seulement des quarts de tour du côté droit et du haut.",
        [
          "`F` ouvre.",
          "`R U' R' U`",
          "Le début d'un Sune.",
          "`R U' R'`",
          "`F'` ferme.",
        ]
      ),
    ],
    practice: [
      "Tiens les phares devant, puis regarde derrière et sur le côté droit.",
      "Opposées aux deux endroits ? Mets les phares derrière.",
      "Voisines aux deux endroits ? Mets aussi les phares derrière. Puis compare le coin devant à gauche avec le coin de derrière sur le côté gauche. S'ils montrent la même couleur, fais celui qui va dans l'autre sens. Si les couleurs sont opposées, ton algorithme du niveau 2 fait déjà tout.",
    ],
    known: 15,
  }),

  cornersT: makePack({
    title: "Coins 3 : le T",
    steps: [
      teach(
        "tTurned",
        "C'est le T du niveau 2, mais ses trois derniers mouvements viennent en premier.",
        ["La fin du T.", "Le début du T."]
      ),
      teach(
        "tMixed",
        "Le cas que tu viens d'apprendre, puis les mouvements des coins du niveau 1.",
        ["Le T dont la fin vient en premier.", "Les mouvements des coins."]
      ),
      teach(
        "tSame",
        "Le nœud papillon du niveau 2, puis le Sune dans l'autre sens. Là où ils se rejoignent, `R` et `R'` s'annulent.",
        [
          "Le nœud papillon, sans son dernier `R`.",
          "Le Sune, dans l'autre sens, sans son premier `R'`.",
        ]
      ),
      teach(
        "tAntisunes",
        "L'Antisune, puis l'Antisune dans l'autre sens. `R'` et `R'` ensemble font le `R2`.",
        ["L'Antisune. Sa fin devient `R2`.", "L'Antisune, dans l'autre sens."]
      ),
      teach(
        "tOpposite",
        "Le haut ne fait que des demi-tours. Les mêmes cinq mouvements viennent deux fois, mais la deuxième fois, le côté gauche tourne dans l'autre sens.",
        ["Commence par `L'`.", "`U2`", "Commence par `L`."]
      ),
    ],
    practice: [
      "Tiens le T à droite, puis compare les côtés gauche et droit.",
      "Pareilles d'un côté et opposées de l'autre ? Alors mets les deux coins jaunes du T devant.",
      "Voisines des deux côtés ? Compare les deux coins de devant : ce que celui de gauche montre sur son côté gauche, et ce que celui de droite montre devant. Si c'est la même couleur, la fin vient en premier. Si les couleurs sont opposées, ton T du niveau 2 fait déjà tout.",
    ],
    known: 20,
  }),

  cornersBowTie: makePack({
    title: "Coins 4 : le nœud papillon",
    steps: [
      teach("bowLights", "Ce sont les phares du niveau 2, à l'envers.", [
        "`R U2 R D`",
        "`R' U2 R D' R2`",
      ]),
      teach(
        "bowLightsTurned",
        "Pareil avec chaque mouvement dans l'autre sens.",
        ["`R' U2 R' D'`", "`R U2 R' D R2`"]
      ),
      teach(
        "bowQuarter",
        "Comme les phares, mais `U` et `U'` remplacent les deux `U2`.",
        ["Le premier quart de tour est `U`.", "Le deuxième est `U'`."]
      ),
      teach(
        "bowTwice",
        "`R U R'` vient deux fois, et le côté gauche s'écarte entre les deux.",
        [
          "La première fois.",
          "Le côté gauche recule.",
          "La deuxième fois.",
          "Le côté gauche revient.",
        ]
      ),
      teach(
        "bowLong",
        "C'est le long avec deux côtés, mais `R U' R' U` vient deux fois.",
        [
          "Le début d'un Sune.",
          "`R U' R' U`",
          "Et encore.",
          "La fin d'un Sune.",
        ]
      ),
    ],
    practice: [
      "Tiens à gauche un côté avec deux couleurs opposées. Compare sa couleur près de l'avant avec le coin devant à droite. Pareilles ? Alors c'est un des deux avec les phares.",
      "Opposées ? Si le jaune est face à toi devant à gauche, ton nœud papillon du niveau 2 fait déjà tout. Sinon, c'est celui avec les quarts de tour.",
      "Si aucun côté n'a de couleurs opposées, cherche deux côtés avec les deux mêmes couleurs.",
    ],
    known: 25,
  }),

  cornersOneSide: makePack({
    title: "Coins 5 : un côté",
    steps: [
      teach(
        "oneOpen",
        "Ouvre un Sune au milieu, et mets-y huit mouvements. Là, les côtés gauche et droit tournent à tour de rôle, avec un tour du haut après chacun.",
        [
          "La première moitié du Sune.",
          "`L' U R U'`",
          "`L U' R' U`",
          "La deuxième moitié du Sune.",
        ]
      ),
      teach(
        "oneAntisune",
        "Les mouvements des coins du niveau 1 en miroir, puis l'Antisune. Là où ils se rejoignent, `U R' R U2` devient juste `U'`.",
        [
          "Les mouvements des coins en miroir, sans la fin.",
          "Les deux se rejoignent.",
          "L'Antisune, sans son premier `R U2`.",
        ]
      ),
      teach(
        "oneSuneBack",
        "Encore les mouvements des coins en miroir, puis le Sune dans l'autre sens.",
        [
          "Les mouvements des coins en miroir. Leur fin devient `R2`.",
          "Le Sune, dans l'autre sens.",
        ]
      ),
      teach(
        "oneSune",
        "Le cas que tu viens d'apprendre, avec chaque mouvement dans l'autre sens. Il finit donc par le Sune que tu connais.",
        ["Les mouvements des coins, dans l'autre sens.", "Le Sune."]
      ),
      teach(
        "oneMixed",
        "Tu connais le milieu du premier lot. Là, `U'` venait avant le dernier `F'`. Ici, `U` vient après le premier `F`.",
        [
          "`F` ouvre, et `U` suit.",
          "`R U' R' U`",
          "`R U2 R' U'`",
          "`R U R'`",
          "`F'` ferme.",
        ]
      ),
    ],
    practice: [
      "Regarde le côté opposé aux deux autocollants jaunes : ses couleurs sont-elles pareilles, opposées ou voisines ?",
      "Opposées, et les deux dernières couleurs sont pareilles ? Alors ton algorithme du niveau 2 fait déjà tout.",
    ],
    known: 30,
  }),

  cornersSune: makePack({
    title: "Coins 6 : le Sune",
    steps: [
      teach(
        "suneCorners",
        "Ce sont les mouvements des coins du niveau 1, sans le `U` du début. Ils sont aussi courts que le Sune.",
        ["`R U' L' U`", "`R' U' L`"]
      ),
      teach(
        "suneOpen",
        "Commence un Sune, puis fais les mouvements des coins en miroir. Seul leur dernier `U` devient `U2`.",
        [
          "Le début d'un Sune.",
          "Les mouvements des coins en miroir, avec un `U2`.",
        ]
      ),
      teach("suneLights", "Commence un Sune, puis continue comme les phares.", [
        "Le début d'un Sune.",
        "Le début des phares.",
        "`R D' R2`",
      ]),
      teach(
        "suneLightsFirst",
        "Cette fois, les phares dans l'autre sens viennent en premier, et la fin d'un Antisune à l'envers suit.",
        ["Le début des phares, dans l'autre sens.", "`R' D R2`", "`U R' U R`"]
      ),
      teach(
        "suneLong",
        "Commence un Sune, puis ne fais que des quarts de tour.",
        ["Le début d'un Sune.", "`R U' R D`", "`R' U' R D' R2`"]
      ),
    ],
    practice: [
      "Trouve le côté sans jaune, et compare ses deux couleurs. Puis compare les couleurs seules des trois autres côtés : deux d'entre elles sont pareilles ou opposées.",
      "Voisines, et la même couleur sur deux côtés qui se touchent ? Alors ton Sune du niveau 2 fait déjà tout.",
    ],
    known: 35,
  }),

  cornersAntisune: makePack({
    title: "Coins 7 : l'Antisune",
    steps: [
      teach(
        "antisuneCorners",
        "Les mouvements des coins du niveau 1 en miroir. Tu les as utilisés dans les lots précédents.",
        ["`L' U R U'`", "`L U R'`"]
      ),
      teach(
        "antisuneOpen",
        "Le Sune ouvert au milieu, avec chaque mouvement dans l'autre sens.",
        [
          "`R' U' R U'`",
          "Les mouvements des coins, dans l'autre sens, avec un `U2`.",
        ]
      ),
      teach(
        "antisuneLights",
        "Le Sune qui va vers les phares, avec chaque mouvement dans l'autre sens.",
        ["`R' U' R U'`", "Les phares, dans l'autre sens.", "`R' D R2`"]
      ),
      teach(
        "antisuneLightsFirst",
        "Le Sune qui part des phares, avec chaque mouvement dans l'autre sens. Il commence donc comme les phares que tu connais.",
        ["Le début des phares.", "`R D' R2`", "`U' R U' R'`"]
      ),
      teach("antisuneLong", "Le Sune avec les quarts de tour, à l'envers.", [
        "`R2 D R' U R`",
        "`D' R' U R'`",
        "La fin d'un Antisune.",
      ]),
    ],
    practice: [
      "Tiens toujours le côté sans jaune à droite. Compare ses deux couleurs, puis les couleurs seules des trois autres côtés.",
      "Voisines, et les couleurs de devant et de gauche sont pareilles ? Alors ton Antisune du niveau 2 fait déjà tout. Pour lui, tiens le côté sans jaune derrière.",
    ],
    known: 40,
  }),

  solveWithCorners: {
    title: "Ta résolution complète, avec les coins",
    steps: {
      full: {
        title: "Profite de ce que le cube te donne",
        text: [
          "Après les paires, regarde le haut. La croix jaune est déjà là ? Alors fais le haut jaune et les coins ensemble, et il ne reste que les arêtes. Sinon, résous-le comme au niveau 4.",
          "Ne cherche pas longtemps. Si tu ne vois pas le cas tout de suite, ton algorithme pour le haut jaune est tout aussi bon.",
        ],
      },
    },
  },
};
