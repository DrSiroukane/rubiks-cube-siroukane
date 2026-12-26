// Everything for a coach. Said to the coach, but the tasks are for the class.
export const coach = {
  iTeach: "J'enseigne aux autres",
  start: {
    title: "Tu enseignes aux autres ?",
    text: "Alors il y a une autre première page pour toi, avec des séances toutes prêtes pour une classe ou un club, et des leçons aussi grandes que des diapositives. Ta propre progression reste comme elle est.",
    button: "Ouvrir les pages pour les coachs",
  },
  stop: {
    title: "Ce sont les pages pour les coachs",
    text: "Tes propres leçons et ta progression sont toujours là.",
    button: "Revenir à l'apprentissage",
  },
  intro:
    "Montre un peu, laisse tout le monde essayer, puis regarde les cubes. Chaque séance a tout cela, prêt pour toi.",
  before: {
    title: "Avant la première séance",
    tips: [
      "Le mieux est un cube par personne. On peut aussi en partager un à deux : l'un tourne, et l'autre dit le mouvement suivant.",
      "Regarde les couleurs des cubes. Le jaune doit être en face du blanc, le vert en face du bleu, et le rouge en face de l'orange.",
      "Un cube que quelqu'un a démonté est peut-être impossible à résoudre. Entre ses couleurs dans Résoudre, et l'application te le dit.",
      "Imprime l'aide-mémoire pour tout le monde. Il est bien aussi pour pratiquer à la maison.",
      "Les durées ne sont qu'un point de départ. Reste sur une partie jusqu'à ce que la plupart y arrivent.",
    ],
  },
  minutes: (count) => `Environ ${count} minutes`,
  wasHere: "Tu étais ici la dernière fois",
  atTheEnd: "À la fin",
  part: (number, total) => `Partie ${number} sur ${total}`,
  show: "Montre",
  showButton: "Montrer au groupe",
  needsBigScreen:
    "Pour le montrer à tout le monde, ouvre cette page sur un ordinateur ou une tablette. Sur ton téléphone, tu peux garder ce plan en main.",
  tryIt: "Tout le monde essaie",
  check: "Regarde chaque cube",
  checkPyramid: "Regarde chaque pyramide",
  help: "Si quelqu'un est bloqué",
  nextSession: "Séance suivante",
  more: {
    title: "Encore plus pour ton groupe",
    text: "Montre n'importe quelle autre leçon, aussi sur les plus grands cubes et sur la résolution à l'aveugle.",
    timer: "Chronomètre pour un concours",
  },
  yourTurn: "À vous !",
  helpOthers:
    "Terminé ? Aide quelqu'un d'autre, avec des mots et pas avec tes mains.",
  clock: {
    label: "Temps restant",
    start: "Lancer le compte à rebours",
    pause: "Mettre en pause",
    more: "Une minute de plus",
    less: "Une minute de moins",
    over: "C'est fini. On ne touche plus à rien !",
  },
  sessions: {
    meet: {
      title: "Découvrir le cube",
      goal: "Tout le monde connaît les pièces et sait lire un mouvement.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ton cube avec le centre jaune en haut et le centre vert devant. Trouve l'arête blanche et rouge. Trouve ensuite le coin blanc, rouge et vert.",
          checks: [
            "Ils cherchent une pièce par ses couleurs, et distinguent une arête d'un coin.",
            "Demande : un centre peut-il aller ailleurs ? Non, il tourne seulement sur place.",
          ],
          help: "Pose ton doigt sur un autocollant, et demande quelles autres couleurs a cette pièce. Tournez ensuite le cube ensemble pour les voir.",
        },
        {
          title: "Les mouvements",
          task: "Regarde bien ton cube. Fais ensuite `R U R' U'` six fois, lentement, en disant chaque lettre. Est-il comme avant ?",
          checks: [
            "Le cube reste dans la même position dans leurs mains, et une seule face tourne.",
            "Avec `R`, le côté droit monte, et avec `R'`, il redescend.",
          ],
          help: "Dis-le avec des mots : la droite monte, le haut va à gauche, la droite descend, le haut va à droite. Faites-le ensemble, un mouvement à la fois.",
        },
      ],
    },
    cross: {
      title: "La croix blanche",
      goal: "Tout le monde a une croix blanche qui correspond aux centres.",
      rounds: [
        {
          title: "Les arêtes blanches autour du jaune",
          task: "Tiens le centre jaune en haut. Place les quatre arêtes blanches autour de lui.",
          checks: [
            "Le centre entre les quatre arêtes blanches est jaune, et pas blanc.",
            "Les autocollants blancs des quatre arêtes sont tournés vers le haut.",
          ],
          help: "Souvent, une nouvelle arête en chasse une qui était déjà en haut. Tourne d'abord le haut, pour avoir une place libre.",
        },
        {
          title: "Descendre vers le centre blanc",
          task: "Prends une arête blanche. Tourne le haut jusqu'à ce que sa couleur de côté corresponde au centre en dessous. Tourne ensuite cette face deux fois. Fais pareil avec les trois autres.",
          checks: [
            "Il y a une croix blanche en bas.",
            "La couleur de côté de chaque arête correspond à son centre.",
          ],
          help: "La croix est blanche, mais un côté ne correspond pas ? Remonte cette arête en haut avec un demi-tour, et trouve d'abord son centre.",
        },
      ],
    },
    corners: {
      title: "Les coins blancs",
      goal: "Tout le monde sait finir l’étage blanc.",
      rounds: [
        {
          title: "Le premier coin",
          task: "Trouve un coin blanc en haut, et tourne le haut jusqu'à ce qu'il soit au-dessus de sa place finale. Tiens-le devant à droite. Répète `R U R' U'` jusqu'à ce qu'il soit bien placé.",
          checks: [
            "Le blanc est en bas, et les deux couleurs de côté correspondent.",
            "Ils finissent toujours les quatre mouvements avant de regarder.",
          ],
          help: "Comptez les quatre mouvements ensemble à voix haute. Si on s'arrête au milieu, on perd la croix.",
        },
        {
          title: "Tout l’étage",
          task: "Finis l’étage blanc. Un coin est bloqué en bas ? Remonte-le d'abord en haut.",
          checks: [
            "Les quatre coins sont bien placés, aussi sur les côtés.",
            "Ils tournent tout le cube vers la place vide suivante, et gardent le blanc en bas.",
          ],
          help: "Demande-leur de te montrer un coin. La plupart des erreurs sont au début : le coin n'est pas encore au-dessus de sa propre place.",
        },
      ],
    },
    middle: {
      title: "L’étage du milieu",
      goal: "Tout le monde sait placer une arête au milieu, des deux côtés.",
      rounds: [
        {
          title: "À gauche ou à droite",
          task: "Trouve en haut une arête sans jaune. Fais correspondre sa couleur de côté avec le centre en dessous. Va-t-elle à droite ou à gauche ? Dis-le d'abord, puis fais les mouvements.",
          checks: [
            "Ils font correspondre la couleur de côté avant de commencer.",
            "La couleur du dessus leur dit le côté, et ils savent dire pourquoi.",
          ],
          help: "Faites les premiers mouvements ensemble, et regardez où va l'arête : elle s'éloigne d'abord de sa place. Cela surprend tout le monde.",
        },
        {
          title: "Les quatre arêtes",
          task: "Finis l’étage du milieu. Pas d'arête sans jaune en haut ? Alors il y en a une de bloquée : sors-la d'abord.",
          checks: [
            "Les deux premiers étages sont finis sur tous les côtés.",
            "Ils savent encore quoi faire quand une arête est bloquée.",
          ],
          help: "L’étage blanc est cassé après un mauvais mouvement ? Réparez-le d'abord avec les mouvements de la dernière séance. C'est un bon exercice.",
        },
      ],
    },
    yellow: {
      title: "La croix jaune",
      goal: "Tout le monde a une croix jaune qui correspond aux centres.",
      rounds: [
        {
          title: "Une ligne, un L ou seulement le centre",
          task: "Que montrent les arêtes jaunes en haut : une ligne, un L ou seulement le centre ? Tiens-le dans le bon sens, et fais `F R U R' U' F'`. Regarde ensuite à nouveau.",
          checks: [
            "Ils tiennent une ligne de gauche à droite, et un L derrière et à gauche.",
            "Les deux premiers étages sont toujours finis.",
          ],
          help: "Seules les arêtes comptent ici. Couvrez les coins avec les doigts, et demande à nouveau ce qu'ils voient.",
        },
        {
          title: "Faire correspondre les arêtes",
          task: "Tourne le haut jusqu'à ce que deux arêtes correspondent à leurs centres. Tiens ces deux-là derrière et à droite, et fais `R U R' U R U2 R'`. Tourne ensuite le haut jusqu'à ce que les quatre correspondent.",
          checks: [
            "Les quatre arêtes jaunes correspondent aux centres sur leurs côtés.",
            "Ils savent quoi faire si les deux arêtes sont l'une en face de l'autre.",
          ],
          help: "Pose un doigt sur chacune des deux arêtes qui correspondent, et tourne tout le cube jusqu'à ce que les doigts soient derrière et à droite.",
        },
      ],
    },
    last: {
      title: "Les derniers coins",
      goal: "Tout le monde a résolu un cube avec ton aide.",
      rounds: [
        {
          title: "Chaque coin à sa place",
          task: "Trouve un coin qui est déjà à sa place finale, même s'il est mal orienté. Tiens-le devant à droite, et fais `U R U' L' U R' U' L`. Ce n'est pas encore bon ? Recommence.",
          checks: [
            "Chaque coin a les trois couleurs des centres qui l'entourent.",
            "Ils ne s'inquiètent pas encore des coins mal orientés.",
          ],
          help: "Lisez à voix haute les trois couleurs d'un coin, puis les trois centres autour de lui. Ce sont les mêmes ? Alors il est à sa place.",
        },
        {
          title: "Les orienter, et c'est résolu",
          task: "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Tourne ensuite seulement le haut, et prends le coin suivant.",
          checks: [
            "Entre deux coins, ils tournent seulement le haut, et jamais tout le cube.",
            "Ils finissent toujours les quatre mouvements, même si le jaune est déjà en haut.",
          ],
          help: "Dis-le avant qu'ils commencent : le cube aura l'air cassé, et c'est normal. Reste à côté d'eux jusqu'au dernier coin.",
        },
      ],
    },
    whole: {
      title: "Un cube entier, sans aide",
      goal: "Tout le monde a résolu un cube entier, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ton cube, et résous-le. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le cube des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    miniLayer: {
      title: "L’étage blanc",
      goal: "Tout le monde sait faire le premier étage d'un 2x2.",
      rounds: [
        {
          title: "Quatre coins",
          task: "Commence par n'importe quel coin blanc, et tiens-le avec le blanc en bas. Trouve le coin qui va à côté, et amène-le là avec `R U R' U'`.",
          checks: [
            "Les couleurs sur les côtés correspondent aussi, et pas seulement le blanc.",
            "Ils finissent toujours les quatre mouvements avant de regarder.",
          ],
          help: "Il n'y a pas de centres ici. Pose un doigt sur le premier coin, et fais-leur lire ses couleurs de côté : le coin suivant doit y correspondre.",
        },
      ],
    },
    miniPlaces: {
      title: "Les coins jaunes",
      goal: "Tout le monde sait amener les coins jaunes à leur place.",
      rounds: [
        {
          title: "Chaque coin à sa place",
          task: "Tourne le haut jusqu'à ce qu'un seul coin soit à sa place finale. Tiens-le devant à droite, et fais `U R U' L' U R' U' L`.",
          checks: [
            "Chaque coin jaune a les mêmes couleurs de côté que le coin blanc en dessous.",
            "Ils ne s'inquiètent pas encore des coins mal orientés.",
          ],
          help: "Jamais un seul ? Alors fais les mouvements une fois depuis n'importe quel côté, et regarde à nouveau.",
        },
      ],
    },
    miniTwist: {
      title: "La dernière étape",
      goal: "Tout le monde a résolu un 2x2 entier.",
      rounds: [
        {
          title: "Le jaune en haut",
          task: "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Tourne ensuite seulement le haut, et prends le coin suivant.",
          checks: [
            "Entre deux coins, ils tournent seulement le haut, et jamais tout le cube.",
            "Ils finissent toujours les quatre mouvements, même si le jaune est déjà en haut.",
          ],
          help: "Dis-le avant qu'ils commencent : l’étage blanc aura l’air cassé, et c’est normal. Il se répare tout seul à la fin.",
        },
        {
          title: "Un 2x2 entier",
          task: "Mélange bien ton 2x2, et résous-le depuis le début.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le cube des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    pyraMeet: {
      title: "Découvrir la pyramide",
      goal: "Tout le monde sait lire un mouvement, et toutes les pièces faciles sont bonnes.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ta pyramide avec le jaune en bas et le vert devant. Trouve une pointe, un centre et une arête. Trouve ensuite l'arête jaune et verte.",
          checks: [
            "Ils distinguent les pièces par leurs autocollants : une arête en a deux, et un centre en a trois.",
            "Demande : quelles pièces peuvent aller ailleurs ? Seulement les arêtes.",
          ],
          help: "Tourne lentement un coin, et demande ce qui bouge avec lui : sa pointe, son centre et les trois arêtes autour. Sur certaines pyramides, le rouge et le bleu sont inversés. Ce n'est pas grave.",
        },
        {
          title: "Pointes et centres",
          task: "Mélange ta pyramide. Tourne chaque pointe jusqu'à ce qu'elle corresponde au centre juste en dessous. Tourne ensuite les coins de gauche, de droite et de derrière jusqu'à ce que leur jaune soit en bas.",
          checks: [
            "Chaque pointe a les mêmes couleurs que son centre, sur tous ses côtés.",
            "Les trois centres du bas montrent leur jaune en bas. Les arêtes ne comptent pas encore.",
          ],
          help: "Un coin n'a que trois positions. Il est encore faux après un tour ? Tourne-le encore une fois dans le même sens, et il est bon.",
        },
      ],
    },
    pyraBottom: {
      title: "Le côté jaune",
      goal: "Tout le monde sait finir le côté jaune.",
      rounds: [
        {
          title: "La première arête",
          task: "Tiens un emplacement vide en bas devant. Trouve son arête en haut, et tourne le haut jusqu'à ce qu'elle montre devant la couleur de la face avant. À gauche : `R U' R'`. À droite : `L' U L`.",
          checks: [
            "Ils choisissent l'arête par ses deux couleurs, et pas seulement par le jaune.",
            "La couleur de la face avant est face à eux avant qu'ils commencent, et pas le jaune.",
          ],
          help: "Dis-le avec des mots : ouvre l'emplacement, amène l'arête, et referme. Faites les trois mouvements ensemble, un à la fois.",
        },
        {
          title: "Tout le côté",
          task: "Finis le côté jaune. Une arête est déjà en bas, mais fausse ? Tiens-la devant et fais `R U' R'` : elle remonte.",
          checks: [
            "Les couleurs autour du côté jaune correspondent aussi.",
            "Ils tournent toute la pyramide vers l'emplacement vide suivant, et gardent le jaune en bas.",
          ],
          help: "Le côté jaune est cassé après un mauvais tour ? Remettez d'abord les trois coins du bas, avec le jaune en bas. Cherchez ensuite de nouveau les emplacements vides.",
        },
      ],
    },
    pyraLast: {
      title: "Les trois dernières arêtes",
      goal: "Tout le monde a résolu une pyramide avec ton aide.",
      rounds: [
        {
          title: "En rond jusqu'à leur place",
          task: "Tourne le haut jusqu'à ce que son centre corresponde aux côtés en dessous. Aucune arête du haut n'est à sa place finale ? Alors fais `R U R' U R U R'`, et regarde de nouveau. Parfois, il faut faire les mouvements deux fois.",
          checks: [
            "Ils règlent d'abord le centre du haut, avant de regarder les arêtes.",
            "Ils savent qu'une arête retournée peut déjà être à sa place finale.",
          ],
          help: "Fais-leur lire à voix haute les deux couleurs d'une arête. Est-elle entre ces deux côtés ? Alors les trois arêtes sont bien placées, et ils peuvent s'arrêter.",
        },
        {
          title: "En retourner deux, et c'est résolu",
          task: "Deux arêtes sont retournées ? Tiens-les à gauche et à droite de la face avant. Puis fais `R' L R L' U L' U' L`.",
          checks: [
            "L'arête finie est derrière avant qu'ils commencent.",
            "Ils font les huit mouvements sans tourner la pyramide dans leurs mains.",
          ],
          help: "Dites les mouvements à voix haute, en deux groupes de quatre. Ça n'a pas marché ? Refaites d'abord le côté jaune. Ça va plus vite à chaque fois.",
        },
      ],
    },
    pyraWhole: {
      title: "Une pyramide entière, sans aide",
      goal: "Tout le monde a résolu une pyramide entière, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ta pyramide, et résous-la. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas la pyramide des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
  },
};
