// The French words of the faster 4x4 lessons. They belong to fr.js.

export const makeYauExplanations = (nameColours, explainCentre) => ({
  yauWhiteLeft: () =>
    "Tiens le blanc à gauche et le jaune à droite. Maintenant, `r` ne les abîme pas.",
  yauPair: ({ piece }) =>
    `Réunis les deux moitiés de l'arête ${nameColours(piece)}. Les autres centres sont encore ouverts, donc \`r\` peut les rapprocher.`,
  yauPlace: ({ piece, isFirst }) =>
    `L'arête ${nameColours(piece)} est complète. Mets-la à côté du centre blanc${isFirst ? "" : ", là où elle va avec les autres arêtes blanches"}.`,
  yauCentre: ({ isTurned, ...note }) =>
    `${explainCentre(note)}${isTurned ? " Quand un autre côté passe en haut, `L` garde en haut le trou dans les arêtes blanches." : ""}`,
  yauMatchWhite: () =>
    "Les quatre arêtes blanches sont là. Tourne le bas jusqu'à ce qu'elles correspondent à leurs centres.",
  yauPairLast: ({ piece, isLeft }) =>
    `La dernière arête blanche est ${nameColours(piece)}. Amène une moitié en haut sur l'arête ${isLeft ? "de droite" : "de gauche"}, et l'autre en bas sur l'arête ${isLeft ? "de gauche" : "de droite"}. Puis réunis-les avec \`${isLeft ? "u L' U' L u'" : "u' R U R' u"}\`.`,
  yauPlaceLast: ({ piece }) =>
    `Descends l'arête ${nameColours(piece)} dans le trou. Maintenant la croix blanche est terminée.`,
  yauJoin: ({ pieces, isLeft }) =>
    `Assemble l'arête ${nameColours(pieces[0])} avec \`${isLeft ? "u L' U' L u'" : "u' R U R' u"}\`.${
      {
        2: " L'arête qui descend convient aussi, donc deux arêtes s'assemblent.",
        3: " Tout convient, donc trois arêtes s'assemblent.",
      }[pieces.length] ?? ""
    }`,
  yauLastTwo: ({ isOver }) =>
    `Il ne reste que deux arêtes, donc aucune libre à échanger. ${
      isOver
        ? "Une moitié est en haut et l'autre en bas, alors retourne l'arête de droite avec `R U R' F R' F' R`. Puis assemble les deux"
        : "Assemble les deux"
    } avec \`u' R U R' F R' F' R u\`.`,
  yauAngle: () =>
    "Les arêtes jaunes forment un L. Tiens-le derrière et à gauche, puis fais `F U R U' R' F'`. C'est le L du 3x3 sans double couche.",
  yauDot: () =>
    "Aucune arête n'est jaune en haut. Fais `F R U R' U' F'`, tourne le haut deux fois, et fais `F U R U' R' F'`.",
  yauTShape: () =>
    "Les deux coins jaunes sont à droite, et les autres regardent devant et derrière. Fais `L F R' F' L' F R F'`, sans aucune double couche.",
  yauBowTie: () =>
    "Les deux coins jaunes sont en diagonale. Tiens le cube pour que le jaune soit face à toi devant à droite, puis fais `F' L F R' F' L' F R`.",
  yauSwap: () =>
    "Les coins sont bons, mais les arêtes ne peuvent pas l'être : deux sont échangées, ce qui est impossible sur un 3x3. Fais `r2 F2 U2 r2 R2 U2 F2 r2`, puis les dernières arêtes.",
});

