// The French words of the second extra level. They belong to fr.js.
import { WINTER_TOP } from "./winterTop.js";

const PLACES = {
  front: "devant",
  right: "à droite",
  back: "derrière",
  left: "à gauche",
  up: "en haut",
};

const describeCorners = (name) =>
  name
    .match(/[A-Za-z][a-z]*/g)
    .map((part) => PLACES[part.toLowerCase()])
    .join(", ");

const capitalise = (text) => text[0].toUpperCase() + text.slice(1);

export const winterCases = Object.fromEntries(
  Object.keys(WINTER_TOP).map((name) => [
    name,
    {
      title: capitalise(describeCorners(name)),
      hold: `Tiens la paire devant, à gauche. Les autres coins, depuis devant à droite en passant par l'arrière, montrent du jaune comme ceci : ${describeCorners(name)}.`,
    },
  ])
);

export const winterExplanations = {
  winterTop: ({ name }) =>
    `La dernière paire est formée et la croix jaune est là, donc un seul algorithme fait les deux. ${winterCases[name].hold} Fais \`${WINTER_TOP[name]}\`.`,
  winterPlain: () =>
    "La dernière paire est formée. Les trois coins montrent du jaune devant, en haut et en haut, donc `R U' R'` suffit pour rendre tout le haut jaune.",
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
    practice: { title: "Entraînement", text: practice },
    mixed: {
      title: "Entraînement : cubes au hasard",
      text: [
        `N'importe lequel des 27 cas peut venir, et tu en connais maintenant ${known}.${
          known < 27
            ? " Pour les autres, insère la paire avec `R U' R'` et rends le haut jaune ensuite."
            : " C'est tout !"
        }`,
      ],
    },
  },
});

