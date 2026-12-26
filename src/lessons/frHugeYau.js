// The French words of the faster 5x5 lessons. They belong to fr.js.

const describeEdges = (names) =>
  names.length === 1
    ? `l'arête ${names[0]} est complète`
    : `${names.length === 3 ? "trois" : "deux"} arêtes sont complètes : ${names.join(", ")}`;

const LAST_FOUR = {
  frontToRight: "Tiens le côté terminé derrière. L'arête de devant va à droite",
  frontToLeft: "Tiens le côté terminé derrière. L'arête de devant va à gauche",
  opposite: "Chaque arête va du côté opposé",
  neighbours:
    "Chaque arête change de place avec une voisine. Tiens le cube pour que l'arête de devant aille à gauche",
};

export const makeHugeYauExplanations = (nameColours) => ({
  hugeYauPair: ({ piece, count }) =>
    count === 3
      ? `Amène la partie qui manque à l'arête ${nameColours(piece)}.`
      : `Réunis deux parties de l'arête ${nameColours(piece)}. Les autres centres sont encore ouverts, donc \`r\` et \`M\` peuvent tourner autant que tu veux.`,
  hugeYauJoinWhite: ({ piece, count, algorithm }) =>
    `La dernière arête blanche est ${nameColours(piece)}. Assemble ${count === 3 ? "toute l'arête" : "deux de ses parties"} avec \`${algorithm}\`.`,
  hugeYauSplit: ({ piece, algorithm }) =>
    `Les trois parties de l'arête ${nameColours(piece)} sont au même endroit, mais elles ne vont pas ensemble. Sépare-les avec \`${algorithm}\`.`,
  hugeYauJoin: ({ isOver, algorithm, joined }) => {
    const complete = joined.filter(({ count }) => count === 3);
    const names = complete.map(({ piece }) => nameColours(piece));
    return [
      isOver
        ? `Les parties montrent la même couleur devant, alors retourne l'arête de droite avec \`R U R' F R' F' R\`. Puis réunis-les avec \`${algorithm}\`.`
        : `Réunis les parties avec \`${algorithm}\`.`,
      names.length > 0
        ? `Maintenant ${describeEdges(names)}.`
        : `Maintenant deux parties de l'arête ${nameColours(joined[0].piece)} sont ensemble.`,
    ].join(" ");
  },
  hugeYauHelp: () =>
    "Aucune partie ne convient pour l'instant. Ces mouvements amènent les parties des arêtes ouvertes à d'autres places, et ensuite l'une conviendra.",
  hugeYauFlip: () =>
    "Deux parties extérieures sont échangées, et un échange de parties n'y change jamais rien. Tiens une arête qui n'est pas terminée devant, en haut, et fais `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`. Après ça, échanger suffit.",
  hugeYauLastFour: ({ name, algorithm }) =>
    `${LAST_FOUR[name]} : \`${algorithm}\`. Cela fait la même chose qu'au niveau 2, sans \`M\`.`,
});

