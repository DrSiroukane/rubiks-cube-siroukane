// The French words of the lessons about a pyramid, which belong to fr.js.
import { getShownLetter } from "../pyramid/pyramidColours.js";
import { quiz as quizOfCube } from "./frQuestions.js";

const colours = { D: "jaune", F: "verte", L: "rouge", R: "bleue" };
const colourOfSticker = { F: "vert", L: "rouge", R: "bleu" };

const nameColours = (piece) =>
  [...piece].map((letter) => colours[getShownLetter(letter)]).join(" et ");

const KINDS = {
  4: "C'est une pointe : elle est tout au bout d'un coin.",
  3: "C'est un centre : il a 3 autocollants, juste sous une pointe.",
  2: "C'est une arête : elle a 2 autocollants.",
};

const sayKind = ({ count }) => KINDS[count];

const cornerQuestion = {
  ask: ({ letter }) => `Touche le coin que \`${letter}\` fait tourner.`,
  right: ({ letter }) => `Oui ! \`${letter}\` fait tourner ce coin.`,
  wrong:
    "Pas celui-là. `U` est en haut (up), `L` à gauche (left), `R` à droite (right), et `B` derrière (back).",
};

export const pyramidQuestions = {
  pyraTip: {
    ask: "Touche une pointe.",
    right:
      "Oui ! Une pointe est la plus petite pièce, et elle peut tourner seule.",
    wrong: sayKind,
  },
  pyraCentre: {
    ask: "Touche un centre.",
    right: "Oui ! Un centre est juste sous une pointe, et il a 3 autocollants.",
    wrong: sayKind,
  },
  pyraEdge: {
    ask: "Touche une arête.",
    right: "Oui ! Une arête a 2 autocollants.",
    wrong: sayKind,
  },
  pyraFrontCorner: cornerQuestion,
  pyraFarCorner: cornerQuestion,
};

const PUT_EDGE = ({ piece }) =>
  `L'emplacement vide est en bas devant, pour l'arête ${nameColours(piece)}. Tourne le haut jusqu'à ce que son autocollant ${colourOfSticker[getShownLetter(piece.replace("D", ""))]} soit face à toi.`;

export const pyramidExplanations = {
  pyraTip: () =>
    "Cette pointe ne va pas avec le centre juste en dessous. Un tour suffit. Sa petite lettre ne tourne que la pointe.",
  pyraCentre: () =>
    "L'autocollant jaune de ce centre n'est pas encore en bas. Tourne son coin une fois.",
  pyraFromLeft: (note) =>
    `${PUT_EDGE(note)} L'arête est à gauche : \`R U' R'\`.`,
  pyraFromRight: (note) =>
    `${PUT_EDGE(note)} L'arête est à droite : \`L' U L\`.`,
  pyraOut: ({ piece }) =>
    `L'arête ${nameColours(piece)} est déjà en bas, mais pas comme il faut. Tiens-la devant et fais \`R U' R'\` : elle remonte.`,
  pyraMatch: () =>
    "Tourne le haut jusqu'à ce que les couleurs du centre du haut correspondent aux côtés en dessous.",
  pyraCycle: () =>
    "Aucune arête du haut n'est à sa place finale. `R U R' U R U R'` les fait tourner toutes les trois, et elles y sont.",
  pyraCycleTwice: () =>
    "Aucune arête du haut n'est à sa place finale. Fais `R U R' U R U R'` et regarde de nouveau. Cette fois, il faut faire les mouvements deux fois.",
  pyraFlipTwo: () =>
    "Deux arêtes sont retournées. Tiens-les à gauche et à droite de la face avant, avec l'arête finie derrière. Puis fais `R' L R L' U L' U' L`.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Réponds en touchant la pyramide. Fais-la glisser pour voir les autres côtés. Prends ton temps : une mauvaise réponse n'est pas grave.",
  ],
};

