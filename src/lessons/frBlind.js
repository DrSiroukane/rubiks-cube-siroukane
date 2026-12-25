// All the French words about solving blindfolded. They belong to fr.js.

export const blindUi = {
  map: "Lettres",
  mapTitle: "Les lettres d'un cube résolu",
  mapText:
    "Chaque côté commence en haut à gauche et tourne comme une horloge. Le jaune est en haut et le vert est devant.",
  close: "Fermer",

  keys: "Lettres à écrire",
  key: (letter) => `Écrire ${letter}`,
  written: (letters) => `Tes lettres : ${letters}`,
  remove: "Effacer la dernière lettre",
  showLetter: "Montrer la lettre suivante",
  check: "Vérifier mes lettres",
  lookAgain: "Regarder encore",
  watch: "Voir le cube se résoudre",
  swap: "Faire tout l'échange",
  cover: "Couvrir le cube",
  start: "Écrire les lettres",
  hide: "Cacher les lettres",

  first: (place) =>
    `Regarde l'autocollant à la place {${place}}. Où doit-il aller ? Écris cette lettre.`,
  next: (place) =>
    `C'est ça. Regarde maintenant l'autocollant à la place {${place}}. Où doit-il aller, lui ?`,
  notThere: (place) =>
    `Pas là. La couleur de l'autocollant en {${place}} est le côté où il doit aller. Les deux autres couleurs de son coin te disent l'endroit.`,
  readAgain: "Pas celle-là. Lis la lettre sur le coin qui s'allume.",
  newLoop:
    "Le coin de départ est ici, mais d'autres coins sont encore faux. Écris une lettre de n'importe quel coin faux.",
  alreadyRight: "Ce coin est déjà bon. Choisis-en un qui est encore faux.",
  allRight: "Tout est juste ! Avec ces lettres, le cube est résolu.",
  withHelp:
    "C'est fait, avec un peu d'aide. Pour avoir la coche, essaie seul avec un autre cube.",

  look: "Suis les lettres et retiens-les. Fais glisser le cube pour voir tous les côtés. Puis couvre-le.",
  fromMemory: "Le cube est couvert. Écris tes lettres de mémoire.",
  solved: "Tu as réussi ! Avec tes lettres, le cube est résolu.",
  wrongLetter: (number, wrong, right) =>
    `La lettre ${number} n'est pas juste. Tu as écrit {${wrong}}, mais cet autocollant va à la place {${right}}.`,
  wrongLoop: (number) =>
    `La lettre ${number} n'est pas juste. Le coin de départ était chez lui à ce moment, il fallait donc une lettre d'un coin faux.`,
  tooMany: (number) =>
    `Le cube était déjà résolu avant la lettre ${number}. Enlève ce qui vient après.`,
  missing: "Juste jusqu'ici, mais il manque des lettres à la fin.",

  lookAtLetters:
    "Retiens ces lettres. Fais un mot avec deux lettres à la fois. Puis cache-les.",
  remembered: "Écris-les maintenant de mémoire.",
  allRemembered: "Tu les as toutes retenues !",
  wrongMemory: (number) => `La lettre ${number} est une autre. Regarde encore.`,
  missingMemory:
    "Juste jusqu'ici, mais il y en avait d'autres. Regarde encore.",

  lookAndTurn:
    "Retiens tes lettres. Puis couvre le cube, et tourne-le sans le voir.",

  writeTwo: "Écris les deux lettres d'un mot.",
  samePiece: {
    corners:
      "Les deux lettres sont celles du même coin. Résous-les à l'ancienne façon, l'une après l'autre.",
    m2: "Les deux lettres sont celles de la même arête. Résous-les avec M2, l'une après l'autre.",
  },
  watchPair: "Le voir sur le cube",
  otherPair: "D'autres lettres",

  edges: {
    mapText:
      "Chaque côté commence au milieu de son haut et tourne comme une horloge. Le jaune est en haut et le vert est devant.",
    notThere: (place) =>
      `Pas là. La couleur de l'autocollant en {${place}} est le côté où il doit aller. L'autre couleur de son arête te dit l'endroit.`,
    readAgain: "Pas celle-là. Lis la lettre sur l'arête qui s'allume.",
    newLoop:
      "L'arête de départ est ici, mais d'autres arêtes sont encore fausses. Écris une lettre de n'importe quelle arête fausse.",
    alreadyRight:
      "Cette arête est déjà bonne. Choisis-en une qui est encore fausse.",
    allRight: "Tout est juste ! Avec ces lettres, les arêtes sont résolues.",
    solved: "Tu as réussi ! Avec tes lettres, les arêtes sont résolues.",
    wrongLoop: (number) =>
      `La lettre ${number} n'est pas juste. L'arête de départ était chez elle à ce moment, il fallait donc une lettre d'une arête fausse.`,
    tooMany: (number) =>
      `Les arêtes étaient déjà résolues avant la lettre ${number}. Enlève ce qui vient après.`,
    watch: "Voir les arêtes se résoudre",
  },

  halves: {
    mapText:
      "Chaque côté tourne comme une horloge. Chaque arête a une lettre sur chacun de ses côtés, toujours sur la deuxième moitié. Le jaune est en haut et le vert est devant.",
    notThere: (place) =>
      `Pas là. La couleur de l'autocollant en {${place}} est le côté où il doit aller. L'autre couleur de sa demi-arête te dit l'arête.`,
    readAgain: "Pas celle-là. Lis la lettre sur la demi-arête qui s'allume.",
    newLoop:
      "La demi-arête de départ est ici, mais d'autres sont encore fausses. Écris la lettre de n'importe quelle demi-arête fausse.",
    alreadyRight:
      "Cette demi-arête est déjà bonne. Choisis-en une qui est encore fausse.",
    allRight:
      "Tout est juste ! Avec ces lettres, les demi-arêtes sont résolues.",
    solved: "Tu as réussi ! Avec tes lettres, les demi-arêtes sont résolues.",
    wrongLoop: (number) =>
      `La lettre ${number} n'est pas juste. La demi-arête de départ était chez elle à ce moment, il fallait donc la lettre d'une fausse.`,
    tooMany: (number) =>
      `Les demi-arêtes étaient déjà résolues avant la lettre ${number}. Enlève ce qui vient après.`,
    watch: "Voir les demi-arêtes se résoudre",
  },

  centres: {
    mapText:
      "Les quatre pièces de centre d'un côté ont les lettres de ses quatre coins. Chaque côté commence en haut à gauche et tourne comme une horloge. Le jaune est en haut et le vert est devant.",
    first: (place) =>
      `Regarde la couleur en {${place}}. Sur quel côté doit-elle aller ? Écris la lettre d'une place de ce côté qui a une autre couleur.`,
    next: (place) =>
      `Juste. Regarde maintenant la couleur en {${place}}. Écris une lettre de ce côté où cette couleur manque encore.`,
    notThere: (place) =>
      `Pas là. La couleur en {${place}} te dit le côté. Choisis-y une place qui a une autre couleur.`,
    readAgain:
      "Pas celle-là. Regarde la couleur de la pièce qui s'allume. Elle doit aller de ce côté, à une place qui a une autre couleur.",
    newLoop:
      "Le départ est jaune, mais d'autres places sont encore fausses. Écris la lettre de n'importe quelle place fausse, d'abord en haut.",
    alreadyRight:
      "Pas celle-là. Choisis une place qui a une mauvaise couleur, mais pas du jaune.",
    allRight: "Tout est juste ! Avec ces lettres, les centres sont résolus.",
    solved: "Tu as réussi ! Avec tes lettres, les centres sont résolus.",
    wrongLetter: (number, wrong, right) =>
      `La lettre ${number} n'est pas juste. Tu as écrit {${wrong}}, mais cette pièce pouvait aller en {${right}}, par exemple.`,
    wrongLoop: (number) =>
      `La lettre ${number} n'est pas juste. Le départ était jaune à ce moment, il fallait donc la lettre d'une place fausse, mais pas d'une avec du jaune.`,
    tooMany: (number) =>
      `Les centres étaient déjà résolus avant la lettre ${number}. Enlève ce qui vient après.`,
    watch: "Voir les centres se résoudre",
  },

  corners: {
    allRight: "Tout est juste ! Avec ces lettres, les coins sont résolus.",
    solved: "Tu as réussi ! Avec tes lettres, les coins sont résolus.",
    tooMany: (number) =>
      `Les coins étaient déjà résolus avant la lettre ${number}. Enlève ce qui vient après.`,
    watch: "Voir les coins se résoudre",
  },

  both: {
    mapText:
      "Les coins commencent en haut à gauche de chaque côté, et les arêtes au milieu de son haut. Les deux tournent comme une horloge.",
    kinds: { edges: "Arêtes", corners: "Coins" },
    look: "Suis d'abord les coins, puis les arêtes. Retiens les deux. Puis couvre le cube.",
    edges: "Le cube est couvert. Écris d'abord les lettres des arêtes.",
    corners: "Écris maintenant les lettres des coins.",
    goTo: {
      halves: "Maintenant les demi-arêtes",
      corners: "Maintenant les coins",
    },
    solvedOdd: (count) =>
      `Tu as réussi ! Lettres des arêtes : ${count}. Nombre impair : il faut la réparation.`,
    solvedEven: (count) =>
      `Tu as réussi ! Lettres des arêtes : ${count}. Nombre pair : rien à réparer.`,
    swapEdges: "Échange arêtes",
    repair: "Réparation",
    swapCorners: "Échange coins",
  },

  big: {
    mapText:
      "Les coins, les demi-arêtes et les centres ont les mêmes lettres. Celles de chaque sorte tournent autour du côté comme une horloge.",
    kinds: { centres: "Centres", halves: "Demi-arêtes", corners: "Coins" },
    look: "Suis d'abord les coins, puis les demi-arêtes, puis les centres. Retiens les trois. Ensuite, couvre le cube.",
    centres: "Le cube est couvert. Écris d'abord les lettres des centres.",
    halves: "Écris maintenant les lettres des demi-arêtes.",
    solvedCounts: (halves, corners) =>
      `Tu as réussi ! Lettres des demi-arêtes : ${halves}. Lettres des coins : ${corners}. Après un nombre impair vient la réparation.`,
    repairHalves: "Réparer demi-arêtes",
    repairCorners: "Réparer coins",
  },

  edgeCentres: {
    mapText:
      "Les quatre centres d'arête d'un côté ont les lettres de ses quatre arêtes. Chaque côté commence en haut au milieu et tourne comme une horloge. Le jaune est en haut et le vert devant.",
    allRight:
      "Tout est juste ! Avec ces lettres, les centres d'arête sont résolus.",
    solved:
      "Tu as réussi ! Avec tes lettres, les centres d'arête sont résolus.",
    tooMany: (number) =>
      `Les centres d'arête étaient déjà résolus avant la lettre ${number}. Laisse de côté ce qui vient après.`,
    watch: "Voir les centres d'arête se résoudre",
  },

  huge: {
    mapText:
      "Toutes les sortes de pièces ont les mêmes lettres : coins, arêtes du milieu, demi-arêtes, centres de coin et centres d'arête. Celles de chaque sorte tournent autour du côté comme une horloge.",
    kinds: {
      centres: "Centres de coin",
      edgeCentres: "Centres d'arête",
      halves: "Demi-arêtes",
      edges: "Arêtes du milieu",
      corners: "Coins",
    },
    look: "Suis les coins, les arêtes du milieu, les demi-arêtes, les centres d'arête et les centres de coin. Retiens les cinq. Ensuite, couvre le cube.",
    centres:
      "Le cube est couvert. Écris d'abord les lettres des centres de coin.",
    edgeCentres: "Écris maintenant les lettres des centres d'arête.",
    halves: "Écris maintenant les lettres des demi-arêtes.",
    edges: "Écris maintenant les lettres des arêtes du milieu.",
    goTo: {
      edgeCentres: "Maintenant les centres d'arête",
      halves: "Maintenant les demi-arêtes",
      edges: "Maintenant les arêtes du milieu",
      corners: "Maintenant les coins",
    },
    solvedCounts: (halves, corners) =>
      `Tu as réussi ! Lettres des demi-arêtes : ${halves}. Lettres des coins : ${corners}. Après un nombre impair vient la réparation.`,
    repairHalves: "Réparer demi-arêtes",
    repairMiddle: "Réparer milieu",
    repairCorners: "Réparer coins",
  },
};

// Why a letter is not solved together with another one.
const REASONS = {
  alone: "Il reste une lettre, donc elle se résout à l'ancienne façon.",
  aloneEdge: "Il reste une lettre, donc elle se résout avec M2.",
  sameCorner:
    "Les deux lettres sont celles du même coin, donc on les résout à l'ancienne façon.",
  sameEdge:
    "Les deux lettres sont celles de la même arête, donc on les résout avec M2.",
};

const STARTS = {
  corners: "Le coin de départ est chez lui",
  halves: "La demi-arête de départ est chez elle",
  centres: "La pièce de départ est déjà jaune",
};

export const blindExplanations = {
  oddLetters: ({ count }) =>
    `Lettres des arêtes : ${count}. C'est un nombre impair, donc la réparation vient maintenant, avant les coins.`,
  holdForLetters: () =>
    "Retourne d'abord tout le cube, avec le jaune en haut et le vert devant. Les lettres ne vont que si tu le tiens comme ça.",
  middleLetter: ({ letter, moved, reason }) =>
    [
      REASONS[reason],
      moved
        ? `{${letter}} est la deuxième lettre d'un mot, donc la couche du milieu est retournée. Fais les mouvements de {${moved}}.`
        : `{${letter}} est dans la couche du milieu, elle a donc ses propres mouvements.`,
    ]
      .filter(Boolean)
      .join(" "),
  innerLetter: ({ letter, moved }) =>
    moved
      ? `{${letter}} est la deuxième lettre d'un mot, donc la couche intérieure est retournée. Fais les mouvements de {${moved}}.`
      : `{${letter}} est dans la couche intérieure droite, elle a donc ses propres mouvements.`,
  topLetter: ({ letter, moved }) =>
    moved
      ? `{${letter}} est la deuxième lettre d'un mot, donc le haut est tourné d'un demi-tour. Fais les mouvements de {${moved}}.`
      : `{${letter}} est en haut à côté du départ, elle a donc ses propres mouvements.`,
  lastTurn: () =>
    "Le nombre de lettres était impair, donc le haut est encore tourné d'un demi-tour. Un `U2` de plus le ramène.",
  halfRepair: () =>
    "Les demi-arêtes avaient un nombre impair de lettres. `2R2` ramène donc la couche intérieure, et la suite de la réparation échange les deux dernières demi-arêtes.",
  cornerRepair: () =>
    "Les coins avaient un nombre impair de lettres, deux arêtes du haut sont donc encore échangées. Cette réparation les remet en place.",
  turnedMiddle: () =>
    "Les arêtes avaient un nombre impair de lettres, donc la couche du milieu est encore retournée. La réparation vient maintenant, avant les coins.",
  lostTurn: () =>
    "Un de tes tours n'est pas revenu en arrière, il faut donc un échange de plus. Ces mouvements remettent les dernières arêtes.",
  letterPair: ({ letters: [one, other], before, turn, fetch, isTurnFirst }) =>
    [
      `{${one}} et {${other}} :`,
      before ? `\`${before}\` prépare. Puis` : "",
      isTurnFirst
        ? `le tour \`${turn}\`, la pêche \`${fetch}\`,`
        : `la pêche \`${fetch}\`, le tour \`${turn}\`,`,
      before ? "et défais les trois." : "et défais les deux.",
    ]
      .filter(Boolean)
      .join(" "),
  blindLetter: ({ kind, letter, moves, move, isFirst, reason }) =>
    [
      REASONS[reason],
      isFirst
        ? `${STARTS[kind] ?? "L'arête de départ est chez elle"}, donc cette lettre commence une nouvelle boucle.`
        : "",
      moves
        ? `{${letter}} : \`${moves}\` amène cette place au point d'échange. Puis vient l'échange, et \`${move}\` revient en arrière.`
        : `{${letter}} est déjà au point d'échange, il suffit donc de faire l'échange.`,
    ]
      .filter(Boolean)
      .join(" "),
};

export const makeBlindQuestions = (nameColours) => ({
  stickerLetter: {
    ask: ({ letter }) =>
      `Touche l'autocollant {${letter}}. Si tu ne le vois pas, fais glisser le cube.`,
    right: ({ letter }) => `C'est ça ! C'est bien {${letter}}.`,
    wrong:
      "Pas celui-là. Tu vois maintenant quelle lettre c'est. Chaque côté commence en haut à gauche et tourne comme une horloge.",
  },
  belongs: {
    ask: ({ piece }) =>
      `Le coin ${nameColours(piece)} s'allume. Regarde son autocollant avec le {?}. Touche la place où cet autocollant doit aller.`,
    right: ({ letter }) => `C'est ça ! Il va à la place {${letter}}.`,
    wrong:
      "Pas là. La couleur de l'autocollant est le côté où il doit aller. Les deux autres couleurs te disent dans quel angle de ce côté.",
  },
  edgeLetter: {
    ask: ({ letter }) =>
      `Touche l'autocollant d'arête {${letter}}. Si tu ne le vois pas, fais glisser le cube.`,
    right: ({ letter }) => `C'est ça ! C'est bien {${letter}}.`,
    wrong:
      "Pas celui-là. Tu vois maintenant quelle lettre c'est. Chaque côté commence au milieu de son haut et tourne comme une horloge.",
  },
  edgeBelongs: {
    ask: ({ piece }) =>
      `L'arête ${nameColours(piece)} s'allume. Regarde son autocollant avec le {?}. Touche la place où cet autocollant doit aller.`,
    right: ({ letter }) => `C'est ça ! Il va à la place {${letter}}.`,
    wrong:
      "Pas là. Trouve le centre de la couleur de l'autocollant : c'est le côté. La place est près du centre de l'autre couleur.",
  },
  halfLetter: {
    ask: ({ letter }) =>
      `Touche l'autocollant de demi-arête {${letter}}. Si tu ne le vois pas, fais glisser le cube.`,
    right: ({ letter }) => `C'est ça ! Voilà {${letter}}.`,
    wrong:
      "Pas celui-là. Tu vois maintenant quelle lettre il a. Tourne autour du côté comme une horloge : la lettre est toujours sur la deuxième moitié d'une arête.",
  },
  halfBelongs: {
    ask: ({ piece }) =>
      `Une demi-arête ${nameColours(piece)} s'allume. Regarde son autocollant avec le {?}. Touche la demi-arête où cet autocollant doit aller.`,
    right: ({ letter }) => `C'est ça ! Sa place est {${letter}}.`,
    wrong:
      "Pas là. La couleur de l'autocollant est le côté, et l'autre couleur est l'arête. En tournant autour de ce côté comme une horloge, c'est la deuxième moitié de l'arête.",
  },
  centreLetter: {
    ask: ({ letter }) =>
      `Touche la pièce de centre {${letter}}. Si tu ne la vois pas, fais glisser le cube.`,
    right: ({ letter }) => `C'est ça ! Voilà {${letter}}.`,
    wrong:
      "Pas celle-là. Tu vois maintenant quelle lettre elle a. Les quatre pièces de centre d'un côté commencent en haut à gauche et tournent comme une horloge.",
  },
  centreBelongs: {
    ask: () =>
      "Une pièce de centre s'allume. Touche une place où elle peut aller : sur le côté de sa couleur, là où il y a une autre couleur.",
    right: () => "C'est ça ! Cette place attend encore cette couleur.",
    wrong:
      "Pas là. Les coins te montrent quel côté a cette couleur. Une place qui l'a déjà n'a besoin de rien.",
  },
  edgeCentreLetter: {
    ask: ({ letter }) =>
      `Touche le centre d'arête {${letter}}. Si tu ne le vois pas, fais glisser le cube.`,
    right: ({ letter }) => `C'est ça ! Voilà {${letter}}.`,
    wrong:
      "Pas celui-là. Tu vois maintenant quelle lettre il a. Les quatre centres d'arête d'un côté commencent en haut au milieu et tournent comme une horloge.",
  },
  edgeCentreBelongs: {
    ask: () =>
      "Un centre d'arête s'allume. Touche une place où il peut aller : un centre d'arête sur le côté de sa couleur, là où il y a une autre couleur.",
    right: () => "C'est ça ! Cette place attend encore cette couleur.",
    wrong:
      "Pas là. La pièce fixe au milieu te montre quel côté a cette couleur. Il faut une place à côté d'une arête, avec une autre couleur.",
  },
});

