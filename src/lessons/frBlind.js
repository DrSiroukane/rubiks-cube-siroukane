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

  first:
    "Regarde l'autocollant à la place {A}. Où doit-il aller ? Écris cette lettre.",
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
};

export const blindExplanations = {
  blindLetter: ({ letter, moves, move, isFirst }) =>
    [
      isFirst
        ? "Le coin de départ est chez lui, donc cette lettre commence une nouvelle boucle."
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
    },
  },
};