export const yauLessons = {
  yauMeet: {
    title: "Un plan plus rapide",
    steps: {
      idea: {
        title: "Les arêtes blanches d'abord",
        text: [
          "Tu sais maintenant résoudre un 4x4. Cette méthode demande environ 200 mouvements au lieu de 340. Robert Yau l'a trouvée, et la plupart des cubeurs rapides l'utilisent. C'est pourquoi on l'appelle la méthode Yau.",
          "Après les centres blanc et jaune, assemble tout de suite trois arêtes blanches. Les autres centres sont encore ouverts, donc tu peux tourner `r` autant que tu veux. Plus tard, ce n'est plus si facile.",
        ],
      },
      plan: {
        title: "Tout le plan",
        text: [
          "1. Les centres blanc et jaune, comme avant.",
          "2. Trois arêtes blanches, à côté du centre blanc.",
          "3. Les quatre autres centres.",
          "4. La dernière arête blanche. Maintenant, la croix blanche est terminée.",
          "5. Les huit autres arêtes, souvent deux à la fois.",
          "6. Termine-le comme un 3x3 rapide. Pour ça, il faut connaître le niveau 2.",
        ],
      },
    },
  },
  yauThree: {
    title: "2. Trois arêtes blanches",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tiens le blanc à gauche et le jaune à droite. Trois des quatre arêtes blanches s'assemblent, et vont autour du centre blanc.",
          "Peu importe lesquelles. Une place reste vide, et c'est fait exprès.",
        ],
      },
      pair: {
        title: "Réunir deux moitiés",
        text: [
          "Les deux moitiés de l'arête blanc et vert sont devant : la moitié gauche est en haut, et la moitié droite en bas.",
          "`r` ne déplace que des moitiés droites. Il monte donc celle du bas vers l'autre.",
        ],
        notes: [
          "La moitié droite monte, et l'arête est complète.",
          "L'avant la met à côté du centre blanc.",
        ],
      },
      turnFirst: {
        title: "Amener une moitié au bon endroit",
        text: [
          "`r` atteint quatre places : devant et derrière, en haut et en bas. Une moitié qui est ailleurs doit d'abord y aller.",
          "Ici, une moitié est en haut sur le côté droit. L'autre est devant, en bas.",
        ],
        notes: [
          "Tourne le haut. Maintenant la moitié est derrière, où `r` l'emporte.",
          "`r2` la descend devant, et l'arête est complète.",
          "Mets-la à côté du centre blanc.",
        ],
      },
      order: {
        title: "Le bon ordre",
        text: [
          "Les arêtes blanches doivent se suivre comme sur un cube résolu. Avec le blanc à gauche et le vert devant, le rouge est en haut, le bleu derrière et l'orange en bas.",
          "Elles doivent seulement aller ensemble, car les centres d'à côté viennent plus tard. Tourne donc le côté blanc jusqu'à ce que la bonne place soit devant.",
        ],
        notes: [
          "Assemble l'arête blanc et rouge.",
          "Tourne le côté blanc, et la place vide vient devant.",
          "Insère l'arête.",
          "Ramène le côté blanc. Le rouge vient après le vert.",
        ],
      },
      practice: {
        title: "Entraînement : deux arêtes",
        text: [
          "Le blanc est à gauche, et il manque deux arêtes blanches. Assembles-en une avec `r`, mets-la à côté du centre blanc, puis fais l'autre. Trois suffisent.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Les centres blanc et jaune sont complets. Utilise `z` pour amener le blanc à gauche. Puis assemble trois arêtes blanches, l'une après l'autre.",
        ],
      },
    },
  },
  yauSides: {
    title: "3. Les autres centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Construis maintenant les quatre centres qui restent. Tu sais comment : monter, tourner le haut, et revenir.",
          "Ce qui est nouveau, ce sont les trois arêtes blanches, qui doivent rester.",
        ],
      },
      gap: {
        title: "Garde le trou en haut",
        text: [
          "`r U2 r'`",
          "Tourner le haut déplace l'arête du haut à gauche. Garde donc la place vide à cet endroit, et rien ne se perd.",
          "Les seuls tours dont tu as besoin sont `r` et `U`.",
        ],
        notes: [
          "Deux pièces changent de place, et les arêtes blanches ne remarquent rien.",
        ],
      },
      bring: {
        title: "Passer à un autre côté",
        text: [
          "`x L`",
          "`x` amène l'avant en haut. Le côté blanc vient avec, mais `L` le ramène, pour que le trou soit de nouveau en haut.",
          "Ici, les deux pièces rouges de devant sont côte à côte, et `r` n'en prendrait qu'une. Tu ne peux pas tourner l'avant, car il y a une arête blanche. Alors amène-le en haut, et tourne-le là.",
        ],
        notes: [
          "L'avant passe en haut, et le trou reste où il était.",
          "Tourne les deux pièces.",
          "Reviens de la même façon.",
          "Maintenant `r` prend les deux.",
        ],
      },
      practice: {
        title: "Entraînement : les dernières pièces",
        text: [
          "Le blanc est à gauche et le trou en haut. N'utilise que `r` et `U`, et `x L` ou `x' L'` pour les autres côtés.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre",
        text: [
          "Tiens le blanc à gauche avec `z`, et tourne `L` jusqu'à ce que le trou soit en haut. Puis construis les quatre centres dans le bon ordre.",
          "Les centres doivent se suivre comme les arêtes blanches : vert, orange, bleu, rouge.",
        ],
      },
    },
  },
  yauCross: {
    title: "4. La dernière arête blanche",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tous les centres sont complets, donc `r` ne doit plus tourner seul. Il ne manque qu'une arête blanche.",
          "À partir de maintenant, tiens le blanc en bas, avec le trou devant.",
        ],
      },
      join: {
        title: "Cinq mouvements pour une arête",
        text: [
          "`u' R U R' u`",
          "Une moitié de l'arête blanc et vert est sur l'arête de gauche, dans la moitié du haut. L'autre est sur l'arête de droite, dans la moitié du bas.",
          "C'est bien plus court que `u' R U R' F R' F' R u`. Ça marche tant que d'autres arêtes ne sont pas encore assemblées.",
        ],
        notes: [
          "La moitié du haut vient à droite, et les deux moitiés se rejoignent.",
          "L'arête terminée monte, là où `u` ne peut pas la séparer.",
          "Reviens. Les centres sont de nouveau complets.",
          "Amène l'arête devant, et descends-la dans le trou.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Amène une moitié devant à gauche, en haut, et l'autre devant à droite, en bas. Ou l'inverse : alors `u L' U' L u'` fait la même chose depuis la gauche.",
          "Puis tourne l'arête terminée au-dessus du trou, et descends-la.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Trois arêtes blanches sont en place. Trouve les deux moitiés de la dernière, réunis-les, et termine la croix blanche.",
        ],
      },
    },
  },
  yauEdges: {
    title: "5. Deux arêtes à la fois",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il reste huit arêtes, et la croix blanche est terminée. Les mêmes cinq mouvements les assemblent, et souvent deux d'un coup.",
          "Tourner un côté casse la croix un moment. Alors ramène-le toujours, comme dans `R U R'`.",
        ],
      },
      join: {
        title: "Assembler et ranger",
        text: [
          "`u' R U R' u`",
          "Devant à gauche, la moitié du haut est jaune et rouge. Devant à droite, la moitié du bas est jaune et rouge aussi.",
          "Une autre arête descend là où était celle qui est terminée. Elle ne doit pas encore être assemblée, car `u` la sépare.",
        ],
        notes: [
          "Les deux moitiés se rejoignent à droite.",
          "L'arête terminée monte, et une autre descend.",
          "Reviens.",
        ],
      },
      left: {
        title: "La même chose depuis la gauche",
        text: [
          "`u L' U' L u'`",
          "Ici, les moitiés jaune et orange sont inversées : en haut à droite, et en bas à gauche. Alors fais-le comme dans un miroir.",
        ],
        notes: [
          "La moitié du haut vient à gauche.",
          "L'arête terminée monte, et une autre descend.",
          "Reviens.",
        ],
      },
      choose: {
        title: "Deux pour le prix d'une",
        text: [
          "L'arête qui descend est celle du haut à droite. Si tu la choisis bien, elle s'assemble aussi.",
          "Regarde les deux moitiés qui restent. À gauche, c'est vert et rouge, en bas. À droite, c'est vert et orange, en haut. L'arête du haut derrière a exactement ces deux moitiés.",
        ],
        notes: [
          "Amène cette arête à droite.",
          "Maintenant les mêmes mouvements assemblent tout ce qui reste.",
        ],
      },
      lastTwo: {
        title: "Les deux dernières arêtes",
        text: [
          "`u' R U R' F R' F' R u`",
          "Quand il ne reste que deux arêtes, il n'y en a plus à échanger. Utilise l'algorithme de ta première résolution. Il garde aussi la croix blanche.",
        ],
        notes: ["Les deux arêtes s'assemblent en même temps."],
      },
      practice: {
        title: "Entraînement : les dernières arêtes",
        text: [
          "Les moitiés sont déjà devant, ou il suffit de tourner le haut, un côté, ou le cube entier avec `y`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "La croix blanche et les centres sont complets. Assemble les huit autres arêtes. Quatre ou cinq fois les cinq mouvements suffisent.",
        ],
      },
    },
  },
  yauRest: {
    title: "6. Une fin rapide de 3x3",
    steps: {
      goal: {
        title: "Tu connais la suite",
        text: [
          "Tout est assemblé et la croix blanche est terminée. Continue avec les paires du niveau 2, puis le dernier étage.",
        ],
      },
      single: {
        title: "Sans double couche",
        text: [
          "`F U R U' R' F'`",
          "Sur le 3x3, `f` tourne deux couches sur trois. Ici, il faudrait trois couches sur quatre, ce qui est difficile. Voici donc le L de la croix jaune avec des couches simples.",
          "Tiens le L derrière et à gauche. Pour la face jaune aussi, l'application montre des chemins courts sans double couche.",
        ],
        notes: [
          "Ouvre l'avant.",
          "Les quatre mouvements, en commençant par le haut.",
          "Ferme l'avant.",
        ],
      },
      wrong: {
        title: "Les deux surprises",
        text: [
          "Une arête retournée se voit à la croix jaune, comme avant :",
          "`r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'`",
          "Deux arêtes échangées se voient tout à la fin. Quand les coins sont bons et que les arêtes ne donnent aucun cas que tu connais, fais `r2 F2 U2 r2 R2 U2 F2 r2`. Alors c'est un des quatre cas du niveau 2, ou c'est résolu.",
          "Pour les dernières arêtes, `M` tourne les deux couches intérieures ensemble.",
        ],
      },
      mixed: {
        title: "Entraînement : finir vite",
        text: [
          "La croix blanche est terminée et toutes les arêtes sont assemblées. Résous le reste aussi vite que tu peux.",
        ],
      },
    },
  },
  yauSolve: {
    title: "Ta résolution plus rapide du 4x4",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Voici un 4x4 mélangé. Fais les étapes l'une après l'autre, et cherche les pièces suivantes pendant que tu tournes.",
          "En dessous, tu vois combien de mouvements tu as faits, et ta plus longue pause.",
        ],
      },
    },
  },
};