export const blindLessons = {
  blindMeet: {
    title: "Comment est-ce possible ?",
    steps: {
      idea: {
        title: "Résoudre sans regarder",
        text: [
          "Tu regardes un cube mélangé et tu retiens quelques lettres. Puis tu fermes les yeux et tu le résous. Pas besoin d'une mémoire spéciale pour ça.",
          "L'astuce : tu résous une pièce à la fois, toujours avec le même algorithme. Il laisse toutes les autres pièces tranquilles. Tu sais donc toujours à quoi ressemble le cube, sans le voir.",
          "Il faut déjà savoir résoudre un cube les yeux ouverts. On commence avec un 2x2, car il n'a que des coins. Les coins d'un 3x3 marchent de la même façon.",
        ],
      },
      watch: {
        title: "Deux lettres, deux coins",
        text: [
          "Appuie sur lecture. Ce cube n'a besoin que de deux lettres : {C} et {O}. Chacune résout un coin.",
          "Tu n'as pas encore besoin de comprendre les mouvements. Regarde seulement que les autres coins sont toujours comme avant à la fin d'une lettre.",
        ],
        notes: [
          "{C} : un coin va à sa place finale.",
          "{O} : le coin suivant va à sa place, et le cube est résolu.",
        ],
      },
      plan: {
        title: "Ce que tu vas apprendre",
        text: [
          "D'abord, chaque autocollant reçoit une lettre, et tu apprends à suivre les lettres.",
          "Ensuite, tu apprends quoi tourner pour chaque lettre.",
          "Enfin, tu apprends à retenir des lettres. Puis tu fais tout ça avec le cube couvert. Une première résolution peut prendre 10 minutes ou plus, et c'est très bien.",
        ],
      },
    },
  },
  blindNames: {
    title: "Une lettre par autocollant",
    steps: {
      hold: {
        title: "Toujours le tenir pareil",
        text: [
          "Tiens le cube avec le coin blanc, bleu et rouge en bas, derrière à gauche. Le blanc regarde en bas. Ici, c'est le seul coin en couleurs.",
          "Un 2x2 n'a pas de centres, c'est donc ce coin qui te dit où vont toutes les couleurs : le blanc en bas et le jaune en haut, le bleu derrière et le vert devant, le rouge à gauche et l'orange à droite.",
        ],
      },
      top: {
        title: "Le haut : de A à D",
        text: [
          "Regarde le haut d'en haut. Commence par le coin de derrière à gauche, et tourne comme une horloge : {A}, {B}, {C}, {D}.",
          "Ce sont les lettres que les cubeurs utilisent partout. Ils les appellent Speffz. Ce ne sont pas des mouvements : ceux-là s'écrivent `R` ou `U'`.",
        ],
      },
      sides: {
        title: "La gauche, le devant et la droite",
        text: [
          "Chaque côté marche comme le haut. Regarde-le bien en face, commence en haut à gauche, et tourne comme une horloge.",
          "Le côté gauche a les lettres {E} à {H}, le devant a {I} à {L}, et le côté droit a {M} à {P}.",
        ],
      },
      others: {
        title: "Le derrière et le bas",
        text: [
          "Le derrière a les lettres {Q} à {T}. Regarde-le comme si tu étais debout derrière le cube.",
          "Le bas a les lettres {U} à {X}. Regarde-le par en dessous, avec le vert en haut : {U} et {V} sont à côté du vert.",
        ],
      },
      corner: {
        title: "Trois lettres sur chaque coin",
        text: [
          "Un coin a trois autocollants, donc trois lettres. Le coin de derrière à gauche a {A}, {E} et {R}. Celui de devant à droite a {C}, {M} et {J}.",
          "Pas besoin de toutes les savoir par cœur. Le bouton « Lettres » en haut te les montre toujours toutes.",
        ],
      },
      quiz: {
        title: "Tu trouves la lettre ?",
        text: [
          "Les lettres sont cachées. Réponds en touchant le cube, et fais-le glisser pour voir les autres côtés. Une mauvaise réponse n'a rien de grave.",
        ],
      },
    },
  },
  blindFollow: {
    title: "Suivre les lettres",
    steps: {
      home: {
        title: "Où va un autocollant ?",
        text: [
          "Une lettre est la place d'un autocollant sur le cube résolu. Quand le cube tourne, l'autocollant part ailleurs, mais sa place reste celle de sa lettre.",
          "Sans lettres sur le cube, ce sont les couleurs qui te le disent. Un autocollant jaune va en haut. Si son coin a aussi du vert et de l'orange, il va devant à droite. C'est {C}.",
        ],
        notes: [
          "Le côté droit tourne, et {C} n'est plus en haut.",
          "Sa place est toujours en haut, devant à droite.",
        ],
      },
      quiz: {
        title: "Où est sa place ?",
        text: [
          "Un autocollant a un point d'interrogation. Sa propre couleur te dit le côté. Les deux autres couleurs de son coin te disent l'endroit sur ce côté.",
        ],
      },
      chain: {
        title: "D'une lettre à la suivante",
        text: [
          "Commence à la place {A}, en haut, derrière à gauche. L'autocollant qui est là doit aller à la place {M}. Ta première lettre est {M}.",
          "Va maintenant à cet endroit, devant à droite. L'autocollant qui s'y trouve doit aller à la place {I}. C'est ta deuxième lettre.",
          "Continue comme ça jusqu'à trouver un autocollant du coin {A}, {E}, {R}. Tu es alors revenu au départ. Ici, les lettres sont {M}, {I}, {T}.",
        ],
      },
      guided: {
        title: "Écris-les toi-même",
        text: [
          "Un coin s'allume, et un de ses autocollants a sa lettre. Écris cette lettre. Puis la lumière va à la place de cette lettre, et tu y lis la suivante.",
          "{A}, {E} et {R} ne sont pas sur les touches. Elles sont au coin de départ, et c'est là que tu t'arrêtes.",
        ],
      },
      colours: {
        title: "Sans les lettres",
        text: [
          "Maintenant, seules les couleurs t'aident, comme sur un vrai cube. Commence encore à la place {A}. Le bouton « Lettres » te montre les places si tu en as besoin.",
        ],
      },
    },
  },
  blindSwap: {
    title: "L'échange",
    steps: {
      goal: {
        title: "Deux coins changent de place",
        text: [
          "Un seul algorithme suffit pour tous les coins. Il échange l'autocollant en {A} avec celui en {P}, et laisse les autres coins tranquilles. On l'appelle l'échange.",
          "Le coin avec {A} est le coin de départ : tous les coins passent par là. {P} est le point d'échange. Il est sur le côté droit, en bas devant.",
          "Les cubeurs appellent cette méthode Old Pochmann, du nom de Stefan Pochmann, qui l'a montrée à tout le monde.",
        ],
      },
      moves: {
        title: "Les mouvements de l'échange",
        text: [
          "Tu le connais peut-être déjà : sur le 3x3, le niveau 2 a un long algorithme pour les derniers coins, `F R U' R' U' R U R' F' R U R' U' R' F R F'`. L'échange, c'est le même sans le premier ni le dernier mouvement.",
          "Apprends-le en quatre parties, et fais-le aussi lentement plusieurs fois sur un vrai cube.",
        ],
        notes: [
          "`R U' R' U'` : la main droite, mais le haut tourne d'abord dans l'autre sens.",
          "`R U R' F'` : cette partie finit avec le devant.",
          "`R U R' U'` : la main droite, que tu connais.",
          "`R' F R` : le devant revient entre deux tours du côté droit.",
        ],
      },
      memory: {
        title: "De mémoire : l'échange",
        text: [
          "Plus tard, tu le feras les yeux fermés. Alors fais-le maintenant sans lire les mouvements.",
          "Les cases en dessous se remplissent à chaque mouvement juste. Bloqué ? L'ampoule montre le suivant.",
        ],
      },
    },
  },
  blindCorners: {
    title: "Une lettre, un coin",
    steps: {
      one: {
        title: "Aller, échanger, revenir",
        text: [
          "L'échange ne marche qu'à la place {P}. Amène donc d'abord la place de ta lettre en {P}, fais l'échange, et reviens par le même chemin.",
          "Voici la lettre {M}. Le coin qui est en {A} doit y aller.",
        ],
        notes: [
          "`R'` amène la place {M} au point d'échange.",
          "L'échange y met le bon coin.",
          "`R` revient en arrière, et ce coin est résolu.",
        ],
      },
      two: {
        title: "Deux tours à l'aller, deux au retour",
        text: [
          "Certaines lettres demandent deux tours. Voici {D} : `F R'` amène sa place au point d'échange.",
          "Reviens dans l'ordre inverse, chaque tour dans l'autre sens : d'abord `R`, puis `F'`. C'est comme enlever ses chaussures avant ses chaussettes.",
        ],
        notes: [
          "`F` et `R'` amènent la place {D} au point d'échange.",
          "L'échange, comme toujours.",
          "`R` et `F'` remettent tout en place.",
        ],
      },
      rule: {
        title: "Seulement la droite, le devant et le bas",
        text: [
          "Pour l'aller, utilise seulement `R`, `F` et `D`. Ils ne bougent jamais le coin de départ avec {A}, et il doit rester où il est.",
          "Tu n'as pas de liste de tours à apprendre. Regarde ta lettre et cherche comment elle arrive en {P}. Un ou deux tours suffisent toujours.",
        ],
        notes: [
          "`R` ne bouge pas {A}.",
          "`F` ne le bouge pas non plus.",
          "Et `D` non plus. Tous les autres tours le feraient.",
        ],
      },
      practice: {
        title: "Entraînement : une lettre",
        text: [
          "Lis la lettre de l'autocollant qui est à la place {A}. Amène cette place en {P}, fais l'échange, et reviens.",
          "Le bouton en dessous fait tout l'échange pour toi. Tu peux ainsi penser aux tours d'avant et d'après.",
        ],
      },
    },
  },
  blindLoops: {
    title: "Revenu trop tôt au départ",
    steps: {
      early: {
        title: "Le coin de départ est chez lui",
        text: [
          "Ici, le coin de départ est bon dès le début : {A} est à sa propre place. Mais deux autres coins sont échangés, donc ce n'est pas fini.",
          "Choisis n'importe quel coin encore faux, et écris une de ses lettres, par exemple {C}. Suis les lettres à partir de là, comme toujours.",
          "Cette fois, tu t'arrêtes quand tu reviens au coin où tu as commencé, et tu écris aussi cette dernière lettre. Ici, ça donne {C}, {O}, {C}.",
        ],
      },
      again: {
        title: "Regarde la boucle",
        text: [
          "La première lettre éloigne le coin de départ de chez lui. C'est pour ça qu'il faut encore une fois sa place à la fin.",
        ],
        notes: [
          "{C} : le coin de départ s'en va, et le coin faux arrive au départ.",
          "{O} : ce coin va à sa place finale.",
          "{C} : le dernier coin va à sa place, et le coin de départ est de nouveau chez lui.",
        ],
      },
      twisted: {
        title: "À la bonne place, mais mal tourné",
        text: [
          "Un coin peut être à sa place finale avec ses couleurs sur les mauvais côtés. Le coin de devant à droite est comme ça ici, et le coin de départ aussi.",
          "C'est une boucle de deux lettres. Écris une lettre du coin mal tourné, par exemple {C}. L'autocollant qui s'y trouve doit aller en {J}. Les lettres sont donc {C}, {J}, et les deux coins sont bons.",
        ],
      },
      write: {
        title: "Entraînement : plus d'une boucle",
        text: [
          "Avec ces cubes, tu reviens trop tôt au coin de départ. Écris alors une lettre de n'importe quel coin faux, et continue jusqu'à ce qu'ils soient tous bons.",
        ],
      },
    },
  },
  blindMemory: {
    title: "Retenir les lettres",
    steps: {
      words: {
        title: "Deux lettres font un mot",
        text: [
          "Des lettres seules sont difficiles à retenir, et des images sont faciles. Prends donc deux lettres à la fois, et fais-en un mot : {C} {T} est un chat, et {L} {P} est un loup.",
          "Puis fais une petite histoire avec les mots : le chat est assis sur le loup. Plus l'image est drôle, mieux tu la retiens.",
          "Au début, tu peux aussi écrire les lettres sur un papier, et fermer les yeux seulement pour les tours. Et si une autre façon te va mieux, utilise-la. Seules les lettres comptent.",
        ],
      },
      four: {
        title: "Entraînement : quatre lettres",
        text: [
          "Regarde les lettres aussi longtemps que tu veux. Puis cache-les, et écris-les de mémoire.",
        ],
      },
      eight: {
        title: "Entraînement : huit lettres",
        text: [
          "C'est autant qu'il en faut pour tout un 2x2. Quatre mots, une histoire.",
        ],
      },
    },
  },
  blindSolve: {
    title: "Ton premier 2x2 à l'aveugle",
    steps: {
      short: {
        title: "Un court : quatre lettres",
        text: [
          "Suis les lettres, retiens-les, et couvre le cube. Puis écris-les de mémoire. L'appli fait les tours, et tu vois si le cube est résolu.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, le cube est mélangé n'importe comment. Pense au coin de départ : si tu y reviens trop tôt, recommence avec une lettre d'un coin faux.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Cette fois, c'est pour de vrai. Retiens les quatre lettres, couvre le cube, et fais toi-même les tours de chaque lettre. Quand il est résolu, les couleurs reviennent.",
          "Va au point d'échange, fais l'échange, et reviens. Après chaque lettre, tout est comme avant, alors pense seulement à la lettre suivante.",
        ],
      },
      real: {
        title: "Avec un vrai 2x2",
        text: [
          "Mélange ton cube. Tiens-le avec le coin blanc, bleu et rouge en bas, derrière à gauche, le blanc vers le bas. Il reste là jusqu'à la fin.",
          "Suis les lettres et répète tes mots deux fois dans ta tête. Puis ferme les yeux et commence. Va lentement : personne ne compte les secondes.",
          "Ça n'a pas marché ? Ça arrive à tout le monde. Le plus souvent, c'est un tour qui n'est pas revenu en arrière. Refais la même chose les yeux ouverts, lettre par lettre, et tu le trouveras.",
          "Une autre couleur dans ce coin n'est pas un problème non plus. Ce qui compte, c'est de toujours tenir ton cube de la même façon.",
        ],
      },
      next: {
        title: "Et après ?",
        text: [
          "Tu connais maintenant les lettres, l'échange et les histoires. C'est presque tout ce qu'il faut pour un 3x3.",
          "Retourne au menu. Dans l'onglet Apprendre, juste en dessous de celui-ci, il y a le 3x3 à l'aveugle. Les coins marchent comme ici, et seules les arêtes sont nouvelles.",
        ],
      },
    },
  },
  blindEdgeNames: {
    title: "Des lettres pour les arêtes",
    steps: {
      hold: {
        title: "Maintenant, un 3x3",
        text: [
          "Un 3x3 a des coins, que tu connais du 2x2, et aussi des arêtes. À ce niveau, tu ne résous que les arêtes, c'est pourquoi les coins sont gris.",
          "Tiens-le avec le centre jaune en haut et le vert devant. Les centres ne bougent jamais, ils te disent donc toujours où va une couleur.",
        ],
      },
      sides: {
        title: "Les mêmes lettres",
        text: [
          "Les arêtes ont aussi les lettres {A} à {X}. Les côtés viennent dans le même ordre : le haut, la gauche, le devant, la droite, le derrière, le bas.",
          "Seul le début change : commence par l'arête au milieu du haut de chaque côté, et tourne comme une horloge. Sur le dessus, {A} est derrière, {B} à droite, {C} devant et {D} à gauche.",
        ],
      },
      two: {
        title: "Deux lettres sur chaque arête",
        text: [
          "Une arête a deux autocollants, donc deux lettres. L'arête du haut, devant, a {C} et {I}. Celle du haut, à droite, a {B} et {M}.",
          "Un coin et une arête peuvent avoir la même lettre. Ce n'est pas un problème, car tu les résous les uns après les autres.",
        ],
      },
      quiz: {
        title: "Tu trouves la lettre ?",
        text: [
          "Les lettres sont cachées. Réponds en touchant une arête, et fais glisser le cube pour voir les autres côtés.",
        ],
      },
    },
  },
  blindEdgeFollow: {
    title: "Suivre les arêtes",
    steps: {
      chain: {
        title: "Le départ est B",
        text: [
          "Pour les arêtes, tu commences à la place {B}, en haut à droite. L'autocollant qui est là doit aller à la place {J}. C'est ta première lettre.",
          "Va à cet endroit, devant à droite. L'autocollant qui s'y trouve doit aller en {C}. Et celui qui est en {C} doit aller en {O}, sur le côté droit, en bas.",
          "En {O}, tu trouves un autocollant de l'arête de départ, qui a {B} et {M}. Tu t'arrêtes donc. Les lettres sont {J}, {C}, {O}.",
        ],
      },
      quiz: {
        title: "Où est sa place ?",
        text: [
          "C'est plus facile qu'avec les coins. La couleur de l'autocollant te dit le côté, et l'autre couleur de l'arête te dit l'endroit.",
        ],
      },
      guided: {
        title: "Écris-les toi-même",
        text: [
          "Une arête s'allume, et un de ses autocollants a sa lettre. Écris-la. Puis la lumière va à la place de cette lettre.",
          "{B} et {M} ne sont pas sur les touches, car elles sont à l'arête de départ.",
        ],
      },
      colours: {
        title: "Sans les lettres",
        text: [
          "Maintenant, seules les couleurs t'aident. Commence encore à la place {B}.",
        ],
      },
      flipped: {
        title: "À la bonne place, mais retournée",
        text: [
          "Une arête peut être à sa place finale avec ses deux couleurs inversées. L'arête du haut, devant, est comme ça ici, et l'arête de départ aussi.",
          "Tu connais ça des coins mal tournés : c'est une boucle de deux lettres. Écris une lettre de l'arête retournée, par exemple {C}. L'autocollant qui s'y trouve doit aller en {I}. Les lettres sont donc {C}, {I}.",
        ],
      },
      write: {
        title: "Entraînement : plus d'une boucle",
        text: [
          "Ici, tu reviens trop tôt à l'arête de départ. Écris alors une lettre de n'importe quelle arête fausse, et continue jusqu'à ce qu'elles soient toutes bonnes. Sur un 3x3, ça arrive souvent.",
        ],
      },
    },
  },
  blindEdgeSwap: {
    title: "L'échange des arêtes",
    steps: {
      goal: {
        title: "Deux arêtes changent de place",
        text: [
          "Les arêtes ont leur propre échange. Il échange l'autocollant en {B} avec celui en {D}. {B} est donc le départ, et {D}, en haut à gauche, est le point d'échange.",
          "Il échange aussi les deux coins du haut, à droite. Ce n'est pas grave : la lettre suivante les échange de nouveau. C'est pour ça que les coins sont gris dans les exercices, et que seules les arêtes comptent.",
        ],
      },
      moves: {
        title: "Les mouvements de l'échange",
        text: [
          "Tu les connais peut-être déjà : au niveau 2 du 3x3, cet algorithme échange les deux derniers coins. Les cubeurs l'appellent T perm.",
          "Apprends-le en quatre parties, et fais-le aussi lentement plusieurs fois sur un vrai cube.",
        ],
        notes: [
          "`R U R' U'` : la main droite, que tu connais.",
          "`R' F R2` : le devant tourne une fois, entre deux tours du côté droit.",
          "`U' R' U'` : le côté droit tourne une fois, entre deux tours du haut.",
          "`R U R' F'` : ça commence comme la main droite et finit avec le devant.",
        ],
      },
      memory: {
        title: "De mémoire : l'échange",
        text: [
          "Tu le feras beaucoup de fois les yeux fermés. Alors fais-le maintenant sans lire les mouvements. Bloqué ? L'ampoule montre le suivant.",
        ],
      },
    },
  },
  blindEdges: {
    title: "Une lettre, une arête",
    steps: {
      left: {
        title: "Sur le côté gauche",
        text: [
          "Ça marche comme avec les coins : amène la place de ta lettre au point d'échange, fais l'échange, et reviens.",
          "Trois lettres n'ont besoin que du côté gauche : {L} demande `L'`, {R} demande `L`, et {X} demande `L2`. Et {D} y est déjà.",
        ],
        notes: [
          "`L'` amène la place {L} au point d'échange.",
          "L'échange y met la bonne arête.",
          "`L` revient en arrière, et cette arête est résolue.",
        ],
      },
      lower: {
        title: "À l'étage du milieu",
        text: [
          "Voici {J}, devant à droite. Tourne les deux étages du bas ensemble, jusqu'à ce que l'arête soit sur le côté gauche. C'est `d2`. Puis `L` la fait monter.",
          "{F}, {H}, {J}, {N}, {P} et {T} marchent toutes comme ça. D'abord `d`, `d'` ou `d2`, puis `L` ou `L'`.",
        ],
        notes: [
          "`d2` et `L` amènent la place {J} au point d'échange.",
          "L'échange, comme toujours.",
          "`L'` et `d2` remettent tout en place.",
        ],
      },
      bottom: {
        title: "Tout en bas",
        text: [
          "Voici {V}. Tourne le bas jusqu'à ce que l'arête soit en bas à gauche, à la place {X}. Puis `L2` la fait monter.",
          "{U} et {W} marchent de la même façon : `D' L2` et `D L2`.",
        ],
        notes: [
          "`D2` et `L2` amènent la place {V} au point d'échange.",
          "L'échange, comme toujours.",
          "`L2` et `D2` remettent tout en place.",
        ],
      },
      easy: {
        title: "Entraînement : une lettre facile",
        text: [
          "Lis la lettre de l'autocollant qui est à la place {B}. Amène cette place en {D}, fais l'échange, et reviens.",
          "Le bouton en dessous fait tout l'échange pour toi. Les touches ont aussi les tours de deux étages, comme `d`.",
        ],
      },
      far: {
        title: "Entre la gauche et la droite",
        text: [
          "Voici {I}. Le côté gauche ne peut pas l'atteindre. Mais `l` tourne ensemble le côté gauche et la couche d'à côté, et amène {I} à la place {U}. Tu connais la suite : `D' L2`.",
          "{A}, {C}, {I}, {K}, {Q} et {S} marchent comme ça : d'abord `l`, `l'` ou `l2`, jusqu'à ce que l'autocollant soit en bas, puis comme avant.",
        ],
        notes: [
          "`l` amène {I} en bas, et `D' L2` l'amène au point d'échange.",
          "L'échange, comme toujours.",
          "`L2 D l'` remet tout en place.",
        ],
      },
      change: {
        title: "Trois qui demandent un tour de plus",
        text: [
          "Voici {E}. Elle est déjà sur l'arête du point d'échange, mais sur son autre autocollant. Un tour la change en une lettre que tu connais : `L'` amène {E} à la place {H}. Fais ensuite comme pour {H}.",
          "De la même façon, `L'` amène {G} à la place {F}, et `D'` amène {O} à la place {K}.",
        ],
        notes: [
          "`L'` en fait un {H}, et `d L'` est ce que tu fais pour {H}.",
          "L'échange, comme toujours.",
          "`L d' L` remet tout en place.",
        ],
      },
      rule: {
        title: "Seulement la gauche et le bas",
        text: [
          "Pour l'aller, utilise seulement `L`, `l`, `D` et `d`. Ils ne bougent jamais l'arête de départ en {B}, ni les deux coins à côté d'elle.",
          "Tu n'as donc pas de liste à apprendre. Regarde ta lettre, et cherche comment elle arrive en {D}. Si tu oublies de revenir, tout ce qui suit est faux, alors dis-le dans ta tête : aller, échanger, revenir.",
        ],
        notes: [
          "`L` ne bouge pas {B}.",
          "`l` ne le bouge pas non plus.",
          "`D` non plus.",
          "Et `d` non plus.",
        ],
      },
      practice: {
        title: "Entraînement : n'importe quelle lettre",
        text: [
          "Maintenant, ça peut être n'importe quelle lettre. Si elle est difficile, change-la d'abord en une lettre que tu connais.",
        ],
      },
    },
  },
  blindEdgeSolve: {
    title: "Toutes les arêtes sans regarder",
    steps: {
      twelve: {
        title: "Entraînement : douze lettres",
        text: [
          "Les arêtes d'un 3x3 demandent environ 12 lettres. Ça paraît beaucoup, mais ce ne sont que six mots, et deux petites histoires de trois mots.",
          "Regarde les lettres aussi longtemps que tu veux. Puis cache-les, et écris-les de mémoire.",
        ],
      },
      short: {
        title: "Un court : six lettres",
        text: [
          "Suis les lettres, retiens-les, et couvre le cube. Puis écris-les de mémoire, et vois si les arêtes sont résolues.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, les arêtes sont mélangées n'importe comment. Pense à l'arête de départ : si tu y reviens trop tôt, recommence avec une lettre d'une arête fausse.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les quatre lettres, couvre le cube, et fais toi-même les tours de chaque lettre. Quand les arêtes sont résolues, les couleurs reviennent.",
          "Aller, échanger, revenir. Après chaque lettre, pense seulement à la suivante.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "Mélange ton cube. Tiens-le avec le jaune en haut et le vert devant jusqu'à la fin. Suis les lettres des arêtes, et répète tes mots deux fois dans ta tête.",
          "Puis ferme les yeux, et résous lettre par lettre. Fais une petite pause après chaque mot, pour ne pas perdre le fil.",
          "Ouvre les yeux : chaque arête va maintenant avec les centres. Les coins sont encore mélangés, et c'est normal.",
          "Ça n'a pas marché ? Refais la même chose les yeux ouverts, et regarde les arêtes après chaque lettre : il doit y en avoir une bonne de plus.",
        ],
      },
    },
  },
  blindBigCorners: {
    title: "Les coins d'un 3x3",
    steps: {
      same: {
        title: "Presque rien de nouveau",
        text: [
          "Les coins d'un 3x3 ont les lettres que tu connais du 2x2. Le départ est {A}, le point d'échange est {P}, et les tours de chaque lettre sont aussi les mêmes.",
          "Maintenant, les arêtes sont grises. Tiens le cube avec le jaune en haut et le vert devant. Les centres te disent toujours où va une couleur.",
        ],
      },
      far: {
        title: "Le coin du fond, en bas",
        text: [
          "Sur le 2x2, le coin en bas derrière à gauche était toujours bon. Sur un 3x3, il peut être faux comme les autres. Trois lettres sont donc nouvelles : {H}, {S} et {X}.",
          "Voici {X} : `D F'` amène sa place au point d'échange. {H} demande `D2`, et {S} demande `D' R`.",
        ],
        notes: [
          "`D` et `F'` amènent la place {X} au point d'échange.",
          "L'échange, comme toujours.",
          "`F` et `D'` remettent tout en place.",
        ],
      },
      practice: {
        title: "Entraînement : les nouvelles lettres",
        text: [
          "Lis la lettre de l'autocollant qui est à la place {A}. Amène cette place en {P}, fais l'échange, et reviens.",
        ],
      },
      write: {
        title: "Entraînement : tous les coins",
        text: [
          "Maintenant, les coins d'un 3x3 sont mélangés n'importe comment. Commence en {A}, et suis-les jusqu'à ce qu'ils soient tous bons. Il faut souvent 7 ou 8 lettres.",
        ],
      },
      edges: {
        title: "Deux arêtes bougent aussi",
        text: [
          "Ce cube était résolu, puis l'échange a été fait une fois. {A} et {P} ont changé de place, comme tu le sais. Mais regarde le haut : l'arête de derrière et celle de gauche ont changé de place aussi.",
          "Un 2x2 n'a pas d'arêtes, tu n'as donc jamais vu ça. La lettre suivante remet ces deux arêtes. Mais s'il n'y a pas de lettre suivante ? C'est la surprise de la prochaine leçon.",
        ],
      },
    },
  },
  blindOdd: {
    title: "Un nombre impair de lettres",
    steps: {
      why: {
        title: "Ce qui reste à la fin",
        text: [
          "Chaque échange emmène deux autres pièces avec lui. L'échange des arêtes échange aussi deux coins, et celui des coins échange aussi deux arêtes. La lettre suivante les remet.",
          "Après 2, 4 ou 6 lettres, tout va donc bien. Après 1, 3 ou 5 lettres, il reste un échange de trop. Sur un cube résolu, les deux ensemble donnent ceci : deux coins et deux arêtes sont faux.",
          "Ça t'aide aussi : les arêtes et les coins ont tous les deux un nombre impair, ou tous les deux un nombre pair. Si ce n'est pas le cas, il y a une erreur dans tes lettres.",
        ],
      },
      moves: {
        title: "La réparation",
        text: [
          "Un seul algorithme remet ces quatre pièces. Nous l'appelons la réparation. Les cubeurs appellent tout ce problème la parité.",
          "Tu as fait le niveau 3 du 3x3 ? Alors tu connais ces mouvements sous le nom de R perm. Seuls les tours du haut, au début et à la fin, sont différents.",
        ],
        notes: [
          "`U'` : un tour du haut, pour commencer.",
          "`L U2 L' U2` : le côté gauche fait l'aller et le retour, avec un demi-tour du haut après chacun.",
          "`L F'` : le devant s'y met aussi.",
          "`L' U' L U` : la main gauche, que tu connais.",
          "`L F L2` : le devant revient, entre deux tours du côté gauche.",
          "`U2` : un demi-tour du haut, pour finir.",
        ],
      },
      memory: {
        title: "De mémoire : la réparation",
        text: [
          "Environ un cube sur deux en a besoin, et tu auras les yeux fermés. Alors fais-la maintenant sans lire les mouvements. Bloqué ? L'ampoule montre le suivant.",
        ],
      },
      watch: {
        title: "Quand vient-elle ?",
        text: [
          "Toujours au même moment : après la dernière arête, et avant le premier coin. Compte donc les lettres des arêtes. Si le nombre est impair, fais la réparation. S'il est pair, passe directement aux coins.",
          "Ici, les arêtes demandent une lettre, {L}, et les coins une lettre, {M}.",
        ],
        notes: [
          "{L} : la dernière arête va à sa place. Mais deux coins, à droite, ont changé de place.",
          "La réparation : ces deux coins sont revenus, et maintenant deux arêtes du haut sont échangées.",
          "{M} : le coin va à sa place, et son échange remet les deux arêtes. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement : arête, réparation, coin",
        text: [
          "Une seule lettre pour les arêtes, et une pour les coins. Lis la première sur l'autocollant à la place d'arête {B}, et la deuxième sur l'autocollant à la place de coin {A}.",
          "Avec l'arête : aller, échanger, revenir. Puis vient la réparation, et ensuite le coin. Les boutons font les longs algorithmes pour toi.",
        ],
      },
    },
  },
  blindPlan: {
    title: "Le plan",
    steps: {
      order: {
        title: "Qu'est-ce qui vient d'abord ?",
        text: [
          "Tu retiens d'abord les coins, puis les arêtes. Mais tu les résous dans l'autre sens : d'abord les arêtes, puis les coins.",
          "Pourquoi ? Tu as regardé les arêtes en dernier, elles sont donc encore fraîches dans ta tête quand tu fermes les yeux. Les coins ont moins de lettres, et ils peuvent attendre.",
          "Tout le plan : retiens les coins, retiens les arêtes, ferme les yeux. Résous les arêtes, fais la réparation si leur nombre est impair, et résous les coins.",
        ],
      },
      watch: {
        title: "Un cube entier avec quatre lettres",
        text: [
          "Ici, les arêtes demandent {L} et {V}. C'est un nombre pair, il n'y a donc pas de réparation. Les coins demandent {M} et {O}.",
        ],
        notes: [
          "{L} : la première arête va à sa place.",
          "{V} : la deuxième aussi. Toutes les arêtes sont bonnes maintenant.",
          "{M} : au tour des coins. Le premier va à sa place.",
          "{O} : le dernier coin va à sa place, et le cube est résolu.",
        ],
      },
      stories: {
        title: "Deux histoires",
        text: [
          "Un 3x3 entier demande environ 20 lettres. Ce ne sont que dix mots : quatre pour les coins, et six pour les arêtes.",
          "Fais vivre les deux histoires dans deux endroits que tu connais bien, comme ta cuisine et ta rue. Ainsi, elles ne se mélangent pas.",
          "Répète les mots des arêtes dans ta tête, encore et encore, jusqu'à ce que tu fermes les yeux. Au début, tu peux encore tout écrire sur du papier. Personne n'apprend ça en un jour.",
        ],
      },
      sixteen: {
        title: "Entraînement : seize lettres",
        text: [
          "Huit mots, ou deux histoires de quatre mots. Regarde les lettres aussi longtemps que tu veux. Puis cache-les, et écris-les de mémoire.",
          "C'est trop pour l'instant ? Continue avec la leçon suivante, et reviens plus tard. Ça devient plus facile à chaque fois.",
        ],
      },
    },
  },
  blindWhole: {
    title: "Ton premier 3x3 à l'aveugle",
    steps: {
      short: {
        title: "Un court",
        text: [
          "Ce cube demande 2 lettres pour les coins et 4 pour les arêtes. Suis les coins à partir de {A}, puis les arêtes à partir de {B}.",
          "Couvre le cube, et écris les deux listes de mémoire. Les arêtes viennent d'abord, comme quand tu résous.",
        ],
      },
      odd: {
        title: "Avec un nombre impair",
        text: [
          "Maintenant, les coins demandent 3 lettres, et les arêtes 5. Une réparation vient donc après les arêtes. Tu ne l'écris pas : tu dois seulement compter.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, le cube est mélangé n'importe comment. Ça fait environ 20 lettres, alors prends ton temps. Si tu reviens trop tôt à la pièce de départ, recommence avec une lettre d'une pièce fausse.",
          "Si tes lettres sont justes ici, tu sais tout ce qu'il faut pour résoudre à l'aveugle.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les quatre lettres, et couvre le cube. Puis résous les arêtes, fais la réparation si leur nombre est impair, et résous les coins. Quand tout le cube est résolu, les couleurs reviennent.",
          "Les boutons font les longs algorithmes pour toi. Avec un vrai cube, ce sont tes mains qui les font.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "Mélange ton cube. Tiens-le avec le jaune en haut et le vert devant jusqu'à la fin. Suis les coins, puis les arêtes, et compte les lettres des arêtes.",
          "Répète les deux histoires deux fois dans ta tête, et ferme les yeux. Les arêtes, la réparation si leur nombre est impair, les coins. Respire après chaque lettre.",
          "Ça n'a pas marché ? Regarde ce qui reste. Si seulement deux coins et deux arêtes sont faux, il manquait la réparation. Si presque tout est mélangé, un de tes tours n'est pas revenu.",
          "La plupart des premiers essais ratent, et c'est normal. Mais un jour, tu ouvres les yeux, et le cube est résolu. Tu n'oublieras pas ce moment.",
        ],
      },
      next: {
        title: "Et après ?",
        text: [
          "Tu as résolu un vrai 3x3 sans regarder ? Bravo ! Très peu de gens savent le faire.",
          "Deviens maintenant plus rapide avec ce que tu connais. Un cube par jour aide plus qu'une nouvelle méthode. Si deux lettres donnent toujours le même mot pour toi, tu les retiens beaucoup plus vite.",
          "Tu es curieux ? Le niveau suivant, « les arêtes plus vite », enseigne M2, où les arêtes demandent moins de mouvements. Ensuite vient 3-style, au niveau « deux coins à la fois » : là, un seul algorithme résout deux lettres. Tu n'en as pas besoin, mais beaucoup de cubeurs les adorent.",
        ],
      },
    },
  },
  blindFastMeet: {
    title: "Un mouvement au lieu de 14",
    steps: {
      why: {
        title: "Pourquoi une autre façon ?",
        text: [
          "Ton échange des arêtes a 14 mouvements, et un cube en a besoin environ 12 fois. Il y a une façon plus rapide, que les cubeurs appellent M2. Son échange n'est qu'un seul mouvement.",
          "Tu n'en as pas besoin pour résoudre un cube sans regarder. C'est pour plus tard, quand tes résolutions marchent et que tu les veux plus courtes.",
          "Presque tout reste pareil : les lettres, les histoires, et aller, échanger, revenir. Rien ne change pour les coins. Seuls le départ et le point d'échange des arêtes sont nouveaux.",
        ],
      },
      move: {
        title: "Le nouvel échange",
        text: [
          "`M2` est un demi-tour de la couche du milieu, celle entre la gauche et la droite. Il échange {U}, en bas devant, avec {A}, en haut derrière. {U} est donc le nouveau départ, et {A} est le nouveau point d'échange.",
          "Deux autres arêtes et quatre centres partent avec. Ce n'est pas grave : le `M2` suivant les ramène tous.",
        ],
        notes: [
          "`M2` : les arêtes en {U} et en {A} ont changé de place. Et regarde les centres : ils sont retournés.",
        ],
      },
      guided: {
        title: "Le départ est U",
        text: [
          "Chaque autocollant garde sa lettre. Mais maintenant, tu commences à l'arête blanche et verte, en bas devant. Elle a {U} et {K}, donc ces deux lettres ne sont pas sur les touches. {U} est sur le dessous, alors fais glisser le cube pour la voir.",
          "Lis la lettre sur l'arête qui s'allume, et écris-la. Puis va à la place qui a cette lettre, comme avant.",
        ],
      },
      write: {
        title: "Entraînement : suis les arêtes",
        text: [
          "Maintenant, seules les couleurs t'aident. Commence en {U}. Si tu reviens trop tôt à l'arête de départ, continue avec une lettre d'une arête fausse.",
        ],
      },
    },
  },
  blindFastSides: {
    title: "Aller, M2, revenir",
    steps: {
      right: {
        title: "Trois lettres à droite",
        text: [
          "Voici {J}, devant à droite. Amène-lui le point d'échange : `U` le tourne vers le côté droit, `R` y met l'arête, et `U'` le ramène.",
          "{J}, {T} et {V} marchent toutes comme ça. Entre `U` et `U'` vient `R`, `R'` ou `R2`.",
        ],
        notes: [
          "`U R U'` : le point d'échange va sur le côté droit, reçoit la place {J}, et revient.",
          "`M2` est l'échange.",
          "`U R' U'` remet tout en place.",
          "La dernière lettre est ici {A}. Elle est déjà au point d'échange, il lui faut donc seulement `M2`.",
        ],
      },
      left: {
        title: "La même chose à gauche",
        text: [
          "À gauche, tout est comme dans un miroir. `U'` tourne le point d'échange vers le côté gauche, et `U` le ramène. Voici {L}, qui demande `L'` entre les deux.",
          "{R} demande `L`, et {X} demande `L2`.",
        ],
        notes: [
          "`U' L' U` : le point d'échange va sur le côté gauche, reçoit la place {L}, et revient.",
          "`M2` est l'échange.",
          "`U' L U` remet tout en place.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      back: {
        title: "Avec l'arrière au lieu du haut",
        text: [
          "Pour les autres autocollants à droite et à gauche, tu tournes l'arrière au lieu du haut. Voici {M} : `B'` fait descendre le point d'échange sur le côté droit, `R` y met l'arête, et `B` le ramène.",
          "À droite, {M}, {O} et {P} demandent `R`, `R'` et `R2`. À gauche, commence par `B` : {E}, {G} et {F} demandent `L'`, `L` et `L2`.",
        ],
        notes: [
          "`B' R B` : l'aller, avec l'arrière.",
          "`M2` est l'échange.",
          "`B' R' B` remet tout en place.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      easy: {
        title: "Entraînement : douze lettres",
        text: [
          "Lis la lettre de l'autocollant qui est à la place {U}. Elle est sur le dessous, alors fais glisser le cube pour la voir. Puis vas-y, fais `M2`, et reviens. La deuxième lettre est toujours {A} ici, alors termine par un `M2` de plus.",
          "Demande-toi d'abord : est-ce à droite ou à gauche ? Et ensuite : avec le haut ou avec l'arrière ?",
        ],
      },
      front: {
        title: "Deux en haut",
        text: [
          "Voici {B}, en haut à droite. `U'` tout seul l'amènerait en {A}. Mais il bougerait aussi l'arête en haut devant, qui doit rester dans la couche du milieu.",
          "`F'` écarte donc d'abord cette arête, et `F` la remet : `F' U' F`. Pour {D}, à gauche, c'est `F U F'`.",
        ],
        notes: [
          "`F'` fait de la place, `U'` amène {B} au point d'échange, et `F` remet le devant.",
          "`M2` est l'échange.",
          "`F' U F` remet tout en place.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      below: {
        title: "Deux à l'arrière",
        text: [
          "Voici {H}, derrière à gauche. `B'` tout seul l'amènerait en {A}. Mais il bougerait aussi l'arête en bas derrière, qui doit rester dans la couche du milieu.",
          "`D` écarte donc d'abord cette arête, et `D'` la remet : `D B' D'`. Pour {N}, à droite, c'est `D' B D`.",
        ],
        notes: [
          "`D` fait de la place, `B'` amène {H} au point d'échange, et `D'` remet le bas.",
          "`M2` est l'échange.",
          "`D B D'` remet tout en place.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      practice: {
        title: "Entraînement : seize lettres",
        text: [
          "Maintenant, ça peut aussi être {B}, {D}, {H} ou {N}. Pour ces quatre-là, il faut d'abord faire de la place.",
        ],
      },
    },
  },
  blindFastMiddle: {
    title: "La couche du milieu",
    steps: {
      two: {
        title: "C et W",
        text: [
          "Deux autres arêtes sont dans la couche du milieu : en haut devant, et en bas derrière. `M2` les bouge aussi. Leurs quatre lettres ont donc leurs propres mouvements.",
          "Deux d'entre elles sont courtes. {C}, c'est `U2 M'`, fait deux fois. {W}, c'est `M U2`, fait deux fois.",
        ],
        notes: [
          "`U2 M'` pour la première fois.",
          "Encore `U2 M'`, et {C} est résolue. La couche du milieu est maintenant retournée, comme après chaque lettre.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      long: {
        title: "I et S",
        text: [
          "{I} et {S} sont les autres autocollants des deux mêmes arêtes. Ce sont les lettres les plus longues. Mais tu en connais une partie : `U R2 U'` vient deux fois, comme pour {V}.",
          "{S}, c'est {I} à l'envers : `M2 D`, `U R2 U'`, `M'`, `U R2 U'`, `M D'`. Apprends d'abord {I}.",
        ],
        notes: [
          "`D M'` : le début.",
          "`U R2 U'` : comme pour {V}.",
          "`M` : la couche du milieu tourne une fois.",
          "Encore `U R2 U'`.",
          "`D' M2` : la fin, et {I} est résolue.",
          "Encore {A} : seulement `M2`.",
        ],
      },
      trade: {
        title: "La deuxième lettre d'un mot",
        text: [
          "Après une lettre, la couche du milieu est retournée. Chacune de ces deux arêtes est donc à la place de l'autre. Si {C} vient maintenant, fais les mouvements de {W}, et si {W} vient, fais les mouvements de {C}. {I} et {S} s'échangent de la même façon.",
          "Tes mots rendent ça facile. Comme première lettre d'un mot, {C} a ses propres mouvements. Comme deuxième lettre, elle a ceux de {W}. Toutes les lettres en dehors de la couche du milieu ne changent jamais.",
          "Ici, le mot est {A} et {C}.",
        ],
        notes: [
          "{A} est la première lettre : `M2`.",
          "{C} est la deuxième lettre. Ce sont donc les mouvements de {W} : `M U2`.",
          "Encore `M U2`, et les deux arêtes sont résolues.",
        ],
      },
      flipped: {
        title: "La dernière : Q",
        text: [
          "{Q} est l'autre autocollant du point d'échange. L'arête doit partir et revenir retournée. Ça demande cinq tours à l'aller et cinq au retour.",
          "Ici, les lettres sont {Q} et {J}. C'était la dernière lettre : maintenant, tu les connais toutes.",
        ],
        notes: [
          "`U B' R U' B` : l'arête quitte le point d'échange, et revient retournée.",
          "`M2` est l'échange.",
          "`B' U R' B U'` remet tout en place.",
          "Maintenant {J}, que tu connais : `U R U'`.",
          "`M2` est l'échange.",
          "`U R' U'`, et les deux arêtes sont résolues.",
        ],
      },
      practice: {
        title: "Entraînement : la couche du milieu",
        text: [
          "Suis d'abord les deux lettres, avant de tourner quoi que ce soit. La deuxième est {C}, {W}, {I} ou {S} ? Alors prends les mouvements de l'autre.",
        ],
      },
    },
  },
  blindFastSolve: {
    title: "Toutes les arêtes avec M2",
    steps: {
      short: {
        title: "Un court : six lettres",
        text: [
          "Suis les lettres à partir de {U}, retiens-les, et couvre le cube. Puis écris-les de mémoire.",
          "Ensuite, regarde comment le cube se résout. C'est beaucoup plus court qu'avant.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, les arêtes sont mélangées n'importe comment. Une seule chose reste facile : le nombre de lettres est toujours pair. La leçon suivante montre quoi faire avec un nombre impair.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les quatre lettres, couvre le cube, et fais toi-même les mouvements de chaque lettre. Touche deux fois la touche `M` pour `M2`.",
          "Pense en mots. À la deuxième lettre d'un mot, demande-toi : est-elle dans la couche du milieu ? Alors prends les mouvements de l'autre.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "Mélange ton cube, et tiens-le avec le jaune en haut et le vert devant jusqu'à la fin. Suis les arêtes à partir de {U}, et compte les lettres. Pour l'instant, choisis un mélange avec un nombre pair.",
          "Pour `M2`, pousse deux fois la couche du milieu avec un doigt, par derrière. C'est difficile ? Tourne ensemble les deux couches de droite d'un demi-tour, puis seulement le côté droit d'un demi-tour.",
          "Puis ferme les yeux, et résous lettre par lettre. À la fin, chaque arête va avec les centres.",
          "Ça n'a pas marché ? Refais la même chose les yeux ouverts. Le plus souvent, c'est une lettre de la couche du milieu qui demandait les mouvements de l'autre.",
        ],
      },
    },
  },
  blindFastWhole: {
    title: "Un 3x3 entier avec M2",
    steps: {
      watch: {
        title: "Une réparation plus courte",
        text: [
          "Après un nombre impair de lettres pour les arêtes, la couche du milieu est encore retournée. La réparation de M2 la remet : `D' L2 D`, puis `M2`, puis encore `D' L2 D`. Ça ne fait que 7 mouvements.",
          "Elle vient au même moment qu'avant : après la dernière arête, et avant le premier coin. Les coins restent comme tu les connais.",
        ],
        notes: [
          "{J} : la dernière arête va à sa place. Mais la couche du milieu est retournée.",
          "La réparation : la couche du milieu est de nouveau bonne, et maintenant deux arêtes du haut sont échangées.",
          "{M} : le coin va à sa place, et son échange remet les deux arêtes. Résolu !",
        ],
      },
      memory: {
        title: "De mémoire : la réparation",
        text: [
          "La couche du milieu de ce cube est retournée. Fais la réparation sans lire les mouvements. Tu bloques ? L'ampoule montre le suivant.",
        ],
      },
      practice: {
        title: "Entraînement : arête, réparation, coin",
        text: [
          "Une seule lettre pour les arêtes, et une pour les coins. Lis la première sur l'autocollant à la place d'arête {U}, sur le dessous, et la deuxième sur l'autocollant à la place de coin {A}.",
          "D'abord l'arête avec `M2`, puis la réparation, et puis le coin. Les boutons font les longs algorithmes pour toi.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, le cube est mélangé n'importe comment, et le nombre de lettres peut aussi être impair. Suis les coins à partir de {A}, puis les arêtes à partir de {U}.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les quatre lettres, et couvre le cube. Puis résous les arêtes avec `M2`, fais la réparation si leur nombre est impair, et résous les coins. Quand tout le cube est résolu, les couleurs reviennent.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "Mélange ton cube, et tiens-le avec le jaune en haut et le vert devant jusqu'à la fin. Suis les coins à partir de {A}, puis les arêtes à partir de {U}, et compte les lettres des arêtes.",
          "Ferme les yeux : les arêtes, la réparation si leur nombre est impair, les coins.",
          "Ça n'a pas marché ? Regarde les centres. Si le jaune n'est plus en haut, il manquait un `M2` ou la réparation. S'ils sont bons, un de tes tours n'est pas revenu en arrière.",
        ],
      },
      next: {
        title: "Et après ?",
        text: [
          "Tu connais maintenant la façon que beaucoup de cubeurs utilisent pendant des années. Sers-t'en jusqu'à ne plus devoir penser aux mouvements.",
          "Tu es encore curieux ? Le niveau suivant, « deux coins à la fois », enseigne 3-style : un seul algorithme court résout deux lettres des coins.",
        ],
      },
    },
  },
  blindPairMeet: {
    title: "Deux lettres à la fois",
    steps: {
      why: {
        title: "Neuf mouvements pour deux lettres",
        text: [
          "L'ancienne façon demande jusqu'à 21 mouvements pour chaque lettre des coins. Il y a une façon bien plus courte : un petit algorithme d'environ 9 mouvements résout deux lettres à la fois. Les cubeurs l'appellent 3-style.",
          "Tu n'en as pas besoin pour résoudre un cube sans regarder. Mais presque tous ses algorithmes viennent d'une seule idée. Tu ne les apprends donc pas par cœur : tu apprends à les trouver.",
          "Les lettres, les histoires et le coin de départ restent les mêmes. Prends ton temps avec ce niveau. C'est le dernier grand pas pour les coins.",
        ],
      },
      cycle: {
        title: "Trois coins changent de place",
        text: [
          "Regarde l'autocollant en {A} : il doit aller en {C}. L'autocollant en {C} doit aller en {G}, et celui en {G} doit aller en {A}. Les lettres sont donc {C} et {G}.",
          "Avec l'ancienne façon, tu échanges deux coins pour chaque lettre. Maintenant, les trois coins avancent d'une place en même temps, et tout le reste du cube ne bouge pas.",
        ],
      },
      watch: {
        title: "Le tour et la pêche",
        text: [
          "L'algorithme pour {C} et {G} n'a que deux parties. Le tour est un seul mouvement : il amène le coin de départ de {A} à {C}. La pêche, c'est trois mouvements : elle va chercher le coin en {G} et le monte en {C}.",
          "Fais les deux parties, puis défais-les toutes les deux, dans le même ordre. Tout revient, sauf nos trois coins.",
        ],
        notes: [
          "Le tour : `U2` amène le coin de départ en {C}, là où il doit aller.",
          "La pêche : `R' D R` monte le coin de {G} en {C}. Le coin de départ attend en bas.",
          "Défais le tour : `U2` amène le coin pêché en {A}, là où il doit aller.",
          "Défais la pêche : `R' D' R` remet le coin de départ en {C}, et le dernier coin en {G}. Résolu !",
        ],
      },
      first: {
        title: "Essaie toi-même",
        text: [
          "Fais les mouvements écrits ci-dessous. Après chaque partie, arrête-toi et regarde : quel coin a bougé, et vers où ?",
          "Fais-le plusieurs fois. Seul le mouvement au milieu de la pêche change.",
        ],
      },
    },
  },
  blindPairTop: {
    title: "La première lettre est en haut",
    steps: {
      right: {
        title: "Pêcher par la droite",
        text: [
          "La première lettre est {C}, donc le tour est `U2`. La deuxième lettre te dit quoi pêcher. Par le côté droit, la pêche est `R'`, puis le bas, puis `R`.",
          "C'est le bas qui fait la différence : `D` apporte {G}, `D'` apporte {P}, et `D2` apporte {S}. Ici, c'est {S}.",
        ],
        notes: [
          "Le tour : `U2` amène le coin de départ en {C}.",
          "La pêche : `R' D2 R` monte le coin de {S} en {C}.",
          "Défais le tour.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      front: {
        title: "Pêcher par devant",
        text: [
          "Tu peux aussi passer par le côté de devant : `F`, puis le bas, puis `F'`. `D` apporte {K}, `D'` apporte {T}, et `D2` apporte {H}. Ici, c'est {K}.",
        ],
        notes: [
          "Le tour : `U2` amène le coin de départ en {C}.",
          "La pêche : `F D F'` monte le coin de {K} en {C}.",
          "Défais le tour.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      corner: {
        title: "Entraînement : d'abord C",
        text: [
          "Ici, la première lettre est toujours {C}. Lis la deuxième sur l'autocollant à la place {C}. Fais le tour, puis demande-toi : je pêche par la droite ou par devant ?",
          "Pas besoin de retenir une liste. Essaie, et regarde : est-ce le bon coin qui est monté ? Sinon, défais la pêche et essaies-en une autre.",
        ],
      },
      others: {
        title: "D'abord B ou D",
        text: [
          "Pour {B}, le tour est `U`, et pour {D}, c'est `U'` : toujours celui qui y amène le coin de départ. Puis pêche vers cette place, par un de ses deux côtés.",
          "Vers {B}, tu pêches avec `R` par la droite ou avec `B'` par derrière. Vers {D}, tu pêches avec `L` par la gauche ou avec `F'` par devant. Voici {B} et {O}.",
        ],
        notes: [
          "Le tour : `U` amène le coin de départ en {B}.",
          "La pêche : `R D R'` monte le coin de {O} en {B}.",
          "Défais le tour : `U'`.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      home: {
        title: "Pêcher vers A",
        text: [
          "Deux coins ne peuvent pas monter en {C} en trois mouvements : {L} et {O}. Pêche-les donc vers {A}. Alors la pêche vient en premier, et le tour en deuxième.",
          "Le tour va maintenant de la première lettre vers {A} : `U'` pour {B}, `U2` pour {C}, et `U` pour {D}. Tu en as besoin pour {B} avec {P} ou {S}, et pour {D} avec {H} ou {K}.",
        ],
        notes: [
          "La pêche : `B D' B'` monte le coin de {L} en {A}. Le coin de départ attend en bas.",
          "Le tour : `U2` amène le coin de {C} en {A}.",
          "Défais la pêche : `B D B'` descend ce coin en {L}, là où il doit aller.",
          "Défais le tour : `U2` amène le coin de départ en {C}. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement : 24 paires",
        text: [
          "Maintenant, la première lettre peut être {B}, {C} ou {D}. Lis les deux lettres avant de tourner quoi que ce soit. Si le deuxième coin ne peut pas venir à la première lettre, pêche-le vers {A}.",
        ],
      },
    },
  },
  blindPairBack: {
    title: "Dans l'autre sens",
    steps: {
      turned: {
        title: "D'abord G, puis C",
        text: [
          "Maintenant, les lettres sont {G} et {C}. Les trois mêmes coins changent de place, mais dans l'autre sens. Fais donc les deux mêmes parties dans l'autre ordre : ici, d'abord la pêche, puis le tour.",
          "Ça marche pour toutes les paires. Si tu connais {C} et {G}, tu connais aussi {G} et {C}.",
        ],
        notes: [
          "La pêche que tu connais : `R' D R`.",
          "Le tour que tu connais : `U2`.",
          "Défais la pêche.",
          "Défais le tour, et les trois sont résolus.",
        ],
      },
      practice: {
        title: "Entraînement : le haut en deuxième",
        text: [
          "Ici, la deuxième lettre est {B}, {C} ou {D}. Pense à la paire dans le sens que tu connais. Quelle partie y vient en premier ? Maintenant, elle vient en deuxième.",
        ],
      },
      both: {
        title: "Entraînement : les deux sens",
        text: [
          "Maintenant, la lettre du haut peut être la première ou la deuxième. C'est parti dans le mauvais sens ? Recommence, avec l'autre partie d'abord.",
        ],
      },
    },
  },
  blindPairSides: {
    title: "Le côté gauche et l'arrière",
    steps: {
      nine: {
        title: "Neuf lettres près de A",
        text: [
          "Le haut peut amener le coin de départ en {B}, {C} et {D}. Mais le côté gauche et l'arrière peuvent aussi l'emmener. Le côté gauche l'amène en {I} avec `L`, en {U} avec `L2`, et en {S} avec `L'`.",
          "L'arrière l'amène en {H} avec `B`, en {W} avec `B2`, et en {N} avec `B'`. Neuf lettres sont donc à un seul tour de {A}.",
          "Une de tes deux lettres est parmi ces neuf ? Alors tu connais le tour, et le reste est une pêche.",
        ],
      },
      left: {
        title: "Le tour est à gauche",
        text: [
          "Avant, le tour était en haut, et le milieu de la pêche était en bas. Ils sont toujours sur des côtés opposés. Si le tour est à gauche, le milieu de la pêche est donc à droite.",
          "Voici {I} et {J}. Le tour est `L`, et la pêche est `U' R' U`.",
        ],
        notes: [
          "Le tour : `L` amène le coin de départ en {I}.",
          "La pêche : `U' R' U` amène le coin de {J} en {I}.",
          "Défais le tour : `L'`.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      back: {
        title: "Le tour est derrière",
        text: [
          "Si le tour est derrière, le milieu de la pêche est devant. Voici {N} et {D}. Le tour est `B'`, et la pêche est `R' F R`.",
          "On voit mal ce qui se passe derrière. Fais un peu glisser le cube pendant que tu l'apprends.",
        ],
        notes: [
          "Le tour : `B'` amène le coin de départ en {N}.",
          "La pêche : `R' F R` amène le coin de {D} en {N}.",
          "Défais le tour : `B`.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      practice: {
        title: "Entraînement : gauche et arrière",
        text: [
          "Lis les deux lettres. Laquelle est près de {A} ? Prends le tour qui y amène le coin de départ. Puis cherche la pêche, avec son milieu du côté opposé.",
          "Si la lettre proche est la deuxième, échange les deux parties. Tu es bloqué ? L'ampoule montre le mouvement suivant.",
        ],
      },
    },
  },
  blindPairPrepare: {
    title: "Quand aucune lettre n'est près de A",
    steps: {
      between: {
        title: "D'une lettre à l'autre",
        text: [
          "{G} et {K} sont toutes les deux loin de {A}. Mais un seul tour amène {G} en {K} : c'est `D`. C'est donc lui le tour, et cette fois tu pêches le coin de départ.",
          "Regarde donc toujours les trois places : {A}, la première lettre et la deuxième lettre. Y a-t-il un seul tour entre deux d'entre elles ?",
        ],
        notes: [
          "Le tour : `D` amène le coin de {G} en {K}, là où il doit aller.",
          "La pêche : `R U2 R'` descend le coin de départ en {K}.",
          "Défais le tour : `D'` amène le coin de départ en {G}, là où il doit aller.",
          "Défais la pêche, et les trois sont résolus.",
        ],
      },
      before: {
        title: "Un mouvement pour préparer",
        text: [
          "Il n'y a aucun tour comme ça ? Alors fais d'abord un mouvement, pour obtenir une paire que tu connais. `R`, `F` et `D` sont les meilleurs, car ils ne bougent jamais le coin de départ.",
          "Ici, les lettres sont {F} et {V}. `F` amène {F} en {C}, et {V} en {G}. Résous donc {C} et {G}, et défais le premier mouvement à la fin.",
        ],
        notes: [
          "`F` prépare : maintenant, les lettres sont {C} et {G}.",
          "Le tour : `U2`.",
          "La pêche : `R' D R`.",
          "Défais le tour.",
          "Défais la pêche.",
          "`F'` défait le premier mouvement, et tout est résolu.",
        ],
      },
      practice: {
        title: "Entraînement : prépare d'abord",
        text: [
          "Ici, un tour de `R`, `F` ou `D` te donne toujours une paire avec le haut. Regarde où il amène les deux lettres. À la fin, n'oublie pas de le défaire.",
        ],
      },
      find: {
        title: "Les mouvements pour deux lettres",
        text: [
          "Écris deux lettres, et tu obtiens leurs mouvements. Reviens ici quand tu résous un vrai cube et que tu ne trouves pas.",
          "Quelques paires demandent deux ou trois mouvements pour préparer. Garde-les pour la fin, et résous-les à l'ancienne façon en attendant.",
        ],
      },
    },
  },
  blindPairSolve: {
    title: "Tous les coins, deux par deux",
    steps: {
      alone: {
        title: "Quand il reste une lettre",
        text: [
          "Tu résous les coins mot par mot : deux lettres, un algorithme. Si leur nombre est impair, il reste une lettre à la fin. Résous celle-là à l'ancienne façon, avec l'échange.",
          "Le cube en a même besoin. Avec un nombre impair, deux arêtes du haut sont échangées, et l'ancien échange les remet en place. Ici, les lettres sont {C}, {G} et {M}.",
        ],
        notes: [
          "{C} et {G} ensemble, comme tu les connais.",
          "{M} est seule, donc à l'ancienne façon : aller, échanger, revenir. Les deux arêtes sont bonnes aussi.",
        ],
      },
      same: {
        title: "Deux lettres du même coin",
        text: [
          "Parfois, les deux lettres d'un mot sont celles du même coin. Voici {C} et {J} : le coin est à sa place, mais mal tourné. Ce ne sont pas trois coins, donc il n'y a ni tour ni pêche.",
          "Résous les deux lettres à l'ancienne façon, l'une après l'autre.",
        ],
        notes: [
          "{C} à l'ancienne façon : aller, échanger, revenir.",
          "{J} à l'ancienne façon, et le coin est bon.",
        ],
      },
      short: {
        title: "Un court : quatre lettres",
        text: [
          "Suis les coins à partir de {A}, retiens les lettres, et couvre le cube. Puis écris-les de mémoire, et regarde deux algorithmes les résoudre.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, les coins sont mélangés n'importe comment. Suis-les, retiens les lettres, et écris-les de mémoire. Puis regarde : comment chaque mot est-il résolu ?",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Regarde les quatre lettres, et trouve le tour et la pêche des deux mots avant de couvrir le cube. Puis fais-les de mémoire.",
          "Si tu ne trouves pas une paire, résous ses lettres à l'ancienne façon. Les deux façons vont ensemble.",
        ],
      },
    },
  },
  blindPairWhole: {
    title: "Un 3x3 entier par paires",
    steps: {
      watch: {
        title: "Tout ensemble",
        text: [
          "D'abord les arêtes avec `M2`, et la réparation si leur nombre est impair. Puis les coins, deux par deux. S'il reste une lettre, elle se résout à l'ancienne façon.",
        ],
        notes: [
          "{J} : la seule lettre des arêtes.",
          "La réparation, car un est un nombre impair.",
          "{C} et {G} avec un seul algorithme.",
          "Il reste {M}, à l'ancienne façon. Les deux dernières arêtes sont bonnes aussi.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Suis les coins à partir de {A}, puis les arêtes à partir de {U}. Écris les deux listes de mémoire. Puis regarde comme la partie des coins est courte maintenant.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les lettres, et couvre le cube. D'abord les arêtes, puis la réparation si leur nombre est impair, et puis les coins par paires. Quand tout le cube est résolu, les couleurs reviennent.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "N'attends pas de connaître toutes les paires. Résous les mots que tu connais à la nouvelle façon, et les autres à l'ancienne, lettre par lettre. Les deux vont ensemble dans une même résolution.",
          "Pendant que tu retiens les coins, pense déjà au tour et à la pêche de chaque mot. Tes mains sauront alors quoi faire quand tes yeux seront fermés.",
          "Ça n'a pas marché ? Si exactement trois coins sont faux, une paire est partie dans le mauvais sens. Si presque tout est mélangé, une partie n'a pas été défaite.",
        ],
      },
      daily: {
        title: "Cinq nouvelles paires à la fois",
        text: [
          "Il y a 378 paires. Apprends-les doucement, par leur première lettre. Dans l'onglet Pratiquer, il y a maintenant une nouvelle carte : Paires de lettres. Choisis-y une ou deux premières lettres, et commence.",
          "Cinq paires au plus sont nouvelles à la fois. Les plus dures reviennent plus souvent, et la révision du jour te rappelle les autres avant que tu les oublies.",
          "Tu n'es pas obligé d'apprendre ce que l'application montre. Si tu trouves pour une paire une autre façon qui te plaît plus, prends-la, et garde toujours la même.",
        ],
      },
      next: {
        title: "Et après ?",
        text: [
          "Très peu de cubeurs savent ce que tu sais maintenant. Donne-toi des mois pour les paires, pas des jours.",
          "La même idée marche aussi pour les arêtes : un tour, une pêche, et défaire les deux. C'est le niveau suivant.",
        ],
      },
    },
  },
  blindEdgePairMeet: {
    title: "Deux arêtes à la fois",
    steps: {
      why: {
        title: "Environ 9 mouvements pour deux lettres",
        text: [
          "Avec M2, la plupart des lettres des arêtes demandent 7 mouvements. Maintenant, un seul algorithme d'environ 9 mouvements résout deux lettres à la fois, comme pour les coins. Les cubeurs l'appellent 3-style pour les arêtes.",
          "L'idée est la même qu'avant : un tour, une pêche, puis défaire les deux. Si c'est nouveau pour toi, commence par le niveau sur les deux coins.",
          "Le départ est toujours {U}, comme avec M2. Tu n'as pas besoin de ce niveau pour résoudre un cube sans regarder. Il sert à raccourcir tes résolutions.",
        ],
      },
      watch: {
        title: "Le tour est M2",
        text: [
          "Les lettres sont {A} et {J}. Le tour est `M2`, car il amène l'arête de départ de {U} à {A}. La pêche amène l'arête de {J} en {A}.",
          "Tu connais cette pêche : `U R U'`, ce sont les mouvements que tu fais pour {J} avec M2. Si la première lettre est {A}, tu connais donc déjà presque toutes les pêches.",
        ],
        notes: [
          "Le tour : `M2` amène l'arête de départ en {A}, là où elle doit aller.",
          "La pêche : `U R U'` amène l'arête de {J} en {A}. L'arête de départ attend à droite.",
          "Défais le tour : `M2` descend l'arête pêchée en {U}, là où elle doit aller.",
          "Défais la pêche : `U R' U'` remet l'arête de départ en {A}, et la dernière arête en {J}. Résolu !",
        ],
      },
      first: {
        title: "Essaie toi-même",
        text: [
          "Fais les mouvements écrits ci-dessous. Après chaque partie, arrête-toi et regarde : quelle arête a bougé, et vers où ?",
          "Fais-le plusieurs fois. Seul le mouvement au milieu de la pêche change.",
        ],
      },
      practice: {
        title: "Entraînement : d'abord A",
        text: [
          "Ici, la première lettre est toujours {A}, donc tu commences toujours par `M2`. La deuxième lettre est sur l'autocollant à la place {A}.",
          "Pêche cette arête avec les mouvements que tu fais pour sa lettre avec M2. Puis défais les deux parties.",
        ],
      },
      turned: {
        title: "D'abord J, puis A",
        text: [
          "Maintenant, les lettres sont {J} et {A}. Fais les deux mêmes parties dans l'autre ordre : d'abord la pêche, puis le tour.",
          "Regarde tous les mouvements ensemble : ce sont exactement ceux que tu faisais avec M2, lettre par lettre ! Tu as donc toujours résolu comme ça les mots qui finissent par {A}.",
        ],
        notes: [
          "La pêche que tu connais : `U R U'`.",
          "Le tour que tu connais : `M2`.",
          "Défais la pêche.",
          "Défais le tour, et les trois sont résolues.",
        ],
      },
      both: {
        title: "Entraînement : les deux sens",
        text: [
          "Maintenant, {A} peut être la première lettre ou la deuxième. Si c'est la première, commence par le tour. Si c'est la deuxième, commence par la pêche.",
        ],
      },
    },
  },
  blindEdgePairMiddle: {
    title: "D'abord I ou S",
    steps: {
      three: {
        title: "Trois lettres dans la couche du milieu",
        text: [
          "La couche du milieu peut amener l'arête de départ à trois places : en {A} avec `M2`, en {I} avec `M'`, et en {S} avec `M`. {I} est devant, en haut. {S} est derrière, en bas.",
          "La deuxième lettre est à gauche ou à droite. La pêche se fait donc seulement avec les côtés extérieurs, et la couche du milieu est le tour.",
        ],
      },
      front: {
        title: "Pêcher vers I",
        text: [
          "Le tour est `M'`. Voici {I} et {N}, et la pêche est `U' R' U` : le haut amène la place {I} sur le côté droit, `R'` y met l'arête, et le haut la ramène.",
        ],
        notes: [
          "Le tour : `M'` monte l'arête de départ en {I}.",
          "La pêche : `U' R' U` amène l'arête de {N} en {I}.",
          "Défais le tour : `M` descend cette arête en {U}.",
          "Défais la pêche, et les trois sont résolues.",
        ],
      },
      frontRule: {
        title: "Quel côté pour quelle lettre",
        text: [
          "Le haut amène la place {I} sur le côté pour {F}, {G} et {H} à gauche, et pour {N}, {O} et {P} à droite. L'avant fait pareil pour {D}, {R} et {X} à gauche, et pour {B}, {T} et {V} à droite : `F R' F'` apporte {B}.",
          "Il en reste quatre. Pour {E} et {M}, c'est le haut qui apporte l'arête lui-même, et `B` fait d'abord de la place : `B U' B'`. Pour {J} et {L}, c'est l'avant qui l'apporte, et `D` fait de la place : `D F' D'`.",
        ],
      },
      frontPractice: {
        title: "Entraînement : d'abord I",
        text: [
          "Ici, la première lettre est toujours {I}, donc tu commences par `M'`. Puis demande-toi : est-ce le haut ou l'avant qui amène la place {I} sur le côté ?",
          "Pas besoin de retenir une liste. Essaie, et regarde : est-ce la bonne arête qui est venue ? Sinon, défais la pêche et essaies-en une autre.",
        ],
      },
      back: {
        title: "Pêcher vers S",
        text: [
          "Maintenant, le tour est `M`, et l'arête de départ va en {S}, derrière en bas. Tout est comme avec {I}, mais le bas fait le travail du haut, et l'arrière fait celui de l'avant.",
          "Voici {S} et {N}, et la pêche est `D' R D`.",
        ],
        notes: [
          "Le tour : `M` amène l'arête de départ derrière, en {S}.",
          "La pêche : `D' R D` amène l'arête de {N} en {S}.",
          "Défais le tour : `M'` amène cette arête en {U}.",
          "Défais la pêche, et les trois sont résolues.",
        ],
      },
      backRule: {
        title: "Quel côté pour quelle lettre",
        text: [
          "Le bas sert pour {E}, {F}, {H}, {M}, {N} et {P}, et l'arrière sert pour {B}, {D}, {J}, {L}, {V} et {X}.",
          "Là aussi, il en reste quatre. Pour {G} et {O}, c'est le bas qui apporte l'arête lui-même, et `F` fait d'abord de la place : `F D F'` apporte {O}. Pour {R} et {T}, c'est l'arrière qui l'apporte, et `U` fait de la place : `U B' U'` apporte {T}.",
        ],
      },
      backPractice: {
        title: "Entraînement : d'abord S",
        text: [
          "Ici, la première lettre est toujours {S}, donc tu commences par `M`. On voit mal ce qui se passe derrière, alors fais un peu glisser le cube.",
        ],
      },
      both: {
        title: "Entraînement : A, I et S",
        text: [
          "Une des deux lettres est {A}, {I} ou {S}, et elle peut être la première ou la deuxième. Elle te dit quel est le tour. Si c'est la deuxième, la pêche vient en premier.",
        ],
      },
    },
  },
  blindEdgePairOuter: {
    title: "Le tour est devant ou en bas",
    steps: {
      six: {
        title: "Six autres lettres près de U",
        text: [
          "L'avant peut aussi emmener l'arête de départ : en {F} avec `F`, en {C} avec `F2`, et en {P} avec `F'`.",
          "Le bas l'amène en {V} avec `D`, en {W} avec `D2`, et en {X} avec `D'`. Avec {A}, {I} et {S}, neuf lettres sont maintenant à un seul tour de {U}.",
          "Avant, la couche du milieu était le tour. Ici, elle est dans la pêche.",
        ],
      },
      front: {
        title: "Par la couche du milieu",
        text: [
          "Voici {C} et {G}. Le tour est `F2`. La pêche se fait en trois temps : un côté amène l'arête dans la couche du milieu, la couche du milieu l'emmène plus loin, et le côté revient.",
          "La pêche est donc `D M' D'` : `D` amène {G} devant, et `M'` le monte en {C}.",
        ],
        notes: [
          "Le tour : `F2` monte l'arête de départ en {C}.",
          "La pêche : `D M' D'` amène l'arête de {G} en {C}. L'arête de départ attend en haut, derrière.",
          "Défais le tour : `F2` descend cette arête en {U}.",
          "Défais la pêche, et les trois sont résolues.",
        ],
      },
      home: {
        title: "Pêcher vers U",
        text: [
          "Pour {F} et {P}, pêche vers {U}. Alors la pêche vient en premier, et le tour va de la première lettre vers {U} : c'est `F'` pour {F}, et `F` pour {P}. Voici {F} et {B}.",
          "Le haut apporte {B}, {D}, {E} et {M} : `U` ou `U'`, puis la couche du milieu, puis le haut revient. Pour {R}, {T} et {W} derrière, la couche du milieu passe d'abord : `M B M'` apporte {R}.",
        ],
        notes: [
          "La pêche : `U' M2 U` amène l'arête de {B} en {U}. L'arête de départ attend en haut.",
          "Le tour : `F'` amène l'arête de {F} en {U}.",
          "Défais la pêche : `U' M2 U` amène cette arête en {B}, là où elle doit aller.",
          "Défais le tour : `F` amène l'arête de départ en {F}. Résolu !",
        ],
      },
      frontPractice: {
        title: "Entraînement : d'abord C, F ou P",
        text: [
          "Ici, le tour est devant. Trouve l'arête de la deuxième lettre, et demande-toi : quel côté l'amène dans la couche du milieu ?",
          "Pour {C}, tu peux pêcher vers {C} ou vers {U}. Si tu pêches vers {C}, le tour vient en premier. Si tu pêches vers {U}, c'est la pêche.",
        ],
      },
      below: {
        title: "Le tour est en bas",
        text: [
          "Voici {X} et {M}. Le tour est `D`, de {X} vers {U}. La pêche vient en premier, et la couche du milieu y passe d'abord : `M' U M`.",
          "Pour {V} et {X}, c'est comme ça que le haut apporte {E} et {M}. L'arrière apporte {H}, {N}, {R} et {T} comme tu le connais : `B` ou `B'`, la couche du milieu, puis encore l'arrière.",
        ],
        notes: [
          "La pêche : `M' U M` amène l'arête de {M} en {U}. L'arête de départ attend en haut.",
          "Le tour : `D` amène l'arête de {X} en {U}.",
          "Défais la pêche : `M' U' M` amène cette arête en {M}, là où elle doit aller.",
          "Défais le tour : `D'` amène l'arête de départ en {X}. Résolu !",
        ],
      },
      belowPractice: {
        title: "Entraînement : d'abord V, W ou X",
        text: [
          "Ici, le tour est en bas. Pour {W}, c'est `D2`, et tu peux pêcher vers {W} ou vers {U}. Tu es bloqué ? L'ampoule montre le mouvement suivant.",
        ],
      },
      both: {
        title: "Entraînement : les six, dans les deux sens",
        text: [
          "Une des lettres est {C}, {F}, {P}, {V}, {W} ou {X}, et elle peut être la première ou la deuxième. C'est parti dans le mauvais sens ? Recommence, avec l'autre partie d'abord.",
        ],
      },
    },
  },
  blindEdgePairPrepare: {
    title: "Quand aucune lettre n'est près de U",
    steps: {
      between: {
        title: "D'une lettre à l'autre",
        text: [
          "{M} et {O} sont toutes les deux loin de {U}. Mais un seul tour amène {M} en {O} : c'est `R2`. C'est donc lui le tour, et cette fois tu pêches l'arête de départ.",
          "Regarde donc toujours les trois places : {U}, la première lettre et la deuxième lettre. Y a-t-il un seul tour entre deux d'entre elles ?",
        ],
        notes: [
          "La pêche : `U M' U'` amène l'arête de départ en {M}, là où elle doit aller.",
          "Le tour : `R2` l'emmène en {O}, et l'arête de {O} vient en {M}.",
          "Défais la pêche : `U M U'` amène cette arête en {U}, là où elle doit aller.",
          "Défais le tour : `R2` remet l'arête de départ en {M}, et la dernière arête en {O}. Résolu !",
        ],
      },
      before: {
        title: "Un mouvement pour préparer",
        text: [
          "Il n'y a aucun tour comme ça ? Alors fais d'abord un mouvement, pour obtenir une paire que tu connais. `U`, `R` et `L` sont les meilleurs, car ils ne bougent jamais l'arête de départ.",
          "Ici, les lettres sont {E} et {J}. `U'` amène {E} en {I}, et {J} reste où il est. Résous donc {I} et {J}, et défais le premier mouvement à la fin.",
        ],
        notes: [
          "`U'` prépare : maintenant, les lettres sont {I} et {J}.",
          "Le tour : `M'`.",
          "La pêche : `D F' D'`.",
          "Défais le tour.",
          "Défais la pêche.",
          "`U` défait le premier mouvement, et tout est résolu.",
        ],
      },
      practice: {
        title: "Entraînement : prépare d'abord",
        text: [
          "Ici, un tour de `U`, `R` ou `L` te donne toujours une paire que tu connais. Regarde où il amène les deux lettres : l'une d'elles est-elle alors près de {U} ? À la fin, n'oublie pas de le défaire.",
        ],
      },
      find: {
        title: "Les mouvements pour deux lettres",
        text: [
          "Écris deux lettres, et tu obtiens leurs mouvements. Reviens ici quand tu résous un vrai cube et que tu ne trouves pas.",
          "Pour quelques paires, les mouvements sont un peu différents, surtout quand les deux lettres sont dans la couche du milieu. Cherche-les ici, ou résous-les avec M2.",
        ],
      },
    },
  },
  blindEdgePairSolve: {
    title: "Toutes les arêtes, deux par deux",
    steps: {
      same: {
        title: "Deux lettres de la même arête",
        text: [
          "Parfois, les deux lettres d'un mot sont celles de la même arête. Voici {J} et {P} : l'arête est à sa place, mais retournée. Ce ne sont pas trois arêtes, donc il n'y a ni tour ni pêche.",
          "Résous les deux lettres avec M2, l'une après l'autre.",
        ],
        notes: [
          "{J} avec M2 : aller, échanger, revenir.",
          "{P} avec M2, et l'arête est bonne. La couche du milieu est bonne aussi.",
        ],
      },
      short: {
        title: "Un court : quatre lettres",
        text: [
          "Suis les arêtes à partir de {U}, retiens les lettres, et couvre le cube. Puis écris-les de mémoire, et regarde deux algorithmes les résoudre.",
        ],
      },
      full: {
        title: "N'importe quelles arêtes",
        text: [
          "Maintenant, les arêtes sont mélangées n'importe comment. Suis-les, retiens les lettres, et écris-les de mémoire. Puis regarde : comment chaque mot est-il résolu ?",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Regarde les quatre lettres, et trouve le tour et la pêche des deux mots avant de couvrir le cube. Puis fais-les de mémoire.",
          "Si tu ne trouves pas une paire, résous ses lettres avec M2. Les deux façons vont ensemble.",
        ],
      },
    },
  },
  blindEdgePairWhole: {
    title: "Un 3x3 entier, tout par paires",
    steps: {
      watch: {
        title: "Tout ensemble",
        text: [
          "D'abord les arêtes, deux par deux. S'il reste une lettre, elle se résout avec M2, et puis vient la réparation que tu connais. Ensuite les coins, deux par deux aussi.",
        ],
        notes: [
          "{A} et {J} avec un seul algorithme.",
          "Il reste {T}, qui se résout avec M2.",
          "La réparation, car les arêtes avaient un nombre impair de lettres.",
          "{C} et {G} avec un seul algorithme.",
          "Il reste {M}, à l'ancienne façon. Les deux dernières arêtes sont bonnes aussi.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Suis les coins à partir de {A}, puis les arêtes à partir de {U}. Écris les deux listes de mémoire. Puis regarde : un cube entier prend maintenant environ 110 mouvements.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les lettres, et couvre le cube. D'abord les arêtes par paires, puis la réparation si leur nombre est impair, et puis les coins par paires. Quand tout le cube est résolu, les couleurs reviennent.",
        ],
      },
      real: {
        title: "Avec un vrai 3x3",
        text: [
          "Commence par les mots qui contiennent {A}, car tu les connais de M2. Résous tous les autres lettre par lettre, jusqu'à ce que tu les connaisses. Les deux façons vont ensemble dans une même résolution.",
          "Pendant que tu retiens les arêtes, pense déjà au tour et à la pêche de chaque mot.",
          "Ça n'a pas marché ? Si exactement trois arêtes sont fausses, une paire est partie dans le mauvais sens. Si les centres sont faux aussi, un tour de la couche du milieu n'a pas été défait.",
        ],
      },
      daily: {
        title: "Cinq nouvelles paires à la fois",
        text: [
          "Les arêtes ont 440 paires. Dans l'onglet Pratiquer, il y a maintenant une carte pour elles : Paires de lettres, arêtes. Elle commence par {A}. Continue avec {I} et {S}, et prends seulement ensuite les autres lettres.",
          "Cinq paires au plus sont nouvelles à la fois, et la révision du jour ramène celles que tu as travaillées. Si tu t'entraînes aussi aux coins, choisis moins de premières lettres sur les deux cartes.",
        ],
      },
      next: {
        title: "Et après ?",
        text: [
          "Les plus rapides à l'aveugle utilisent exactement cette méthode. Tu sais maintenant comment tout marche, pour les coins et pour les arêtes.",
          "À partir d'ici, l'entraînement aide plus que de nouvelles leçons : quelques paires chaque jour, et un vrai cube. D'abord les pauses raccourcissent, puis les mouvements viennent tout seuls.",
        ],
      },
    },
  },

  blindHalfMeet: {
    title: "Un 4x4 sans regarder",
    steps: {
      plan: {
        title: "Une sorte après l'autre",
        text: [
          "Un 4x4 a 24 pièces de centre, 24 demi-arêtes et 8 coins. Sans regarder, tu ne les assembles jamais. Tu résous une sorte après l'autre, lettre par lettre, comme sur un 3x3.",
          "Ce niveau parle des demi-arêtes. Les coins sont donc gris, et les centres sont déjà résolus. Tiens le cube avec le jaune en haut et le vert devant.",
          "Pour ça, il te faut M2, du cours sur le 3x3 à l'aveugle. Presque tous ses mouvements reviennent ici.",
        ],
      },
      one: {
        title: "Une lettre par demi-arête",
        text: [
          "Un 3x3 a 12 arêtes avec deux lettres chacune. Un 4x4 a 24 demi-arêtes, et chacune n'a qu'une seule lettre. Ce sont donc encore les mêmes lettres, de {A} à {X}.",
          "Regarde un côté bien en face, et tourne autour comme une horloge. La lettre est toujours sur la deuxième moitié d'une arête : en haut à droite, puis à droite en bas, puis en bas à gauche, puis à gauche en haut.",
        ],
      },
      two: {
        title: "Deux moitiés, deux lettres",
        text: [
          "Voici les deux moitiés de l'arête du haut, derrière. Celle de droite a {A}, sur son autocollant jaune. Celle de gauche a {Q}, sur son autocollant bleu.",
          "Elles ont les mêmes couleurs, mais ce sont deux pièces différentes. {A} ne peut jamais être à la place de {Q} sans changer de côté : là, son autocollant jaune est derrière. La place te dit donc toujours quel autocollant lire.",
        ],
      },
      quiz: {
        title: "Tu trouves la lettre ?",
        text: [
          "Les lettres sont cachées. Touche la demi-arête qui a la lettre, du côté où est la lettre. Fais glisser le cube pour voir les autres côtés.",
        ],
      },
    },
  },
  blindHalfFollow: {
    title: "Suivre les demi-arêtes",
    steps: {
      chain: {
        title: "Le départ est U, comme avec M2",
        text: [
          "{U} est en bas, devant, sur la moitié droite. Fais glisser le cube pour la voir. L'autocollant qui est là doit aller en {J}. C'est ta première lettre.",
          "Va en {J}. L'autocollant qui s'y trouve doit aller en {T}. Celui qui est en {T} doit aller en {C}, et celui qui est en {C} doit aller en {M}.",
          "En {M}, tu trouves la demi-arête de départ, qui doit aller en {U}. Tu t'arrêtes donc. Les lettres sont {J}, {T}, {C}, {M}.",
        ],
      },
      quiz: {
        title: "Où est sa place ?",
        text: [
          "C'est comme avec les arêtes d'un 3x3. La couleur de l'autocollant te dit le côté, et l'autre couleur te dit l'arête. Il ne reste alors qu'une moitié avec une lettre de ce côté.",
        ],
      },
      guided: {
        title: "Écris-les toi-même",
        text: [
          "Une demi-arête s'allume et montre sa lettre. Écris-la. Puis la lumière va à la place de cette lettre.",
          "Seule {U} manque sur les touches, car le départ n'a plus qu'une lettre.",
        ],
      },
      write: {
        title: "Entraînement : deux boucles",
        text: [
          "Maintenant, seules les couleurs t'aident. Ici, tu reviens trop tôt au départ. Écris alors la lettre de n'importe quelle demi-arête fausse. Cette boucle se termine quand la même lettre revient.",
        ],
      },
    },
  },
  blindHalfSwap: {
    title: "Une couche intérieure seule",
    steps: {
      layer: {
        title: "Un nouveau mouvement : 2R",
        text: [
          "`2R` tourne seulement la deuxième couche en partant de la droite, celle qui touche le côté droit. Le côté droit, lui, ne bouge pas. `2L` fait pareil à gauche.",
          "Sur un vrai cube, tourne ensemble les deux couches de droite, puis ramène seulement le côté droit : `r R'`.",
        ],
        notes: [
          "`2R` : la couche intérieure droite monte, comme `R`.",
          "`2R'` la ramène.",
          "`2L` : la couche intérieure gauche descend, comme `L`.",
          "`2L'` la ramène.",
        ],
      },
      move: {
        title: "L'échange : 2R2",
        text: [
          "`2R2` est un demi-tour de la couche intérieure droite. Il échange {U}, en bas devant, avec {A}, en haut derrière. {U} est donc le départ, et {A} est le point d'échange, exactement comme avec M2.",
          "Deux autres demi-arêtes et quatre pièces de centre partent avec. Le `2R2` suivant les ramène.",
        ],
        notes: [
          "`2R2` : les demi-arêtes en {U} et en {A} ont échangé leurs places. Les centres montrent que la couche intérieure est retournée.",
        ],
      },
      same: {
        title: "Douze lettres que tu connais",
        text: [
          "Toutes les lettres des côtés gauche et droit marchent comme avec M2. Aller, `2R2`, et retour. Ici, tu vois {J}, puis {L}.",
          "{J}, {T}, {V} et {L}, {R}, {X} passent par le haut. {M}, {O}, {P} et {E}, {G}, {F} passent par le derrière.",
        ],
        notes: [
          "`U R U'` amène la place de {J} au point d'échange, comme avec M2.",
          "`2R2` est l'échange.",
          "`U R' U'` remet tout en place.",
          "`U' L' U` amène la place de {L} au point d'échange.",
          "`2R2` est l'échange.",
          "`U' L U` remet tout en place.",
        ],
      },
      easy: {
        title: "Entraînement : les douze lettres",
        text: [
          "Lis l'autocollant en {U}, en bas. Va à sa place, fais `2R2`, et reviens. La deuxième lettre est toujours {A} ici, termine donc par un `2R2` de plus.",
          "La touche `2R` fait un quart de tour de la couche intérieure. Touche-la deux fois pour `2R2`.",
        ],
      },
      top: {
        title: "Deux en haut : B et D",
        text: [
          "Ces deux-là ont de nouveaux mouvements. Voici {B}, en haut à droite : `R U R' U'`. Tu connais bien ces quatre mouvements du 3x3.",
          "{D}, c'est la même chose avec la main gauche : `L' U' L U`.",
        ],
        notes: [
          "`R U R' U'` amène {B} au point d'échange.",
          "`2R2` est l'échange.",
          "`U R U' R'` remet tout en place.",
          "La dernière lettre est {A} : seulement `2R2`.",
        ],
      },
      back: {
        title: "Deux derrière : H et N",
        text: [
          "Voici {H}, derrière à gauche : `L B L' B'`. {N}, derrière à droite, c'est `R' B' R B`.",
          "C'est la même idée qu'avant, avec le derrière à la place du haut.",
        ],
        notes: [
          "`L B L' B'` amène {H} au point d'échange.",
          "`2R2` est l'échange.",
          "`B L B' L'` remet tout en place.",
          "Encore {A} : seulement `2R2`.",
        ],
      },
      practice: {
        title: "Entraînement : seize lettres",
        text: [
          "Maintenant, {B}, {D}, {H} et {N} viennent aussi, et plus souvent que les autres.",
        ],
      },
    },
  },
  blindHalfInner: {
    title: "Les couches intérieures",
    steps: {
      eight: {
        title: "Il reste huit places",
        text: [
          "Toutes les autres lettres sont dans les deux couches intérieures. {U}, {A}, {I} et {S} sont dans celle de droite, qui fait l'échange. {Q}, {C}, {K} et {W} sont dans celle de gauche.",
          "La couche intérieure gauche peut tourner sans celle de droite. Ses lettres sont donc plus faciles que {C} et {W} avec M2.",
        ],
      },
      swapSpot: {
        title: "À côté du point d'échange : Q",
        text: [
          "{Q} est l'autre moitié de la même arête que {A}. Ses mouvements sont ceux de {Q} avec M2 : `U B' R U' B`.",
        ],
        notes: [
          "`U B' R U' B` amène {Q} au point d'échange.",
          "`2R2` est l'échange.",
          "`B' U R' B U'` remet tout en place.",
          "Encore {A} : seulement `2R2`.",
        ],
      },
      left: {
        title: "C, K et W passent par Q",
        text: [
          "Un tour de la couche intérieure gauche amène chacune d'elles à la place de {Q}. Puis continue comme pour {Q}.",
          "{C}, en haut devant, demande `2L'`. {W}, en bas derrière, demande `2L`. {K}, en bas devant, demande `2L2`. Voici {C}.",
        ],
        notes: [
          "`2L'` amène {C} à la place de {Q}.",
          "`U B' R U' B` : à partir d'ici, les mouvements de {Q}.",
          "`2R2` est l'échange.",
          "`B' U R' B U'` revient à la place de {Q}.",
          "`2L` ramène la couche intérieure gauche.",
          "Encore {A} : seulement `2R2`.",
        ],
      },
      leftPractice: {
        title: "Entraînement : la couche intérieure gauche",
        text: [
          "Seulement {Q}, {C}, {K} et {W}. Demande-toi d'abord : quel tour de `2L` l'amène en {Q} ?",
        ],
      },
      right: {
        title: "Les deux dernières : I et S",
        text: [
          "{I} et {S} sont dans la couche de l'échange, elles ont donc leurs propres mouvements. Si tu connais {I} de M2, tu connais celle-ci : fais `2R` là où il y avait `M'`, et `2R'` là où il y avait `M`.",
          "{S}, c'est {I} à l'envers : `2R2 D`, `U R2 U'`, `2R`, `U R2 U'`, `2R' D'`.",
        ],
        notes: [
          "`D 2R` : le début.",
          "`U R2 U'` : comme pour {V}.",
          "`2R'` : la couche intérieure tourne une fois.",
          "Encore `U R2 U'`.",
          "`D' 2R2` : la fin, et {I} est résolue.",
          "Encore {A} : seulement `2R2`.",
        ],
      },
      trade: {
        title: "I et S s'échangent",
        text: [
          "Après une lettre, la couche intérieure est retournée. Si {I} est la deuxième lettre d'un mot, fais donc les mouvements de {S}. Si {S} est la deuxième lettre, fais les mouvements de {I}.",
          "Seules ces deux-là s'échangent. Toutes les autres lettres restent pareilles, première ou deuxième. Ici, le mot est {A} et {I}.",
        ],
        notes: [
          "{A} est la première lettre : `2R2`.",
          "{I} est la deuxième lettre. Ce sont donc les mouvements de {S} : `2R2 D`.",
          "`U R2 U'` : comme pour {V}.",
          "`2R` : la couche intérieure tourne une fois.",
          "Encore `U R2 U'`.",
          "`2R' D'` : la fin, et les deux demi-arêtes sont résolues.",
        ],
      },
      practice: {
        title: "Entraînement : les couches intérieures",
        text: [
          "Suis d'abord les deux lettres, avant de tourner quoi que ce soit. La deuxième est {I} ou {S} ? Alors prends les mouvements de l'autre.",
        ],
      },
    },
  },
  blindHalfSolve: {
    title: "Toutes les demi-arêtes",
    steps: {
      short: {
        title: "Un court : huit lettres",
        text: [
          "Suis les lettres à partir de {U}, fais un mot avec deux lettres à la fois, et couvre le cube. Puis écris-les de mémoire.",
          "Ensuite, regarde comment les demi-arêtes se résolvent.",
        ],
      },
      walk: {
        title: "Une promenade chez toi",
        text: [
          "Toutes les demi-arêtes demandent environ 22 lettres. C'est trop pour une seule histoire. Mais il y a une vieille astuce pour les longues listes : une promenade que tu connais bien.",
          "Pense à cinq endroits chez toi, toujours dans le même ordre. Par exemple le lit, la fenêtre, la table, la cuisine et la porte d'entrée.",
          "Fais une petite histoire avec quatre lettres à la fois, et pose-la à un endroit : quelque chose de drôle se passe sur ton lit, et autre chose à la fenêtre. Plus tard, tu repasses par ces endroits, et tu y revois les histoires.",
          "La fois suivante, tu prends les mêmes endroits avec de nouvelles histoires. Elles prennent toutes seules la place des anciennes.",
        ],
      },
      many: {
        title: "Entraînement : vingt lettres",
        text: [
          "Cinq endroits, avec quatre lettres chacun. Prends tout ton temps. Si tu en oublies une, il ne manque que son endroit, et tous les autres sont encore là.",
        ],
      },
      full: {
        title: "Les 24 demi-arêtes",
        text: [
          "Maintenant, toutes les demi-arêtes sont mélangées. Attends-toi à environ 22 lettres et à plus d'une boucle. Prends ta promenade avec toi.",
          "Une seule chose reste facile : le nombre de lettres est toujours pair.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens les quatre lettres, couvre le cube, et fais toi-même les mouvements de chaque lettre. Touche deux fois la touche `2R` pour `2R2`.",
          "À la deuxième lettre d'un mot, demande-toi : est-ce {I} ou {S} ? Alors prends les mouvements de l'autre.",
        ],
      },
      real: {
        title: "Avec un vrai 4x4",
        text: [
          "Mélange ton cube, et résous les six centres les yeux ouverts, comme tu sais le faire. Tiens-le avec le jaune en haut et le vert devant jusqu'à la fin.",
          "Suis les demi-arêtes à partir de {U}, et compte les lettres. Puis ferme les yeux, et résous lettre par lettre. Pour `2R2`, fais `r2 R2` : un demi-tour des deux couches de droite, puis du côté droit seul.",
          "Avec un nombre pair de lettres, toutes les demi-arêtes sont bonnes à la fin. Après un nombre impair, deux demi-arêtes et quatre pièces de centre sont encore fausses. Ce n'est pas une erreur : il leur faut une réparation, qui fait partie d'un 4x4 entier.",
          "Ça n'a pas marché ? Refais d'abord la même chose les yeux ouverts. Le plus souvent, c'est un tour qui n'est pas revenu en arrière.",
        ],
      },
    },
  },
  blindCentreMeet: {
    title: "Des lettres pour les centres",
    steps: {
      plan: {
        title: "Les dernières pièces nouvelles",
        text: [
          "Un 4x4 a quatre pièces de centre sur chaque côté. Ce sont les dernières pièces nouvelles qu'il te faut pour un 4x4 entier sans regarder.",
          "Ce niveau ne parle que d'elles. Les arêtes sont grises, et les coins sont résolus. Les coins te montrent donc la couleur de chaque côté : jaune en haut, vert devant.",
          "Les pièces de centre sont les plus faciles. Les quatre pièces d'un côté se ressemblent, peu importe donc laquelle va où.",
        ],
      },
      one: {
        title: "Encore les lettres des coins",
        text: [
          "Regarde un côté bien en face. Ses quatre pièces de centre ont les mêmes lettres que ses quatre coins : elles commencent en haut à gauche et tournent comme une horloge.",
          "En haut, il y a donc {A}, {B}, {C} et {D}, et devant {I}, {J}, {K} et {L}.",
        ],
      },
      quiz: {
        title: "Tu trouves la lettre ?",
        text: [
          "Les lettres sont cachées. Touche la pièce de centre qui a la lettre. Fais glisser le cube pour voir les autres côtés.",
        ],
      },
    },
  },
  blindCentreFollow: {
    title: "Suivre les centres",
    steps: {
      chain: {
        title: "Le départ est A",
        text: [
          "{A} est en haut, derrière à gauche. L'autocollant qui est là est rouge, il doit donc aller sur le côté gauche. Là, seule {E} n'est pas encore rouge. C'est ta première lettre.",
          "En {E}, il y en a un vert. Devant, seule {J} n'est pas verte. En {J}, il y en a un orange, et à droite seule {O} est fausse. En {O}, il y en a un bleu, et derrière seule {S} est fausse.",
          "En {S}, tu en trouves un jaune. Il doit aller en haut, là où est le départ, et rien d'autre n'est faux. Tu t'arrêtes donc. Les lettres sont {E}, {J}, {O}, {S}.",
        ],
      },
      choose: {
        title: "Tu peux choisir",
        text: [
          "L'autocollant en {A} est encore rouge. Mais maintenant, deux places à gauche ne sont pas rouges : {E} et {G}. Prends celle que tu veux. Les deux chemins mènent à la fin.",
          "Une seule chose compte : ne va jamais à une place qui a déjà sa propre couleur. Ici, {F} et {H} sont rouges, elles sont donc finies.",
        ],
      },
      yellow: {
        title: "Quand le départ est jaune",
        text: [
          "Ici, l'autocollant en {A} est jaune, il est donc déjà chez lui. Mais tout n'est pas encore bon. Commence alors à n'importe quelle place fausse, d'abord à une du haut : {C} est verte. Les lettres sont donc {C}, puis {J}.",
          "En {J}, il y en a un jaune. Tout le haut est bon maintenant, mais à gauche {E} est encore orange. Écris donc {E}. L'orange doit aller en {O}, et le rouge qui s'y trouve revient en {E}. Tu écris donc {C}, {J}, {E}, {O}, {E}.",
          "Ne commence jamais à une place avec un autocollant jaune. Tu échangerais seulement du jaune avec du jaune.",
        ],
      },
      quiz: {
        title: "Où peut-elle aller ?",
        text: [
          "La couleur de l'autocollant te dit le côté. Cherches-y une place qui a une autre couleur. S'il y en a plusieurs, toutes sont justes.",
        ],
      },
      guided: {
        title: "Écris-les toi-même",
        text: [
          "Une pièce de centre s'allume. Regarde sa couleur, et écris une lettre de ce côté où cette couleur manque encore. Puis la lumière va à cette place.",
          "Seule {A} manque sur les touches, car c'est le départ.",
        ],
      },
      write: {
        title: "Entraînement : deux boucles",
        text: [
          "Maintenant, seules les couleurs t'aident. Ici, le départ est jaune trop tôt. Recommence alors à n'importe quelle place fausse, d'abord en haut.",
        ],
      },
    },
  },
  blindCentreSwap: {
    title: "L'échange est U2",
    steps: {
      layers: {
        title: "D'autres couches intérieures",
        text: [
          "Tu connais `2R` et `2L` des demi-arêtes. Ici, il te faut la couche intérieure à côté du haut, du bas et du devant : `2U`, `2D` et `2F`. Chacune tourne comme le côté qu'elle touche.",
          "Sur un vrai cube, tourne deux couches ensemble, puis ramène celle de l'extérieur. `2U`, c'est donc `u U'`.",
        ],
        notes: [
          "`2U` : la couche intérieure sous le haut, comme `U`.",
          "`2U'` la ramène.",
          "`2D` : la couche intérieure au-dessus du bas, comme `D`.",
          "`2D'` la ramène.",
          "`2F` : la couche intérieure derrière le devant, comme `F`.",
          "`2F'` la ramène.",
        ],
      },
      move: {
        title: "Un demi-tour du haut",
        text: [
          "L'échange est aussi facile que possible : `U2`. Il échange {A} avec {C}, en haut devant à droite. {C} est donc le point d'échange.",
          "Tout le haut part avec, et {B} et {D} changent aussi de place. Le `U2` suivant les ramène. Après un nombre impair de lettres, fais un `U2` de plus tout à la fin.",
        ],
        notes: [
          "`U2` : {A} et {C} ont échangé leurs places. Le haut est maintenant tourné d'un demi-tour, comme tu le vois aux coins.",
        ],
      },
      first: {
        title: "Trois tours la font monter : E, I, M",
        text: [
          "Voici {E}, la première lettre du côté gauche. Le point d'échange descend, prend la pièce, et remonte. Puis vient `U2`, et tout revient en arrière.",
          "Les premières lettres des côtés font toutes ça avec `2R` et `2R'`. Seul le tour du milieu change : `2U` pour {E}, `2U2` pour {I} devant, `2U'` pour {M} à droite.",
        ],
        notes: [
          "`2R` : le point d'échange va derrière, dans la couche intérieure du haut.",
          "`2U` : cette couche y amène la pièce de {E}.",
          "`2R'` : le point d'échange remonte, avec la pièce de {E} dedans.",
          "`U2` est l'échange.",
          "`2R 2U' 2R'` remet tout en place.",
          "Une seule lettre, donc un `U2` de plus à la fin.",
        ],
      },
      third: {
        title: "Pareil en bas : G, O, S",
        text: [
          "Les troisièmes lettres sont dans la couche intérieure du bas. Le point d'échange descend donc devant avec `2R'`, et la couche du bas amène la pièce : `2D` pour {G}, `2D'` pour {O}, `2D2` pour {S}. Voici {G}.",
        ],
        notes: [
          "`2R' 2D 2R` : le point d'échange descend, prend la pièce de {G}, et remonte.",
          "`U2` est l'échange.",
          "`2R' 2D' 2R` remet tout en place.",
          "Un `U2` de plus à la fin.",
        ],
      },
      easy: {
        title: "Entraînement : six lettres",
        text: [
          "Regarde {A}. Sa couleur est le côté. Trouves-y la place fausse, fais-la monter, fais `U2`, et reviens.",
          "Chaque cube a une seule lettre ici, termine donc par un `U2` de plus.",
        ],
      },
      second: {
        title: "Par la gauche : J, N, R",
        text: [
          "Pour les deuxièmes lettres, le point d'échange va sur le côté gauche avec `2F'`. La couche du haut amène la pièce : `2U` pour {J}, `2U2` pour {N}, `2U'` pour {R}. Voici {J}.",
        ],
        notes: [
          "`2F' 2U 2F` : le point d'échange va à gauche, prend la pièce de {J}, et remonte.",
          "`U2` est l'échange.",
          "`2F' 2U' 2F` remet tout en place.",
          "Un `U2` de plus à la fin.",
        ],
      },
      fourth: {
        title: "Par la droite : H, L, T",
        text: [
          "Pour les quatrièmes lettres, le point d'échange va sur le côté droit avec `2F`. La couche du bas amène la pièce : `2D` pour {L}, `2D2` pour {H}, `2D'` pour {T}. Voici {L}.",
          "Tu n'as pas de liste à apprendre. Regarde la pièce et demande-toi : quel tour amène le point d'échange dans sa couche, et quel tour y amène la pièce ?",
        ],
        notes: [
          "`2F 2D 2F'` : le point d'échange va à droite, prend la pièce de {L}, et remonte.",
          "`U2` est l'échange.",
          "`2F 2D' 2F'` remet tout en place.",
          "Un `U2` de plus à la fin.",
        ],
      },
      practice: {
        title: "Entraînement : douze lettres",
        text: [
          "Maintenant, {J}, {N}, {R}, {H}, {L} et {T} viennent aussi, et plus souvent que les autres.",
        ],
      },
    },
  },
  blindCentreRest: {
    title: "Les autres lettres",
    steps: {
      doors: {
        title: "Déjà sur le chemin : Q, F, K, P",
        text: [
          "Ces quatre-là sont exactement là où arrive le point d'échange. Il y a donc un tour de plus : la pièce s'écarte d'abord, puis le point d'échange y va, la pièce revient dedans, et les deux remontent. Voici {Q}.",
          "{Q}, c'est `2U 2R 2U' 2R'`, {F}, c'est `2U 2F' 2U' 2F`, {K}, c'est `2D 2R' 2D' 2R`, et {P}, c'est `2D 2F 2D' 2F'`. C'est toujours le même rythme : écarter, descendre, revenir, monter.",
        ],
        notes: [
          "`2U` : la pièce de {Q} s'écarte.",
          "`2R` : le point d'échange va derrière.",
          "`2U'` : la pièce revient, dans le point d'échange.",
          "`2R'` : les deux remontent.",
          "`U2` est l'échange.",
          "`2R 2U 2R' 2U'` remet tout en place.",
          "Un `U2` de plus à la fin.",
        ],
      },
      doorPractice: {
        title: "Entraînement : écarter, descendre, revenir, monter",
        text: ["Seulement {Q}, {F}, {K} et {P}."],
      },
      below: {
        title: "Le bas : V, U, W, X",
        text: [
          "{V} est juste en dessous du point d'échange. `2R2 D' 2R2 D 2R2` la fait monter sans toucher aux autres pièces jaunes.",
          "Les autres tournent d'abord à la place de {V} : `D` pour {U}, `D'` pour {W}, `D2` pour {X}. Puis fais les mêmes mouvements, et tout à la fin ramène le bas.",
        ],
        notes: [
          "`2R2 D' 2R2 D 2R2` amène la pièce de {V} au point d'échange.",
          "`U2` est l'échange.",
          "`2R2 D' 2R2 D 2R2` remet tout en place. Ce sont encore les mêmes mouvements.",
          "Un `U2` de plus à la fin.",
        ],
      },
      belowPractice: {
        title: "Entraînement : le bas",
        text: [
          "Seulement {V}, {U}, {W} et {X}. La pièce du départ est blanche ici. Quel tour du bas amène la place fausse en {V} ?",
        ],
      },
      top: {
        title: "Les deux dernières : B et D",
        text: [
          "{B} et {D} sont en haut, à côté du départ, elles ont donc leurs propres mouvements. Tu n'en as besoin que si le départ est jaune et qu'une de ces deux places est fausse. Voici {B}, puis {J}.",
          "Apprends {B} par morceaux : entrer avec `2F'`, puis `U`, trois tours, `U'`, les mêmes trois tours à l'envers, sortir avec `2F`, et `U2`. Pour {D}, commence par `2R` : `2R U' 2F 2U 2F' U 2F 2U' 2F' 2R' U2`.",
        ],
        notes: [
          "`2F'` : le début.",
          "`U` : le haut tourne une fois.",
          "`2R' 2U' 2R` : trois tours.",
          "`U'` : le haut revient.",
          "`2R' 2U 2R` : les trois tours à l'envers.",
          "`2F` défait le début.",
          "`U2`, et {B} est bonne.",
          "La lettre suivante est {J} : `2F' 2U 2F`.",
          "`U2` est l'échange.",
          "`2F' 2U' 2F` remet tout en place. Avec deux lettres, le haut est bon à la fin.",
        ],
      },
      topPractice: {
        title: "Entraînement : B ou D d'abord",
        text: [
          "Le départ est jaune. Regarde quelle place du haut est fausse : {B} à droite derrière, ou {D} à gauche devant ? Ensuite vient encore une lettre que tu connais.",
        ],
      },
      trade: {
        title: "B et D s'échangent",
        text: [
          "Après une lettre, le haut est tourné d'un demi-tour. Si {B} est la deuxième lettre d'un mot, fais donc les mouvements de {D}. Si {D} est la deuxième lettre, fais les mouvements de {B}.",
          "C'est la même règle qu'avec {I} et {S} des demi-arêtes. Ici, les lettres sont {E}, {B}, {J}.",
        ],
        notes: [
          "{E} est la première lettre, comme toujours.",
          "{B} est la deuxième lettre. Ce sont donc les mouvements de {D} : `2R`.",
          "`U'` : le haut tourne une fois.",
          "`2F 2U 2F'` : trois tours.",
          "`U` : le haut revient.",
          "`2F 2U' 2F'` : les trois tours à l'envers.",
          "`2R'` défait le début.",
          "`U2`, et {B} est bonne.",
          "{J} est la troisième lettre, comme toujours.",
          "Trois lettres, c'est un nombre impair, donc un `U2` de plus.",
        ],
      },
      practice: {
        title: "Entraînement : les autres lettres",
        text: [
          "Une, deux ou trois lettres. Suis-les d'abord, avant de tourner quoi que ce soit. La deuxième est {B} ou {D} ? Alors prends les mouvements de l'autre. Le nombre est impair ? Alors termine par `U2`.",
        ],
      },
    },
  },
  blindCentreSolve: {
    title: "Tous les centres",
    steps: {
      short: {
        title: "Un court : six lettres",
        text: [
          "Suis les lettres à partir de {A}, fais un mot avec deux lettres à la fois, et couvre le cube. Puis écris-les de mémoire.",
          "Il peut y avoir plusieurs bons chemins. L'application les accepte tous.",
        ],
      },
      full: {
        title: "Les 24 pièces de centre",
        text: [
          "Maintenant, tous les centres sont mélangés. Attends-toi à environ 18 lettres. Prends ta promenade avec toi, avec quatre lettres à chaque endroit.",
          "Avant de commencer, cherche les places qui ont déjà la bonne couleur. Elles n'ont pas besoin de lettre.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens tes lettres, couvre le cube, et fais toi-même les mouvements de chaque lettre. Touche deux fois une touche pour un demi-tour.",
          "Compte en même temps. Est-ce que {B} ou {D} est la deuxième lettre d'un mot ? Alors prends les mouvements de l'autre. Après un nombre impair, fais un `U2` de plus à la fin.",
        ],
      },
      real: {
        title: "Avec un vrai 4x4",
        text: [
          "Un 4x4 n'a pas de centres fixes, c'est donc un coin qui te dit comment le tenir. Mélange ton cube, et tourne-le jusqu'à ce que le coin blanc, bleu et rouge soit en bas, derrière à gauche, avec le blanc vers le bas. Le jaune va alors en haut et le vert devant.",
          "Suis les centres à partir de {A}, et compte les lettres. Puis ferme les yeux, et résous lettre par lettre. Pour une couche intérieure, tourne deux couches, puis ramène celle de l'extérieur.",
          "À la fin, chaque côté a une seule couleur au milieu. Les arêtes et les coins sont encore mélangés. Ils ne comptent pas ici.",
          "Ça n'a pas marché ? Refais d'abord la même chose les yeux ouverts. Le plus souvent, c'est un tour qui n'est pas revenu en arrière.",
        ],
      },
    },
  },
  blindBigRepairs: {
    title: "Les réparations",
    steps: {
      why: {
        title: "Quand un nombre est impair",
        text: [
          "Tu sais maintenant résoudre les centres, les demi-arêtes et les coins, chaque sorte seule. Il ne manque que deux choses pour un 4x4 entier : ce qu'un nombre impair de lettres laisse derrière lui.",
          "Pour les centres, tu le sais déjà : un `U2` de plus. Les demi-arêtes et les coins demandent une réparation plus longue. Sur un 3x3, les deux sont impairs ensemble, une seule réparation suffit donc. Sur un 4x4, chacun peut être impair tout seul, il y a donc deux réparations.",
          "Il te faut chacune dans environ la moitié de tes cubes. Apprends-les bien, l'une après l'autre.",
        ],
      },
      halves: {
        title: "Après les demi-arêtes",
        text: [
          "Après un nombre impair de demi-arêtes, la couche intérieure droite est encore retournée. Ramène-la d'abord avec `2R2`. Il ne reste alors que {U} et {A} d'échangées, et la suite de la réparation les remet en place.",
          "Trois tours les réunissent, douze mouvements les échangent, et trois tours reviennent en arrière. Apprends les douze en quatre parties. La couche intérieure gauche fait trois quarts de tour séparés, puis celle de droite monte et redescend, et la gauche termine par un demi-tour.",
        ],
        notes: [
          "`2R2` : la couche intérieure est de nouveau bonne. Il ne reste que deux demi-arêtes échangées.",
          "`D' L' F` les amène toutes les deux dans la couche intérieure droite, en haut.",
          "Première partie : `2L' U2 2L' U2`.",
          "Deuxième partie : `F2 2L' F2`.",
          "Troisième partie : `2R U2 2R' U2`.",
          "Quatrième partie : `2L2`. Les deux demi-arêtes ont échangé leurs places.",
          "`F' L D` revient en arrière, et toutes les demi-arêtes sont bonnes.",
        ],
      },
      halvesMemory: {
        title: "De mémoire : les demi-arêtes",
        text: [
          "Fais la réparation sans lire les mouvements : `2R2`, trois tours, quatre parties, et trois tours de retour. Tu es bloqué ? L'ampoule montre le mouvement suivant.",
        ],
      },
      corners: {
        title: "Après les coins",
        text: [
          "L'échange des coins échange aussi deux arêtes du haut : celle de derrière et celle de gauche. Après un nombre impair de coins, elles restent échangées. Les deux moitiés restent ensemble, elles ont donc l'air d'arêtes entières.",
          "`B U' B'` met l'une devant et l'autre derrière. Sept mouvements les échangent, et `B U B'` revient en arrière. Les sept sont les mêmes à l'endroit et à l'envers, tu n'en apprends donc que quatre.",
        ],
        notes: [
          "`B U' B'` : les deux arêtes sont maintenant face à face, devant et derrière.",
          "`2R2 F2 U2` : l'aller.",
          "`2R2` est le milieu des sept mouvements.",
          "`U2 F2 2R2` : le retour, avec les mêmes mouvements à l'envers. Les deux arêtes ont changé de place.",
          "`B U B'` revient en arrière, et le cube est résolu.",
        ],
      },
      cornersMemory: {
        title: "De mémoire : les coins",
        text: [
          "Maintenant celle-ci, sans lire les mouvements. Trois tours, sept mouvements, et trois tours de retour.",
        ],
      },
    },
  },
  blindBigPlan: {
    title: "Le plan pour un 4x4",
    steps: {
      order: {
        title: "Dans quel ordre ?",
        text: [
          "Tu résous d'abord les centres, puis les demi-arêtes, et les coins à la fin. Dans cet ordre, rien de ce qui est fait ne se perd : à la fin de chaque sorte, tout ce qui était bon l'est encore.",
          "Tu les retiens dans l'autre sens : d'abord les coins, puis les demi-arêtes, et les centres en dernier. Les centres sont donc les plus frais dans ta tête quand tu fermes les yeux.",
          "Le plan entier : les centres, et `U2` si leur nombre est impair. Les demi-arêtes, et leur réparation si leur nombre est impair. Les coins, et leur réparation si leur nombre est impair.",
        ],
      },
      watch: {
        title: "Un cube entier avec cinq lettres",
        text: [
          "Ici, les centres demandent {E}, les demi-arêtes {J} et {T}, et les coins {M} et {O}. Regarde ce qui reste pareil après chaque lettre.",
        ],
        notes: [
          "{E} : la dernière pièce de centre va sur son côté.",
          "Une lettre, c'est impair, donc `U2` ramène le haut. Tous les centres sont bons.",
          "{J} : maintenant les demi-arêtes. La première va à sa place.",
          "{T} : la deuxième aussi. Deux lettres, c'est pair, donc pas de réparation.",
          "{M} : les coins, à la fin.",
          "{O} : le dernier coin va à sa place, et le cube est résolu.",
        ],
      },
      walks: {
        title: "Deux promenades et une histoire",
        text: [
          "Un 4x4 entier demande environ 47 lettres : 18 pour les centres, 21 pour les demi-arêtes et 8 pour les coins. Ça a l'air énorme. Mais ce ne sont que deux promenades et une courte histoire.",
          "Prends la promenade chez toi pour les demi-arêtes. Trouves-en une autre pour les centres, par exemple le chemin vers un ami ou à travers ton école. Les quatre mots des coins sont une histoire.",
          "Prends toujours les deux mêmes promenades, pour savoir où commencer. Au début, écris les lettres sur du papier et résous les yeux ouverts. Puis fais une sorte de mémoire, puis deux, puis les trois.",
        ],
      },
      practice: {
        title: "Entraînement : une lettre de chaque sorte",
        text: [
          "Tout est impair ici, tout vient donc une fois. Lis le centre en {A}, la demi-arête en {U}, en bas, et le coin en {A}, en haut, derrière à gauche.",
          "Le centre et `U2`, la demi-arête et sa réparation, le coin et sa réparation. Les boutons font les longs algorithmes pour toi.",
        ],
      },
    },
  },
  blindBigWhole: {
    title: "Ton premier 4x4 à l'aveugle",
    steps: {
      short: {
        title: "Un court : dix lettres",
        text: [
          "Ce cube demande 4 lettres pour les centres, 4 pour les demi-arêtes et 2 pour les coins. Suis d'abord les coins, puis les demi-arêtes, et enfin les centres.",
          "Couvre le cube, et écris les trois listes. Les centres viennent en premier, comme quand tu résous.",
        ],
      },
      odd: {
        title: "Avec des nombres impairs",
        text: [
          "Maintenant, 5, 5 et 3 lettres. Il faut donc quelque chose de plus après chaque sorte. Tu ne l'écris pas : il te suffit de compter.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, tout est mélangé. Prends tes deux promenades et ton histoire, et tout le temps qu'il te faut. Au début, cela peut prendre une demi-heure.",
          "Pour les centres, d'autres lettres que les nôtres peuvent être justes aussi. L'application suit ton chemin.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens deux lettres de chaque sorte, et couvre le cube. Puis résous les centres, les demi-arêtes et les coins. Quand tout le cube est résolu, les couleurs reviennent.",
          "Tous les nombres sont pairs ici, il ne faut donc aucune réparation. Le bouton fait l'échange des coins pour toi.",
        ],
      },
      real: {
        title: "Avec un vrai 4x4",
        text: [
          "Mélange ton cube, et tourne-le jusqu'à ce que le coin blanc, bleu et rouge soit en bas, derrière à gauche, avec le blanc vers le bas. Il y reste jusqu'à la fin. Le jaune va donc en haut et le vert devant.",
          "Suis les coins, les demi-arêtes et les centres, et compte les lettres de chaque sorte. Refais les deux promenades deux fois dans ta tête, et ferme les yeux.",
          "Prends ton temps avec les couches intérieures. Tourne deux couches ensemble, puis ramène celle de l'extérieur. C'est là qu'arrivent la plupart des erreurs, quand une couche de trop vient avec.",
          "Ça n'a pas marché ? Regarde ce qui reste. S'il n'y a que deux arêtes ou deux demi-arêtes fausses, il manquait une réparation. Si presque tout est mélangé, c'est un tour qui n'est pas revenu en arrière.",
        ],
      },
      next: {
        title: "Et ensuite",
        text: [
          "Tu as résolu un vrai 4x4 sans regarder ? Alors tu sais faire une chose que très peu de gens savent faire.",
          "Refais-le un autre jour, et profites-en. Les histoires viennent plus vite à chaque fois, et un jour, tu n'as plus besoin de penser aux mouvements.",
        ],
      },
    },
  },

  blindEdgeCentreMeet: {
    title: "Les centres d'arête",
    steps: {
      plan: {
        title: "Une seule nouvelle sorte de pièce",
        text: [
          "Un 5x5 a cinq sortes de pièces à résoudre. Tu en connais déjà quatre, grâce au 3x3 et au 4x4. Une seule est nouvelle, et ce niveau lui est consacré.",
          "Regarde le milieu d'un côté : neuf pièces. Celle du centre est fixe. Quatre des autres sont à côté d'un coin du côté, comme sur un 4x4 : nous les appelons centres de coin. Les quatre dernières sont à côté d'une arête : les centres d'arête.",
          "Ces deux sortes n'échangent jamais leurs places. Tu les résous donc l'une après l'autre, chacune avec ses propres lettres.",
        ],
      },
      one: {
        title: "Les lettres des arêtes",
        text: [
          "Chaque centre d'arête a la lettre de l'arête d'à côté. On commence en haut au milieu et on tourne comme une horloge. En haut, il y a {A}, {B}, {C} et {D}, et devant {I}, {J}, {K} et {L}.",
          "La pièce fixe au milieu te dit la couleur du côté. Elle ne quitte jamais sa place.",
        ],
      },
      quiz: {
        title: "Sauras-tu trouver la lettre ?",
        text: [
          "Les lettres sont cachées. Touche le centre d'arête qui a la lettre. Fais glisser le cube pour voir les autres côtés.",
        ],
      },
    },
  },
  blindEdgeCentreFollow: {
    title: "Suivre les centres d'arête",
    steps: {
      chain: {
        title: "Le départ est encore A",
        text: [
          "{A} est en haut derrière, au milieu. L'autocollant y est rouge, il va donc sur le côté gauche. Là, seul {E} n'est pas encore rouge.",
          "En {E}, il y en a un vert, et devant, seul {J} est faux. En {J}, il y en a un orange : {O}. En {O}, il y en a un bleu : {S}. En {S}, tu en trouves un jaune, et rien d'autre n'est faux. Les lettres sont {E}, {J}, {O}, {S}.",
          "Toutes les règles sont celles du 4x4. S'il y a plusieurs places fausses sur un côté, prends celle que tu veux. Si le départ est jaune, commence à n'importe quelle place fausse, d'abord en haut.",
        ],
      },
      quiz: {
        title: "Où peut-il aller ?",
        text: [
          "La couleur de l'autocollant te dit le côté. Cherche là un centre d'arête qui a une autre couleur.",
        ],
      },
      write: {
        title: "Entraînement : deux boucles",
        text: [
          "Écris les lettres. Les centres de coin sont déjà bons, ils te montrent donc ce qui manque. Ici, le départ est jaune trop tôt : recommence alors à une place fausse.",
        ],
      },
    },
  },
  blindEdgeCentreSwap: {
    title: "Le même échange : U2",
    steps: {
      layers: {
        title: "Les couches du milieu",
        text: [
          "Ici aussi, `U2` échange {A} avec {C}, donc {C} est le point d'échange. Les mouvements sont presque ceux du 4x4. Seules deux couches du milieu sont nouvelles : `M` et `E`.",
          "`M` tourne comme le côté gauche, et `E` comme le dessous. Sur un vrai 5x5, tourne trois couches ensemble, puis deux en arrière : `3r r'` donne `M'`, et `3u u'` donne `E'`.",
        ],
        notes: [
          "`M` : la couche du milieu, comme `L`.",
          "`M'` la ramène.",
          "`E` : la couche du milieu, comme `D`.",
          "`E'` la ramène.",
        ],
      },
      first: {
        title: "En passant par le milieu : E, M, G, O",
        text: [
          "Voici {E}. Le point d'échange descend derrière avec `M'`, la couche intérieure du haut apporte la pièce, et `M` remonte les deux. Pour {M}, la couche tourne dans l'autre sens : `M' 2U' M`.",
          "Tu la reconnais ? Pour les centres de coin, c'était `2R 2U 2R'`. Seule la première couche est une autre.",
        ],
        notes: [
          "`M'` : le point d'échange va derrière, dans la couche intérieure du haut.",
          "`2U` : cette couche y apporte la pièce de {E}.",
          "`M` : le point d'échange remonte, avec la pièce de {E} dedans.",
          "`U2` est l'échange.",
          "`M' 2U' M` remet tout en place.",
          "Une seule lettre, donc encore un `U2` à la fin.",
        ],
      },
      third: {
        title: "Et en descendant devant",
        text: [
          "{G} et {O} sont dans la couche intérieure du bas. Le point d'échange descend donc devant avec `M`, et `2D` apporte la pièce. Pour {O}, c'est `2D'`. Voici {G}.",
        ],
        notes: [
          "`M 2D M'` : le point d'échange descend, prend la pièce de {G}, et remonte.",
          "`U2` est l'échange.",
          "`M 2D' M'` remet tout en place.",
          "Encore un `U2` à la fin.",
        ],
      },
      sides: {
        title: "En passant par les côtés",
        text: [
          "Les deuxièmes et les quatrièmes lettres des côtés sont dans la couche du milieu, c'est donc `E` qui les apporte. Avec `2F'`, le point d'échange va à gauche : `E'` pour {J}, `E2` pour {N}, `E` pour {R}.",
          "Avec `2F`, il va à droite : `E` pour {L}, `E2` pour {H}, `E'` pour {T}. Voici {J}.",
        ],
        notes: [
          "`2F' E' 2F` : le point d'échange va à gauche, prend la pièce de {J}, et remonte.",
          "`U2` est l'échange.",
          "`2F' E 2F` remet tout en place.",
          "Encore un `U2` à la fin.",
        ],
      },
      practice: {
        title: "Entraînement : dix lettres",
        text: [
          "Regarde {A}. Sa couleur, c'est le côté. Trouve là la place fausse, fais-la monter, fais `U2`, et reviens. Une lettre, c'est impair : termine par un `U2` de plus.",
        ],
      },
    },
  },
  blindEdgeCentreRest: {
    title: "Les dix autres lettres",
    steps: {
      doors: {
        title: "Déjà sur le chemin : Q, K, F, P",
        text: [
          "Tu connais ce rythme : à côté, descendre, revenir, monter. La pièce s'écarte, le point d'échange y va, la pièce revient dedans, et les deux montent. Voici {Q}.",
          "{Q}, c'est `2U M' 2U' M`, {K}, c'est `2D M 2D' M'`, {F}, c'est `E' 2F' E 2F`, et {P}, c'est `E 2F E' 2F'`.",
        ],
        notes: [
          "`2U` : la pièce de {Q} s'écarte.",
          "`M'` : le point d'échange va derrière.",
          "`2U'` : la pièce revient, dans le point d'échange.",
          "`M` : les deux montent.",
          "`U2` est l'échange.",
          "`M' 2U M 2U'` remet tout en place.",
          "Encore un `U2` à la fin.",
        ],
      },
      on: {
        title: "Continuer au lieu de revenir : I et S",
        text: [
          "{I} est en face de {Q}, dans la même couche. La pièce continue donc au lieu de revenir : `2U M' 2U M`. Elle est maintenant là où était {Q}, et le point d'échange la fait monter.",
          "{S} est en face de {K}, c'est donc `2D M 2D M'`. Voici {I}.",
        ],
        notes: [
          "`2U M' 2U M` : à côté, descendre, continuer, monter. La pièce de {I} est au point d'échange.",
          "`U2` est l'échange.",
          "`M' 2U' M 2U'` remet tout en place.",
          "Encore un `U2` à la fin.",
        ],
      },
      doorPractice: {
        title: "Entraînement : revenir ou continuer ?",
        text: [
          "{Q}, {K}, {F} et {P} reviennent. {I} et {S} continuent. Avant de tourner, dis lequel des deux c'est.",
        ],
      },
      below: {
        title: "Le dessous : U, V, W, X",
        text: [
          "{U} est en dessous, devant, et ne demande que trois tours : `M 2D2 M'`. Les autres vont d'abord à la place de {U} : `D'` pour {V}, `D2` pour {W}, `D` pour {X}. Voici {V}.",
        ],
        notes: [
          "`D' M 2D2 M'` : la pièce de {V} va à la place de {U}, puis au point d'échange.",
          "`U2` est l'échange.",
          "`M 2D2 M' D` remet tout en place.",
          "Encore un `U2` à la fin.",
        ],
      },
      belowPractice: {
        title: "Entraînement : le dessous",
        text: [
          "Seulement {U}, {V}, {W} et {X}. Quel tour du dessous amène la place fausse devant ?",
        ],
      },
      top: {
        title: "Les deux dernières : B et D",
        text: [
          "{B} est presque comme sur un 4x4 : on entre avec `2F'`, puis `U`, trois tours, `U'`, les mêmes trois tours à l'envers, on sort avec `2F`, et `U2`. Ici, les trois tours sont `2R' E 2R`. Voici {B}, puis {J}.",
          "{D} est son reflet dans un miroir : `2F' U' 2L' E' 2L U 2L' E 2L 2F U2`. Et comme toujours, {B} et {D} s'échangent quand elles sont la deuxième lettre d'un mot.",
        ],
        notes: [
          "`2F'` : le début.",
          "`U` : le dessus tourne une fois.",
          "`2R' E 2R` : trois tours.",
          "`U'` : le dessus revient.",
          "`2R' E' 2R` : les trois tours à l'envers.",
          "`2F` annule le début.",
          "`U2`, et {B} est bonne.",
          "La lettre suivante est {J} : `2F' E' 2F`.",
          "`U2` est l'échange.",
          "`2F' E 2F` remet tout en place. Avec deux lettres, le dessus est bon à la fin.",
        ],
      },
      practice: {
        title: "Entraînement : les autres lettres",
        text: [
          "Une, deux ou trois lettres. Suis-les d'abord. La deuxième est {B} ou {D} ? Alors échange. Le nombre est impair ? Alors termine par `U2`.",
        ],
      },
    },
  },
  blindEdgeCentreSolve: {
    title: "Tous les centres d'arête",
    steps: {
      short: {
        title: "Un court : six lettres",
        text: [
          "Suis les lettres à partir de {A}, fais-en des mots, et couvre le cube. Puis écris-les de mémoire. Si tu avais le choix, l'appli accepte toutes les bonnes façons.",
        ],
      },
      full: {
        title: "Les 24 centres d'arête",
        text: [
          "Maintenant, tous sont mélangés. Compte environ 18 lettres, autant que pour les centres d'un 4x4. Emporte ta promenade.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Retiens tes lettres, couvre le cube, et fais toi-même les mouvements de chaque lettre. Touche une touche deux fois pour un demi-tour. Quand tout est bon, les couleurs reviennent.",
        ],
      },
    },
  },
  blindHugeCentres: {
    title: "Les centres de coin",
    steps: {
      same: {
        title: "Exactement comme sur un 4x4",
        text: [
          "À partir d'ici, il n'y a plus rien à apprendre par cœur. Tu regardes seulement ce que tes mouvements font sur un 5x5.",
          "Les centres de coin ont les lettres et les mouvements des centres d'un 4x4. Les centres d'arête entre eux reviennent toujours, tu peux donc les oublier.",
        ],
      },
      watch: {
        title: "Deux lettres d'un 4x4",
        text: [
          "Voici {E} et {O}, avec les mêmes mouvements que sur un 4x4. Regarde aussi les centres d'arête : après chaque lettre, ils sont là où ils étaient.",
        ],
        notes: [
          "`2R 2U 2R'` amène la pièce de {E} au point d'échange.",
          "`U2` est l'échange.",
          "`2R 2U' 2R'` remet tout en place.",
          "`2R' 2D' 2R` amène la pièce de {O}.",
          "Encore `U2`.",
          "`2R' 2D 2R` revient, et tout est bon.",
        ],
      },
      practice: {
        title: "Entraînement : deux lettres",
        text: [
          "Trouve les deux lettres, et résous-les. Ne regarde que les centres de coin : le départ est {A}, en haut derrière à gauche.",
        ],
      },
    },
  },
  blindHugeHalves: {
    title: "Les demi-arêtes d'un 5x5",
    steps: {
      same: {
        title: "Les parties extérieures d'une arête",
        text: [
          "Une arête d'un 5x5 a trois parties. Les deux parties extérieures sont comme les demi-arêtes d'un 4x4, nous continuons donc à les appeler ainsi. Celle du milieu, c'est pour la leçon suivante.",
          "Les lettres sont les mêmes aussi : en tournant autour d'un côté comme une horloge, la lettre est sur la dernière partie de l'arête. L'échange est `2R2`, et il laisse les parties du milieu tranquilles.",
        ],
      },
      watch: {
        title: "Deux lettres d'un 4x4",
        text: [
          "Voici {J} et {R}. Après la première lettre, la couche intérieure droite est retournée. Après la deuxième, elle est de nouveau bonne.",
        ],
        notes: [
          "`U R U'` amène la place de {J} au point d'échange.",
          "`2R2` est l'échange.",
          "`U R' U'` remet tout en place.",
          "`U' L U` amène la place de {R}.",
          "`2R2` ramène la couche intérieure.",
          "`U' L' U` revient, et tout est bon.",
        ],
      },
      practice: {
        title: "Entraînement : deux lettres",
        text: [
          "Trouve les deux lettres, et résous-les. Le départ est {U}, en dessous, devant, sur la partie droite de l'arête.",
        ],
      },
    },
  },
  blindHugeMiddle: {
    title: "Les arêtes du milieu",
    steps: {
      same: {
        title: "M2, comme sur un 3x3",
        text: [
          "Les parties du milieu des arêtes se comportent comme les arêtes d'un 3x3. Elles ont les mêmes lettres, deux sur chaque pièce, et tu les résous avec `M2`. Le départ est de nouveau {U}, et le point d'échange est {A}.",
          "Mais une chose est différente. Tant que la couche du milieu est retournée, quelques centres d'arête sont du mauvais côté. Aucun côté ne doit donc tourner à ce moment-là, sauf s'il revient aussitôt.",
          "C'est pourquoi {B}, {D}, {H} et {N} ont d'autres mouvements ici. Tu les connais : ce sont ceux des demi-arêtes. {B}, c'est donc `R U R' U'`.",
        ],
      },
      watch: {
        title: "Deux arêtes du milieu",
        text: [
          "Voici {B}, avec les mouvements des demi-arêtes, et {L}, avec les mouvements que tu connais de M2.",
        ],
        notes: [
          "`R U R' U'` amène la place de {B} au point d'échange.",
          "`M2` est l'échange. Une seule couche tourne.",
          "`U R U' R'` remet tout en place.",
          "`U' L' U` amène la place de {L}.",
          "`M2` ramène la couche du milieu.",
          "`U' L U` revient, et tout est bon.",
        ],
      },
      practice: {
        title: "Entraînement : deux arêtes du milieu",
        text: [
          "Trouve les deux lettres, et résous-les. Ne regarde que le milieu des arêtes. Dans beaucoup de mots ici, une lettre a les mouvements des demi-arêtes.",
        ],
      },
    },
  },
  blindHugePlan: {
    title: "Le plan pour un 5x5",
    steps: {
      order: {
        title: "Cinq sortes, l'une après l'autre",
        text: [
          "L'ordre est : centres de coin, centres d'arête, demi-arêtes, arêtes du milieu, coins. C'est donc le plan du 4x4, avec une nouvelle sorte de centres et les arêtes du milieu.",
          "Dans cet ordre, rien de ce qui est fait ne se perd. Et tu les retiens dans l'autre sens, des coins jusqu'aux centres de coin.",
        ],
      },
      odd: {
        title: "Quand un nombre est impair",
        text: [
          "Tu connais déjà toutes les réparations. Les deux sortes de centres : un `U2` de plus. Les demi-arêtes : leur longue réparation, avec `2R2` au début.",
          "Les arêtes du milieu et les coins sont toujours impairs ensemble, comme sur un 3x3. Après les arêtes du milieu vient la réparation de M2 : `D' L2 D M2 D' L2 D`. Après les coins vient celle du 4x4 : `B U' B'`, puis `2R2 F2 U2 2R2 U2 F2 2R2`, et `B U B'` à la fin.",
          "Compte donc chaque sorte. Si les coins sont pairs, les arêtes du milieu le sont aussi, et tu n'as besoin d'aucune de ces deux-là.",
        ],
      },
      watch: {
        title: "Un cube entier avec six lettres",
        text: [
          "Les centres de coin demandent {E}, les centres d'arête {G}, les demi-arêtes {J} et {T}, les arêtes du milieu {B}, et les coins {M}. Regarde comment une sorte après l'autre devient bonne.",
        ],
        notes: [
          "{E} : le dernier centre de coin va sur son côté.",
          "Une lettre, c'est impair, donc `U2`.",
          "{G} : le dernier centre d'arête va sur son côté.",
          "Encore impair, donc `U2`. Tous les centres sont bons.",
          "{J} : la première demi-arête.",
          "{T} : la deuxième. Deux lettres, c'est pair, il n'y a donc pas de réparation.",
          "{B} : la seule arête du milieu.",
          "Une lettre, c'est impair, donc la réparation de M2. Deux arêtes du milieu, en haut, sont encore échangées. Les coins les remettront en place.",
          "{M} : le seul coin. Les arêtes du milieu en haut sont bonnes maintenant, mais les demi-arêtes à côté d'elles sont échangées.",
          "La dernière réparation, et le cube est résolu.",
        ],
      },
      walks: {
        title: "Trois promenades et deux histoires",
        text: [
          "Un 5x5 entier demande environ 76 lettres : 18 pour les centres de coin, 18 pour les centres d'arête, 21 pour les demi-arêtes, 11 pour les arêtes du milieu et 8 pour les coins.",
          "Tu as deux promenades grâce au 4x4. Il t'en faut maintenant une troisième, pour les centres d'arête. Les arêtes du milieu et les coins sont deux histoires, comme sur un 3x3.",
          "N'essaie pas tout d'un coup. Résous d'abord les yeux ouverts, avec les lettres sur papier. Puis fais une sorte de mémoire, et chaque semaine une de plus.",
        ],
      },
      practice: {
        title: "Entraînement : une lettre de chaque sorte",
        text: [
          "Tout est impair ici, chaque réparation vient donc une fois. Prends ton temps, et ne regarde qu'une sorte de pièce après l'autre.",
          "Les boutons font les longs algorithmes pour toi.",
        ],
      },
    },
  },
  blindHugeWhole: {
    title: "Ton premier 5x5 à l'aveugle",
    steps: {
      short: {
        title: "Un court : 18 lettres",
        text: [
          "Suis les coins, les arêtes du milieu, les demi-arêtes, les centres d'arête et les centres de coin. Puis couvre le cube, et écris les cinq listes dans l'autre sens, comme quand tu résous.",
        ],
      },
      odd: {
        title: "Avec des nombres impairs",
        text: [
          "Maintenant, tous les nombres sont impairs, il faut donc autre chose après chaque sorte. Tu ne l'écris pas : il suffit de compter.",
        ],
      },
      full: {
        title: "N'importe quel cube",
        text: [
          "Maintenant, tout est mélangé. Trois promenades, deux histoires, et tout le temps qu'il te faut. Beaucoup de gens ont besoin de plus d'une demi-heure pour leur premier.",
          "Tu peux aussi le faire par morceaux : couvre le cube, écris une liste, regarde encore, et continue un autre jour avec une de plus.",
        ],
      },
      turns: {
        title: "Tourne-le toi-même, sans le voir",
        text: [
          "Deux lettres de chaque sorte, donc dix en tout. Retiens-les, couvre le cube, et résous une sorte après l'autre. Quand tout le cube est résolu, les couleurs reviennent.",
          "Tous les nombres sont pairs ici, aucune réparation n'est donc nécessaire. Le bouton fait l'échange des coins pour toi.",
        ],
      },
      real: {
        title: "Avec un vrai 5x5",
        text: [
          "Tiens ton cube avec le centre jaune en haut et le vert devant. Contrairement à un 4x4, un 5x5 a des centres fixes, tu sais donc toujours comment le tenir.",
          "La couche du milieu est la partie la plus difficile pour les mains. Tourne trois couches, puis deux en arrière, et vérifie que toutes les couches sont droites avant le tour suivant.",
          "Ça n'a pas marché ? Regarde ce qui reste. Quelques pièces d'une sorte : une lettre était fausse. Deux arêtes : il manquait une réparation. Presque tout : un tour n'est pas revenu.",
        ],
      },
      next: {
        title: "Tu es au bout",
        text: [
          "C'était la dernière leçon pour résoudre à l'aveugle. Tu sais résoudre un 2x2, un 3x3, un 4x4 et un 5x5 sans regarder. Très peu de gens sur terre en sont capables.",
          "Apprends-le à quelqu'un. Rien ne te le fera mieux comprendre.",
        ],
      },
    },
  },
};
