// The French words of the 2x2 lessons. They belong to fr.js.

const NAMES = { 2: "Deux", 3: "Trois", 4: "Les quatre" };

const turnedOver = (isFlipped) =>
  isFlipped ? "L'étage terminé est en haut, alors retourne le cube. " : "";

export const makeMiniExplanations = (nameColours) => ({
  miniFirst: ({ piece }) =>
    `Commence par le coin ${nameColours(piece)}. Tiens-le avec le blanc en bas, et construis le reste autour.`,
  miniAbove: ({ piece }) =>
    `Amène le coin ${nameColours(piece)} au-dessus de sa place finale, devant à droite. Là, ses couleurs correspondent aux coins blancs voisins.`,

  miniOnePlaced: () =>
    "Tourne le haut jusqu'à ce qu'un seul coin soit à sa place finale, et tiens celui-là devant à droite. Puis `U R U' L' U R' U' L` déplace les trois autres.",
  miniNonePlaced: () =>
    "Tu n'as jamais un seul coin à sa place finale, même en tournant le haut. Fais `U R U' L' U R' U' L` dans n'importe quelle position, et tu en auras un.",
  miniAllPlaced: () =>
    "Tourne le haut, et les quatre coins sont à leur place finale.",

  miniMoreWhite: ({ count }) =>
    `${NAMES[count]} autocollants blancs sont en bas après ça.`,
  miniTakeOut: () =>
    "Un coin blanc est déjà en bas, mais son autocollant blanc est sur le côté. Sors-le d'abord.",
  miniWhiteUp: () =>
    "Le prochain autocollant blanc regarde en haut, donc il ne peut pas descendre directement. Mets-le d'abord sur un côté.",

  miniHeadlights: () =>
    "Deux coins sont jaunes en haut, et les deux autres montrent du jaune du même côté : tiens ce côté à gauche. Puis fais `F R U R' U' F'`.",
  miniOneSide: () =>
    "Aucun coin n'est jaune en haut, et un côté a deux autocollants jaunes : tiens-le à gauche. Fais `F R U R' U' R U R' U' F'`.",
  miniTShape: () =>
    "Les deux coins jaunes sont à droite, et les autres regardent devant et derrière. Fais `R U R' U' R' F R F'`.",
  miniBowTie: () =>
    "Les deux coins jaunes sont en diagonale. Tiens le cube pour que le jaune soit face à toi devant à droite, puis fais `F' R U R' U' R' F R`.",
  miniTwoSides: () =>
    "Aucun coin n'est jaune en haut, et le jaune est deux fois face à toi et deux fois derrière. Fais `R2 U2 R U2 R2`.",

  mini_noPairs: () =>
    "Aucun côté n'a de paire, ni en haut ni en bas : `R2 F2 R2`.",
  mini_pairAbove: ({ isFlipped }) =>
    `${isFlipped ? "Retourne le cube, pour que l'étage avec la paire soit en haut. " : ""}Un étage a une paire et l'autre n'en a pas. Tiens la paire devant en haut, puis fais \`R U' R F2 R' U R'\`.`,
  mini_twoPairs: () =>
    "Les deux étages ont une paire. Tourne le haut jusqu'à ce que l'une soit au-dessus de l'autre, et tiens-les devant. Puis fais `R2 U' B2 U2 R2 U' R2`.",
  mini_onePair: ({ isFlipped }) =>
    `${turnedOver(isFlipped)}Le haut a une paire : tiens-la à gauche. Puis fais \`R U R' U' R' F R2 U' R' U' R U R' F'\`.`,
  mini_noPair: ({ isFlipped }) =>
    `${turnedOver(isFlipped)}Le haut n'a pas de paire. Fais \`F R U' R' U' R U R' F' R U R' U' R' F R F'\` depuis n'importe quel côté.`,
  miniLastTurn: () =>
    "Tourne le haut jusqu'à ce que tous les côtés correspondent.",
});