export const pyramidLessons = {
  pyraMeet: {
    title: "Découvre la pyramide",
    steps: {
      shape: {
        title: "Quatre côtés, quatre couleurs",
        text: [
          "Voici le Pyraminx : un cousin du cube, avec seulement 4 côtés. Chaque côté a sa couleur : vert, rouge, bleu et jaune.",
          "Il a l'air plus difficile qu'un cube, mais il est bien plus facile. Beaucoup d'enfants l'apprennent en un après-midi.",
          "Tu en as un vrai ? Prends-le dans ta main et compare.",
        ],
      },
      tips: {
        title: "Les 4 pointes",
        text: [
          "Maintenant, seules les pointes ont leurs couleurs. Chaque coin finit par une pointe.",
          "Une pointe tourne seule et ne déplace rien d'autre. Les pointes ne sont donc jamais un problème : un tour, et elles sont bonnes.",
        ],
      },
      centres: {
        title: "Les 4 centres",
        text: [
          "Juste sous chaque pointe, il y a un centre, avec 3 autocollants. Il tourne sur place, mais il ne va jamais à un autre coin.",
          "Les centres te montrent donc quelles couleurs vont ensemble à cet endroit.",
        ],
      },
      edges: {
        title: "Les 6 arêtes",
        text: [
          "Entre les coins, il y a les arêtes, avec 2 autocollants chacune. Il n'y en a que 6.",
          "Ce sont les seules pièces qui voyagent. Résoudre la pyramide, c'est amener 6 arêtes à leur place finale.",
        ],
      },
      hold: {
        title: "Comment la tenir",
        text: [
          "Dans ces leçons, le jaune est toujours en bas, comme le sol. Le vert est devant toi, le rouge à gauche et le bleu à droite.",
          "Sur certaines pyramides, les couleurs sont à d'autres endroits. Ça ne change rien : choisis un côté à mettre en bas, et il prend la place du jaune.",
        ],
      },
      quiz,
    },
  },
  pyraMoves: {
    title: "Lis les mouvements",
    steps: {
      letters: {
        title: "Une lettre pour chaque coin",
        text: [
          "Une lettre tourne un coin : sa pointe, son centre et les 3 arêtes autour.",
          "Regarde bien en face de la pointe de ce coin. La lettre seule le tourne dans le sens des aiguilles d'une montre. Avec un `'`, il tourne dans l'autre sens.",
        ],
        notes: [
          "`U` est le coin du haut (up). `U'` le ramène.",
          "`L` est le coin gauche (left). `L'` le ramène.",
          "`R` est le coin droit (right). `R'` le ramène.",
          "`B` est le coin de derrière (back). `B'` le ramène.",
        ],
      },
      three: {
        title: "Trois fois, c'est un tour complet",
        text: [
          "Un coin n'a que 3 positions. Après trois tours dans le même sens, tout est comme avant.",
          "Deux tours dans un sens font donc la même chose qu'un tour dans l'autre. C'est pour ça qu'il n'en faut jamais plus d'un.",
        ],
        notes: [
          "Une fois.",
          "Deux fois : il manque un tour.",
          "Trois fois : c'est résolu.",
        ],
      },
      small: {
        title: "Petites lettres : seulement la pointe",
        text: [
          "Une petite lettre ne tourne que la pointe de ce coin. Rien d'autre ne bouge.",
        ],
        notes: [
          "`u` tourne la pointe du haut, et `u'` la ramène.",
          "`l` tourne la pointe gauche.",
          "`r` tourne la pointe droite.",
          "Compare : le grand `R` tourne tout le coin.",
        ],
      },
      quiz,
      whole: {
        title: "Tourne toute la pyramide",
        text: [
          "`y` tourne toute la pyramide dans tes mains. Rien ne se mélange : ça amène seulement un autre côté devant, et le jaune reste en bas.",
        ],
        notes: [
          "`y` tourne la pyramide comme `U`. Le bleu vient devant.",
          "`y'` la ramène.",
        ],
      },
      practice: {
        title: "Ton premier tour",
        text: [
          "Cette pyramide est à un mouvement d'être résolue. Trouve le coin ou la pointe qui ne va pas, et tourne-le.",
          "Glisse le doigt dessus, ou fais glisser la souris : sur une pointe, seule la pointe tourne, et en dessous, tout le coin. Ou utilise les boutons.",
          "Tourné dans le mauvais sens ? Continue dans le même sens, et c'est bon.",
        ],
      },
    },
  },
  pyraTips: {
    title: "1. Pointes et centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "D'abord les pièces faciles. Chaque pointe va avec le centre juste en dessous, et les 3 centres du bas montrent leur jaune en bas.",
          "Chacun n'a besoin que d'un tour au plus. Les arêtes grises ne comptent pas encore.",
        ],
      },
      tips: {
        title: "Tourne les pointes",
        text: [
          "Regarde une pointe et le centre juste en dessous. De chaque côté, les deux doivent avoir la même couleur.",
          "Sinon, tourne la pointe une fois. Si ça ne va toujours pas, tourne-la encore une fois.",
        ],
        notes: [
          "`u'` : la pointe du haut est bonne.",
          "`l` : la pointe gauche est bonne.",
          "`r` : la pointe droite est bonne.",
        ],
      },
      centres: {
        title: "Le jaune en bas",
        text: [
          "Maintenant les 3 coins du bas : à gauche, à droite et derrière. Chaque centre y a un autocollant jaune.",
          "Tu vois ce jaune sur un côté ? Alors tourne le coin jusqu'à ce qu'il soit en bas.",
          "Le centre du haut n'a pas de jaune. On le tournera plus tard.",
        ],
        notes: [
          "`L'` amène en bas le jaune du centre gauche.",
          "`R` fait la même chose à droite.",
          "`B` fait la même chose derrière.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne les pointes jusqu'à ce qu'elles soient bonnes, et les 3 centres du bas jusqu'à ce que leur jaune soit en bas. Les petites lettres ne tournent qu'une pointe.",
        ],
      },
      mixed: {
        title: "Entraînement : pyramides au hasard",
        text: [
          "Cette pyramide est complètement mélangée. Fais pareil : d'abord les pointes, puis les 3 coins du bas.",
        ],
      },
    },
  },
  pyraBottom: {
    title: "2. Le côté jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tu regardes par en dessous. Tout le côté jaune est fini, et les couleurs autour correspondent aussi.",
          "Les centres sont déjà bons, il ne manque donc que 3 arêtes jaunes.",
        ],
      },
      find: {
        title: "Quelle arête va là ?",
        text: [
          "Regarde l'emplacement vide en bas devant. Les centres à sa gauche et à sa droite sont verts, il lui faut donc l'arête jaune et verte.",
          "Ici, cette arête est en haut, à gauche de la face avant. Son autocollant vert est face à toi, et le jaune regarde à gauche.",
        ],
      },
      fromLeft: {
        title: "Depuis la gauche : trois mouvements",
        text: [
          "L'autocollant vert est face à toi, et l'arête est à gauche. Alors fais `R U' R'`.",
        ],
        notes: [
          "`R` ouvre l'emplacement : le coin droit monte.",
          "`U'` y amène l'arête.",
          "`R'` descend l'arête. C'est fait !",
        ],
      },
      fromRight: {
        title: "Depuis la droite : comme dans un miroir",
        text: [
          "L'autocollant vert est face à toi, et l'arête est à droite. Alors fais `L' U L`.",
        ],
        notes: [
          "`L'` ouvre l'emplacement : le coin gauche monte.",
          "`U` y amène l'arête.",
          "`L` descend l'arête. C'est fait !",
        ],
      },
      turnFirst: {
        title: "Le jaune est face à toi ? Tourne le haut",
        text: [
          "C'est la bonne arête, mais son autocollant jaune est face à toi. Ou elle est derrière, où tu ne la vois pas de devant.",
          "Tourne le haut jusqu'à ce que l'autocollant vert soit face à toi. Ça marche toujours. L'arête est alors à gauche ou à droite, et tu connais les mouvements.",
        ],
        notes: [
          "`U'` amène l'arête à droite, et maintenant le vert est face à toi.",
          "`L' U L`, comme avant.",
        ],
      },
      stuck: {
        title: "Déjà en bas, mais fausse ?",
        text: [
          "Parfois, une arête jaune est déjà en bas, mais retournée ou au mauvais endroit. Tiens-la devant et fais `R U' R'`. Ça la fait remonter.",
          "Puis mets-la en place comme les autres.",
        ],
        notes: [
          "Cette arête est à sa place finale, mais retournée. `R U' R'` la fait sortir.",
          "Tourne le haut jusqu'à ce que le vert soit face à toi.",
          "L'arête est à droite : `L' U L`.",
        ],
      },
      practice: {
        title: "Entraînement : une arête",
        text: [
          "Il manque une arête jaune. L'emplacement vide n'est pas devant ? Tourne toute la pyramide avec `y`.",
          "Tourne le haut jusqu'à ce que cette arête montre devant la couleur de la face avant. À gauche : `R U' R'`. À droite : `L' U L`.",
        ],
      },
      mixed: {
        title: "Entraînement : tout le côté jaune",
        text: [
          "Les pointes et les centres sont faits. Mets en place les 3 arêtes jaunes, l'une après l'autre. Amène l'emplacement vide suivant devant avec `y`.",
        ],
      },
    },
  },
  pyraPlaces: {
    title: "3. Les trois dernières arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il ne reste que 3 arêtes, toutes en haut. Maintenant, chacune va à sa place finale : entre les deux côtés qui ont ses couleurs.",
          "Une arête peut encore être retournée. On corrige ça à la dernière étape.",
        ],
      },
      match: {
        title: "D'abord, tourne bien le haut",
        text: [
          "Regarde le centre du haut. Tourne le haut jusqu'à ce que ses couleurs correspondent aux côtés en dessous.",
          "Puis regarde les 3 arêtes. Soit elles sont toutes à leur place finale, soit aucune ne l'est.",
        ],
        notes: [
          "Maintenant, le vert est au-dessus du vert, le rouge au-dessus du rouge et le bleu au-dessus du bleu.",
        ],
      },
      once: {
        title: "Sept mouvements qui font tourner",
        text: [
          "Aucune arête n'est à sa place finale ? Alors fais `R U R' U R U R'`. Les 3 arêtes changent de place en rond, et tout le reste ne bouge pas.",
          "Peu importe quel côté est devant, du moment que le jaune est en bas.",
        ],
        notes: [
          "`R U R'` : les arêtes quittent leur place.",
          "`U` fait avancer le haut.",
          "Encore `R U R'`. Les 3 arêtes sont à leur place finale.",
        ],
      },
      twice: {
        title: "Toujours pas ? Encore une fois",
        text: [
          "Les arêtes ne tournent que dans un sens. Si elles doivent aller dans l'autre sens, fais les mêmes mouvements deux fois.",
          "Tu n'as pas besoin de le savoir avant : fais-les une fois et regarde de nouveau.",
        ],
        notes: [
          "Une fois : toujours aucune arête à sa place finale.",
          "La deuxième fois : maintenant, elles y sont toutes.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne le haut jusqu'à ce que son centre soit bon. Puis fais `R U R' U R U R'` une ou deux fois.",
        ],
      },
      mixed: {
        title: "Entraînement : pyramides au hasard",
        text: [
          "Le côté jaune est fait. Amène les 3 dernières arêtes à leur place finale. Certaines peuvent rester retournées.",
        ],
      },
    },
  },
  pyraFlip: {
    title: "4. Deux arêtes retournées",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Toutes les arêtes sont à leur place finale. Maintenant, soit la pyramide est résolue, soit exactement 2 arêtes sont retournées. Il n'y en a jamais une seule.",
        ],
      },
      moves: {
        title: "Huit mouvements pour retourner les deux",
        text: [
          "Tiens les deux arêtes retournées à gauche et à droite de la face avant. L'arête finie est derrière.",
          "Puis fais `R' L R L' U L' U' L`.",
        ],
        notes: [
          "`R' L R L'` : droite, gauche, retour à droite, retour à gauche.",
          "`U L' U' L` : haut, gauche, retour en haut, retour à gauche. Résolu !",
        ],
      },
      holding: {
        title: "D'abord, tiens-la comme il faut",
        text: [
          "Ici, une arête finie est devant. Tourne toute la pyramide jusqu'à ce que cette arête soit derrière.",
          "Alors les deux arêtes retournées sont devant toi, une de chaque côté.",
        ],
        notes: [
          "`y` amène l'arête finie derrière.",
          "Maintenant, les quatre premiers mouvements.",
          "Et les quatre derniers. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne la pyramide avec `y` jusqu'à ce que l'arête finie soit derrière. Puis fais `R' L R L' U L' U' L`.",
        ],
      },
      mixed: {
        title: "Entraînement : pyramides au hasard",
        text: [
          "Chaque arête est à sa place finale, mais 2 sont retournées. Regarde d'abord de tous les côtés, puis finis la pyramide !",
        ],
      },
    },
  },
  pyraSolve: {
    title: "Ta première résolution entière",
    steps: {
      full: {
        title: "Résous toute la pyramide",
        text: [
          "Tu connais maintenant toutes les étapes. Voici une pyramide mélangée : résous-la du début à la fin.",
          "La liste montre quelles étapes sont faites. Une coche peut disparaître au milieu d'une suite de mouvements et revenir à la fin.",
          "Tu en as une vraie ? Mélange-la, et fais pareil dans tes mains.",
        ],
      },
    },
  },
};