export const hugeYauLessons = {
  hugeYauMeet: {
    title: "Un plan plus rapide",
    steps: {
      idea: {
        title: "La méthode du 4x4",
        text: [
          "La méthode rapide du 4x4 marche ici aussi : trois arêtes blanches viennent avant les autres centres. Il te faut environ 340 mouvements au lieu de 430. Elle porte aussi le même nom : la méthode Yau.",
          "Ça aide beaucoup de connaître les leçons rapides du 4x4 et le niveau 2 du 3x3. Alors, peu de choses sont nouvelles ici.",
        ],
      },
      plan: {
        title: "Tout le plan",
        text: [
          "1. Les centres blanc et jaune, comme dans ta première résolution.",
          "2. Trois arêtes blanches, à côté du centre blanc.",
          "3. Les quatre autres centres.",
          "4. La dernière arête blanche. Maintenant, la croix blanche est terminée.",
          "5. Six arêtes de plus, souvent deux ou trois d'un seul coup.",
          "6. Les deux dernières arêtes.",
          "7. Termine-le comme un 3x3 rapide.",
        ],
      },
    },
  },
  hugeYauThree: {
    title: "2. Trois arêtes blanches",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tiens le blanc à gauche et le jaune à droite. Trois des quatre arêtes blanches se complètent, et vont autour du centre blanc.",
          "Elles doivent se suivre comme sur un cube résolu : avec le vert devant, le rouge est en haut, le bleu derrière et l'orange en bas.",
        ],
      },
      middle: {
        title: "Deux couches qui aident",
        text: [
          "Commence par la partie extérieure qui est à gauche, à côté du côté blanc. Elle reste où elle est.",
          "`M` lui amène le milieu, et `r` amène l'autre partie extérieure. Ici, les deux sont devant, en bas.",
        ],
        notes: [
          "Le milieu monte.",
          "L'autre partie extérieure monte aussi, et l'arête est complète.",
          "L'avant la met à côté du centre blanc.",
        ],
      },
      turnFirst: {
        title: "Deux parties à la fois",
        text: [
          "`M` et `r` atteignent quatre places : devant et derrière, en haut et en bas.",
          "Ici, deux parties sont ensemble en haut, sur le côté droit. Elles doivent d'abord aller derrière. Ensuite, les deux couches peuvent les amener.",
        ],
        notes: [
          "Tourne le haut. Les deux parties sont maintenant derrière.",
          "Les deux couches tournent deux fois, et l'arête est complète.",
          "Mets-la à côté du centre blanc.",
        ],
      },
      practice: {
        title: "Entraînement : deux arêtes",
        text: [
          "Le blanc est à gauche, et il manque deux arêtes blanches. Assembles-en une avec `M` et `r`, mets-la à côté du centre blanc, puis fais l'autre. Trois suffisent.",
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
  hugeYauSides: {
    title: "3. Les autres centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Construis maintenant les quatre centres qui restent. Garde la place vide des arêtes blanches en haut, à gauche. Alors tourner le haut ne fait pas de dégâts.",
          "Pour travailler sur un autre côté, fais `x L` ou `x' L'`, comme sur le 4x4. Le trou reste en haut.",
        ],
      },
      corner: {
        title: "Une pièce de coin, autrement",
        text: [
          "`r U r' U r U2 r'`",
          "La séquence que tu connais tourne aussi `l`, et ça emporte les arêtes blanches. Celle-ci, c'est le Sune avec `r`.",
          "La pièce est devant, en haut à droite de son centre. La mauvaise pièce du haut est devant à droite.",
        ],
        notes: [
          "Monte, tourne le haut, et reviens.",
          "Encore, mais tourne le haut deux fois. Une seule pièce est nouvelle en haut.",
        ],
      },
      side: {
        title: "Une pièce de côté",
        text: [
          "`r U M' U' r' U M`",
          "Celle-ci reste la même, car `M` ne touche pas les arêtes blanches. Pour trois ou deux pièces à la fois, `r U2 r'` et `r U r'` marchent aussi comme avant.",
        ],
        notes: [
          "Le côté droit monte, puis le milieu.",
          "Le côté droit revient.",
          "Le milieu revient aussi.",
        ],
      },
      practice: {
        title: "Entraînement : les dernières pièces",
        text: [
          "Le blanc est à gauche et le trou en haut. Trois alignées : `r U2 r'`. Deux : `r U r'`. Une pièce de coin : `r U r' U r U2 r'`. Une pièce de côté : `r U M' U' r' U M`.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre",
        text: [
          "Tiens le blanc à gauche avec `z`, et tourne `L` jusqu'à ce que le trou soit en haut. Puis construis les quatre centres. Les pièces du milieu te montrent où va chaque couleur.",
        ],
      },
    },
  },
  hugeYauCross: {
    title: "4. La dernière arête blanche",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tous les centres sont complets, donc à partir de maintenant `r` et `M` ne bougent plus. Il ne manque qu'une arête blanche.",
          "Tiens le blanc en bas, avec le trou devant. Assemble l'arête avec les séquences courtes que tu connais : `u' R U R' u` si la partie extérieure est en haut à gauche, et `d R U R' d'` si elle est en bas.",
        ],
      },
      left: {
        title: "La même chose depuis la gauche",
        text: [
          "`d' L' U' L d`",
          "Ici, la partie extérieure est à droite, dans la moitié du bas. Le milieu est à gauche. Alors fais-le comme dans un miroir.",
          "Si la partie extérieure de droite est en haut, c'est `u L' U' L u'`.",
        ],
        notes: [
          "La partie extérieure vient à gauche, et l'arête est complète.",
          "Elle monte, là où `d` ne peut pas la séparer.",
          "Reviens. Les centres sont de nouveau complets.",
          "L'arête est déjà au-dessus du trou. Descends-la.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Amène le milieu devant d'un côté, et la partie extérieure devant de l'autre côté. Réunis-les, tourne l'arête au-dessus du trou, et descends-la.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Trois arêtes blanches sont en place. Assemble les parties de la dernière, et termine la croix blanche.",
        ],
      },
    },
  },
  hugeYauEdges: {
    title: "5. Six arêtes de plus",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il reste huit arêtes. Assemble leurs parties jusqu'à ce qu'il n'y en ait plus que deux ouvertes.",
          "Tourner un côté casse la croix blanche un moment. Alors ramène-le toujours, comme dans `R U R'`.",
        ],
      },
      left: {
        title: "Choisis le côté le plus court",
        text: [
          "`u L' U' L u'`",
          "Tu peux assembler à droite ou à gauche. Regarde où est le milieu : il reste là, et la partie extérieure vient vers lui.",
          "Ici, le milieu de l'arête jaune et orange est à gauche. Sa partie extérieure est à droite, en haut.",
        ],
        notes: [
          "La partie extérieure vient vers le milieu.",
          "L'arête terminée monte, et une autre descend.",
          "Reviens.",
        ],
      },
      choose: {
        title: "Trois arêtes d'un seul coup",
        text: [
          "L'arête qui descend reçoit aussi des parties. Si tu la choisis bien, un seul assemblage complète deux ou trois arêtes.",
          "Regarde ce qui reste ici : deux parties vert et rouge à gauche, et une partie vert et orange à droite. L'arête du haut derrière a toutes les parties qu'il leur faut.",
        ],
        notes: [
          "Amène cette arête à droite.",
          "Maintenant `u' R U R' u` complète trois arêtes.",
        ],
      },
      practice: {
        title: "Entraînement : les derniers assemblages",
        text: [
          "Trouve un milieu et sa partie extérieure. La partie est à gauche ? `u' R U R' u` ou `d R U R' d'`. À droite ? `u L' U' L u'` ou `d' L' U' L d`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "La croix blanche et les centres sont complets. Assemble les parties jusqu'à ce qu'il ne reste que deux arêtes ouvertes. Si deux parties montrent la même couleur devant, retourne l'arête de droite avec `R U R' F R' F' R`.",
        ],
      },
    },
  },
  hugeYauLast: {
    title: "6. Les deux dernières arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Deux arêtes sont ouvertes, ou une seule. Tu connais les deux algorithmes de ta première résolution, et ils gardent la croix blanche.",
          "Deux arêtes : tiens-les devant et échange des parties avec `u' R U R' F R' F' R u`. Si ça ne les termine pas, retourne celle de droite avec `R U R' F R' F' R` et réessaie.",
        ],
      },
      swapped: {
        title: "Quand aucun échange n'aide",
        text: [
          "Chacune des deux arêtes a une partie de l'autre, et ces deux parties sont en haut. Un échange prend toujours une partie du haut et une du bas, donc il ne peut pas aider.",
          "Dans la moitié des résolutions, deux parties sont échangées comme ça. Fais d'abord le long algorithme avec une de ces arêtes, puis échange.",
        ],
        notes: [
          "Amène l'arête de droite en haut, devant.",
          "La première moitié du long algorithme.",
          "La deuxième moitié. Les parties extérieures de cette arête sont retournées.",
          "Ramène-la à droite.",
          "Maintenant un échange complète les deux.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Échanger des parties : `u' R U R' F R' F' R u`. Retourner les parties extérieures, avec l'arête devant en haut : `r U2 x r U2 r U2 r' M U2 l U2 r' U2 r U2 r' U2 r'`.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Seules les deux dernières arêtes sont ouvertes. Essaie d'abord un échange. Si une ou deux parties sont toujours fausses, elles sont échangées.",
        ],
      },
    },
  },
  hugeYauRest: {
    title: "7. Une fin rapide de 3x3",
    steps: {
      goal: {
        title: "Tu connais la suite",
        text: [
          "Tout est assemblé et la croix blanche est terminée. Continue avec les paires du niveau 2, puis le dernier étage.",
          "Comme sur le 4x4, l'application montre des chemins sans double couche pour la croix jaune et la face jaune. Aucune surprise ne peut venir à la fin.",
        ],
      },
      lastEdges: {
        title: "Sans la tranche du milieu",
        text: [
          "`R U' R U R U R U' R' U' R2`",
          "Sur un 5x5, `M` n'est qu'une seule tranche fine, donc les mouvements du niveau 2 ne marchent pas ici. Ceci fait la même chose avec des faces seules.",
          "Le côté terminé est derrière, et l'arête de devant va à droite.",
        ],
        notes: [
          "Commence à droite. Le haut tourne d'abord dans le sens contraire.",
          "Trois fois le côté droit dans le même sens, avec le haut entre les deux.",
          "Et on revient.",
        ],
      },
      others: {
        title: "Les trois autres",
        text: [
          "L'arête de devant va à gauche : `R2 U R U R' U' R' U' R' U R'`",
          "Toutes vont du côté opposé : `R2 U2 R U2 R2 U2 R2 U2 R U2 R2`",
          "Des voisines changent de place : `R' U' R U' R U R U' R' U R U R2 U' R' U2`",
          "Commence par les deux premiers. Avec eux, tu peux résoudre les autres aussi, en faisant deux algorithmes.",
        ],
      },
      practice: {
        title: "Entraînement : les dernières arêtes",
        text: [
          "Tout le reste est résolu. Tiens le côté terminé derrière, s'il y en a un. Si tu as oublié les mouvements, utilise « Montre-moi ».",
        ],
      },
      mixed: {
        title: "Entraînement : finir vite",
        text: [
          "La croix blanche est terminée et toutes les arêtes sont complètes. Résous le reste aussi vite que tu peux.",
        ],
      },
    },
  },
  hugeYauSolve: {
    title: "Ta résolution plus rapide du 5x5",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Voici un 5x5 mélangé. Fais les étapes l'une après l'autre, et cherche les pièces suivantes pendant que tu tournes.",
          "En dessous, tu vois combien de mouvements tu as faits, et ta plus longue pause.",
        ],
      },
    },
  },
};
