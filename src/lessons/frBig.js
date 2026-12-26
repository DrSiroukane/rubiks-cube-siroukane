// The French words of the 4x4 lessons. They belong to fr.js.

const COUNTS = [
  "Aucune",
  "Une",
  "Deux",
  "Trois",
  "Quatre",
  "Cinq",
  "Six",
  "Sept",
  "Huit",
  "Neuf",
];

export const makeBigExplanations = (nameColours, nameColour) => ({
  bigCentre: ({ colour, count, numCentres }) =>
    count === numCentres
      ? `Maintenant le centre ${nameColour(colour)} est complet, en haut.`
      : `Après ça, ${COUNTS[count].toLowerCase()} des ${COUNTS[numCentres].toLowerCase()} pièces du centre ${nameColour(colour)} ${count === 1 ? "est" : "sont"} en haut.`,
  bigPair: ({ pieces, isOver }) =>
    `Amène devant les moitiés de l'arête ${nameColours(pieces[0])}, une à gauche et une à droite. ${
      isOver
        ? "L'une est en haut et l'autre en bas, alors retourne celle de droite avec `R U R' F R' F' R`. Puis assemble-les"
        : "Les deux sont dans la moitié du haut, alors assemble-les"
    } avec \`u' R U R' F R' F' R u\`.${pieces.length > 1 ? " Une autre arête est assemblée en même temps." : ""}`,
  bigFlip: () =>
    "Un nombre impair d'arêtes jaunes est en haut. C'est impossible sur un 3x3 : une arête est retournée. Tiens-la devant et fais `r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`.",
  bigSwap: () =>
    "Les coins ne peuvent pas être placés : deux pièces sont échangées, ce qui est impossible sur un 3x3. Fais `r2 F2 U2 r2 R2 U2 F2 r2`. Puis aligne de nouveau les arêtes jaunes.",
});