// Typing in the colours of a real pyramid. The rest is the same as for a cube.
export const ownPyramid = {
  sideTitle: (number, side) => `Face ${number} sur 4 : ${side}`,
  howToHold: {
    F: "Les centres sont les pièces juste sous les pointes. L'un d'eux n'a pas de jaune : tiens ce coin en haut. Choisis une face comme avant, et retiens-la.",
    R: "Tourne toute la pyramide vers la gauche, pour avoir sa face droite devant toi. Le haut reste en haut.",
    L: "Tourne-la encore vers la gauche. Le haut reste en haut.",
    D: "Reviens à l'avant. Puis bascule le bas vers toi, pour qu'un coin pointe vers le bas.",
  },
  confirmClear: "Effacer toutes les couleurs de cette pyramide ?",
  solveNow: "Compare avec ta pyramide, puis lance la résolution.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} : cette couleur est là ${count} fois, mais il en faut ${needed}. Compare encore chaque face avec ta pyramide.`,
    noSuchPiece:
      "Les autocollants marqués ont des couleurs qui ne sont jamais ensemble comme ça sur une pièce. Compare-les encore avec ta pyramide.",
    twice:
      "Deux des pièces marquées ont les mêmes couleurs, mais chaque pièce n'existe qu'une fois. Compare-les encore avec ta pyramide.",
    flippedEdge:
      "Toutes les pièces sont là, mais une arête est à l'envers, et aucun mouvement ne peut faire ça. Compare encore les arêtes avec ta pyramide. Si elles sont justes, quelqu'un a démonté la pyramide. Sors n'importe quelle arête, retourne-la, et corrige ses couleurs ici.",
    swappedPieces:
      "Toutes les pièces sont là, mais deux arêtes ont échangé leurs places, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ta pyramide. Si tout est juste, quelqu'un a démonté la pyramide. Sors deux arêtes, échange-les, et corrige leurs couleurs ici.",
  },
  finished:
    "Cette pyramide est résolue. Pour en résoudre une autre, change les couleurs.",
  check: {
    title: "La tienne est-elle comme celle-ci ?",
    holdMiniAtStart:
      "Tiens ta pyramide comme celle-ci. Le coin du haut est celui qui n'a pas de jaune juste sous sa pointe. Puis tourne-la jusqu'à ce que l'avant soit pareil.",
    holdMini: "Tiens ta pyramide de la même façon que celle-ci.",
    look: "Compare toutes les faces que tu vois. Le bouton à côté de la pyramide montre les autres.",
    broken:
      "Elle a l'air mélangée maintenant. C'est normal ici, et tout revient à la fin. Mais la tienne doit être pareille.",
    different: "Elle est différente",
    endTitle: "La tienne est-elle résolue aussi ?",
    solved: "Oui, résolue !",
    help: "Regarde-la encore une fois comme ça. Est-elle pareille maintenant ? Si tu t'es arrêté au milieu, regarde encore les derniers mouvements.",
    nowSame: "Maintenant, elle est pareille",
    lostTitle: "Alors on repart de ta pyramide",
    lostWithoutCentres:
      "Ce n'est pas grave. Entre encore toutes les couleurs, et l'application trouve le chemin à partir de là.",
  },
};
