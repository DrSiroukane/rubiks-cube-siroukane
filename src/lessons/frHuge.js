// The French words of the 5x5 lessons. They belong to fr.js.

export const makeHugeExplanations = (nameColours) => ({
  hugeJoin: ({ piece, count, isUp, isOver }) =>
    [
      `Amène le milieu de l'arête ${nameColours(piece)} devant à droite, et une de ses parties extérieures devant à gauche.`,
      ...(isOver
        ? [
            "Elles montrent la même couleur devant, alors retourne l'arête de droite avec `R U R' F R' F' R`.",
          ]
        : []),
      `La partie extérieure est ${isUp ? "en haut, donc `u' R U R' u`" : "en bas, donc `d R U R' d'`"} les réunit.`,
      ...(count === 3 ? ["Maintenant cette arête est complète."] : []),
    ].join(" "),
  hugeExchange: ({ isOver }) =>
    `Amène devant deux arêtes qui ne sont pas terminées.${isOver ? " Retourne celle de droite avec `R U R' F R' F' R`." : ""} Puis \`u' R U R' F R' F' R u\` échange deux parties extérieures : celle du haut à gauche et celle du bas à droite.`,
  hugeFlip: () =>
    "Les deux parties extérieures de cette arête sont à l'envers. Tiens-la devant, en haut, et fais `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
});