export const winterLessons = {
  winterTop: {
    title: "La dernière paire en fait plus",
    steps: {
      goal: {
        title: "Deux étapes en une",
        text: [
          "Trois paires sont insérées, et la dernière est formée en haut. La croix jaune est là aussi. Tu peux alors insérer la paire et rendre tout le haut jaune en même temps. Les cubeurs appellent ça la Winter Variation.",
          "Ensuite, un algorithme du niveau 3 résout le cube.",
          "La croix est là toute seule dans une résolution sur huit. Ce niveau est un bonus : tu n'en as pas besoin pour être rapide, et il ne compte pas dans ta progression.",
        ],
      },
      look: {
        title: "Regarde trois coins",
        text: [
          "Tiens le cube pour que la paire soit devant à gauche, et sa place devant à droite.",
          "Regarde maintenant les trois autres coins du haut. Commence devant à droite, et passe par l'arrière jusqu'à gauche. Où chacun montre-t-il du jaune ?",
          "Ici, c'est : à droite, à droite, en haut. Chaque cas a un nom comme ça.",
        ],
      },
      plain: {
        title: "Un cas est gratuit",
        text: [
          "`R U' R'`",
          "C'est comme ça que tu insères toujours cette paire. Si les coins disent devant, en haut, en haut, cela rend déjà tout le haut jaune.",
          "Dans tous les autres cas, `R U' R'` laisse des coins mal orientés. Les lots montrent quoi faire à la place.",
        ],
        notes: [
          "`R` ouvre la place.",
          "`U'` amène la paire au-dessus.",
          "`R'` referme, et le haut est jaune.",
        ],
      },
    },
  },

  winterInserts: makePack({
    title: "Dernière paire 1 : seulement insérer",
    steps: [
      teach(
        "rightRightUp",
        "Seulement quatre mouvements. La paire va d'abord à gauche, puis le haut tourne deux fois pendant que la place est ouverte.",
        ["La paire va à gauche.", "Ouvre, tourne deux fois, ferme."]
      ),
      teach(
        "upUpLeft",
        "Les quatre mouvements que tu connais, puis la paire s'insère comme toujours.",
        ["Les quatre mouvements. La paire reste formée.", "Insère la paire."]
      ),
      teach(
        "upRightBack",
        "D'abord `U R U' R'`, puis les quatre mouvements du premier cas.",
        ["La paire s'éloigne et revient.", "Le premier cas : `U R U2 R'`."]
      ),
      teach(
        "rightBackLeft",
        "Les quatre mouvements deux fois, puis la paire s'insère comme toujours.",
        ["Les quatre mouvements.", "Encore les mêmes.", "Insère la paire."]
      ),
      teach(
        "frontBackBack",
        "`U R U' R'` deux fois, puis les quatre mouvements du premier cas.",
        ["`U R U' R'`", "Encore les mêmes.", "Le premier cas : `U R U2 R'`."]
      ),
      teach(
        "upUpBack",
        "Le côté droit s'ouvre et se ferme trois fois, avec `U2` entre les deux. Seule la dernière fois est différente.",
        [
          "`U' R U' R'`",
          "`U2`, et encore les mêmes.",
          "`U2`, et maintenant `R U R'`.",
        ]
      ),
    ],
    practice: [
      "Tourne le haut jusqu'à ce que la paire soit devant à gauche. Puis lis les trois coins : devant à droite, derrière à droite, derrière à gauche.",
      "Tous ces cas n'utilisent que `R` et `U`.",
    ],
    known: 7,
  }),

  winterSunes: makePack({
    title: "Dernière paire 2 : avec un Sune",
    steps: [
      teach(
        "frontRightBack",
        "Insère la paire comme toujours. Puis un `U'`, et le Sune.",
        ["La paire s'insère.", "Le haut tourne une fois.", "Le Sune."]
      ),
      teach(
        "upBackLeft",
        "Pareil avec l'Antisune : la paire, un `U'`, et l'Antisune.",
        ["La paire s'insère.", "Le haut tourne une fois.", "L'Antisune."]
      ),
      teach(
        "upBackUp",
        "Cette fois, le haut tourne dans l'autre sens, puis vient le Sune avec chaque mouvement dans l'autre sens.",
        [
          "La paire s'insère.",
          "Le haut tourne une fois, dans le sens des aiguilles d'une montre.",
          "Le Sune, dans l'autre sens.",
        ]
      ),
      teach(
        "frontBackLeft",
        "La paire s'insère, et le Sune dans l'autre sens commence tout de suite. `R'` et `R'` ensemble font le `R2`.",
        [
          "La paire s'insère, avec un `R'` de plus.",
          "Le reste du Sune, dans l'autre sens.",
        ]
      ),
      teach(
        "rightRightBack",
        "Ici, c'est l'Antisune qui commence tout de suite, avec chaque mouvement dans l'autre sens.",
        [
          "La paire s'insère, avec un `R'` de plus.",
          "Le reste de l'Antisune, dans l'autre sens.",
        ]
      ),
      teach(
        "frontUpLeft",
        "La paire s'insère avec `U R U2 R'`, puis vient le Sune dans l'autre sens.",
        [
          "`U R U2 R'`, avec un `R'` de plus.",
          "Le reste du Sune, dans l'autre sens.",
        ]
      ),
      teach(
        "rightBackBack",
        "La paire s'insère avec `U R U2 R'`, puis vient l'Antisune dans l'autre sens.",
        [
          "`U R U2 R'`, avec un `R'` de plus.",
          "Le reste de l'Antisune, dans l'autre sens.",
        ]
      ),
    ],
    practice: [
      "Chacun insère la paire, puis fait un Sune ou un Antisune. Ce que tu gagnes : pas besoin de t'arrêter pour regarder de nouveau.",
      "Ceux-ci aussi n'utilisent que `R` et `U`.",
    ],
    known: 14,
  }),

  winterLeft: makePack({
    title: "Dernière paire 3 : la gauche aide",
    steps: [
      teach(
        "upUpUp",
        "Les trois coins sont déjà bons, donc seul le quatrième a besoin d'aide. `L'` ouvre, `R U R'` travaille au milieu, et `L` ferme.",
        ["Le côté gauche s'ouvre.", "`R U R'` au milieu.", "Et on revient."]
      ),
      teach(
        "rightUpLeft",
        "Les mouvements des coins du niveau 1 en miroir, mais sans le dernier `U`.",
        [
          "Le côté gauche s'ouvre.",
          "Le côté droit s'ouvre.",
          "Les deux se ferment, la gauche d'abord.",
        ]
      ),
      teach(
        "rightUpUp",
        "La même idée, mais le côté gauche tourne dans l'autre sens.",
        [
          "Le côté gauche s'ouvre.",
          "Le côté droit s'ouvre.",
          "Les deux se ferment, la gauche d'abord.",
        ]
      ),
      teach(
        "rightUpBack",
        "Gauche, droite, et encore gauche. Le côté droit se ferme en dernier, avec la paire dedans.",
        [
          "Le côté gauche s'ouvre.",
          "Le côté droit s'ouvre, le gauche se ferme.",
          "`U2`, et la paire est insérée.",
        ]
      ),
      teach(
        "rightBackUp",
        "`L'` reste ouvert longtemps. Entre-temps, seuls le côté droit et le haut tournent.",
        [
          "Le côté gauche s'ouvre.",
          "`R U' R' U' R U'`",
          "Les deux se ferment, la gauche d'abord.",
        ]
      ),
      teach(
        "rightRightLeft",
        "`R'` et `L` ouvrent, `L'` et `R'` ferment, et il y a un `R2` au milieu. Le haut tourne une fois entre chaque.",
        [
          "`R'` et `L` ouvrent, avec le haut entre les deux.",
          "Le milieu.",
          "`L'` et `R'` ferment.",
        ]
      ),
      teach(
        "frontUpBack",
        "Les premiers mouvements séparent la paire. Puis `L` la reforme, et `R U' R'` marche comme toujours.",
        [
          "La paire se sépare.",
          "Le côté gauche s'ouvre et la reforme, puis `R U' R'`.",
          "Le côté gauche se ferme.",
        ]
      ),
    ],
    practice: [
      "Tous ont un `L` ou un `L'` qui ouvre, et un autre qui referme.",
      "Dans cinq des sept, le coin derrière à droite montre déjà du jaune en haut.",
    ],
    known: 21,
  }),

  winterHelpers: makePack({
    title: "Dernière paire 4 : les assistants",
    steps: [
      teach(
        "upRightUp",
        "`D` écarte la place et `D'` la ramène. Entre les deux, `R' U' R` fait le travail.",
        ["L'étage blanc s'ouvre.", "`R' U' R`", "L'étage blanc se ferme."]
      ),
      teach("frontRightUp", "L'inverse : `D'` d'abord et `D` ensuite.", [
        "L'étage blanc s'ouvre.",
        "L'étage blanc se ferme.",
        "La paire est insérée.",
      ]),
      teach(
        "frontRightLeft",
        "Le milieu des phares du niveau 2 est dedans : `D R' U2 R D'`.",
        [
          "La place s'ouvre.",
          "L'étage blanc s'ouvre, et `U2`.",
          "L'étage blanc se ferme.",
        ]
      ),
      teach(
        "upBackBack",
        "De nouveau seulement `R` et `U`, mais avec trois `R2`. Fais-le lentement jusqu'à ce que tes doigts le connaissent.",
        [
          "La place s'ouvre, et un `R2`.",
          "Encore deux `R2`, avec `U'` entre les deux.",
          "`U2`, et le dernier `R`.",
        ]
      ),
      teach(
        "upRightLeft",
        "`F'` ouvre et `F` ferme. Entre les deux, `U2` vient deux fois.",
        ["`F'` ouvre.", "`U2 R' U2`", "`F` ferme."]
      ),
      teach(
        "frontBackUp",
        "Après le premier tour du haut, c'est le cas précédent à l'envers. Donc encore `F'` ouvre et `F` ferme.",
        ["`F'` ouvre.", "`U2 R U2`", "`F` ferme."]
      ),
    ],
    practice: [
      "Les trois premiers utilisent l'étage blanc, et les deux derniers l'avant. Celui du milieu n'utilise que `R` et `U`.",
    ],
    known: 27,
  }),

  winterSolve: {
    title: "La fin d'une résolution",
    steps: {
      full: {
        title: "Décide, puis termine",
        text: [
          "La dernière paire est formée. La croix jaune est là ? Alors lis les trois coins et fais les deux d'un coup. Sinon, insère la paire avec `R U' R'` et rends le haut jaune comme au niveau 4.",
          "Après ça, termine avec le niveau 3. Ne t'arrête pas pour un cas que tu ne reconnais pas tout de suite.",
        ],
      },
    },
  },
};