export const miniLessons = {
  miniMeet: {
    title: "Découvre le 2x2",
    steps: {
      onlyCorners: {
        title: "Que des coins",
        text: [
          "Un 2x2, c'est un 3x3 sans les arêtes ni les centres. Ses 8 pièces sont toutes des coins, avec trois autocollants chacun. Les lettres `R`, `U` et `F` marchent toujours aussi.",
          "Sans centres, rien ne te dit la couleur d'une face. Ce sont donc les coins qui te la disent : ils doivent seulement aller ensemble.",
          "Le blanc est toujours à l'opposé du jaune, le vert à l'opposé du bleu, et l'orange à l'opposé du rouge.",
        ],
      },
      halves: {
        title: "Deux moitiés",
        text: [
          "Tourner une moitié fait la même chose que tourner l'autre moitié dans l'autre sens. À la fin, tu tiens juste le cube autrement.",
          "C'est pour ça que `R`, `U` et `F` suffisent presque toujours.",
        ],
        notes: [
          "La moitié droite tourne, et le cube est mélangé.",
          "La moitié gauche suit. Rien n'est mélangé : tu as seulement tourné le cube entier.",
        ],
      },
    },
  },
  miniLayer: {
    title: "1. Étage blanc",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "On fait d'abord l'étage blanc. Les quatre autocollants blancs sont en bas, et les couleurs des côtés correspondent aussi.",
          "Choisis n'importe quel coin blanc et tiens-le avec le blanc en bas. Il est toujours bon, car aucun centre ne dit le contraire. Les trois autres vont à côté de lui.",
        ],
      },
      neighbour: {
        title: "Quel coin vient ensuite ?",
        text: [
          "Regarde l'emplacement vide en bas, devant à droite. Le coin à sa gauche montre du vert devant, et celui de derrière montre de l'orange à droite.",
          "Il te faut donc le coin blanc avec du vert et de l'orange. Cet emplacement est sa place finale, et ici le coin est juste au-dessus.",
          "Il est ailleurs en haut ? Tourne le haut jusqu'à ce qu'il soit au-dessus de cet emplacement.",
        ],
      },
      once: {
        title: "Quatre mouvements à retenir",
        text: [
          "`R U R' U'` : répète ces mouvements jusqu'à ce que le coin soit à sa place finale avec le blanc en bas.",
          "Si le blanc regarde à droite, une fois suffit.",
        ],
        notes: [
          "`R` monte l'emplacement vide.",
          "`U` y met le coin.",
          "`R'` descend le coin.",
          "`U'` remet le haut en place.",
        ],
      },
      threeTimes: {
        title: "Blanc en haut : trois fois",
        text: [
          "Si l'autocollant blanc regarde en haut, fais les mêmes quatre mouvements trois fois.",
        ],
        notes: [
          "La première fois.",
          "La deuxième fois.",
          "La troisième fois : c'est fait.",
        ],
      },
      fiveTimes: {
        title: "Blanc devant : cinq fois",
        text: [
          "Si l'autocollant blanc est face à toi, répète les mouvements cinq fois.",
          "Un coin blanc est coincé en bas au mauvais endroit ? Tiens-le devant à droite et fais `R U R' U'` une fois pour le sortir.",
        ],
        notes: [
          "La première fois.",
          "La deuxième fois.",
          "La troisième fois.",
          "La quatrième fois.",
          "La cinquième fois : c'est fait.",
        ],
      },
      practice: {
        title: "Entraînement : un coin",
        text: [
          "Il manque un coin. Tourne le haut jusqu'à ce qu'il soit au-dessus de sa place finale, devant à droite. Puis répète `R U R' U'`.",
        ],
      },
      mixed: {
        title: "Entraînement : tout l'étage",
        text: [
          "Ce cube est complètement mélangé. Commence par n'importe quel coin blanc et tiens-le avec le blanc en bas. Utilise `y` pour amener l'emplacement vide suivant devant.",
        ],
      },
    },
  },
  miniPlaces: {
    title: "2. Placer les coins jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Chaque coin jaune va au-dessus du coin blanc qui a les deux mêmes couleurs de côté. Il peut encore être mal orienté. On corrige ça à la dernière étape.",
          "Sur un 3x3, les arêtes sont déjà à la bonne place à ce moment-là. Ici, le haut peut être mal tourné : il faut donc d'abord bien le tourner.",
        ],
      },
      one: {
        title: "Trouves-en un seul",
        text: [
          "`U R U' L' U R' U' L`",
          "Tourne le haut jusqu'à ce qu'un seul coin soit à sa place finale, même s'il est mal orienté. Deux, ce n'est pas ce que tu veux : continue de tourner.",
          "Tiens ce coin devant à droite. Les mouvements déplacent les trois autres. S'ils ne sont pas tous bons après ça, recommence.",
        ],
        notes: [
          "Deux coins étaient à leur place finale. Après ce tour, il n'y en a plus qu'un, devant à droite.",
          "Les trois autres changent de place, et maintenant les quatre sont bons.",
        ],
      },
      none: {
        title: "Jamais un seul ?",
        text: [
          "Parfois, tu fais faire un tour complet au haut, et tu vois deux coins à leur place finale ou aucun, mais jamais un seul.",
          "Alors fais les mouvements une fois dans n'importe quelle position, et regarde de nouveau.",
        ],
        notes: [
          "Fais les mouvements dans n'importe quelle position.",
          "Maintenant un coin est à sa place finale, devant à gauche. Amène-le à droite.",
          "Encore les mêmes mouvements, et les quatre sont bons.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne le haut jusqu'à ce qu'un seul coin soit à sa place finale, et tiens-le devant à droite. Puis utilise `U R U' L' U R' U' L`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "L'étage blanc est fait. Mets les coins jaunes à leur place finale avec `U R U' L' U R' U' L`.",
        ],
      },
    },
  },
  miniTwist: {
    title: "3. Orienter les coins jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Mets le jaune en haut sur chaque coin, et le cube est résolu. Ça marche exactement comme la dernière étape du 3x3.",
        ],
      },
      warning: {
        title: "À lire d'abord !",
        text: [
          "Pendant cette étape, l'étage blanc aura l'air cassé. C'est normal, et il se répare tout seul à la fin.",
          "1. Tiens le cube de la même façon du début à la fin.",
          "2. Termine toujours les quatre mouvements `R' D' R D`, même si le jaune est déjà en haut.",
          "3. Pour passer au coin suivant, tourne seulement le haut.",
        ],
      },
      two: {
        title: "Deux coins mal orientés",
        text: [
          "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que son autocollant jaune soit en haut.",
          "Il faut deux tours si le jaune regarde à droite, et quatre s'il est face à toi.",
        ],
        notes: [
          "Deux tours, et le jaune est en haut. L'étage blanc a l'air cassé : continue.",
          "Tourne seulement le haut, pour amener le prochain coin mal orienté.",
          "Celui-ci demande quatre tours. L'étage blanc est réparé.",
          "Remets le haut. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Amène un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Puis tourne seulement le haut.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Chaque coin est à sa place finale, mais certains sont mal orientés. Termine le cube !",
        ],
      },
    },
  },
  miniSolve: {
    title: "Ta première résolution du 2x2",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Voici un 2x2 mélangé : résous-le du début à la fin. La liste montre les étapes terminées.",
          "Une coche peut disparaître au milieu d'une séquence et revenir à la fin.",
        ],
      },
    },
  },
  miniFace: {
    title: "1. Face blanche",
    steps: {
      goal: {
        title: "Un plan plus rapide",
        text: [
          "La méthode débutant prend environ 85 mouvements. Avec ce plan, c'est environ 25 : d'abord le blanc en bas, puis le jaune en haut, et à la fin tous les côtés d'un seul coup.",
          "On l'appelle la méthode Ortega, et elle est très utilisée pour résoudre vite un 2x2.",
        ],
      },
      sides: {
        title: "Les côtés ne comptent pas",
        text: [
          "Tu regardes le cube par en dessous. Ceci suffit : quatre autocollants blancs, avec des côtés qui ne correspondent pas.",
          "Tu ne cherches donc pas un coin précis. N'importe quel coin blanc peut aller à n'importe quelle place, et ça économise beaucoup de mouvements.",
          "Commence par la face qui a déjà le plus d'autocollants blancs, et tiens-la en bas.",
        ],
      },
      together: {
        title: "Deux à la fois depuis le haut",
        text: [
          "Deux autocollants blancs côte à côte en haut ? Un demi-tour descend les deux.",
        ],
        notes: ["Deux autocollants blancs descendent ensemble."],
      },
      front: {
        title: "Deux à la fois depuis l'avant",
        text: [
          "Deux autocollants blancs l'un au-dessus de l'autre devant, à droite ? Un quart de tour suffit.",
        ],
        notes: ["Les deux passent de devant à en bas."],
      },
      last: {
        title: "Le dernier coin",
        text: [
          "Tourne le haut jusqu'à ce que le dernier coin blanc soit au-dessus de l'emplacement vide, devant à droite.",
          "Le blanc regarde à droite : `R U R'`. Le blanc est face à toi : `F' U' F`.",
          "Le blanc est en haut : fais d'abord `R U2 R'`, et le blanc sera sur un côté.",
        ],
        notes: [
          "`R` monte l'emplacement vide.",
          "`U` y met le coin.",
          "`R'` le descend, avec le blanc en bas.",
        ],
      },
      stuck: {
        title: "Blanc en bas, mais sur le côté",
        text: [
          "Parfois, le dernier coin est déjà en bas, mais le blanc est sur le côté. Sors-le et remets-le.",
        ],
        notes: [
          "Sors le coin.",
          "Ramène-le au-dessus de l'emplacement vide.",
          "Maintenant le blanc regarde à droite, donc `R U R'` l'insère.",
        ],
      },
      practice: {
        title: "Entraînement : les derniers mouvements",
        text: [
          "Descends les autocollants blancs qui manquent encore. Cherche s'il y en a deux qui peuvent descendre ensemble.",
        ],
      },
      mixed: {
        title: "Entraînement : toute la face",
        text: [
          "Ce cube est complètement mélangé. Trouve la face avec le plus de blanc, tiens-la en bas, et ajoute le reste.",
          "Plus tard, essaie de prévoir tous les mouvements avant de commencer. Il n'y en a presque jamais plus de cinq.",
        ],
      },
    },
  },
  miniTop: {
    title: "2. Face jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, les quatre autocollants jaunes passent en haut. Ici, seul le jaune compte, donc les côtés restent sombres.",
          "Il y a sept cas. Deux sont les mêmes que sur le 3x3, et les autres sont faits de mouvements que tu connais.",
        ],
      },
      sune: {
        title: "Un coin jaune : Sune",
        text: [
          "`R U R' U R U2 R'`",
          "Un seul coin est jaune en haut : tiens-le devant à gauche. Si le jaune est face à toi devant à droite, c'est celui-là.",
        ],
        notes: [
          "Monte, tourne, descends, tourne.",
          "Monte, tourne deux fois, descends.",
        ],
      },
      antisune: {
        title: "Un coin jaune : Antisune",
        text: [
          "`R U2 R' U' R U' R'`",
          "C'est le Sune à l'envers. Tiens le coin jaune derrière à droite. Sur le coin devant à droite, le jaune regarde à droite.",
        ],
        notes: [
          "Monte, tourne deux fois, descends, tourne.",
          "Monte, tourne, descends.",
        ],
      },
      headlights: {
        title: "Deux sur le côté : phares",
        text: [
          "`F R U R' U' F'`",
          "Deux coins sont jaunes en haut. Les deux autres montrent du jaune du même côté, comme les phares d'une voiture. Tiens les phares à gauche.",
        ],
        notes: [
          "Tourne l'avant.",
          "Les quatre mouvements que tu connais.",
          "Remets l'avant.",
        ],
      },
      oneSide: {
        title: "Des phares, mais pas de jaune en haut",
        text: [
          "`F R U R' U' R U R' U' F'`",
          "Aucun coin n'est jaune en haut, et un seul côté a deux autocollants jaunes. Tiens-le aussi à gauche. Cette fois, fais les quatre mouvements deux fois.",
        ],
        notes: [
          "Tourne l'avant.",
          "Les quatre mouvements.",
          "Encore les quatre mouvements.",
          "Remets l'avant.",
        ],
      },
      tShape: {
        title: "Devant et derrière : T",
        text: [
          "`R U R' U' R' F R F'`",
          "Les deux coins jaunes sont à droite. À gauche, le jaune est face à toi devant, et vers l'arrière derrière.",
        ],
        notes: [
          "Les quatre mouvements.",
          "L'avant s'ouvre et se ferme autour de `R`.",
        ],
      },
      bowTie: {
        title: "Deux en diagonale : nœud papillon",
        text: [
          "`F' R U R' U' R' F R`",
          "Les deux coins jaunes sont en diagonale. Tiens le cube pour que le jaune soit face à toi devant à droite.",
          "C'est le T avec son dernier mouvement au début.",
        ],
        notes: [
          "Le dernier mouvement du T vient en premier.",
          "Les quatre mouvements.",
          "Le reste du T.",
        ],
      },
      twoSides: {
        title: "Deux côtés avec des phares",
        text: [
          "`R2 U2 R U2 R2`",
          "Aucun coin n'est jaune en haut, et deux côtés ont deux autocollants jaunes. Tiens-les devant et derrière.",
        ],
        notes: [
          "Deux demi-tours.",
          "Un quart de tour au milieu.",
          "Encore les demi-tours, à l'envers.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Compte d'abord les coins jaunes en haut : un, deux ou aucun. Puis regarde les côtés, tourne le haut jusqu'à ce que ça aille, et fais les mouvements.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Le blanc est en bas. Rends tout le haut jaune avec un seul algorithme.",
        ],
      },
    },
  },
  miniEnds: {
    title: "3. Tous les côtés",
    steps: {
      goal: {
        title: "Les deux étages d'un seul coup",
        text: [
          "Le blanc est en bas et le jaune en haut. Il ne reste que les côtés, et un seul algorithme termine les deux étages ensemble.",
          "Il n'y a que cinq cas, et celui qui a l'air le plus difficile est le plus court.",
        ],
      },
      look: {
        title: "Compte les paires",
        text: [
          "Une paire, ce sont deux coins du même étage qui montrent la même couleur sur un côté. Un étage a une paire, aucune paire, ou il est terminé.",
          "Regarde l'étage du haut : ici, la paire est devant. Puis regarde l'étage du bas : ici, il n'a pas de paire.",
          "Dans un étage sans paire, chaque côté montre deux couleurs opposées, comme le vert et le bleu.",
        ],
      },
      noPairs: {
        title: "Aucune paire dans les deux étages",
        text: ["`R2 F2 R2`", "Tiens-le comme tu veux. Trois mouvements !"],
        notes: ["Un demi-tour.", "L'autre demi-tour.", "Encore le premier."],
      },
      pairAbove: {
        title: "Une paire dans un seul étage",
        text: [
          "`R U' R F2 R' U R'`",
          "Un étage a une paire et l'autre n'en a pas. Tiens l'étage avec la paire en haut, et la paire devant.",
          "La paire est dans l'étage blanc ? Retourne le cube. Peu importe quelle couleur est en haut.",
        ],
        notes: [
          "Ouvre le côté droit.",
          "L'avant tourne deux fois.",
          "La première partie à l'envers.",
        ],
      },
      twoPairs: {
        title: "Une paire dans chaque étage",
        text: [
          "`R2 U' B2 U2 R2 U' R2`",
          "C'est le cas que tu verras le plus. Tourne le haut jusqu'à ce que les deux paires soient l'une au-dessus de l'autre, et tiens les deux devant. Les couleurs n'ont pas besoin de correspondre.",
        ],
        notes: [
          "Des demi-tours séparent les deux étages.",
          "Tourne le haut deux fois.",
          "Remets tout en place.",
        ],
      },
      onePair: {
        title: "Un étage fini, une paire",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "Tiens l'étage terminé en bas et la paire à gauche. C'est le même que pour les coins du 3x3.",
        ],
        notes: [
          "Les quatre mouvements que tu connais.",
          "Tourne l'avant pendant qu'un coin est écarté.",
          "Amène le coin de l'autre côté.",
          "Remets tout en place.",
        ],
      },
      noPair: {
        title: "Un étage fini, aucune paire",
        text: [
          "`F R U' R' U' R U R' F' R U R' U' R' F R F'`",
          "Tiens l'étage terminé en bas. Le côté n'a pas d'importance. Celui-ci vient aussi du 3x3, et il est rare ici.",
        ],
        notes: [
          "Tourne l'avant et commence.",
          "Ferme la première moitié.",
          "Les quatre mouvements que tu connais.",
          "La fin du T.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Compte les paires de chaque étage, tiens le cube comme il faut et termine-le. À la fin, tourne le haut jusqu'à ce que les côtés correspondent.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Les deux faces sont faites. Termine tous les côtés avec un algorithme et un dernier tour.",
        ],
      },
    },
  },
  miniSolveFaster: {
    title: "Ta résolution plus rapide du 2x2",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Le blanc en bas, le jaune en haut, puis les côtés. Essaie de voir le cas suivant pendant que tu termines encore le précédent.",
          "Tes mouvements et ta plus longue pause sont affichés en dessous. Environ 25 mouvements, c'est très bien.",
        ],
      },
    },
  },
};