export const hugeLessons = {
  hugeMeet: {
    title: "Découvre le 5x5",
    steps: {
      pieces: {
        title: "Ce qui est nouveau",
        text: [
          "Les 8 coins sont les mêmes que d'habitude. Chaque arête a trois parties : un milieu et deux parties extérieures. Chaque centre a neuf pièces.",
          "Une chose est plus facile que sur un 4x4 : la pièce au milieu de chaque face ne quitte jamais sa place. Tu sais donc toujours quelle couleur un centre doit avoir, comme sur un 3x3.",
          "Ça aide beaucoup d'avoir fait d'abord les leçons du 4x4.",
        ],
      },
      moves: {
        title: "Les couches",
        text: [
          "`r` tourne les deux couches de droite et `l` les deux de gauche, comme sur un 4x4. `M`, c'est seulement la tranche du milieu, et elle va dans le même sens que `L`.",
          "Avec le doigt ou la souris, commence sur la tranche du milieu pour la tourner seule. La couche à côté d'une face entraîne cette face.",
        ],
        notes: [
          "`r` tourne deux couches, comme `R`.",
          "`r'` les ramène.",
          "`l'` monte devant les deux couches de gauche.",
          "`l` les ramène.",
          "`M'` monte devant la tranche du milieu.",
          "`M` la ramène.",
        ],
      },
      plan: {
        title: "Le plan : en faire un 3x3",
        text: [
          "1. Construis les six centres.",
          "2. Assemble les trois parties de chaque arête.",
          "3. Ne tourne que les couches extérieures, et résous-le comme un 3x3.",
          "À la fin, rien de bizarre ne peut arriver, car chaque arête a un vrai milieu. Le seul cas spécial du 5x5 vient plus tôt, à la toute dernière arête.",
        ],
      },
    },
  },
  hugeFirst: {
    title: "1. Centres blanc et jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Construis le centre blanc autour de la pièce blanche du milieu, puis le jaune de l'autre côté.",
          "Tiens en haut le centre que tu construis. Il y a deux sortes de pièces : aux coins du centre, et sur ses côtés. Elles n'échangent jamais leurs places.",
          "Comme sur le 4x4, cette méthode s'appelle “reduction” (réduction).",
        ],
      },
      three: {
        title: "Trois à la fois",
        text: [
          "`r U2 r'`",
          "C'est pareil que sur un 4x4. Ici, trois pièces jaunes sont alignées devant, à droite du milieu. La rangée libre en haut est à gauche.",
          "Monte, tourne le haut deux fois, et reviens. Le blanc reste complet, en bas.",
        ],
        notes: [
          "Monte les trois pièces.",
          "Tourne le haut deux fois. Maintenant elles sont à gauche, où `r` ne peut pas les atteindre.",
          "Reviens. Le jaune est complet.",
        ],
      },
      two: {
        title: "Deux à la fois",
        text: [
          "`r U r'`",
          "Avec un quart de tour, seules les deux pièces du bas sur les trois restent en haut. Elles vont dans la rangée de devant, à gauche.",
          "Les deux qu'elles remplacent étaient dans la rangée de derrière, à gauche. Tourne donc le haut jusqu'à ce que les places libres soient là.",
        ],
        notes: [
          "Monte les pièces.",
          "Un quart de tour du haut.",
          "Reviens. Deux pièces ont changé de place avec deux autres.",
        ],
      },
      corner: {
        title: "Une pièce de coin",
        text: [
          "`r U l' U' r' U l`",
          "À la fin, il manque des pièces seules. Pour une pièce de coin, tourne l'avant jusqu'à ce qu'elle soit en bas à droite. Et tourne le haut jusqu'à ce que la mauvaise pièce soit devant à droite.",
          "Le côté droit monte et revient, et le côté gauche fait pareil. Entre les deux, le haut fait des allers-retours.",
        ],
        notes: [
          "Le côté droit monte, puis le côté gauche.",
          "Le côté droit revient.",
          "Le côté gauche revient aussi. Une seule pièce est nouvelle en haut.",
        ],
      },
      side: {
        title: "Une pièce de côté",
        text: [
          "`r U M' U' r' U M`",
          "Ce sont les mêmes mouvements, mais avec la tranche du milieu à la place du côté gauche.",
          "Ici, la pièce doit être à droite du milieu, devant. Et la mauvaise pièce du haut est aussi à droite du milieu.",
        ],
        notes: [
          "Le côté droit monte, puis le milieu.",
          "Le côté droit revient.",
          "Le milieu revient aussi. Les deux centres sont complets.",
        ],
      },
      practice: {
        title: "Entraînement : finir le jaune",
        text: [
          "Le blanc est complet, en bas. Trois alignées : `r U2 r'`. Deux : `r U r'`. Une pièce de coin : `r U l' U' r' U l`. Une pièce de côté : `r U M' U' r' U M`.",
        ],
      },
      mixed: {
        title: "Entraînement : les deux centres",
        text: [
          "Ce cube est complètement mélangé. Mets en haut la face avec la pièce blanche du milieu, et construis d'abord le blanc. Tu peux casser tout le reste.",
          "Puis retourne le cube avec `x2`, et construis le jaune. Commence avec le plus de pièces possible à la fois.",
        ],
      },
    },
  },
  hugeSides: {
    title: "2. Les quatre autres centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, les centres vert, orange, bleu et rouge. Pas besoin de retenir leur ordre : les pièces du milieu te le montrent.",
        ],
      },
      hold: {
        title: "Le blanc à gauche",
        text: [
          "Tiens le blanc à gauche et le jaune à droite. Alors `r`, `l` et `M` ne peuvent pas les casser.",
          "Construis le premier centre en haut. Puis utilise `x` pour monter le suivant. Les quatre séquences de la dernière leçon gardent tous les autres centres complets.",
        ],
        notes: [
          "Tourne le cube, pour que le blanc soit à gauche.",
          "Trois pièces changent de place avec trois autres.",
        ],
      },
      lastTwo: {
        title: "Les deux derniers centres",
        text: [
          "Tiens l'un en haut et l'autre devant. Chaque pièce qui monte en fait descendre une mauvaise, donc les deux se complètent ensemble.",
          "Ici, une pièce de coin et une pièce de côté doivent changer de place.",
        ],
        notes: [
          "Les pièces de coin : `r U l' U' r' U l`.",
          "Les pièces de côté : `r U M' U' r' U M`.",
        ],
      },
      practice: {
        title: "Entraînement : les dernières pièces",
        text: [
          "Commence par `z`, pour que le blanc soit à gauche. Puis tiens en haut un centre qui n'est pas terminé, et cherche ses pièces manquantes devant, en bas et derrière.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre",
        text: [
          "Le blanc et le jaune sont complets. Construis les quatre autres centres, l'un après l'autre.",
        ],
      },
    },
  },
  hugeEdges: {
    title: "3. Neuf arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Chaque arête a un milieu et deux parties extérieures avec les deux mêmes couleurs. Assemble les parties jusqu'à ce que neuf des douze arêtes soient complètes.",
          "Comme sur un 4x4, tourner une seule face ne casse jamais un centre ni une arête.",
        ],
      },
      upper: {
        title: "La partie est en haut",
        text: [
          "`u' R U R' u`",
          "À droite se trouve le milieu de l'arête rouge et jaune. À gauche, dans la moitié du haut, une de ses parties extérieures. Devant, elles montrent des couleurs différentes, et c'est bien.",
          "Les parties réunies partent en haut, à gauche. L'arête du haut à droite prend leur place : elle ne doit donc pas être terminée.",
        ],
        notes: [
          "La partie extérieure vient à droite, à côté de son milieu.",
          "Range l'arête en haut. Une autre prend sa place.",
          "Reviens, et les centres sont de nouveau complets.",
        ],
      },
      lower: {
        title: "La partie est en bas",
        text: [
          "`d R U R' d'`",
          "Ici, la partie extérieure de gauche est dans la moitié du bas. Alors tourne les deux couches du bas : `d` l'amène à droite.",
          "Cette fois, les parties réunies arrivent en haut, devant. L'arête du haut derrière prend leur place.",
        ],
        notes: [
          "La partie extérieure vient à droite, à côté de son milieu.",
          "Range l'arête en haut.",
          "Reviens.",
        ],
      },
      over: {
        title: "La même couleur devant",
        text: [
          "`R U R' F R' F' R`",
          "Si les deux parties montrent la même couleur devant, elles ne vont pas encore ensemble. Retourne d'abord l'arête de droite, avec les mouvements que tu connais du 4x4.",
        ],
        notes: [
          "Retourne l'arête de droite. Maintenant les couleurs de devant sont différentes.",
          "Réunis-les.",
        ],
      },
      practice: {
        title: "Entraînement : quelques arêtes",
        text: [
          "Quelques arêtes sont complètes ici. Amène un milieu à droite et sa partie extérieure à gauche. Elle est en haut ? `u' R U R' u`. Elle est en bas ? `d R U R' d'`.",
          "Avant ça, tourne le haut pour ne perdre aucune arête terminée.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Tous les centres sont complets. Assemble les parties jusqu'à ce que neuf arêtes soient faites. Prends ton temps : au début, personne n'est rapide ici.",
        ],
      },
    },
  },
  hugeLast: {
    title: "4. Les trois dernières arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Quand il reste trois arêtes, il n'y a souvent pas d'arête libre à mettre en haut. Alors maintenant, on échange des parties entre deux arêtes, jusqu'à ce que les douze soient complètes.",
        ],
      },
      exchange: {
        title: "Échanger deux parties extérieures",
        text: [
          "`u' R U R' F R' F' R u`",
          "Tu le connais du 4x4. Il échange la partie du haut à gauche et la partie du bas à droite. Le reste de l'arête de droite se retourne.",
          "Ici, la partie du haut à gauche est vert et orange. La partie du bas à droite est vert et rouge. Les deux arêtes se complètent donc.",
        ],
        notes: [
          "Tourne les deux couches du haut.",
          "Ces mouvements retournent l'arête de droite.",
          "La voilà de nouveau à sa place, à l'envers.",
          "Reviens. Tout est bon.",
        ],
      },
      look: {
        title: "Il reste une arête",
        text: [
          "Toutes les arêtes sont complètes sauf une : ici, les parties extérieures de devant montrent du jaune, et le milieu montre du vert.",
          "Aucun tour de face ne peut aider, et échanger des parties non plus. Ça arrive dans la moitié des résolutions, et il y a un algorithme pour ça.",
        ],
      },
      flip: {
        title: "Retourner les parties extérieures",
        text: [
          "`r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`",
          "Tiens l'arête devant, en haut. C'est le long algorithme du 4x4 avec un seul `M` de plus, après le premier `r'`.",
        ],
        notes: [
          "Commence à droite, et tourne le cube entier avec `x`.",
          "Deux fois à droite, puis retour. Le `M` est nouveau : le milieu vient avec.",
          "La seule fois où le côté gauche tourne.",
          "À droite, et encore retour.",
          "Une dernière fois, et l'arête est complète.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Il reste deux arêtes : tiens-les devant, et fais `u' R U R' F R' F' R u`. Une seule : `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Toutes les arêtes sont complètes sauf deux. Si échanger des parties n'aide pas tout de suite, retourne une des arêtes et réessaie.",
        ],
      },
    },
  },
  hugeRest: {
    title: "5. Maintenant, c'est un 3x3",
    steps: {
      goal: {
        title: "Tu connais la suite",
        text: [
          "Tous les centres et toutes les arêtes sont complets. À partir de maintenant, ne tourne que des faces seules, et résous-le comme un 3x3.",
          "Les deux cas spéciaux du 4x4 ne peuvent pas arriver ici.",
        ],
      },
      mixed: {
        title: "Entraînement : comme un 3x3",
        text: [
          "Termine le cube. Si tu as besoin d'aide, l'application utilise la méthode débutant des leçons du 3x3.",
        ],
      },
    },
  },
  hugeSolve: {
    title: "Ta première résolution du 5x5",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Voici un 5x5 mélangé. Une première résolution peut prendre une heure, alors ne te presse pas. L'application retient ce que tu as appris, mais pas ce cube.",
          "Les boutons montrent les mouvements dont tu as besoin pour l'étape où tu es. Tous les autres se font avec le doigt ou la souris, sur le cube.",
        ],
      },
    },
  },
};
