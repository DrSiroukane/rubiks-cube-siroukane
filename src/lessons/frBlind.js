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
    goToCorners: "Maintenant les coins",
    solvedOdd: (count) =>
      `Tu as réussi ! Lettres des arêtes : ${count}. Nombre impair : il faut la réparation.`,
    solvedEven: (count) =>
      `Tu as réussi ! Lettres des arêtes : ${count}. Nombre pair : rien à réparer.`,
    swapEdges: "Échange arêtes",
    repair: "Réparation",
    swapCorners: "Échange coins",
  },
};

export const blindExplanations = {
  oddLetters: ({ count }) =>
    `Lettres des arêtes : ${count}. C'est un nombre impair, donc la réparation vient maintenant, avant les coins.`,
  holdForLetters: () =>
    "Retourne d'abord tout le cube, avec le jaune en haut et le vert devant. Les lettres ne vont que si tu le tiens comme ça.",
  middleLetter: ({ letter, moved }) =>
    moved
      ? `{${letter}} est la deuxième lettre d'un mot, donc la couche du milieu est retournée. Fais les mouvements de {${moved}}.`
      : `{${letter}} est dans la couche du milieu, elle a donc ses propres mouvements.`,
  turnedMiddle: () =>
    "Les arêtes avaient un nombre impair de lettres, donc la couche du milieu est encore retournée. La réparation vient maintenant, avant les coins.",
  lostTurn: () =>
    "Un de tes tours n'est pas revenu en arrière, il faut donc un échange de plus. Ces mouvements remettent les dernières arêtes.",
  blindLetter: ({ kind, letter, moves, move, isFirst }) =>
    [
      isFirst
        ? `${kind === "corners" ? "Le coin de départ est chez lui" : "L'arête de départ est chez elle"}, donc cette lettre commence une nouvelle boucle.`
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
          "Tu es curieux ? Le niveau suivant, « les arêtes plus vite », enseigne M2, où les arêtes demandent moins de mouvements. Ensuite vient 3-style, qui résout deux pièces à la fois. Tu n'en as pas besoin, mais beaucoup de cubeurs les adorent.",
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
          "Tu es encore curieux ? L'étape suivante s'appelle 3-style : un seul algorithme court résout deux pièces à la fois. C'est le mot à chercher.",
        ],
      },
    },
  },
};