export const bigLessons = {
  bigMeet: {
    title: "Découvre le 4x4",
    steps: {
      pieces: {
        title: "Ce qui est nouveau",
        text: [
          "Les 8 coins sont les mêmes que sur un 3x3. Mais chaque arête a maintenant deux moitiés, et chaque centre a quatre pièces.",
          "Aucune pièce au milieu d'une face ne reste à sa place. Tu dois donc construire les centres toi-même.",
          "Il faut d'abord savoir résoudre un 3x3. Tout le reste est dans ces leçons.",
        ],
      },
      wide: {
        title: "Tourner deux couches",
        text: [
          "Certains tours prennent deux couches ensemble : `r`, ce sont les deux couches de droite, et `u` les deux du haut. Ils ont deux noms, r ou Rw, et u ou Uw. Choisis celui que tu préfères dans les réglages.",
          "Avec le doigt ou la souris, commence sur une couche intérieure : elle entraîne celle de l'extérieur. Commence sur une couche extérieure pour ne tourner que celle-là.",
        ],
        notes: [
          "`r` tourne la moitié droite, comme `R`.",
          "`r'` la ramène.",
          "`u` tourne la moitié du haut, comme `U`.",
          "`u'` la ramène.",
        ],
      },
      plan: {
        title: "Le plan : en faire un 3x3",
        text: [
          "1. Construis les six centres.",
          "2. Assemble les deux moitiés de chaque arête.",
          "3. Maintenant, on dirait un 3x3 avec de gros centres et de longues arêtes. Ne tourne que les couches extérieures, et résous-le de la même façon.",
          "À la fin, deux problèmes peuvent arriver qui n'existent pas sur un 3x3. Les cubeurs les appellent des parités, et il y a un algorithme pour chacune.",
        ],
      },
    },
  },
  bigFirst: {
    title: "1. Centres blanc et jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "On construit d'abord le centre blanc, puis le jaune du côté opposé.",
          "Seules les couleurs comptent. Toutes les pièces du centre blanc sont pareilles, donc chacune peut aller n'importe où dans le centre blanc.",
          "Les cubeurs appellent cette méthode “reduction” (réduction) : tu rends d'abord le grand cube aussi simple qu'un 3x3.",
        ],
      },
      lift: {
        title: "En monter deux à la fois",
        text: [
          "Construis le centre blanc en haut. Ici, la moitié est faite, à gauche.",
          "Les deux autres pièces blanches sont devant, l'une au-dessus de l'autre dans la moitié droite. `r` les monte ensemble.",
        ],
        notes: ["La moitié droite monte, et le blanc est complet."],
      },
      turnFirst: {
        title: "L'une à côté de l'autre",
        text: [
          "Ici, les deux pièces blanches de devant sont côte à côte. `r` n'en prendrait donc qu'une seule.",
          "Alors tourne d'abord l'avant, jusqu'à ce qu'elles soient l'une au-dessus de l'autre dans la moitié droite.",
        ],
        notes: [
          "Tourne l'avant, et les pièces sont l'une au-dessus de l'autre à droite.",
          "Monte-les.",
        ],
      },
      opposite: {
        title: "Le jaune, sans perdre le blanc",
        text: [
          "`r U2 r'`",
          "Maintenant, le blanc est en bas et doit rester complet. Mais `r` emporte aussi la moitié du centre blanc.",
          "L'astuce : monter, tourner le haut, et revenir. Avant de commencer, tourne le haut jusqu'à ce que la moitié libre soit à gauche.",
        ],
        notes: [
          "Monte deux pièces jaunes. Les deux autres vont derrière, et le blanc se sépare un moment.",
          "Tourne le haut deux fois. Maintenant les nouvelles pièces sont à gauche, où `r` ne peut pas les atteindre.",
          "Reviens. Le blanc est de nouveau complet, et le jaune aussi.",
        ],
      },
      single: {
        title: "Il n'en manque qu'une",
        text: [
          "Ça marche pareil avec une seule pièce. Tourne le haut une seule fois, et une pièce change de place.",
          "Avant de commencer, tourne le haut jusqu'à ce que la place libre soit derrière à gauche. Et tourne l'avant jusqu'à ce que la pièce soit en bas à droite.",
        ],
        notes: [
          "Monte la dernière pièce jaune.",
          "Un quart de tour du haut.",
          "Reviens. Les deux centres sont complets.",
        ],
      },
      practice: {
        title: "Entraînement : finir le jaune",
        text: [
          "Le blanc est complet, en bas. Monte les pièces jaunes avec `r U2 r'` ou `r U r'`.",
          "Elles sont sur un autre côté ? Utilise `y` pour amener ce côté devant.",
        ],
      },
      mixed: {
        title: "Entraînement : les deux centres",
        text: [
          "Ce cube est complètement mélangé. Trouve la face avec le plus de pièces blanches, tiens-la en haut, et ajoute les autres.",
          "Puis retourne le cube avec `x2`, et construis le jaune en haut.",
        ],
      },
    },
  },
  bigSides: {
    title: "2. Les quatre autres centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il reste quatre centres : vert, orange, bleu et rouge. Le blanc et le jaune restent complets à partir de maintenant.",
        ],
      },
      order: {
        title: "Le bon ordre",
        text: [
          "Sur un 3x3, les centres sont toujours à la bonne place. Ici, c'est toi qui décides, alors retiens l'ordre.",
          "Avec le blanc en bas et le vert devant, l'orange est à droite, le bleu derrière et le rouge à gauche.",
          "Si tu l'oublies, regarde un coin : il montre quelles couleurs vont côte à côte.",
        ],
      },
      hold: {
        title: "Le blanc à gauche",
        text: [
          "Tiens le blanc à gauche et le jaune à droite. Maintenant, `r` fait seulement tourner le centre jaune sur lui-même, et ça ne gêne pas.",
          "Les quatre centres ouverts sont en haut, devant, en bas et derrière. Utilise les mêmes mouvements qu'avant, et `x` pour amener le suivant en haut.",
        ],
        notes: [
          "Tourne le cube, pour que le blanc soit à gauche.",
          "Monte, tourne le haut deux fois, et reviens. Deux pièces changent de place.",
        ],
      },
      single: {
        title: "Les deux derniers centres",
        text: [
          "Le premier centre est facile, et le deuxième va à côté, dans le bon ordre.",
          "À la fin, il reste deux centres voisins. Tiens l'un en haut et l'autre devant. Chaque pièce que tu montes en renvoie une, donc les deux se complètent ensemble.",
        ],
        notes: ["Une pièce de devant et une du haut changent de place."],
      },
      practice: {
        title: "Entraînement : les dernières pièces",
        text: [
          "Commence par `z`, pour que le blanc soit à gauche. Tiens un centre ouvert en haut et utilise `r U2 r'` ou `r U r'`.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre",
        text: [
          "Le blanc et le jaune sont complets. Construis les quatre autres centres dans le bon ordre : vert, orange, bleu, rouge.",
        ],
      },
    },
  },
  bigEdges: {
    title: "3. Assembler les arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il y a 24 demi-arêtes, et elles vont toujours par deux avec les deux mêmes couleurs. Maintenant, on les réunit. Les cubeurs appellent ces moitiés des wings, et cette étape l'edge pairing.",
          "Tourner une seule face ne casse jamais un centre ni une paire. Tu peux donc tourner les faces autant que tu veux pour rapprocher deux moitiés.",
        ],
      },
      halves: {
        title: "Trouve deux moitiés",
        text: [
          "Regarde devant. Sur l'arête de gauche, la moitié du haut est vert et orange. Sur l'arête de droite, la moitié du haut est vert et orange aussi. Fais glisser le cube pour voir le côté gauche.",
          "C'est ce que tu veux : une moitié à gauche, l'autre à droite, et les deux en haut. Tourne les faces jusqu'à y arriver.",
        ],
      },
      pair: {
        title: "Un algorithme pour toutes les arêtes",
        text: [
          "`u' R U R' F R' F' R u`",
          "Il amène toujours la moitié du haut à gauche vers l'arête de droite. Rien d'autre ne se sépare, tant que l'arête de gauche et celle de droite ne sont pas encore assemblées.",
          "Les deux dernières arêtes s'assemblent ensemble, comme ici.",
        ],
        notes: [
          "Tourne la moitié du haut. Les centres se séparent, mais juste un moment.",
          "Ces mouvements retournent l'arête de droite.",
          "La voilà de nouveau à sa place, à l'envers.",
          "Ramène la moitié du haut. Tout est bon.",
        ],
      },
      over: {
        title: "Une en haut, une en bas",
        text: [
          "`R U R' F R' F' R`",
          "Ici, une moitié vert et orange est en haut à gauche, mais l'autre est en bas à droite. Alors retourne d'abord l'arête de droite.",
          "Tu connais déjà ces mouvements : c'est le milieu de l'algorithme.",
        ],
        notes: [
          "Retourne l'arête de droite. Maintenant les deux moitiés sont en haut.",
          "Assemble-les.",
        ],
      },
      practice: {
        title: "Entraînement : les dernières arêtes",
        text: [
          "Amène les deux moitiés devant, toutes les deux en haut. Puis fais `u' R U R' F R' F' R u`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Tous les centres sont complets. Assemble les arêtes, l'une après l'autre. N'utilise que les faces et `y` pour amener les moitiés devant.",
        ],
      },
    },
  },
  bigRest: {
    title: "4. Maintenant, c'est un 3x3",
    steps: {
      goal: {
        title: "Tu connais la suite",
        text: [
          "Les centres sont complets et les arêtes assemblées. À partir de maintenant, ne tourne que des faces seules, et le cube marche comme un 3x3.",
          "Résous-le avec la méthode que tu connais : la croix blanche, les coins, l'étage du milieu, et le haut jaune.",
        ],
      },
      mixed: {
        title: "Entraînement : comme un 3x3",
        text: [
          "Tout est assemblé. Termine le cube. Si tu as besoin d'aide, l'application utilise la méthode débutant des leçons du 3x3.",
        ],
      },
    },
  },
  bigFlip: {
    title: "5. Une arête est retournée",
    steps: {
      look: {
        title: "Trois arêtes jaunes ?",
        text: [
          "Tu arrives à la croix jaune, et une ou trois arêtes sont jaunes en haut. Sur un 3x3, c'est toujours aucune, deux ou quatre.",
          "Ici, l'arête de devant est à l'envers. Tu n'as rien fait de mal : ça arrive dans la moitié des résolutions, et tu ne peux pas le voir pendant que tu assembles les arêtes. Les cubeurs appellent ça l'OLL parity.",
        ],
      },
      moves: {
        title: "Retourner une arête",
        text: [
          "`r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`",
          "Tiens l'arête retournée devant, en haut. Si une seule arête est jaune, tiens n'importe quelle autre devant.",
          "Il a l'air long, mais un mouvement sur deux est `U2`. Les étages du bas reviennent à la fin.",
        ],
        notes: [
          "Commence à droite, et tourne le cube entier avec `x`.",
          "Deux fois à droite, puis retour.",
          "La seule fois où le côté gauche tourne.",
          "À droite, et encore retour.",
          "Une dernière fois, et l'arête est retournée.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne le haut jusqu'à ce que l'arête retournée soit devant. Puis fais `r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
    },
  },
  bigSwap: {
    title: "6. Deux arêtes sont échangées",
    steps: {
      look: {
        title: "Presque résolu",
        text: [
          "Tout est bon, mais deux arêtes ont changé de place : devant et derrière. Sur un 3x3, c'est impossible.",
          "Avec la méthode débutant, tu le remarques un peu plus tôt : tu places les coins jaunes, et exactement deux sont bons. Ou aucun n'est bon, même après avoir fait les mouvements une fois.",
          "Ça aussi, ça arrive dans la moitié des résolutions. Les cubeurs appellent ça la PLL parity.",
        ],
      },
      moves: {
        title: "Les échanger",
        text: [
          "`r2 F2 U2 r2 R2 U2 F2 r2`",
          "Ces mouvements échangent les arêtes de devant et de derrière en haut. Ils sont les mêmes à l'endroit et à l'envers.",
          "Si tu n'es pas encore à la fin, fais-les quand même. Puis aligne de nouveau les arêtes jaunes, et continue.",
        ],
        notes: [
          "Deux couches tournent deux fois.",
          "L'avant, puis le haut.",
          "La couche intérieure seule : les deux couches, et retour de celle de l'extérieur.",
          "Le haut, puis l'avant.",
          "Encore les deux couches. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne le cube ou le haut jusqu'à ce qu'une des deux arêtes soit devant. Puis fais `r2 F2 U2 r2 R2 U2 F2 r2`.",
        ],
      },
    },
  },
  bigSolve: {
    title: "Ta première résolution du 4x4",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Voici un 4x4 mélangé. Prends ton temps : une première résolution peut durer une demi-heure. L'application retient ce que tu as appris, mais pas ce cube.",
          "Les boutons montrent les mouvements dont tu as besoin pour l'étape où tu es. Tous les autres se font avec le doigt ou la souris, sur le cube.",
        ],
      },
    },
  },
};
