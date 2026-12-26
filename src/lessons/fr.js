// All the French words. They have the same structure as en.js, where the comments
// are. Moves go between backticks. frenchSigns.js takes care of the apostrophes
// and of the spaces before ":", "?" and "!".
import { bigLessons, makeBigExplanations } from "./frBig.js";
import {
  blindExplanations,
  blindLessons,
  blindUi,
  makeBlindQuestions,
} from "./frBlind.js";
export { coach } from "./frCoach.js";
export { sheet } from "./frSheet.js";
import { hugeLessons, makeHugeExplanations } from "./frHuge.js";
import { hugeYauLessons, makeHugeYauExplanations } from "./frHugeYau.js";
import { makeMiniExplanations, miniLessons } from "./frMini.js";
import { makeQuestions, quiz } from "./frQuestions.js";
import { cornerCases, cornerExplanations, cornerLessons } from "./frCorners.js";
import { topCases, topExplanations, topLessons } from "./frWholeTop.js";
import { winterCases, winterExplanations, winterLessons } from "./frWinter.js";
import {
  ownPyramid,
  pyramidExplanations,
  pyramidLessons,
  pyramidQuestions,
} from "./frPyramid.js";
import { makeYauExplanations, yauLessons } from "./frYau.js";

const plural = (count, one, many) => `${count} ${count > 1 ? many : one}`;

// The same words for every exercise from memory.
const MEMORY_HELP =
  "Les cases en dessous se remplissent à chaque mouvement juste. Bloqué ? L'ampoule montre le suivant.";

export const ui = {
  // Beside the cube, on a computer.
  contents: "Leçons et étapes",
  keysHelp: {
    title: "Avec le clavier",
    turn: "tourner un côté",
    turnCorner: "tourner un coin",
    otherWay: "dans l’autre sens",
    oneMove: "un mouvement en arrière ou en avant",
    space: "Espace",
    play: "lire ou mettre en pause",
  },
  // A lesson for a whole room.
  coach: {
    tip: "Avance avec → ou une télécommande de présentation, recule avec ←. La barre d'espace joue tous les mouvements, F5 remplit l'écran.",
  },
  lesson: "Leçon",
  levels: [
    "Niveau 0 : connaître le cube",
    "Niveau 1 : ta première résolution",
    "Niveau 2 : résoudre plus vite",
    "Niveau 3 : finir d'un seul coup",
    "Niveau 4 : tout le jaune d'un seul coup",
    "2x2 : ta première résolution",
    "2x2 : résoudre plus vite",
    "4x4 : ta première résolution",
    "5x5 : ta première résolution",
    "4x4 : résoudre plus vite",
    "Bonus : les coins d'un seul coup",
    "5x5 : résoudre plus vite",
    "Bonus : la dernière paire en fait plus",
    "À l'aveugle : les lettres",
    "À l'aveugle : un 2x2",
    "À l'aveugle : les arêtes",
    "À l'aveugle : les surprises",
    "À l'aveugle : un 3x3 entier",
    "À l'aveugle : les arêtes plus vite",
    "À l'aveugle : deux coins à la fois",
    "À l'aveugle : deux arêtes à la fois",
    "À l'aveugle : les demi-arêtes d'un 4x4",
    "À l'aveugle : les centres d'un 4x4",
    "À l'aveugle : le 4x4 entier",
    "À l'aveugle : les centres d'arête d'un 5x5",
    "À l'aveugle : le 5x5 entier",
    "Pyraminx : ta première résolution",
  ],
  language: "Langue",
  step: (number, total) => `Étape ${number} sur ${total}`,
  steps: "Étapes",
  goToStep: (number, title) => `Aller à l'étape ${number} : ${title}`,
  done: "Fait",
  clearProgress: "Effacer ma progression",
  confirmClear:
    "Supprimer toutes les coches, les résultats de l'entraîneur et tes temps ? C'est définitif.",
  back: "Retour",
  next: "Suivant",
  // A label on the cube.
  front: "Devant",
  yourTurn: "À toi",
  solveForTick: "Résous-le pour avoir la ✓",
  watchForTick: "Regarde tout pour avoir la ✓",
  watched: "Tout est vu",
  topFromAbove: "Le haut, vu d'en haut",
  turnMode: (name) => `Ce que tourne un doigt ou la souris : ${name}`,
  turnModes: {
    faces: "Seulement les faces, le milieu est bloqué",
    layers: "Toutes les couches, le milieu aussi",
    wide: "Deux couches ensemble : R fait r, qui s'écrit aussi Rw",
  },
  bigTurnModes: {
    layers:
      "Toutes les couches. Celle qui est à côté d'une face entraîne cette face",
    wide: "Deux couches ensemble : R fait r, qui s'écrit aussi Rw",
  },
  lockedHints: {
    faces: "Le milieu est bloqué. Touche le cadenas pour l'ouvrir.",
    wide: "Commence sur une couche extérieure pour en tourner deux.",
  },
  otherSide: "Regarder de l'autre côté",
  // The light bulb while the app makes the moves.
  focus: {
    title: "Quand l'application tourne le cube, montrer",
    lights: {
      all: "Pièces et flèches",
      pieces: "Pièces seulement",
      arrows: "Flèches seulement",
      off: "Rien",
    },
  },
  hint: {
    label: "Indice : quelles pièces ?",
    moveLabel: "Indice : quel mouvement ?",
    offLabel: "Désactiver l'indice",
    on: "Voici les prochaines pièces. Glisse sur un endroit vide pour en faire le tour, ou touche encore pour voir le mouvement.",
    move: (notation) => `Le prochain mouvement : ${notation}`,
    back: (notation) =>
      `Ce n'était pas le bon chemin. Reviens avec ${notation}`,
    off: "L'indice est désactivé.",
  },
  // Opens "My own cube".
  lostWithRealCube: "Perdu avec ton vrai cube ?",
  lostWithRealPyramid: "Perdu avec ta vraie pyramide ?",
  withoutHint: "Bravo ! Essaie maintenant un autre cube sans la lumière.",
  // A whole cube that was solved without the light and without its moves.
  alone: {
    label: "Résolu sans aide",
    praise: "Résolu sans aucune aide !",
    task: "Essaies-en un sans aucune aide, pour le trophée",
  },
  // Making an algorithm without reading its moves.
  memory: {
    wrong: "Pas celui-là. Annule-le et essaies-en un autre.",
    again: "Encore une fois",
    withoutHint: "Bravo ! Maintenant encore une fois, sans la lumière.",
    places: (count, total) => `${count} mouvements justes sur ${total}`,
  },
  question: {
    left: (count) =>
      count === 1 ? "Dernière question" : `Encore ${count} questions`,
    next: "Question suivante",
    comesBack: "Cette question revient à la fin.",
    shown: "La réponse s'allume en vert. Touche-la.",
    allDone: "Tout est juste. Tu peux continuer !",
    again: "Recommencer",
    forTick: "Réponds à tout : ✓",
  },
  middleNotNeeded: "Ici, tu n'as pas besoin des tranches du milieu.",
  pauses: (count, time) =>
    `${plural(count, "mouvement", "mouvements")} · Plus longue pause : ${time} s`,
  makeTheseMoves: "Fais ces mouvements :",
  wellDone: "Bravo !",
  tryAnother: "Encore un",
  showMoves: "Montre-moi",
  tryMyself: "À moi d'essayer",
  stages: "Étapes",
  goToStage: (title) => `Aller à l'étape ${title}`,
  method: "Méthode",
  speed: (name) => `Vitesse : ${name}`,
  speeds: { slow: "Lent", normal: "Normal", fast: "Rapide" },
  restart: "Recommencer",
  previousMove: "Mouvement précédent",
  nextMove: "Mouvement suivant",
  play: "Lecture",
  pause: "Pause",
  moves: "Mouvements",
  times: (number, total) => `Fois ${number} sur ${total}`,
  blind: blindUi,
  algorithms: {
    rightHand: "La main droite",
    leftHand: "La main gauche",
    sandwich: "Le sandwich",
    bigSandwich: "Le grand sandwich",
    edgeRight: "L'arête à droite",
    edgeLeft: "L'arête à gauche",
    lift: "L'ascenseur",
    sune: "Sune",
    antisune: "Antisune",
    niklas: "Niklas",
    cornerSwap: "L'échange",
    longMoves: "Les longs mouvements",
  },
  goToMove: (number, notation) => `Aller au mouvement ${number} : ${notation}`,
  scramble: "Mélanger",
  solve: "Résoudre",
  status: {
    solving: "Recherche d'une solution…",
    // For the 5x5, on a phone.
    solvingLong: "La première fois, cela peut prendre jusqu'à une demi-minute.",
    start: "Mélange, ou tourne avec le doigt",
    startWithMouse: "Mélange, ou fais glisser la souris dessus pour tourner",
    undoing: (number, total, notation) =>
      `Annulation du mouvement ${number} sur ${total} : ${notation}`,
    move: (number, total, notation) =>
      `Mouvement ${number} sur ${total} : ${notation}`,
    nextMove: (number, total, notation) =>
      `Mouvement suivant, ${number} sur ${total} : ${notation}`,
    solvedIn: (total) =>
      `Résolu en ${plural(total, "mouvement", "mouvements")}`,
    solved: "Résolu !",
    yourMoves: (total) => `Tes mouvements : ${total}`,
  },
  turnTheCube: "Touches des mouvements",
  // They open and close like the keyboard of a phone.
  turnKeys: {
    show: "Afficher les touches des mouvements",
    hide: "Cacher les touches",
    wrong: (notation) =>
      `Le prochain mouvement est ${notation}. Pour faire autrement, glisse avec le doigt ou la souris.`,
  },
  turn: (notation) => `Tourner ${notation}`,
  // The corners of a pyramid, and their tips.
  pyramidLayers: {
    U: "Coin du haut",
    L: "Coin gauche",
    R: "Coin droit",
    B: "Coin de derrière",
    u: "Pointe du haut",
    l: "Pointe gauche",
    r: "Pointe droite",
    b: "Pointe de derrière",
    y: "Pyramide entière, comme U",
  },
  layers: {
    U: "Face du haut",
    D: "Face du bas",
    L: "Face de gauche",
    R: "Face de droite",
    F: "Face avant",
    B: "Face arrière",
    M: "Tranche du milieu, entre la gauche et la droite",
    E: "Tranche du milieu, entre le haut et le bas",
    S: "Tranche du milieu, entre l'avant et l'arrière",
    x: "Le cube entier, comme R",
    y: "Le cube entier, comme U",
    z: "Le cube entier, comme F",
    r: "Les deux couches de droite",
    l: "Les deux couches de gauche",
    u: "Les deux couches du haut",
    d: "Les deux couches du bas",
    f: "Les deux couches de devant",
    b: "Les deux couches de derrière",
    "2R": "La deuxième couche en partant de la droite",
    "2L": "La deuxième couche en partant de la gauche",
    "2U": "La deuxième couche en partant du haut",
    "2D": "La deuxième couche en partant du bas",
    "2F": "La deuxième couche en partant du devant",
  },
  clockwise: (layer) => `${layer}, sens des aiguilles d'une montre`,
  counterClockwise: (layer) =>
    `${layer}, sens contraire des aiguilles d'une montre`,
  enterFullscreen: "Plein écran",
  exitFullscreen: "Quitter le plein écran",
  cubeFailed: "Désolé, le cube n'a pas pu être affiché.",
  backToMainMenu: "Retour au menu principal",
  whichCube: "Quel cube",
  cubeSize: (size) => `${size}x${size}`,
  methods: {
    beginner: "Débutant",
    fast: "Rapide",
    full: "Expert",
    computer: "Machine",
  },
};

export const app = {
  name: "Cubeable",
  loading: {
    title: "Chargement…",
    failed:
      "Cette partie de l’application n’a pas pu être chargée. Vérifie ta connexion à internet, puis réessaie.",
    again: "Réessayer",
  },
  mainMenu: "Menu principal",
  // Sur un appareil qui a tous les fichiers.
  offline: {
    title: "Fonctionne sans internet",
    text: "Tout est maintenant sur cet appareil. Tu peux donc ouvrir ce site dans un bus ou dans un avion, à la même adresse que d'habitude. Ajoute-le à tes favoris pour le retrouver vite.",
    inOwnWindow:
      "Tout est maintenant sur cet appareil. L'application s'ouvre donc aussi dans un bus ou dans un avion.",
  },
  // Mettre le site sur l'écran d'accueil.
  install: {
    title: "Installer l'application",
    why: "Elle a alors sa propre icône et sa propre fenêtre, avec plus de place pour le cube. C'est gratuit et très léger.",
    button: "Installer",
    // Pour un iPhone ou un iPad, avec les mots de son menu.
    byHand:
      "Dans le navigateur, touche Partager : le carré avec une flèche qui monte. Puis choisis « Sur l'écran d'accueil ». Ouvre une fois la nouvelle icône pendant que tu as internet.",
    takeProgress:
      "La nouvelle application commence vide. Pour emporter ta progression, touche « Enregistrer ma progression » ici et « La récupérer » là-bas.",
  },
  // La sauvegarde dans le Google Drive de l'utilisateur.
  drive: {
    title: "Sauvegarde dans Google Drive",
    why: "Garde ta progression dans ton propre Google Drive. Avec un nouveau téléphone, choisis le même compte Google, et tout revient.",
    connect: "Connecter Google Drive",
    what: "L'application enregistre tes leçons, tes temps et tes records, tes révisions du jour, tes jours d'entraînement, ton propre cube et tes réglages.",
    hidden:
      "Tout va dans un dossier caché de ton Google Drive, que seule cette application peut ouvrir. L'application ne voit pas tes autres fichiers.",
    tap: "L'application te dit quand une sauvegarde est prête. Il suffit alors de toucher une fois.",
    privacy: "Que deviennent mes données ?",
    choose: "Choisir mon compte",
    goOn: "Continuer",
    notNow: "Plus tard",
    working: "Un instant…",
    account: "Compte :",
    none: "Pas encore de sauvegarde",
    last: (date) => `Dernière sauvegarde : ${date}`,
    now: "Sauvegarder maintenant",
    saved: "C'est fait ! Ta progression est à l'abri dans ton Google Drive.",
    nothing:
      "Google Drive est connecté. La première sauvegarde viendra après ton premier exercice.",
    howOften: "À quel rythme ?",
    every: {
      daily: "Jour",
      weekly: "Semaine",
      monthly: "Mois",
      never: "Jamais",
    },
    due: {
      daily: "Ta sauvegarde du jour est prête.",
      weekly: "Ta sauvegarde de la semaine est prête.",
      monthly: "Ta sauvegarde du mois est prête.",
    },
    later: "Plus tard",
    bringBack: "Récupérer une sauvegarde",
    usedBefore: "Tu as déjà utilisé l'application ? Récupère ta progression",
    sameAccount:
      "Choisis le compte Google que tu as utilisé pour ta sauvegarde.",
    found: "Ta progression est là !",
    pick: "Touche une sauvegarde pour la récupérer. Elle s'ajoute à ce qui est déjà sur cet appareil, donc rien n'est perdu.",
    thisDevice: "De cet appareil",
    otherDevice: "D'un autre appareil",
    contents: (numSteps, numSolves) =>
      `Étapes finies : ${numSteps} · Cubes chronométrés : ${numSolves}`,
    disconnect: "Déconnecter Google Drive",
    confirmDisconnect:
      "Déconnecter Google Drive ? L'application ne fera plus de sauvegardes. Celles que tu as restent dans ton Google Drive.",
    offer: {
      text: "Tu as déjà beaucoup appris ! Veux-tu mettre tout ça à l'abri, pour le jour où tu changes de téléphone ?",
      yes: "Montre-moi",
      no: "Non merci",
    },
    errors: {
      offline:
        "Google Drive ne répond pas. Regarde si tu as internet, puis réessaie.",
      blocked:
        "Le navigateur n'a pas laissé la fenêtre de Google s'ouvrir. Autorise les fenêtres pour ce site, puis réessaie.",
      closed:
        "La fenêtre de Google a été fermée trop tôt. Rien n'a changé. Tu peux réessayer.",
      refused:
        "Google n'a pas donné l'accès à l'application. Réessaie, et autorise-la à utiliser son propre dossier.",
      full: "Ton Google Drive est plein. Libère un peu de place, puis réessaie. Ta dernière sauvegarde est toujours à l'abri.",
      failed: "Ça n'a pas marché. Réessaie dans un moment. Rien n'est perdu.",
      noBackup:
        "Il n'y a pas de sauvegarde dans ce compte Google. Tu as peut-être utilisé un autre compte ? Alors réessaie et choisis celui-là.",
    },
  },
  // La progression dans un fichier.
  backup: {
    title: "Mets ta progression à l'abri",
    why: "Ta progression est seulement dans ce navigateur. Un nouveau téléphone ou un navigateur vidé ne l'a pas. Alors, enregistre-la de temps en temps dans un fichier, et garde ce fichier.",
    // Quand il y a aussi une sauvegarde dans Google Drive.
    orFile:
      "Tu peux aussi garder ta progression dans un fichier. Ça marche sans compte et sans internet.",
    save: "Enregistrer ma progression",
    saved:
      "Le fichier est dans tes téléchargements. Tu peux aussi te l'envoyer.",
    unsaved:
      "Ta progression est là tant que l'application est ouverte, mais cet appareil ne peut pas l'enregistrer pour l'instant. Sa mémoire est peut-être pleine. Pour la garder, enregistre-la dans un fichier ou libère un peu de place.",
    understood: "Compris",
    bringBack: "La récupérer",
    isBack:
      "Ta progression est de retour ! Elle s'ajoute à ce qui était déjà là, et rien n'est perdu.",
    wrongFile:
      "Ce fichier ne vient pas de cette application. Choisis celui qui commence par rubiks-cube.",
  },
  // Le nombre de jours d'entraînement, qui ne diminue jamais.
  days: {
    today: (count) => `Jour ${count} d'entraînement. Bravo !`,
    notYet: (count) =>
      `Déjà ${plural(count, "jour", "jours")} d'entraînement. Un exercice aujourd'hui, et tu en as un de plus.`,
    welcomeBack: (count) =>
      `Te revoilà ! Rien n'est perdu : tu as toujours ${plural(count, "jour", "jours")} d'entraînement.`,
    lastDays: "Les sept derniers jours",
  },
  settings: {
    title: "Réglages",
    close: "Fermer",
    colours: "Couleurs",
    themes: { system: "Automatique", light: "Clair", dark: "Sombre" },
    system: "Automatique suit ton téléphone ou ton ordinateur.",
    textSize: "Taille du texte",
    textSizes: { normal: "Normale", large: "Grande", largest: "Très grande" },
    // For people who mix up some of the colours.
    sound: "Un petit clic à chaque mouvement",
    signs: "Signes sur les autocollants",
    offOn: { off: "Non", on: "Oui" },
    wideLetters: "Un tour de deux couches s'écrit",
    others: "Autocollants qui ne comptent pas encore",
    othersLooks: {
      grey: "Gris dans les leçons",
      dim: "Toujours en couleurs sombres",
    },
    othersWhileSolving:
      "Quand tu résous un cube entier, ils sont toujours en couleurs sombres, pour qu'il ressemble à un vrai.",
  },
  backToMenu: "Retour au menu",
  tabs: {
    teach: "Enseigner",
    learn: "Apprendre",
    practise: "Pratiquer",
    solve: "Résoudre",
    me: "Moi",
  },

  // The first card, for somebody who has never been here.
  firstVisit: {
    title: "Résous ton premier cube",
    text: "À partir de zéro, une petite étape à la fois, sur un cube que tu peux tourner. Tu as un vrai cube ? Prends-le en main. Gratuit, sans publicité et sans compte.",
    mixed: "Mon cube est mélangé",
    known: "Je sais déjà le résoudre",
  },
  startHere: "Commence ici",
  // An installed app has no button of the browser for this.
  refresh: "Recharger l'application",
  newVersion: {
    text: "Une nouvelle version de l'application est prête.",
    open: "L'ouvrir",
  },
  // Below a list that only shows where the user is.
  showLess: "Montrer moins",
  showAllLessons: (count) => `Montrer les ${count} leçons`,
  showAllExercises: (count) => `Montrer les ${count} exercices`,
  showAllLevels: "Montrer chaque niveau",
  whereYouStopped: "Là où tu t'es arrêté",
  start: "Commencer",
  continue: "Continuer",
  puzzle: (size) => `Cube ${size}x${size}`,
  blindfolded: "À l'aveugle",
  blindfoldedFor: "Pour ceux qui savent déjà résoudre un cube",
  blindPuzzle: (size) => `${size}x${size} à l'aveugle`,
  pyramid: "Pyramide (Pyraminx)",
  puzzleBefore: {
    blind3:
      "Commence par le 2x2 à l'aveugle. Il t'apprend les lettres et les coins.",
    blind4: "Commence par le 3x3 à l'aveugle, jusqu'à M2. Tu le retrouves ici.",
    blind5:
      "Commence par le 4x4 à l'aveugle. Tu en retrouves presque tout ici.",
  },
  lessonsDone: (count, total) =>
    `${count} ${count > 1 ? "leçons terminées" : "leçon terminée"} sur ${total}`,
  stepsDone: (count, total) =>
    `${plural(count, "étape", "étapes")} sur ${total}`,
  exercisesDone: (count, total) =>
    `${count} ${count > 1 ? "exercices réussis" : "exercice réussi"} sur ${total}`,
  exercisesLeft: (count) =>
    `${plural(count, "exercice", "exercices")} à résoudre`,

  practiseIntro:
    "Tous les exercices des leçons, avec un nouveau cube à chaque fois.",

  screens: {
    learn3: { title: "Apprendre" },
    learn2: { title: "Apprendre" },
    learn4: { title: "Apprendre" },
    learn5: { title: "Apprendre" },
    learnblind2: { title: "Apprendre" },
    learnblind3: { title: "Apprendre" },
    learnblind4: { title: "Apprendre" },
    learnblind5: { title: "Apprendre" },
    trainer: { title: "Entraîneur d'algorithmes" },
    review: { title: "Révision du jour" },
    pairs: { title: "Paires de lettres : coins" },
    edgePairs: { title: "Paires de lettres : arêtes" },
    own: {
      title: "Mon propre cube",
      details:
        "Entre ses couleurs, et vois comment le résoudre pas à pas. Aussi pour une pyramide.",
    },
    own2: { title: "Mon propre cube" },
    own3: { title: "Mon propre cube" },
    own4: { title: "Mon propre cube" },
    own5: { title: "Mon propre cube" },
    ownpyraminx: { title: "Ma propre pyramide" },
    replay2: { title: "Résoudre ce mélange" },
    replay3: { title: "Résoudre ce mélange" },
    replay4: { title: "Résoudre ce mélange" },
    replay5: { title: "Résoudre ce mélange" },
    cube3: {
      title: "Cube 3x3",
      details:
        "Mélange-le, tourne-le, et regarde comment on le résout pas à pas",
    },
    cube2: {
      title: "Cube 2x2",
      details:
        "Que des coins : mélange-le, tourne-le, et regarde comment on le résout",
    },
    cubepyraminx: {
      title: "Pyramide (Pyraminx)",
      details:
        "Seulement 4 faces : mélange-la, tourne-la, et regarde comment on la résout",
    },
    cube4: {
      title: "Cube 4x4",
      details: "Tourne une ou deux couches, et regarde-le devenir un 3x3",
    },
    cube5: {
      title: "Cube 5x5",
      details: "Des centres plus grands et des arêtes plus longues",
    },
    example: {
      title: "Bac à sable",
      details: "Toutes les tailles, avec tous les réglages",
    },
  },

  yourProgress: "Ta progression",
  about: "À propos",
  trademark:
    "Rubik’s Cube est une marque de son propriétaire. Cette application est indépendante : il ne l’a ni créée ni approuvée.",
  credits: "Basé sur rubiks-cube, de Jonathan Taylor.",
  license: "Licence",
};

export const trainer = {
  title: "Entraîneur d'algorithmes",
  intro:
    "Résous des cas au hasard contre la montre. Ceux que tu trouves difficiles reviennent plus souvent.",
  start: "Commencer l'entraînement",
  chooseCases: "Choisir les cas",
  chosen: (count, total) =>
    `${count} cas ${count > 1 ? "choisis" : "choisi"} sur ${total}`,
  all: "Tous",
  none: "Aucun",
  chooseAll: (title) => `Tout choisir : ${title}`,
  chooseNone: (title) => `Ne rien choisir : ${title}`,
  best: (time) => `Record : ${time} s`,
  notSolvedYet: "Pas encore résolu",
  level: (level, max) => `Connu : ${level} sur ${max}`,

  time: "Temps",
  newBest: "Nouveau record personnel !",
  tooManyMoves: (count, needed) =>
    `Résolu en ${count} mouvements. L'algorithme en demande ${needed} : essaie de t'en souvenir la prochaine fois.`,
  solvedAfterHelp: "Bien. Ce cas reviendra bientôt.",

  pairs: {
    titles: {
      corners: "Paires de lettres : coins",
      m2: "Paires de lettres : arêtes",
    },
    intros: {
      corners:
        "Deux coins avec un seul algorithme, pour résoudre à l'aveugle. Choisis les premières lettres. Cinq paires au plus sont nouvelles à la fois.",
      m2: "Deux arêtes avec un seul algorithme, pour résoudre à l'aveugle. Choisis les premières lettres. Cinq paires au plus sont nouvelles à la fois.",
    },
    firstLetters: "Premières lettres",
    learned: (count, total) =>
      `${count} ${count > 1 ? "paires apprises" : "paire apprise"} sur ${total}`,
    start: "S'entraîner aux paires",
    name: (one, other) => `${one} et ${other}`,
    goals: {
      corners: "Lis les deux lettres à partir de A, et résous-les en une fois.",
      m2: "Lis les deux lettres à partir de U, et résous-les en une fois.",
    },
  },

  goals: {
    fastYellowCross: "Fais la croix jaune.",
    yellowFace: "Mets tous les autocollants jaunes en haut.",
    lastCorners: "Mets les coins à leur place.",
    lastEdges: "Mets les dernières arêtes à leur place.",
    lastPieces: "Termine le cube avec un seul algorithme.",
    wholeTop: "Rends tout le haut jaune avec un seul algorithme.",
    topCorners: "Rends le haut jaune et résous ses coins d'un seul coup.",
    winterTop: "Insère la dernière paire et rends tout le haut jaune.",
    miniTop: "Rends tout le haut jaune.",
    miniEnds: "Termine les deux étages avec un seul algorithme.",
    bigEdges: "Complète les deux dernières arêtes.",
    yauRest: "Termine le cube.",
    hugeSides: "Complète les deux derniers centres.",
    hugeLast: "Complète les dernières arêtes.",
    hugeYauSides: "Complète les centres sans séparer les arêtes blanches.",
    hugeYauRest: "Mets les dernières arêtes à leur place.",
  },
  cases: {
    "fastYellowCross/line": "Ligne",
    "fastYellowCross/angle": "Forme de L",
    "fastYellowCross/dot": "Seulement le centre",
    "yellowFace/sune": "Sune",
    "yellowFace/antisune": "Antisune",
    "yellowFace/headlights": "Phares",
    "yellowFace/tShape": "T",
    "yellowFace/bowTie": "Nœud papillon",
    "yellowFace/twoSides": "Deux côtés",
    "yellowFace/oneSide": "Un côté",
    "lastCorners/same": "Deux de la même couleur",
    "lastCorners/diagonal": "Aucun côté assorti",
    "lastEdges/frontToRight": "Celle de devant va à droite",
    "lastEdges/frontToLeft": "Celle de devant va à gauche",
    "lastEdges/opposite": "Côtés opposés",
    "lastEdges/neighbours": "Voisines",
    "lastPieces/jRight": "J, main droite (Jb)",
    "lastPieces/jLeft": "J, main gauche (Ja)",
    "lastPieces/f": "F",
    "lastPieces/aBack": "A, coins assortis derrière (Aa)",
    "lastPieces/aRight": "A, coins assortis à droite (Ab)",
    "lastPieces/e": "E",
    "lastPieces/rRight": "R, main droite (Rb)",
    "lastPieces/rLeft": "R, main gauche (Ra)",
    "lastPieces/v": "V",
    "lastPieces/y": "Y",
    "lastPieces/gFront": "G, paire devant (Ga)",
    "lastPieces/gRightBack": "G, paire à droite, derrière (Gb)",
    "lastPieces/nRight": "N, main droite (Na)",
    "lastPieces/gBack": "G, paire derrière (Gc)",
    "lastPieces/gRightFront": "G, paire à droite, devant (Gd)",
    "lastPieces/nLeft": "N, main gauche (Nb)",
    ...Object.fromEntries(
      Object.entries(topCases).map(([name, { title }]) => [
        `wholeTop/${name}`,
        title,
      ])
    ),
    ...Object.fromEntries(
      Object.entries(cornerCases).map(([name, { title }]) => [
        `topCorners/${name}`,
        title,
      ])
    ),
    ...Object.fromEntries(
      Object.entries(winterCases).map(([name, { title }]) => [
        `winterTop/${name}`,
        title,
      ])
    ),
    "miniTop/sune": "Sune",
    "miniTop/antisune": "Antisune",
    "miniTop/headlights": "Phares",
    "miniTop/tShape": "T",
    "miniTop/bowTie": "Nœud papillon",
    "miniTop/twoSides": "Deux côtés avec des phares",
    "miniTop/oneSide": "Des phares, mais pas de jaune en haut",
    "miniEnds/onePair": "Un étage fini, une paire",
    "miniEnds/noPair": "Un étage fini, aucune paire",
    "miniEnds/twoPairs": "Une paire dans chaque étage",
    "miniEnds/pairAbove": "Une paire dans un seul étage",
    "miniEnds/noPairs": "Aucune paire dans les deux étages",
    "bigEdges/pair": "Les deux moitiés sont en haut",
    "bigEdges/over": "Une moitié en haut, l'autre en bas",
    "yauRest/flip": "Une arête est retournée",
    "yauRest/swap": "Deux arêtes sont échangées",
    "yauRest/both": "Une retournée, puis deux échangées",
    "hugeSides/corner": "Une pièce de coin",
    "hugeSides/side": "Une pièce de côté",
    "hugeLast/exchange": "Échanger deux parties extérieures",
    "hugeLast/over": "Retourner une arête, puis échanger",
    "hugeLast/flip": "Parties extérieures à l'envers",
    "hugeYauSides/back": "Mauvaise pièce devant à droite",
    "hugeYauSides/front": "Mauvaise pièce derrière à gauche",
    "hugeYauRest/frontToRight": "Celle de devant va à droite",
    "hugeYauRest/frontToLeft": "Celle de devant va à gauche",
    "hugeYauRest/opposite": "Côtés opposés",
    "hugeYauRest/neighbours": "Voisines",
  },
};

export const review = {
  title: "Révision du jour",
  toDo: (count) =>
    `${count} cas à revoir, pour ne pas ${count > 1 ? "les oublier" : "l'oublier"}. Environ ${Math.ceil(count / 2)} min.`,
  start: "Commencer la révision",
  left: (count) => `Encore ${count}`,
  done: "C'est tout pour aujourd'hui !",
  next: (days, count) =>
    `${count} cas ${count > 1 ? "reviennent" : "revient"} ${days === 1 ? "demain" : `dans ${days} jours`}.`,
  enough:
    "Ce que tu résous sans aide revient de plus en plus tard. Quelques minutes par jour suffisent.",
  close: "Terminer",
};

export const own = {
  pyramid: ownPyramid,
  allSides: "Toutes les faces",
  sides: {
    F: "Avant",
    R: "Droite",
    B: "Arrière",
    L: "Gauche",
    U: "Haut",
    D: "Bas",
  },
  sideTitle: (number, side) => `Face ${number} sur 6 : ${side}`,
  howToHold: {
    normal: {
      F: "Tiens le centre vert face à toi, avec le jaune en haut.",
      R: "Tourne tout le cube vers la gauche. Le centre orange est face à toi, et le jaune reste en haut.",
      B: "Tourne-le encore vers la gauche. Le centre bleu est face à toi, et le jaune reste en haut.",
      L: "Tourne-le encore vers la gauche. Le centre rouge est face à toi, et le jaune reste en haut.",
      U: "Reviens au centre vert, puis bascule le haut vers toi. Le centre jaune est face à toi, et le bleu est en haut.",
      D: "Reviens au centre vert, puis bascule le bas vers toi. Le centre blanc est face à toi, et le vert est en haut.",
    },
    mini: {
      F: "Choisis n'importe quelle face comme avant. Retiens-la, et retiens ce qui est en haut.",
      R: "Tourne tout le cube vers la gauche, pour avoir sa face droite devant toi. Le haut reste en haut.",
      B: "Tourne-le encore vers la gauche. Le haut reste en haut.",
      L: "Tourne-le encore vers la gauche. Le haut reste en haut.",
      U: "Reviens à l'avant. Puis bascule le haut vers toi.",
      D: "Reviens à l'avant. Puis bascule le bas vers toi.",
    },
  },
  colours: {
    U: "Jaune",
    D: "Blanc",
    F: "Vert",
    B: "Bleu",
    R: "Orange",
    L: "Rouge",
  },
  onTop: {
    D: "Blanc en haut",
    U: "Jaune en haut",
    B: "Bleu en haut",
    F: "Vert en haut",
  },
  turnSide: "Tourner cette face",
  comma: ", ",
  compare: {
    title: "Est-ce bien ton cube ?",
    text: "Tiens ton cube comme sur chaque image. Quelque chose est différent ? Touche cette face pour la corriger.",
    button: "Comparer",
  },
  turned: {
    title: "Des faces étaient tenues autrement",
    normal: (list) =>
      `L'application a tourné les faces avec ces centres : ${list}.`,
    mini: (list) => `L'application a tourné ces faces : ${list}.`,
  },
  moved: {
    title: "L'application a remis les faces dans l'ordre",
    text: "Certaines étaient à une autre place. La première est toujours devant.",
  },
  swap: {
    button: "Échanger",
    title: "Échanger deux faces",
    first:
      "Touche la première des deux faces sur les images. Elle reçoit le numéro 1.",
    second: "Touche maintenant la face qui change de place avec la face 1.",
    done: "Les faces 1 et 2 ont changé de place. Si l'une d'elles est mal tournée, touche-la et choisis « Tourner cette face ».",
    cancel: "Annuler",
  },
  noColour: "pas encore de couleur",
  sticker: (number, colour) => `Autocollant ${number} : ${colour}`,
  chooseColour: "Couleurs",
  colourLeft: (colour, count) => `${colour}, reste ${count}`,
  clear: "Effacer",
  confirmClear: "Effacer toutes les couleurs de ce cube ?",
  nextSide: "Face suivante",
  solve: "Résoudre",
  solving: "Je réfléchis…",
  problems: {
    title: "Quelque chose ne va pas encore",
    empty: "Il manque encore la couleur de certains autocollants.",
    tooMany: (colour, count, needed) =>
      `${colour} : cette couleur est là ${count} fois, mais il en faut ${needed}. Compare encore chaque face avec ton cube.`,
    noSuchPiece:
      "Les autocollants marqués ont des couleurs qui ne sont jamais ensemble sur une pièce. Compare-les encore avec ton cube. Si une face entière est tournée, touche « Tourner cette face ».",
    twice:
      "Deux des pièces marquées ont les mêmes couleurs, mais chaque pièce n'existe qu'une fois. Compare-les encore avec ton cube. Si une face entière est tournée, touche « Tourner cette face ».",
    twistedCorner:
      "Toutes les pièces sont là, mais un coin est tordu, et aucun mouvement ne peut faire ça. Compare encore les coins avec ton cube. S'ils sont justes, quelqu'un a tordu un coin à la main. Tords n'importe quel coin, et corrige ses couleurs ici. Si ça ne va toujours pas, tords-le encore une fois.",
    flippedEdge:
      "Toutes les pièces sont là, mais une arête est à l'envers, et aucun mouvement ne peut faire ça. Compare encore les arêtes avec ton cube. Si elles sont justes, quelqu'un a démonté le cube. Sors n'importe quelle arête, retourne-la, et corrige ses couleurs ici.",
    swappedPieces:
      "Toutes les pièces sont là, mais deux d'entre elles ont échangé leurs places, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ton cube. Si tout est juste, quelqu'un a démonté le cube. Sors deux arêtes, échange-les, et corrige leurs couleurs ici.",
    failed: "Ça n'a pas marché. Essaie encore une fois.",
  },
  finished:
    "Ce cube est résolu. Pour en résoudre un autre, change les couleurs.",
  holdColours: {
    U: "le jaune",
    D: "le blanc",
    F: "le vert",
    B: "le bleu",
    R: "l'orange",
    L: "le rouge",
  },
  check: {
    title: "Le tien est-il comme celui-ci ?",
    hold: (front, top) =>
      `Tiens ton cube avec ${front} devant et ${top} en haut.`,
    holdMiniAtStart:
      "Tiens ton cube avec la face que tu as choisie devant, comme au début.",
    holdMini: "Tiens ton cube de la même façon que celui-ci.",
    look: "Compare toutes les faces que tu vois. Le bouton à côté du cube montre les autres.",
    broken:
      "Il a l'air mélangé maintenant. C'est normal ici, et tout revient à la fin. Mais le tien doit être pareil.",
    same: "Oui, continuer",
    different: "Il est différent",
    endTitle: "Le tien est-il résolu aussi ?",
    solved: "Oui, résolu !",
    helpTitle: "Pas de problème, ça arrive à tout le monde",
    help: "Regarde-le encore une fois comme ça. Est-il pareil maintenant ? Si tu t'es arrêté au milieu, regarde encore les derniers mouvements.",
    seeAgain: "Revoir les mouvements",
    stillDifferent: "Toujours différent",
    nowSame: "Maintenant, il est pareil",
    typeTitle: "Cherchons ce qui s'est passé",
    sides: {
      F: "Tiens-le comme avant. Quelles couleurs vois-tu devant ? Entre-les.",
      R: "Ça ne suffit pas encore. Tourne tout le cube vers la gauche, et entre la face qui arrive devant.",
      B: "Encore une face. Tourne encore tout le cube vers la gauche.",
      L: "La dernière face. Tourne encore tout le cube vers la gauche.",
    },
    back: "Retour",
    findIt: "Chercher",
    foundTitle: "Trouvé !",
    found: "Voici comment ton cube doit être maintenant. Est-il pareil ?",
    slips: {
      same: () => "Ton cube est juste : il a les mêmes couleurs que celui-ci.",
      stopped: (moves) => `Il manque encore ces mouvements : \`${moves}\`.`,
      leftOut: (moves) => `On dirait que \`${moves}\` a été oublié.`,
      instead: (moves, needed) =>
        `On dirait que tu as fait \`${moves}\` au lieu de \`${needed}\`.`,
      extra: (moves) =>
        `On dirait que \`${moves}\` a été fait une fois de trop.`,
    },
    mine: "Oui, aide-moi à continuer",
    notMine: "Non",
    lostTitle: "Alors on repart de ton cube",
    lost: "Ce n'est pas un seul mouvement faux. Ce n'est pas grave : entre encore toutes les couleurs, et l'application trouve le chemin à partir de là.",
    lostWithoutCentres:
      "Ce n'est pas grave. Montre encore toutes les faces à la caméra, ou entre leurs couleurs, et l'application trouve le chemin à partir de là.",
    tryAgain: "Réessayer",
    typeAll: "Entrer les couleurs",
  },
  // The colours of a real cube, from the camera.
  camera: {
    open: "Caméra",
    // On the screen, the button to take a picture is on the right or on the left.
    otherHand: "Bouton pour l'autre main",
    close: "Fermer la caméra",
    waiting: "Demande d'accès à la caméra…",
    refused:
      "L'application n'a pas le droit d'utiliser la caméra. Autorise-la dans les réglages de ton navigateur, ou saisis les couleurs.",
    failed:
      "La caméra n'a pas démarré. Ferme-la et réessaie, ou saisis les couleurs.",
    fit: "La face doit remplir le carré, avec le téléphone assez loin pour que son ombre ne tombe pas sur le cube. Les points montrent les couleurs que l'application voit.",
    zoom: "Agrandissement",
    edges:
      "Les couleurs autour du carré sont les centres à côté de cette face. Tourne ton cube pour les avoir aux mêmes endroits.",
    private: "Les images restent sur ton appareil.",
    shiny:
      "Un point montre la mauvaise couleur ? C'est peut-être un reflet, alors incline un peu le cube. Tu peux aussi corriger à la fin.",
    previous: "Face précédente",
    take: "Prendre cette face",
    takeAnyway: "Prendre quand même",
    doneTitle: "Les six faces sont là",
    done: "À la lumière d'une lampe, le rouge, l'orange et le jaune se ressemblent, alors regarde bien.",
    sameSide: "C'est encore la face d'avant.",
    shownSide:
      "On dirait que tu as déjà montré cette face. Montre une face qui manque encore.",
    anyOrder:
      "Tu ne sais plus quelle face vient ensuite ? Montre n'importe quelle face qui manque, et l'application trouve sa place.",
    otherSide: (colour) =>
      `On ne voit pas ${colour} au centre. Est-ce la bonne face ?`,
  },
  changeColours: "Changer les couleurs",
};

const namePuzzle = (size) =>
  size === "pyraminx" ? "Pyraminx" : `${size}x${size}`;

export const timer = {
  title: "Chronomètre",
  titleOf: (size) => `Chronomètre ${namePuzzle(size)}`,
  intro:
    "Mélange ton propre cube ou ta pyramide, et mesure le temps qu'il te faut pour la résolution. Ton record et tes moyennes sont gardés.",
  start: "Lancer le chronomètre",
  summary: (count, best) =>
    `${plural(count, "résolution", "résolutions")} · Record : ${best}`,

  howToHold:
    "Tiens ton cube avec le blanc en haut et le vert devant. Fais ces mouvements, puis compare avec l'image.",
  scramble: "Ton mélange",
  mixing: "Mélange…",
  picture: "Le cube mélangé, déplié avec le blanc en haut et le vert devant",
  newScramble: "Autre mélange",

  hints: {
    idle: "Appuie ici, puis relâche pour démarrer.",
    inspect: "Touche ici pour commencer l'inspection.",
    inspecting:
      "Regarde bien tous les côtés. Puis appuie ici, et relâche pour démarrer.",
    keyboard: "La barre d'espace marche aussi.",
    holding: "Garde appuyé…",
    ready: "Relâche pour démarrer !",
    running: "Touche n'importe où pour arrêter",
    stopped: "Arrêté",
  },
  newBest: "Nouveau record personnel (PB) !",

  solves: (count) => plural(count, "résolution", "résolutions"),
  last: "Dernier",
  best: "Record",
  time: "Temps",
  averageOf: (count) => `Moyenne de ${count} (Ao${count})`,

  lastSolve: "Dernière résolution",
  plusTwo: "+2",
  notSolved: "DNF",
  delete: "Supprimer",

  times: {
    title: "Tous tes temps",
    titleOf: (size) => `Tes temps en ${namePuzzle(size)}`,
    open: (count) =>
      count === 1 ? "Voir ta résolution" : `Voir les ${count} résolutions`,
    empty:
      "Pas encore de temps. Résous un mélange avec le chronomètre, et ton temps sera gardé ici.",
    noDate: "Sans date",
    more: "Voir les temps plus anciens",

    solve: "Une résolution",
    close: "Fermer",
    best: "Ton record personnel (PB)",
    typed: "saisi à la main",
    correct: "Corriger cette résolution",
    penalties:
      "+2 : on ajoute deux secondes, car il manquait un tour à la fin ou l'inspection a duré trop longtemps. DNF veut dire « did not finish », pas terminé : tu as arrêté avant la fin de la résolution.",
    mix: "Le mélange",
    noMix: "Le mélange de cette résolution n'a pas été gardé.",
    show: "Montre-moi comment le résoudre",
    replay:
      "Pour suivre avec ton propre cube, mélange-le d'abord de la même façon, avec le blanc en haut et le vert devant.",

    series: {
      choice: "Quels temps",
      now: "Cette session",
      all: "Tous les temps",
      start: "Commencer une nouvelle session",
      help: "Tes résultats repartent de zéro. Les temps d'avant restent dans « Tous les temps ».",
      started: "Une nouvelle session a commencé",
      empty: "Pas encore de temps dans cette session.",
    },

    deleted: "Supprimé",
    undo: "Annuler",
    undoDelete: "Annuler la suppression",
  },

  hint: {
    open: "Indice",
    title: "Indice pour commencer",
    next: "Indice suivant",
    whole: "Montre-moi toute la solution",
    pyramid: {
      count: (count) =>
        `Commence par les pièces faciles : les pointes, et les centres juste en dessous. ${plural(count, "mouvement suffit", "mouvements suffisent")} pour bien les placer. Tu vois comment ?`,
      done: "Les pointes sont déjà bien placées, et le jaune des centres est en bas. Continue donc avec les arêtes.",
      tips: (moves) =>
        `D'abord les pointes. Tourne chacune jusqu'à ce qu'elle aille avec le centre juste en dessous : \`${moves}\`.`,
      centres: (moves) =>
        `Maintenant les centres du bas. Tourne leurs coins jusqu'à ce que leur jaune soit en bas : \`${moves}\`. Continue ensuite avec les arêtes.`,
    },
    cross: {
      count: (count) =>
        `La croix blanche peut se faire en ${plural(count, "mouvement", "mouvements")}. Tu vois comment ?`,
      done: "La croix blanche est déjà là !",
    },
    layer: {
      count: (count) =>
        `La face blanche peut être finie en ${plural(count, "mouvement", "mouvements")}, avec les bonnes couleurs autour. Tu vois comment ?`,
      done: "La face blanche est déjà finie !",
    },
    big: (size) =>
      `Sur un ${size}x${size}, commence par le centre blanc : rassemble ses ${(size - 2) ** 2} pièces blanches sur une face.`,
  },

  pyramid: {
    howToHold:
      "Tiens ta pyramide avec le jaune en bas et le vert devant. Fais ces mouvements, puis compare avec l'image. Une petite lettre ne tourne que la pointe.",
    picture:
      "La pyramide mélangée, dépliée avec le vert devant et le jaune en bas",
    replay:
      "Pour suivre avec ta propre pyramide, mélange-la d'abord de la même façon, avec le jaune en bas et le vert devant.",
    useScramble:
      "Écris ou colle le mélange pour un Pyraminx. Tiens-le avec le jaune en bas et le vert devant.",
    wrongMove: (part) =>
      `« ${part} » n'est pas un mouvement de la pyramide. Utilise les lettres U, L, R et B, ou les petites pour les pointes, suivies de ' pour tourner dans l'autre sens.`,
  },

  inspection: {
    title: "Inspection",
    details: "15 secondes pour regarder avant de partir, comme en compétition",
    leave: "Annuler l'inspection",
  },

  extras: {
    open: "Plus",
    title: "Plus pour le chronomètre",
    mix: {
      title: "Utiliser un autre mélange",
      details: "Par exemple celui d'un ami, ou d'une compétition",
      help: (size) =>
        `Écris ou colle le mélange pour un ${size}x${size}. Tiens le cube avec le blanc en haut et le vert devant.`,
      label: "Le mélange",
      wrong: (part, isBig) =>
        `« ${part} » n'est pas un mouvement de ce cube. Utilise les lettres U, D, L, R, F et B${isBig ? ", aussi avec w pour deux étages" : ""}, suivies de ' ou de 2.`,
      use: "Utiliser ce mélange",
    },
    time: {
      title: "Saisir un temps",
      details: "D'un autre chronomètre ou d'une montre",
      help: "Le temps de ta dernière résolution, d'un autre chronomètre ou d'une montre.",
      minutes: "Minutes",
      seconds: "Secondes",
      result: (time) => `Ton temps : ${time}`,
      wrong: "Ce n'est pas un temps. Par exemple 1 minute et 5.30 secondes.",
      thisMix: "J'ai utilisé le mélange de cet écran",
      add: "Ajouter ce temps",
    },
    bring: {
      title: "Reprendre tes résolutions d'un autre chronomètre",
      details: "Depuis une sauvegarde de l'application Twisty Timer",
      help: "Dans Twisty Timer, ouvre le menu et choisis « Importer/Exporter », puis « Exporter », puis « Pour une sauvegarde ». Cela crée un fichier dont le nom commence par « Backup ». Choisis ce fichier ici.",
      choose: "Choisir le fichier",
      stays:
        "Le fichier reste sur ton appareil. Les résolutions que tu as ici restent aussi.",
      wrong:
        "Ce fichier ne contient aucune résolution que l'application sait lire. Choisis celui que Twisty Timer a créé « Pour une sauvegarde ».",
      added: (count) =>
        count === 0
          ? "Il n'y avait rien de nouveau dans ce fichier."
          : count === 1
            ? "1 résolution ajoutée, à sa date."
            : `${count} résolutions ajoutées, chacune à sa date.`,
      ofCube: (size, count) => `${namePuzzle(size)} : ${count}`,
      known: (count) => `Déjà ici : ${count}`,
      tooOld: (count) =>
        `Laissées de côté : ${count} parmi les plus anciennes. Le chronomètre garde les 5000 dernières résolutions de chaque puzzle.`,
      other: (count) =>
        `Laissées de côté : ${count} d'autres puzzles, ou d'une autre catégorie comme « à une main ». Ce chronomètre est fait pour les cubes du 2x2 au 5x5 et pour le Pyraminx.`,
      see: "Voir tes temps",
    },
    challenge: {
      title: "Défier un ami",
      details:
        "Envoie un lien avec le mélange et le temps de ta dernière résolution. Qui est le plus rapide ?",
      nothingYet:
        "Résous d'abord un mélange. Ensuite, tu pourras l'envoyer à un ami.",
    },
  },

  progress: {
    month: {
      faster: (time) => `Tu as gagné ${time} par rapport au mois dernier.`,
      slower: (time) =>
        `Le mois dernier, tu mettais ${time} de moins. C'est normal quand on apprend quelque chose de nouveau.`,
      same: () => "Tu vas aussi vite que le mois dernier.",
    },
    start: {
      faster: (time) => `Tu as gagné ${time} par rapport au début.`,
      slower: (time) =>
        `Au début, tu mettais ${time} de moins. C'est normal quand on apprend quelque chose de nouveau.`,
      same: () => "Tu vas aussi vite qu'au début.",
    },
    chart: (count) =>
      `Graphique de tes temps : ${plural(count, "résolution", "résolutions")}, de la première à la dernière`,
    solve: "Une résolution",
    record: "Record personnel (PB)",
  },

  seconds: (number) => `${number} s`,

  challenge: {
    message: (size, time) =>
      `J'ai résolu ce mélange de ${namePuzzle(size)} en ${time}. Tu fais mieux ?`,
    copied: "Le lien est copié. Envoie-le maintenant à ton ami.",
    open: (time) => `Un ami a résolu ce mélange en ${time}. Tu fais mieux ?`,
    faster: (time) => `Tu as été plus rapide que ton ami de ${time} !`,
    slower: (time) => `Ton ami a été plus rapide de ${time}.`,
    same: (time) => `Il vous a fallu ${time} à tous les deux !`,
    notSolved: (time) => `Ton ami l'a résolu en ${time}.`,
    useMix: "Utiliser le mélange de ton ami",
    sendBack: "Envoyer ton temps en réponse",
    learn: "Nouveau ici ? Apprends comment on le résout",
    close: "Fermer le défi",
  },

  advice: {
    title: "Ce qui te rendra plus rapide maintenant",
    average: (time) => `Tes cinq dernières résolutions : ${time} en moyenne.`,
    knowTheMoves:
      "Tu passes surtout du temps à chercher la suite. Ça s'améliore à chaque résolution, et encore plus quand tu connais les étapes par cœur.",
    fewerMoves:
      "Maintenant, c'est le nombre de mouvements qui compte. Insérer les coins et les arêtes ensemble fait gagner le plus, et ensuite le dernier étage.",
    moreAlgorithms:
      "Tu es rapide. Chaque cas résolu avec un algorithme au lieu de deux fait gagner une seconde ou plus.",
    lookAhead:
      "Tu connais les mouvements. Cherche maintenant l'arête suivante pendant que tes mains tournent encore. Et avant de partir, prévois les pointes, les centres et la première arête.",
    bothLayers:
      "Maintenant, chaque étape devrait être un seul algorithme. Rendre tout le haut jaune d'un coup, puis finir les deux étages ensemble, fait gagner le plus.",
    bigStages:
      "Le temps passe surtout dans les centres et les arêtes, pas dans le 3x3 de la fin. Cherche les pièces suivantes pendant que tes mains tournent encore.",
    whiteEdgesFirst:
      "Maintenant, il faut moins de mouvements. Assembler trois arêtes blanches avant les autres centres en économise environ 100.",
    next: (title) => `Ensuite : ${title}`,
    allDone:
      "Tu as fait toutes les leçons pour ce cube. Entraîne les cas qui sont encore lents.",
    train: "Entraîner les cas",
  },
};

// A piece has all of its colours at once, so they stay as they are: "une arête
// vert et orange".
const colours = {
  U: "jaune",
  D: "blanc",
  L: "rouge",
  R: "orange",
  F: "vert",
  B: "bleu",
};

const nameColours = (piece) => {
  const names = [...piece].map((letter) => colours[letter]);
  return `${names.slice(0, -1).join(", ")} et ${names.at(-1)}`;
};

const sideNames = {
  U: "en haut",
  D: "en bas",
  L: "à gauche",
  R: "à droite",
  F: "devant",
  B: "derrière",
};

const placeNames = {
  frontLeft: "devant à gauche",
  backRight: "derrière à droite",
  backLeft: "derrière à gauche",
};

const getSideColour = (piece) => colours[piece.replace("D", "")];

const bigExplanations = makeBigExplanations(
  nameColours,
  (letter) => colours[letter]
);

export const questions = {
  ...makeQuestions(nameColours),
  ...makeBlindQuestions(nameColours),
  ...pyramidQuestions,
};

export const explanations = {
  slip: () => "Ce sont les mouvements que tu as faits.",
  goBack: () =>
    "Ces mouvements ramènent là où tout était juste. Ensuite, la solution continue.",

  whiteBelow: () => "Tiens le cube avec le blanc en bas et le jaune en haut.",

  lift: ({ piece }) =>
    `L'arête ${nameColours(piece)} est à l'étage du milieu. Fais de la place en haut s'il le faut, puis monte-la à côté du centre jaune.`,
  liftTwice: ({ piece }) =>
    `L'arête ${nameColours(piece)} est en bas. Fais de la place en haut s'il le faut, puis tourne sa face deux fois.`,
  flip: ({ piece }) =>
    `L'autocollant blanc de l'arête ${nameColours(piece)} est sur le côté. Amène d'abord l'arête à l'étage du milieu, puis monte-la.`,
  lower: ({ piece }) =>
    `Amène l'arête ${nameColours(piece)} au-dessus du centre ${getSideColour(piece)}. Puis tourne cette face deux fois pour la descendre.`,

  hintEdges: ({ pieces }) => {
    if (pieces.length === 0) return "Il suffit de tourner la face blanche.";
    const names = pieces.map(nameColours).join(" ; ");
    return pieces.length === 1
      ? `Commence par cette arête : ${names}.`
      : `Commence par ces arêtes ensemble : ${names}.`;
  },
  hintCross: ({ moves, colour }) =>
    `Retourne tout le cube : le blanc en bas, le ${colours[colour]} devant. Puis fais \`${moves}\`.`,
  hintSide: ({ letter }) => `La face blanche sera alors ${sideNames[letter]}.`,
  hintLayer: ({ moves }) =>
    `Tiens le cube comme pour le mélange, et fais \`${moves}\`. Puis tourne tout le cube pour avoir le blanc en bas.`,

  crossEdge: ({ pieces }) =>
    pieces.length === 1
      ? `Mets l'arête ${nameColours(pieces[0])} en bas, avec le blanc vers le bas. Elle doit seulement être bien placée par rapport aux autres arêtes blanches, car le bas peut encore tourner.`
      : `Cela place ${pieces.length} arêtes en bas en même temps : ${pieces.map(nameColours).join(", ")}.`,
  turnBottom: () =>
    "Les arêtes blanches sont dans le bon ordre. Tourne le bas jusqu'à ce qu'elles correspondent à leurs centres.",

  aboveCorner: ({ piece }) =>
    `Amène le coin ${nameColours(piece)} au-dessus de sa place finale, devant à droite.`,
  insertCorner: ({ count }) =>
    ({
      1: "Le blanc regarde à droite : fais `R U R' U'` une fois.",
      3: "Le blanc regarde en haut : fais `R U R' U'` trois fois.",
      5: "Le blanc est face à toi : fais `R U R' U'` cinq fois. Il y a un raccourci, `U R U' R'`, qui fait la même chose.",
    })[count],
  takeOutCorner: ({ piece }) =>
    `Aucun coin blanc n'est en haut. Le coin ${nameColours(piece)} est coincé en bas, alors \`R U R' U'\` le fait sortir.`,

  matchEdge: ({ piece }) =>
    `Amène la couleur de côté de l'arête ${nameColours(piece)} au-dessus de son centre, et tiens ce côté devant.`,
  edgeRight: () =>
    "La couleur du dessus de l'arête correspond au centre de droite : `U R U' R' U' F' U F`.",
  edgeLeft: () =>
    "La couleur du dessus de l'arête correspond au centre de gauche : `U' L' U L U F U' F'`.",
  takeOutEdge: ({ piece }) =>
    `Toutes les arêtes qui restent en haut ont du jaune. L'arête ${nameColours(piece)} est coincée à l'étage du milieu : mets-en une autre à cet endroit, et elle sort.`,

  line: () =>
    "Les arêtes jaunes forment une ligne. Tiens-la de gauche à droite, puis fais `F R U R' U' F'` une fois.",
  angle: () =>
    "Les arêtes jaunes forment un L. Tiens-le derrière et à gauche, puis fais `F R U R' U' F'` deux fois.",
  dot: () =>
    "Aucune arête n'est encore jaune en haut. Fais `F R U R' U' F'` dans n'importe quelle position pour obtenir un L.",

  neighbours: () =>
    "Tourne le haut jusqu'à ce que deux arêtes voisines correspondent. Tiens-les derrière et à droite, puis fais `R U R' U R U2 R'`.",
  opposite: () =>
    "Seules des arêtes opposées correspondent. Fais `R U R' U R U2 R'` une fois, et ensuite deux arêtes voisines correspondront.",
  matchTop: () =>
    "Tourne le haut jusqu'à ce que toutes les arêtes correspondent à leurs centres.",

  cornerPlaced: () =>
    "Tiens un coin qui est à sa place finale devant à droite. Puis `U R U' L' U R' U' L` déplace les trois autres.",
  noCornerPlaced: () =>
    "Aucun coin n'est encore à sa place finale. Fais `U R U' L' U R' U' L` dans n'importe quelle position, et il y en aura un.",

  twist: ({ count }) =>
    count === 2
      ? "Tourne seulement le haut pour amener un coin mal orienté devant à droite. Son autocollant jaune regarde à droite : fais `R' D' R D` deux fois. Le reste aura l'air cassé jusqu'au dernier coin. C'est normal."
      : "Tourne seulement le haut pour amener un coin mal orienté devant à droite. Son autocollant jaune est face à toi : fais `R' D' R D` quatre fois. Le reste aura l'air cassé jusqu'au dernier coin. C'est normal.",
  twistSameWay: ({ moves }) =>
    `Tourne seulement le haut pour amener le prochain coin mal orienté au même endroit. Puis répète les mêmes mouvements, \`${moves}\`, jusqu'à ce que son autocollant jaune soit en haut.`,
  finishTwist: ({ moves }) =>
    `Tu es en train de pivoter un coin. Le reste du cube a l'air cassé, mais il va revenir. Termine \`${moves}\` jusqu'à ce que le coin soit de nouveau en haut.`,
  lastTurn: () =>
    "Tous les coins sont bons. Tourne le haut jusqu'à ce que tout corresponde.",

  bringPair: ({ piece }) =>
    `Tiens la place finale de la paire ${nameColours(piece)} devant à droite, et tourne le haut pour mettre les pièces dans la bonne position.`,
  preparePair: ({ piece }) =>
    `Tiens la place finale de la paire ${nameColours(piece)} devant à droite. Puis déplace le coin et l'arête jusqu'à ce qu'ils soient faciles à insérer.`,
  joinedFront: () => "La paire est formée, devant en haut. `R U' R'` l'insère.",
  joinedRight: () =>
    "La paire est formée, à droite en haut. `F' U F` l'insère.",
  apartBack: () =>
    "Le blanc regarde à droite et l'arête est derrière. `R U R'` les réunit et les insère.",
  apartLeft: () =>
    "Le blanc est face à toi et l'arête est à gauche. `F' U' F` les réunit et les insère.",
  insertPair: () => "Trois mouvements forment la paire et l'insèrent.",
  prepareThere: ({ piece, place }) =>
    `La place de la paire ${nameColours(piece)} est ${placeNames[place]}. Déplace le coin et l'arête jusqu'à ce qu'ils soient faciles à insérer, sans tourner le cube entier.`,
  insertThere: ({ piece, place }) =>
    `Trois mouvements insèrent la paire ${nameColours(piece)}, ${placeNames[place]}.`,
  takeOutPair: () =>
    "Un coin ou une arête est coincé au mauvais endroit. Fais-le d'abord sortir.",

  fastLine: () =>
    "Les arêtes jaunes forment une ligne. Tiens-la de gauche à droite, puis fais `F R U R' U' F'`.",
  fastAngle: () =>
    "Les arêtes jaunes forment un L. Tiens-le devant et à droite, puis fais `f R U R' U' f'`.",
  fastDot: () =>
    "Aucune arête n'est jaune en haut. Fais `F R U R' U' F'`, puis `f R U R' U' f'`.",

  sune: () =>
    "Un seul coin est jaune en haut : tiens-le devant à gauche. Le jaune est face à toi à droite, alors fais `R U R' U R U2 R'`.",
  antisune: () =>
    "Un seul coin est jaune en haut : tiens-le derrière à droite. Puis fais `R U2 R' U' R U' R'`.",
  headlights: () =>
    "Deux autocollants jaunes regardent du même côté : tiens-les devant. Puis fais `R2 D R' U2 R D' R' U2 R'`.",
  tShape: () =>
    "Les deux coins jaunes sont à droite, et les autres regardent devant et derrière. Fais `r U R' U' r' F R F'`.",
  bowTie: () =>
    "Les deux coins jaunes sont en diagonale. Tiens le cube pour que le jaune soit face à toi devant à droite, puis fais `F' r U R' U' r' F R`.",
  twoSides: () =>
    "Aucun coin n'est jaune en haut, et le jaune regarde deux fois à gauche et deux fois à droite. Fais `R U R' U R U' R' U R U2 R'`.",
  oneSide: () =>
    "Aucun coin n'est jaune en haut, et un côté a deux autocollants jaunes : tiens-le à gauche. Fais `R U2 R2 U' R2 U' R2 U2 R`.",

  matchCorners: () =>
    "Tourne le haut jusqu'à ce que les coins correspondent à leurs centres.",
  sameCorners: () =>
    "Un côté a deux coins de la même couleur : tiens-le à gauche. Puis fais `R U R' U' R' F R2 U' R' U' R U R' F'`.",
  diagonalCorners: () =>
    "Aucun côté n'a deux coins de la même couleur. Fais `F R U' R' U' R U R' F' R U R' U' R' F R F'` depuis n'importe quel côté.",

  frontToRight: () =>
    "Tiens le côté terminé derrière. L'arête de devant va à droite : `M2 U M U2 M' U M2`.",
  frontToLeft: () =>
    "Tiens le côté terminé derrière. L'arête de devant va à gauche : `M2 U' M U2 M' U' M2`.",
  oppositeEdges: () => "Chaque arête va du côté opposé : `M2 U M2 U2 M2 U M2`.",
  neighbourEdges: () =>
    "Chaque arête change de place avec une voisine. Tiens le cube pour que l'arête de devant aille à gauche : `M' U M2 U M2 U M' U2 M2 U'`.",

  jRight: () =>
    "Un côté est terminé : tiens-le à gauche. Devant, les deux autocollants assortis sont à droite, alors fais `R U R' F' R U R' U' R' F R2 U' R'`.",
  jLeft: () =>
    "Un côté est terminé : tiens-le à droite. Devant, les deux autocollants assortis sont à gauche, alors fais `L' U' L F L' U' L U L F' L2 U L`.",
  f: () =>
    "Un côté est terminé, et rien ne va ensemble sur les autres. Tiens-le à gauche et fais `R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`.",
  aBack: () =>
    "Un coin a une paire assortie des deux côtés : tiens-le devant à gauche. Le côté avec deux coins assortis est derrière, alors fais `R' F R' B2 R F' R' B2 R2`.",
  aRight: () =>
    "Un coin a une paire assortie des deux côtés : tiens-le devant à gauche. Le côté avec deux coins assortis est à droite, alors fais `R2 B2 R F R' B2 R F' R`.",
  e: () =>
    "Rien ne va ensemble, sur aucun côté. Tourne le haut jusqu'à ce que le coin devant à droite ait la couleur de l'arête de devant, puis fais `R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`.",
  rRight: () =>
    "Un côté a deux coins assortis : tiens-le devant. La seule paire le touche à gauche, alors fais `R' U2 R U2 R' F R U R' U' R' F' R2`.",
  rLeft: () =>
    "Un côté a deux coins assortis : tiens-le devant. La seule paire le touche à droite, alors fais `L U2 L' U2 L F' L' U' L U L F L2`.",
  v: () =>
    "Un coin a une paire assortie des deux côtés, mais aucun côté n'a deux coins assortis. Tiens le bon coin devant à gauche et fais `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
  y: () =>
    "Aucun côté n'a deux coins assortis, et il y a deux paires, à des coins différents. Tiens une paire devant à gauche et l'autre sur le côté droit, derrière. Puis fais `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
  gFront: () =>
    "Un côté a deux coins assortis : tiens-le à gauche. La seule paire est devant, alors fais `R2 U R' U R' U' R U' R2 U' D R' U R D'`.",
  gRightBack: () =>
    "Un côté a deux coins assortis : tiens-le à gauche. La seule paire est sur le côté droit, derrière, alors fais `R' U' R U D' R2 U R' U R U' R U' R2 D`.",
  nRight: () =>
    "Chaque côté a une paire, toujours à droite. Fais `R U R' U`, puis le J de la main droite, puis `U2 R U' R'`.",
  gBack: () =>
    "Un côté a deux coins assortis : tiens-le à gauche. La seule paire est derrière, alors fais `R2 U' R U' R U R' U R2 U D' R U' R' D`.",
  gRightFront: () =>
    "Un côté a deux coins assortis : tiens-le à gauche. La seule paire est sur le côté droit, devant, alors fais `R U R' U' D R2 U' R U' R' U R' U R2 D'`.",
  nLeft: () =>
    "Chaque côté a une paire, toujours à gauche. Fais `L' U' L U'`, puis le J de la main gauche, puis `U2 L' U L`.",

  ...topExplanations,
  ...cornerExplanations,
  ...winterExplanations,
  ...makeMiniExplanations(nameColours),
  ...pyramidExplanations,
  ...bigExplanations,
  ...makeYauExplanations(nameColours, bigExplanations.bigCentre),
  ...makeHugeExplanations(nameColours),
  ...makeHugeYauExplanations(nameColours),
  ...blindExplanations,
};

export const lessons = {
  meet: {
    title: "Découvre le cube",
    steps: {
      faces: {
        title: "Six faces, six couleurs",
        text: [
          "Ce cube est résolu : chaque face est d'une seule couleur. C'est le but, et tu vas y arriver pas à pas.",
          "Le cube tourne pour te montrer ses six faces : blanc, jaune, vert, bleu, orange et rouge. Tu peux aussi le faire glisser toi-même.",
          "Dans ces leçons, le blanc est toujours en bas et le jaune en haut.",
        ],
      },
      turns: {
        title: "Mélangé, puis résolu",
        text: [
          "Chaque face peut tourner. Après quelques mouvements, les couleurs sont mélangées. C'est ce qu'on appelle un mélange, ou scramble en anglais.",
          "N'essaie pas de retenir les mouvements pour revenir en arrière. Tu vas apprendre à résoudre n'importe quel cube par petites étapes, toujours dans le même ordre.",
        ],
        notes: [
          "Trois mouvements, et le cube est mélangé.",
          "Les mêmes mouvements à l'envers, et le cube est résolu.",
        ],
      },
      pieces: {
        title: "Trois sortes de pièces",
        text: [
          "Le cube est fait de petites pièces. Les carrés de couleur collés dessus s'appellent des autocollants.",
          "Compte les autocollants d'une pièce et tu connais son nom. Un centre en a 1, une arête en a 2 et un coin en a 3.",
          "Tu liras ces mots dans toutes les leçons. Les étapes suivantes les montrent un par un.",
        ],
      },
      centres: {
        title: "Les centres ne bougent jamais",
        text: [
          "Maintenant, seuls les centres ont une couleur, et toutes les autres pièces sont grises. Regarde-les pendant que les faces tournent : un centre tourne sur lui-même, et ne change jamais de place.",
          "Le centre te dit donc la couleur de sa face. Le blanc est toujours à l'opposé du jaune, le vert à l'opposé du bleu, et l'orange à l'opposé du rouge.",
        ],
        notes: [
          "Le centre orange reste à droite.",
          "Le centre jaune reste en haut.",
          "Le centre vert reste devant.",
          "Le centre rouge reste à gauche.",
        ],
      },
      edges: {
        title: "Les arêtes ont deux couleurs",
        text: [
          "Une arête se trouve entre deux centres, et elle a deux autocollants. Il y a 12 arêtes.",
          "Chaque arête a une place finale : là où elle est quand le cube est résolu. C'est entre les deux centres de ses couleurs. La place de l'arête blanche et verte est entre le centre blanc et le centre vert.",
        ],
      },
      flipped: {
        title: "Bonne place, mauvais sens",
        text: [
          "Voici l'arête verte et orange. Elle est entre le centre vert et le centre orange, donc elle est à sa place finale. Mais son vert est du côté orange, et son orange du côté vert.",
          "C'est une arête retournée. Elle n'est pas encore résolue. Elle doit partir et revenir dans l'autre sens.",
        ],
        notes: [
          "L'arête quitte sa place.",
          "Elle passe de l'autre côté.",
          "Elle revient, et maintenant ses deux couleurs correspondent aux centres. Résolue !",
        ],
      },
      corners: {
        title: "Les coins ont trois couleurs",
        text: [
          "Un coin est à la pointe du cube, et il a trois autocollants. Il y a 8 coins.",
          "Chaque coin a aussi une place finale : là où les trois faces de ses couleurs se rejoignent. Il peut aussi y être dans le mauvais sens. Alors il est mal orienté.",
          "Un coin n'échange sa place qu'avec des coins, et une arête qu'avec des arêtes.",
        ],
      },
      slices: {
        title: "Trois étages",
        text: [
          "Imagine un gâteau à trois étages : un en bas, un au milieu et un en haut.",
          "On résout le cube comme on monte ce gâteau : d'abord l'étage du bas, puis celui du milieu, et le haut à la fin.",
        ],
        notes: [
          "Voici l'étage du bas. Il a le centre blanc, quatre arêtes et quatre coins.",
          "Il revient à sa place.",
          "Voici l'étage du haut, avec le centre jaune.",
          "Ce qui n'a pas bougé entre les deux est l'étage du milieu. Il n'a pas de coins, seulement des arêtes et des centres.",
        ],
      },
      layers: {
        title: "Résous des étages, pas des faces",
        text: [
          "Tu regardes le cube par en dessous. La face blanche est terminée, mais regarde les côtés : leurs couleurs ne correspondent pas aux centres.",
          "C'est l'erreur la plus courante des débutants. On résout le cube étage par étage, donc les côtés doivent correspondre aussi.",
        ],
        notes: [
          "Remets le bas en place et les côtés correspondent. Voilà un étage résolu.",
        ],
      },
      quiz,
    },
  },
  moves: {
    title: "Lire les mouvements",
    steps: {
      letters: {
        title: "Une lettre pour chaque face",
        text: [
          "Imagine une horloge sur chaque face. Une lettre veut dire : tourne cette face d'un quart de tour, et le 12 va vers le 3.",
          "Regarde toujours la face bien en face pour lire son horloge. Ici, le cube tourne pour t'aider.",
        ],
        notes: [
          "`R` est la face de droite (right). Regarde depuis la droite : le 12 va vers le 3.",
          "`L` est la face de gauche (left). Regarde depuis la gauche : le 12 va encore vers le 3.",
          "`U` est la face du haut (up). Regarde d'en haut : le 12 est derrière.",
          "`D` est la face du bas (down). Regarde d'en bas : le 12 est devant.",
          "`F` est la face avant (front), celle qui te regarde.",
          "`B` est la face arrière (back). Regarde de derrière : le 12 est de nouveau en haut.",
        ],
      },
      quiz,
      sides: {
        title: "La droite et la gauche",
        text: [
          "Vu de devant, `R` monte et `L` descend. Ils semblent opposés, et beaucoup de débutants s'y perdent.",
          "L'horloge t'aide : regarde chaque face depuis son côté, et le 12 va toujours vers le 3.",
        ],
        notes: [
          "`R`, vu de droite : le 12 va vers le 3.",
          "`L`, vu de gauche : le 12 va aussi vers le 3.",
          "Encore `R`, mais vu de devant. Son 3 est derrière, donc le côté près de toi monte.",
          "Encore `L`, mais vu de devant. Son 3 est devant, donc le côté près de toi descend.",
        ],
      },
      first: {
        title: "Ton premier mouvement",
        text: [
          "Il manque un seul mouvement pour que ce cube soit résolu. Tu vois sa lettre ci-dessous.",
          "Glisse le doigt ou la souris sur le cube, comme si tu poussais cette couche. Ou utilise le bouton avec cette lettre.",
          "Tu as tourné autre chose ? Reviens d'un mouvement en arrière avec la flèche, et réessaie.",
        ],
      },
      amounts: {
        title: "Dans l'autre sens, et deux fois",
        text: [
          "Un `'` après la lettre veut dire : dans l'autre sens. Le 12 va vers le 9.",
          "Un `2` veut dire un demi-tour : le 12 va vers le 6. Dans les deux sens, le résultat est le même.",
        ],
        notes: [
          "`R` : le 12 va vers le 3.",
          "`R'` : le 12 va vers le 9. Il annule `R`.",
          "`R2` : le 12 va vers le 6.",
          "`U` : le 12 est derrière, et va vers le 3.",
          "`U'` : le 12 va vers le 9.",
          "`U2` : le 12 va vers le 6.",
        ],
      },
      clock: quiz,
      holding: {
        title: "Tourner le cube entier",
        text: [
          "Les petites lettres `x`, `y` et `z` tournent le cube entier dans tes mains. Rien ne se mélange.",
          "Tu utiliseras surtout `y` : il amène un autre côté devant et garde le blanc en bas.",
        ],
        notes: [
          "`y` tourne le cube comme `U`.",
          "`y'` le ramène.",
          "`x` tourne le cube comme `R`.",
          "`x'` le ramène.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Fais les mouvements ci-dessous, de gauche à droite, et le cube est résolu. Lis un mouvement, fais-le, et seulement après lis le suivant.",
          "Tu hésites sur le sens ? Imagine l'horloge sur cette face.",
          "Pour un `2`, tourne deux fois. Une erreur ? Reviens d'un mouvement en arrière. Au clavier, les lettres marchent aussi, avec Maj pour `'`.",
        ],
      },
    },
  },
  cross: {
    title: "1. Croix blanche",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tu regardes maintenant par en dessous, car le blanc est en bas. On commence par les quatre arêtes blanches. Elles forment une croix blanche autour du centre blanc.",
          "Regarde aussi les côtés : chaque arête doit correspondre au centre à côté d'elle. Les pièces sombres ne comptent pas encore.",
        ],
      },
      daisy: {
        title: "L'astuce : commencer en haut",
        text: [
          "Il est difficile de travailler en bas, où on ne voit pas grand-chose. Alors on met d'abord les quatre arêtes blanches en haut, autour du centre jaune.",
          "Elles attendent là, et descendront plus tard à leur place finale. Leur ordre n'a donc pas encore d'importance.",
        ],
      },
      lift: {
        title: "Monter une arête en haut",
        text: [
          "Cherche une arête blanche à l'étage du milieu. Tourne la face à côté d'elle pour qu'elle monte, avec le blanc en haut.",
          "Elle est descendue ? Alors tourne cette face dans l'autre sens.",
        ],
        notes: [
          "L'autocollant blanc est devant, à droite. `R` le monte en haut.",
        ],
      },
      room: {
        title: "D'abord, fais de la place",
        text: [
          "On veut monter l'arête blanche de devant. Mais juste au-dessus, il y a déjà une autre arête blanche en haut. Si tu montes la première maintenant, l'autre s'en va.",
          "Tourne donc d'abord le haut, jusqu'à ce qu'il y ait un emplacement vide au-dessus de l'arête. Puis monte-la.",
        ],
        notes: [
          "L'arête blanche est devant, à droite. `U` tourne le haut, et maintenant il y a un emplacement vide au-dessus.",
          "`R` monte l'arête dans cet emplacement.",
        ],
      },
      twice: {
        title: "Une arête tout en bas",
        text: [
          "Cette arête blanche est à l'étage du bas, devant. Tu vois seulement son côté vert, car le blanc regarde vers le bas.",
          "Tourne sa face deux fois, et elle monte jusqu'en haut. Il y a déjà une arête blanche au-dessus ? Alors fais d'abord de la place.",
        ],
        notes: ["`F2` amène l'arête du bas jusqu'en haut."],
      },
      flip: {
        title: "Corriger une arête retournée",
        text: [
          "Cette arête est à l'étage du haut, mais son autocollant blanc est sur le côté. Elle est donc retournée. Cela peut aussi arriver à l'étage du bas.",
          "Tourne cette face une fois pour amener l'arête à l'étage du milieu. Puis monte-la comme avant.",
        ],
        notes: [
          "`F` amène l'arête à l'étage du milieu.",
          "`R` la monte, et maintenant le blanc est en haut.",
        ],
      },
      lower: {
        title: "Du haut à la place finale",
        text: [
          "Les quatre arêtes blanches sont en haut. Regarde la couleur de côté de l'une d'elles. Tourne le haut jusqu'à ce que cette couleur soit au-dessus de son centre.",
          "Puis tourne cette face deux fois, et l'arête descend à sa place finale, à côté du centre blanc. Fais pareil pour les quatre.",
        ],
        notes: [
          "Tourne le haut jusqu'à ce que l'orange soit au-dessus de l'orange. Puis `R2` le descend.",
          "Amène le vert au-dessus du vert, puis `F2`.",
          "Amène le rouge au-dessus du rouge, puis `L2`.",
          "Le bleu est derrière. Tourne tout le cube avec `y` pour le voir. Il est déjà au-dessus de son centre, donc `R2` le descend. Et voilà la croix !",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement : finir la croix",
        text: [
          "Quelques arêtes blanches sont encore en haut. Aligne d'abord la couleur de côté de chacune avec son centre, puis tourne cette face deux fois.",
          "Regarde toujours la couleur de côté de l'arête, pas le blanc.",
        ],
      },
      mixed: {
        title: "Entraînement : toute la croix",
        text: [
          "Ce cube est complètement mélangé. Mets les quatre arêtes blanches autour du centre jaune, puis descends-les une par une. Prends ton temps et cherche une arête blanche à la fois.",
          "Bloqué ? L'arête est-elle à l'étage du milieu, en bas, ou retournée ? Y a-t-il une autre arête blanche qui gêne ? Les étapes d'avant montrent quoi faire.",
        ],
      },
    },
  },
  corners: {
    title: "2. Coins blancs",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tu regardes encore par en dessous. Maintenant, les quatre coins blancs vont entre les arêtes blanches. Cela termine le premier étage.",
          "Chaque coin a du blanc et deux autres couleurs. Le blanc regarde vers le bas, et les deux autres doivent correspondre aux centres des côtés.",
        ],
      },
      find: {
        title: "Mets le coin au-dessus de sa place finale",
        text: [
          "Trouve un coin avec du blanc à l'étage du haut. Ses deux autres couleurs te disent sa place finale : en bas, entre ces deux centres.",
          "Tourne le haut jusqu'à ce que le coin soit juste au-dessus de cette place, mais pas encore dedans. Tiens le cube pour qu'il soit devant, à droite.",
        ],
        notes: [
          "Blanc, vert et orange : sa place finale est en bas, entre le vert et l'orange. Un tour du haut, et il est juste au-dessus.",
        ],
      },
      once: {
        title: "Quatre mouvements à retenir",
        text: [
          "`R U R' U'` est la séquence la plus utile du cube. Répète-la jusqu'à ce que le coin soit à sa place finale avec le blanc en bas.",
          "Si le blanc regarde à droite, une fois suffit. Ta main droite peut les faire tous, alors on les appelle la main droite.",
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
          "Si l'autocollant blanc regarde en haut, il faut les mêmes quatre mouvements trois fois.",
          "Pas besoin de compter. Répète les mouvements jusqu'à ce que le coin soit bon.",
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
          "Si l'autocollant blanc est face à toi, répète les mouvements cinq fois. Il existe plus court, mais comme ça tu n'as rien de nouveau à apprendre.",
        ],
        notes: [
          "La première fois.",
          "La deuxième fois.",
          "La troisième fois.",
          "La quatrième fois.",
          "La cinquième fois : c'est fait.",
        ],
      },
      stuck: {
        title: "Un coin est coincé en bas",
        text: [
          "Il n'y a pas de coin blanc en haut, mais l'étage n'est pas fini ? Alors un coin est en bas au mauvais endroit, ou mal orienté comme ici.",
          "Tiens-le devant à droite et fais `R U R' U'` une fois pour le sortir. Puis mets-le en place comme avant.",
        ],
        notes: [
          "Une fois, et le coin est en haut.",
          "Maintenant le blanc est en haut, donc fais les mouvements encore trois fois.",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement : un coin",
        text: [
          "Il manque un coin. Tourne le haut jusqu'à ce qu'il soit au-dessus de sa place finale, devant à droite. Puis répète `R U R' U'`.",
          "Pas besoin de compter : la ligne au-dessus des boutons montre combien de fois tu as fait les quatre mouvements.",
        ],
      },
      memory: {
        title: "De mémoire : la main droite",
        text: [
          "Fais les quatre mouvements de la main droite sans les lire. Une fois suffit, et le coin descend à sa place.",
          "Pour t'aider : le côté droit monte, le haut part à gauche, le côté droit redescend, et le haut revient.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : tout l'étage",
        text: [
          "La croix est faite. Place tous les coins blancs. Utilise `y` pour amener l'emplacement vide suivant devant.",
          "Termine toujours les quatre mouvements avant de tourner le cube, sinon la croix se casse.",
        ],
      },
    },
  },
  middle: {
    title: "3. Étage du milieu",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Voici l'étage du milieu. Les centres sont déjà bons, il manque donc seulement quatre arêtes. Ce sont les arêtes sans jaune.",
        ],
      },
      find: {
        title: "À gauche ou à droite ?",
        text: [
          "Trouve une arête sans jaune en haut. Tourne le haut jusqu'à ce que sa couleur de côté corresponde au centre en dessous. Tiens ce côté devant.",
          "Regarde maintenant sa couleur du dessus, et trouve le centre de cette couleur. Il est à droite ? Alors la place finale de l'arête est à droite aussi. Il est à gauche ? Alors elle est à gauche.",
        ],
        notes: [
          "Le vert vient au-dessus du vert. Le dessus est orange, et l'orange est à droite. Sa place finale est donc à droite, entre le vert et l'orange.",
        ],
      },
      right: {
        title: "Vers la droite",
        text: [
          "L'arête s'éloigne d'abord de sa place finale. C'est normal. Le coin blanc sort un moment, et revient avec l'arête.",
        ],
        notes: [
          "Éloigne l'arête, et sors le coin blanc.",
          "Remets le coin et l'arête ensemble.",
        ],
      },
      left: {
        title: "Vers la gauche",
        text: [
          "C'est la même chose en miroir : la gauche à la place de la droite, et chaque mouvement dans l'autre sens.",
        ],
        notes: [
          "Éloigne l'arête, et sors le coin blanc.",
          "Remets le coin et l'arête ensemble.",
        ],
      },
      stuck: {
        title: "Une arête est coincée",
        text: [
          "Ici, toutes les arêtes du haut ont du jaune, mais l'étage du milieu n'est pas fini. L'arête verte et orange est retournée.",
          "Fais les mouvements une fois, comme si tu mettais une arête à cet endroit. Cela la sort. Puis remets-la dans le bon sens.",
        ],
        notes: [
          "N'importe quelle arête entre, et l'arête retournée sort.",
          "Tourne le haut jusqu'à ce que le vert soit au-dessus du vert.",
          "Le dessus est orange, donc elle va à droite. Maintenant elle est résolue.",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement : une arête",
        text: [
          "Aligne d'abord la couleur de côté. Puis décide : à gauche ou à droite ?",
          "À droite : `U R U' R' U' F' U F`. À gauche : `U' L' U L U F U' F'`.",
        ],
      },
      memory: {
        title: "De mémoire : gauche ou droite",
        text: [
          "Le nom en dessous dit laquelle : l'arête à droite ou l'arête à gauche. Maintenant, fais-la sans lire les mouvements.",
          "Pour t'aider : le haut s'éloigne toujours d'abord de la place. Et celle de gauche est celle de droite, vue dans un miroir.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : tout l'étage",
        text: [
          "Place les quatre arêtes. Aligne d'abord la couleur de côté. Puis la couleur du dessus te dit : à gauche ou à droite.",
          "Si toutes les arêtes du haut ont du jaune, il y en a une coincée à l'étage du milieu. Mets n'importe quelle autre arête à cet endroit, et l'arête coincée sort.",
        ],
      },
    },
  },
  yellowCross: {
    title: "4. Croix jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Les deux premiers étages sont finis, et il ne reste que l'étage du haut. On fait d'abord cette croix jaune.",
          "Seuls les autocollants jaunes des arêtes du haut comptent. Les côtés n'ont pas encore besoin de correspondre.",
        ],
      },
      line: {
        title: "Une ligne",
        text: [
          "Regarde seulement les arêtes jaunes en haut. Si elles forment une ligne, tiens-la de gauche à droite et fais ceci une fois.",
          "Pense à un sandwich : `F` et `F'` sont le pain. À l'intérieur, il y a la main droite, les quatre mouvements que tu connais.",
          "Le petit dessin montre le haut vu d'en haut. Une barre jaune à côté est un autocollant jaune sur le côté.",
        ],
        notes: [
          "Tourne l'avant.",
          "Les quatre mouvements que tu connais.",
          "Remets l'avant.",
        ],
      },
      angle: {
        title: "Une forme de L",
        text: [
          "Si deux arêtes jaunes forment un L, tiens-les derrière et à gauche. Puis fais les mêmes mouvements deux fois.",
        ],
        notes: [
          "La première fois donne une ligne.",
          "La deuxième fois donne la croix.",
        ],
      },
      dot: {
        title: "Seulement le centre",
        text: [
          "Si aucune arête n'est jaune en haut, fais les mouvements une fois dans n'importe quelle position. Tu obtiens un L.",
          "Tiens le L derrière et à gauche, et continue comme avant.",
        ],
        notes: [
          "Cela donne un L, devant et à droite.",
          "Tourne le haut pour que le L soit derrière et à gauche. Ou laisse-le, et tourne tout le cube avec `y2`.",
          "Le L devient une ligne.",
          "La ligne devient une croix.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "C'est une ligne, un L ou seulement le centre ? Tiens-le comme il faut, puis utilise `F R U R' U' F'`.",
        ],
      },
      memory: {
        title: "De mémoire : le sandwich",
        text: [
          "Fais le sandwich sans lire ses mouvements, et la croix jaune est là.",
          "Pour t'aider : le pain, la main droite, le pain. Le pain est la face de devant, et à la fin elle revient.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Les deux premiers étages sont faits. Fais la croix jaune avec `F R U R' U' F'`.",
        ],
      },
    },
  },
  yellowEdges: {
    title: "5. Aligner les arêtes jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Les arêtes jaunes doivent correspondre aux centres de leurs côtés. Après ça, il ne reste que les coins.",
          "À partir de maintenant, l'arrière compte aussi. Le cube te montre donc d'abord tous ses côtés, puis il fait les mouvements. Avec ton propre cube, regarde aussi tout autour.",
        ],
      },
      neighbours: {
        title: "Deux arêtes voisines",
        text: [
          "Tourne le haut jusqu'à ce qu'exactement deux arêtes correspondent à leurs centres. Tiens ces deux-là derrière et à droite.",
          "Les mouvements échangent les deux autres. Les cubeurs les appellent le Sune. Puis tourne le haut jusqu'à ce que tout corresponde.",
          "Sur le petit dessin, une flèche montre quelles arêtes échangent leurs places.",
        ],
        notes: [
          "Échange les arêtes de devant et de gauche.",
          "Tourne le haut pour aligner les côtés.",
        ],
      },
      opposite: {
        title: "Deux arêtes opposées",
        text: [
          "Si les deux arêtes qui correspondent sont l'une en face de l'autre, fais les mouvements une fois dans cette position. Ensuite, deux arêtes voisines correspondront.",
        ],
        notes: [
          "Fais les mouvements une fois.",
          "Tourne le haut jusqu'à ce que deux arêtes correspondent.",
          "Tiens-les derrière et à droite.",
          "Refais les mouvements.",
          "Tourne le haut pour aligner les côtés.",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement",
        text: [
          "Tourne le haut jusqu'à ce que deux arêtes correspondent. Tiens-les derrière et à droite, puis utilise `R U R' U R U2 R'`.",
          "Parfois, les quatre correspondent d'un coup. Alors cette étape est déjà faite.",
        ],
      },
      memory: {
        title: "De mémoire : Sune",
        text: [
          "Fais Sune sans lire ses mouvements, et toutes les arêtes jaunes correspondent.",
          "Pour t'aider : le côté droit monte, descend, monte et descend. Entre les deux, le haut tourne toujours dans le même sens. La dernière fois, il tourne deux fois.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "La croix jaune est faite. Aligne ses arêtes avec `R U R' U R U2 R'`.",
        ],
      },
    },
  },
  placeCorners: {
    title: "6. Placer les coins jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, chaque coin jaune va à sa place finale : entre les trois centres de ses couleurs. Ici, tous les quatre y sont.",
          "Deux d'entre eux sont encore mal orientés, avec le jaune sur le côté. Ce n'est pas grave pour l'instant. On corrige ça à la dernière étape.",
        ],
      },
      cycle: {
        title: "Déplacer trois coins",
        text: [
          "Trouve un coin qui est déjà à sa place finale, même s'il est mal orienté. Tiens-le devant à droite.",
          "Les trois autres coins changent de place, et celui-là reste. Les cubeurs appellent ces mouvements le Niklas. Les côtés jouent à tour de rôle : la droite monte, la gauche monte, la droite descend, la gauche descend.",
        ],
        notes: ["Le coin devant à droite reste où il est."],
      },
      twice: {
        title: "Parfois deux fois",
        text: [
          "Si les coins ne sont pas tous à leur place finale après la première fois, refais les mouvements avec le même coin devant à droite.",
          "Si aucun coin n'est à sa place finale, fais les mouvements une fois dans n'importe quelle position. Ensuite, il y en aura un.",
        ],
        notes: [
          "La première fois : ils ne sont pas encore tous à leur place finale.",
          "La deuxième fois met chaque coin à sa place finale.",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement",
        text: [
          "Trouve le coin qui est à sa place finale et tiens-le devant à droite. Puis utilise `U R U' L' U R' U' L`.",
        ],
      },
      memory: {
        title: "De mémoire : Niklas",
        text: [
          "Fais Niklas sans lire ses mouvements, et trois coins vont à leur place finale.",
          "Pour t'aider : d'abord le côté droit monte, puis le gauche. Ensuite le côté droit redescend, puis le gauche. Avant chacun, le haut tourne, d'abord dans un sens, puis dans l'autre.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Toutes les arêtes sont faites. Mets les coins à leur place finale avec `U R U' L' U R' U' L`.",
        ],
      },
    },
  },
  twistCorners: {
    title: "7. Orienter les coins jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Chaque coin est à sa place finale, mais quelques-uns sont encore mal orientés, comme les deux ici. Mets le jaune en haut sur chacun d'eux, et le cube est résolu.",
        ],
      },
      warning: {
        title: "À lire d'abord !",
        text: [
          "Au milieu de cette étape, le cube a l'air cassé, comme ici. C'est normal, et il se répare tout seul à la fin.",
          "Beaucoup de gens abandonnent ici à cause de ça. Suis ces trois règles et ça marche à chaque fois.",
          "1. Tiens le cube de la même façon du début à la fin.",
          "2. Termine toujours les quatre mouvements `R' D' R D`, même si le jaune est déjà en haut.",
          "3. Pour passer au coin suivant, tourne seulement le haut.",
        ],
      },
      two: {
        title: "Deux coins mal orientés",
        text: [
          "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que son autocollant jaune soit en haut.",
          "Pense à un ascenseur : un tour fait descendre le coin, et le suivant le fait remonter. Il faut deux tours si le jaune regarde à droite, et quatre s'il est face à toi.",
        ],
        notes: [
          "Deux tours, et le jaune est en haut. Le reste a l'air cassé : continue.",
          "Tourne seulement le haut, pour amener le prochain coin mal orienté.",
          "Celui-ci demande quatre tours. Les étages du bas sont réparés.",
          "Remets le haut. Résolu !",
        ],
      },
      three: {
        title: "Trois coins mal orientés",
        text: [
          "Avec plus de coins, c'est pareil. Corrige-en un, tourne le haut, corrige le suivant.",
        ],
        notes: [
          "Le premier coin.",
          "Amène le suivant.",
          "Le deuxième coin.",
          "Amène le suivant.",
          "Le troisième coin. Tout se remet en place.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      quiz,
      practice: {
        title: "Entraînement",
        text: [
          "Amène un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Puis tourne seulement le haut.",
        ],
      },
      memory: {
        title: "De mémoire : l'ascenseur",
        text: [
          "Fais l'ascenseur deux fois sans lire ses mouvements. Le reste a l'air cassé un moment, puis le cube est résolu.",
          "Pour t'aider : le côté droit descend, le bas tourne vers la gauche, le côté droit remonte, et le bas revient.",
          MEMORY_HELP,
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
  solve: {
    title: "Ta première résolution",
    steps: {
      full: {
        title: "Résous le cube entier",
        text: [
          "Tu connais maintenant toutes les étapes. Voici un cube mélangé : résous-le du début à la fin.",
          "La liste montre les étapes terminées. Une coche peut disparaître au milieu d'une séquence et revenir à la fin.",
          "Cette façon de résoudre le cube s'appelle la méthode débutant, ou couche par couche. En anglais, c'est “layer by layer”.",
        ],
      },
    },
  },
  shortCross: {
    title: "1. Croix blanche, droit en bas",
    steps: {
      goal: {
        title: "Directement en bas",
        text: [
          "Au niveau 1, les arêtes blanches montent d'abord, puis redescendent. Cela prend environ 11 mouvements. Directement en bas, environ 6 suffisent, et il n'en faut jamais plus de 8.",
          "Il faut un peu d'entraînement, alors ne te presse pas. Si tu es perdu, la méthode que tu connais marche toujours.",
          "Ce niveau mène à CFOP, la méthode de la plupart des cubeurs rapides. Ses quatre lettres sont cross (la croix), F2L, OLL et PLL. Tu vas les découvrir une par une.",
        ],
      },
      middle: {
        title: "Un mouvement suffit",
        text: [
          "Regarde les deux autocollants blancs devant, à l'étage du milieu. Chaque arête est à côté de son propre côté.",
          "Ne monte pas ces arêtes en haut. Un seul tour du côté descend chacune directement.",
        ],
        notes: [
          "Le blanc passe de devant à en bas, et l'orange reste à droite.",
          "La même chose en miroir à gauche.",
        ],
      },
      flippedTop: {
        title: "Retournée en haut",
        text: [
          "L'arête verte est en haut, mais le blanc est face à toi. `F2` la mettrait à l'envers.",
          "Fais-la plutôt passer par l'étage du milieu. L'arête d'en dessous s'écarte un moment, puis revient.",
        ],
        notes: [
          "Amène l'arête à droite.",
          "Maintenant le vert est devant, à côté de son centre. L'arête orange s'est écartée.",
          "`F` descend l'arête verte, avec le blanc en bas.",
          "Ramène l'arête orange.",
        ],
      },
      flippedBottom: {
        title: "Retournée en bas",
        text: [
          "Ici, l'arête verte est à sa place, mais le blanc est face à toi.",
          "L'astuce est de tourner le bas, pour que la bonne place vienne vers l'arête.",
        ],
        notes: [
          "Sors l'arête. Le blanc est toujours devant.",
          "Tourne le bas. La place libre de l'arête verte vient à droite.",
          "Descends l'arête dedans.",
          "Remets le bas. Les quatre arêtes correspondent.",
        ],
      },
      order: {
        title: "Bien placées entre elles",
        text: [
          "Trois arêtes blanches sont en bas, et aucune ne correspond à son centre. Ce n'est pas grave : elles sont dans le bon ordre.",
          "En tournant vers la droite, l'ordre est toujours vert, orange, bleu, rouge. Mets les arêtes dans cet ordre, et tourne le bas une seule fois, à la fin.",
        ],
        notes: [
          "L'arête verte va entre la rouge et l'orange, là où est sa place.",
          "Un tour du bas, et les quatre correspondent.",
        ],
      },
      practice: {
        title: "Entraînement : les derniers mouvements",
        text: [
          "La croix est à quatre mouvements au plus. Trouve d'abord les arêtes blanches, et réfléchis avant de tourner.",
          "Une arête est retournée ? Fais-la passer par l'étage du milieu.",
        ],
      },
      mixed: {
        title: "Entraînement : toute la croix",
        text: [
          "Ce cube est complètement mélangé. Cherche une arête blanche qui ne demande qu'un ou deux mouvements, et commence par elle.",
          "Ensuite, prévois plus avant de commencer : d'abord deux arêtes, plus tard les quatre. La solution de l'application est toujours une des plus courtes.",
        ],
      },
    },
  },
  pairs: {
    title: "2. Paires coin-arête",
    steps: {
      goal: {
        title: "Deux pièces à la fois",
        text: [
          "Au niveau 1, tu plaçais d'abord les coins blancs, puis les arêtes du milieu. Maintenant, tu insères chaque coin avec son arête.",
          "C'est ce qui fait gagner le plus de temps : une résolution complète prend environ 75 mouvements au lieu de 170. On l'appelle souvent F2L, les deux premiers étages.",
          "Il n'y a pas grand-chose à apprendre par cœur. Regarde comment les deux pièces se rejoignent. La place où entre une paire s'appelle un slot.",
        ],
      },
      joinedFront: {
        title: "Une paire formée devant",
        text: [
          "Le coin et l'arête sont l'un à côté de l'autre, et leurs couleurs vont ensemble des deux côtés. C'est une paire formée.",
          "Tiens son slot devant à droite. Ici, la paire est devant, avec le vert en haut : `R U' R'`.",
        ],
        notes: [
          "`R` ouvre le slot.",
          "`U'` amène la paire au-dessus.",
          "`R'` referme, avec la paire dedans.",
        ],
      },
      joinedRight: {
        title: "Une paire formée à droite",
        text: [
          "C'est la même chose en miroir. La paire est à droite, avec l'orange en haut : `F' U F`.",
          "Ta paire est ailleurs en haut ? Tourne d'abord le haut pour l'amener dans une de ces deux positions.",
        ],
        notes: [
          "`F'` ouvre le slot.",
          "`U` amène la paire au-dessus.",
          "`F` referme, avec la paire dedans.",
        ],
      },
      apartBack: {
        title: "Le blanc regarde à droite",
        text: [
          "Le coin est au-dessus de sa place et le blanc regarde à droite. Le coin et l'arête ont des couleurs différentes en haut.",
          "Tourne l'arête vers l'arrière, et `R U R'` les réunit et les insère.",
        ],
        notes: ["Le coin va vers l'arête, et les deux descendent ensemble."],
      },
      apartLeft: {
        title: "Le blanc est face à toi",
        text: [
          "La même chose en miroir : le coin est au-dessus de sa place, le blanc est face à toi, et l'arête est à gauche.",
          "Cette fois, c'est `F' U' F`.",
        ],
        notes: ["Le coin va vers l'arête, et les deux descendent ensemble."],
      },
      whiteUp: {
        title: "Blanc en haut",
        text: [
          "Quand le blanc regarde en haut, tu ne peux pas encore réunir les pièces. Pivote d'abord le coin pour que le blanc soit sur le côté.",
          "Essaie de comprendre au lieu d'apprendre par cœur : tous les autres cas se résolvent comme ça, en revenant à un cas que tu connais.",
        ],
        notes: [
          "Le coin revient avec le blanc sur le côté.",
          "Amène les pièces au cas que tu connais.",
          "Le blanc regarde à droite et l'arête est derrière.",
        ],
      },
      stuck: {
        title: "Une pièce est déjà en bas",
        text: [
          "Parfois, le coin est à sa place mais mal orienté, ou une pièce est coincée ailleurs dans les étages du bas.",
          "Sors-la en trois mouvements, puis résous la paire en haut.",
        ],
        notes: [
          "Sors le coin.",
          "Amène les pièces au cas que tu connais.",
          "Le blanc regarde à droite et l'arête est derrière.",
        ],
      },
      practice: {
        title: "Entraînement : une paire",
        text: [
          "Il manque une paire. Trouve le coin et son arête, et tiens leur place devant à droite.",
          "Formée : `R U' R'` ou `F' U F`. Séparée : `R U R'` ou `F' U' F`.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre paires",
        text: [
          "La croix est faite. Insère les quatre paires. Commence par celle qui a l'air la plus facile.",
          "Va doucement et cherche la paire suivante pendant que tu tournes. Ne pas s'arrêter compte plus que tourner vite.",
        ],
      },
    },
  },
  fastYellowCross: {
    title: "3. Croix jaune, plus vite",
    steps: {
      goal: {
        title: "Ne jamais répéter",
        text: [
          "Tu connais déjà la croix jaune. Avec un algorithme de plus, tu n'auras plus jamais à faire deux fois les mêmes mouvements.",
          "Les cubeurs appellent cette étape et la suivante 2-look OLL : tout le haut devient jaune, et tu le regardes deux fois.",
        ],
      },
      wide: {
        title: "Tourner deux couches",
        text: [
          "Une petite lettre, ou un w après une grande, veut dire : tourne la face avec la tranche du milieu qui est derrière. `f` tourne les deux couches de devant.",
          "Dans les exercices, tu trouveras aussi des boutons pour `r`, `f` et `M`.",
        ],
        notes: ["`f`, c'est `F` avec deux couches.", "`f'` les ramène."],
      },
      angle: {
        title: "Le L d'un seul coup",
        text: [
          "`f R U R' U' f'`",
          "C'est l'algorithme que tu connais, avec `f` à la place de `F`.",
          "Attention : maintenant le L se tient devant et à droite, pas derrière.",
        ],
        notes: [
          "Tourne les deux couches de devant.",
          "Les quatre mouvements que tu connais.",
          "Ramène-les.",
        ],
      },
      dot: {
        title: "Seulement le centre",
        text: [
          "Fais l'algorithme de la ligne, puis celui du L. Pas besoin de tourner le haut entre les deux.",
        ],
        notes: ["D'abord avec `F`.", "Puis avec `f`."],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Ligne, de gauche à droite : `F R U R' U' F'`. L, devant et à droite : `f R U R' U' f'`. Seulement le centre : les deux.",
        ],
      },
      memory: {
        title: "De mémoire : le grand sandwich",
        text: [
          "Fais le grand sandwich sans lire ses mouvements, et le L devient la croix jaune.",
          "Pour t'aider : c'est le sandwich que tu connais, mais avec du pain plus épais. Le pain est la face de devant avec la tranche du milieu qui est derrière. Son bouton est `f`.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: ["Les deux premiers étages sont faits. Fais la croix jaune."],
      },
    },
  },
  yellowFace: {
    title: "4. La face jaune",
    steps: {
      goal: {
        title: "Sept cas",
        text: [
          "Maintenant, tous les autocollants jaunes passent en haut avec un seul algorithme. Les côtés n'ont pas encore besoin de correspondre.",
          "Compte d'abord les coins jaunes en haut. Un : c'est un Sune ou un Antisune. Deux : phares, T ou nœud papillon. Aucun : deux côtés ou un côté.",
          "Apprends un cas à la fois, et ne commence le suivant que quand tu n'as plus besoin de réfléchir.",
          "C'est la deuxième moitié de 2-look OLL.",
        ],
      },
      sune: {
        title: "Un coin : Sune",
        text: [
          "`R U R' U R U2 R'`",
          "Tu connais ces mouvements du niveau 1. Tiens le coin jaune devant à gauche. Si le jaune est alors face à toi à droite, c'est un Sune.",
        ],
        notes: ["Six quarts de tour et un demi-tour, d'une traite."],
      },
      antisune: {
        title: "Un coin : Antisune",
        text: [
          "`R U2 R' U' R U' R'`",
          "Si le jaune n'est pas face à toi dans cette position, c'est un Antisune. Tiens le coin jaune derrière à droite.",
          "C'est le Sune, à l'envers.",
        ],
        notes: ["Les mouvements du Sune dans l'ordre inverse, chacun annulé."],
      },
      headlights: {
        title: "Deux coins : phares",
        text: [
          "`R2 D R' U2 R D' R' U2 R'`",
          "Deux autocollants jaunes regardent du même côté, comme les phares d'une voiture. Tiens-les devant.",
        ],
        notes: ["Jusqu'au premier `U2`.", "D'ici à la fin."],
      },
      tShape: {
        title: "Deux coins : T",
        text: [
          "`r U R' U' r' F R F'`",
          "Les deux coins jaunes sont du même côté : tiens-les à droite. Les deux autres regardent devant et derrière.",
        ],
        notes: [
          "Comme `R U R' U'`, mais avec deux couches au début.",
          "Ramène les deux couches et termine.",
        ],
      },
      bowTie: {
        title: "Deux coins : nœud papillon",
        text: [
          "`F' r U R' U' r' F R`",
          "Les deux coins jaunes sont en diagonale. Tiens le cube pour que le jaune soit face à toi devant à droite.",
          "Ce sont les mouvements du T, mais le `F'` vient en premier.",
        ],
        notes: [
          "Le dernier mouvement du T est maintenant le premier.",
          "La même chose que dans le T.",
          "Et la même fin, sans `F'`.",
        ],
      },
      twoSides: {
        title: "Aucun coin : deux côtés",
        text: [
          "`R U R' U R U' R' U R U2 R'`",
          "Deux autocollants jaunes regardent à gauche et deux à droite.",
        ],
        notes: [
          "Ça commence comme le Sune.",
          "La partie en plus au milieu.",
          "Et ça finit comme le Sune.",
        ],
      },
      oneSide: {
        title: "Aucun coin : un côté",
        text: [
          "`R U2 R2 U' R2 U' R2 U2 R`",
          "Un seul côté a deux autocollants jaunes. Tiens-le à gauche. Les autres regardent devant et derrière.",
        ],
        notes: [
          "Le début.",
          "Deux fois la même chose : `U' R2`.",
          "La fin est comme le début, à l'envers.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Combien de coins sont jaunes en haut ? Trouve le cas, tiens-le comme il faut et fais son algorithme.",
          "Pas de souci si tu dois en revoir un : utilise « Montre-moi ».",
        ],
      },
      memory: {
        title: "De mémoire : Antisune",
        text: [
          "Fais l'Antisune sans lire ses mouvements, et tout le haut est jaune.",
          "Pour t'aider : comme dans le Sune, le côté droit monte, descend, monte et descend. Mais entre les deux, le haut tourne dans l'autre sens. Et il tourne deux fois la première fois, pas la dernière.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "La croix jaune est faite. Mets tous les autocollants jaunes en haut.",
        ],
      },
    },
  },
  lastCorners: {
    title: "5. Les derniers coins",
    steps: {
      goal: {
        title: "Seulement deux cas",
        text: [
          "Le haut est jaune. Maintenant, les coins doivent correspondre aux centres. Il n'y a que deux cas.",
          "Regarde les côtés : est-ce que l'un d'eux a deux coins de la même couleur ?",
          "Les cubeurs appellent cette étape et la suivante 2-look PLL : les dernières pièces vont à leur place finale, et tu regardes deux fois.",
        ],
      },
      same: {
        title: "Deux de la même couleur",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "Tiens à gauche le côté avec les deux coins assortis. Les mouvements échangent les deux coins de droite.",
          "Si les quatre côtés ont des coins assortis, cette étape est déjà faite : tourne le haut jusqu'à ce qu'ils correspondent.",
        ],
        notes: [
          "Les quatre mouvements que tu connais.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`, et les coins sont bons.",
        ],
      },
      diagonal: {
        title: "Aucun côté assorti",
        text: [
          "`F R U' R' U' R U R' F' R U R' U' R' F R F'`",
          "C'est l'algorithme le plus long du niveau 2, mais tu n'en as pas souvent besoin. Tu peux le faire depuis n'importe quel côté.",
          "C'est trop pour l'instant ? Fais le premier algorithme depuis n'importe quel côté : ensuite, tu trouveras un côté assorti.",
        ],
        notes: [
          "`F R U' R' U'`",
          "`R U R' F'`",
          "Les quatre mouvements que tu connais.",
          "La même fin que le T : `R' F R F'`.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Cherche un côté avec deux coins de la même couleur, et tiens-le à gauche. À la fin, tourne le haut jusqu'à ce que les coins correspondent.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: ["Tout le haut est jaune. Mets les coins à leur place."],
      },
    },
  },
  lastEdges: {
    title: "6. Les dernières arêtes",
    steps: {
      goal: {
        title: "Les quatre dernières arêtes",
        text: [
          "Seules les quatre dernières arêtes peuvent encore être fausses, et il n'y a que quatre cas. Après, le cube est résolu.",
          "C'est la deuxième moitié de 2-look PLL.",
        ],
      },
      middle: {
        title: "La tranche du milieu",
        text: [
          "`M` tourne la tranche entre la gauche et la droite, dans le même sens que `L`. Les cubeurs l'appellent le M slice.",
          "Sur un vrai cube, pousse-la par derrière avec ton annulaire. Les centres bougent aussi, mais ils reviennent.",
        ],
        notes: [
          "`M` descend l'avant.",
          "`M'` le ramène.",
          "`M2` est un demi-tour.",
        ],
      },
      frontToRight: {
        title: "Trois arêtes : devant va à droite",
        text: [
          "`M2 U M U2 M' U M2`",
          "Un côté est terminé : tiens-le derrière. Regarde l'arête de devant. Si sa couleur va à droite, fais ces mouvements.",
        ],
        notes: [
          "Chaque `U` tourne dans le sens des aiguilles d'une montre.",
          "Le milieu : `U2`.",
          "Et retour.",
        ],
      },
      frontToLeft: {
        title: "Trois arêtes : devant va à gauche",
        text: [
          "`M2 U' M U2 M' U' M2`",
          "Si l'arête de devant va à gauche, seul le sens du haut change : `U'` au lieu de `U`.",
        ],
        notes: [
          "Chaque `U'` tourne dans le sens contraire des aiguilles d'une montre.",
          "Le milieu : `U2`.",
          "Et retour.",
        ],
      },
      opposite: {
        title: "Quatre arêtes : côtés opposés",
        text: [
          "`M2 U M2 U2 M2 U M2`",
          "Aucun côté n'est terminé, et l'arête de devant va derrière.",
        ],
        notes: ["`M2 U M2`", "Le milieu : `U2`.", "Encore `M2 U M2`."],
      },
      neighbours: {
        title: "Quatre arêtes : voisines",
        text: [
          "`M' U M2 U M2 U M' U2 M2 U'`",
          "Aucun côté n'est terminé, et chaque arête va juste à côté. Tiens le cube pour que l'arête de devant aille à gauche.",
        ],
        notes: [
          "`M' U M2 U`",
          "`M2 U M' U2`",
          "`M2`, et le dernier `U'` aligne tout.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Un côté est terminé ? Tiens-le derrière et regarde l'arête de devant. Sinon, regarde où doit aller l'arête de devant.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: ["Les coins sont faits. Termine le cube !"],
      },
    },
  },
  solveFaster: {
    title: "Ta résolution plus rapide",
    steps: {
      full: {
        title: "Résous avec la nouvelle méthode",
        text: [
          "Voici un cube mélangé. Utilise ce que tu as appris : croix, paires, et quatre étapes courtes pour le haut.",
          "Fais la croix blanche directement en bas, sans passer d'abord par le haut. Prévois-la avant ton premier mouvement.",
        ],
      },
    },
  },
  freePairs: {
    title: "Des paires de partout",
    steps: {
      goal: {
        title: "Garde le cube immobile",
        text: [
          "Jusqu'ici, tu tournais le cube entier pour amener chaque place devant à droite. Après chaque rotation, il faut retrouver tes pièces.",
          "Ici, tu apprends à insérer des paires aux trois autres places aussi, et quoi faire quand une pièce est déjà en bas.",
        ],
      },
      left: {
        title: "Devant à gauche",
        text: [
          "Le miroir de ce que tu connais. Une paire formée devant s'insère avec `L' U L`.",
          "Quand le blanc regarde à gauche et que l'arête est derrière, `L' U' L` les réunit et les insère.",
        ],
        notes: [
          "`L'` ouvre la place à gauche.",
          "`U` amène la paire au-dessus.",
          "`L` referme, avec la paire dedans.",
        ],
      },
      back: {
        title: "Derrière",
        text: [
          "Une paire formée derrière s'insère avec `R' U R` à droite, ou `L U' L'` à gauche.",
          "Quand le blanc regarde sur le côté et que l'arête est devant, c'est `R' U' R` à droite, ou `L U L'` à gauche.",
          "Tu ne vois pas l'arrière, mais les couleurs du haut t'en disent assez.",
        ],
        notes: [
          "La paire orange et bleu est derrière, avec le bleu en haut. Elle s'insère à droite.",
          "La paire rouge et bleu est à droite. Amène-la derrière.",
          "Elle s'insère à gauche.",
        ],
      },
      cornerIn: {
        title: "Le coin est déjà dedans",
        text: [
          "Le coin est bon, et seule son arête est en haut. Tu connais ce cas : c'est l'étage du milieu du niveau 1.",
          "Regarde-le de nouveau : les quatre premiers mouvements forment une paire !",
        ],
        notes: [
          "Le coin sort et rejoint l'arête.",
          "La paire rentre d'un seul bloc.",
        ],
      },
      edgeIn: {
        title: "L'arête est déjà dedans",
        text: [
          "L'arête est bonne, et son coin est au-dessus avec le blanc en haut.",
          "Fais `R U R'` trois fois, avec `U'` entre les deux.",
        ],
        notes: [
          "L'arête sort.",
          "Maintenant le blanc regarde à droite et l'arête est derrière.",
          "Le cas que tu connais.",
        ],
      },
      bothIn: {
        title: "L'arête est retournée",
        text: [
          "Les deux pièces sont à leur place, mais l'arête est à l'envers. C'est un des cas les plus longs.",
          "Suis les trois parties : sors-les, réunis-les, insère-les.",
        ],
        notes: [
          "Les deux pièces sortent.",
          "Cela forme une paire à droite.",
          "`F' U F` l'insère.",
        ],
      },
      practice: {
        title: "Entraînement : une paire",
        text: [
          "Il manque une paire, à n'importe laquelle des quatre places. Essaie de la résoudre sans tourner le cube entier.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre paires",
        text: [
          "Avant chaque paire, regarde toutes les pièces du haut et choisis la paire la plus facile, où que soit sa place.",
          "Tu as encore le droit de tourner le cube entier. Essaie juste de le faire moins souvent.",
        ],
      },
    },
  },
  lookAhead: {
    title: "Regarder en avance : le lookahead",
    steps: {
      pauses: {
        title: "Les pauses coûtent le plus",
        text: [
          "Une résolution de 70 mouvements à deux mouvements par seconde prend 35 secondes. Avec huit pauses de trois secondes, elle en prend 59.",
          "Tu n'as donc pas encore besoin de mains plus rapides. Il faut connaître tes prochains mouvements avant la fin des derniers.",
          "Le secret a l'air bizarre : tourne plus lentement, pour que tes yeux aient le temps de chercher la paire suivante. Les cubeurs appellent ça le lookahead.",
        ],
      },
      next: {
        title: "Ne regarde pas tes mains",
        text: [
          "Tu connais bien `R U' R'`, alors tes mains peuvent le faire seules. Profite de ce temps pour regarder les autres pièces.",
          "Avant de commencer, trouve la paire rouge et vert. Elle est derrière, déjà formée. Où va-t-elle aller ?",
        ],
        notes: [
          "La première paire rentre. Regarde la paire rouge et vert passer de derrière à gauche.",
          "Tu sais où elle est, alors enchaîne tout de suite : amène-la devant.",
          "Et insère-la. Aucune pause !",
        ],
      },
      mixed: {
        title: "Entraînement : quatre paires, sans se presser",
        text: [
          "La croix est faite. Cherche la première paire aussi longtemps que tu veux : le chronomètre ne démarre qu'à ton premier mouvement.",
          "Puis tourne lentement et régulièrement, et cherche la paire suivante pendant que tu tournes. L'application montre ta plus longue pause. Essaie de la raccourcir à chaque fois.",
        ],
      },
      flow: {
        title: "Entraînement : de la croix aux paires",
        text: [
          "Prévois toute la croix avant ton premier mouvement. Tu pourras alors chercher la première paire pendant que tu la fais.",
          "Continue avec les quatre paires. Beaucoup de gens s'arrêtent le plus longtemps juste après la croix. Et toi ?",
        ],
      },
    },
  },
  lastPieces: {
    title: "Les dernières pièces d'un seul coup",
    steps: {
      goal: {
        title: "Un algorithme au lieu de deux",
        text: [
          "Tu termines le cube en deux étapes : d'abord les coins, puis les arêtes. Un seul algorithme peut faire les deux. Les cubeurs les appellent les algorithmes PLL.",
          "Il y en a 21, et tu en connais déjà six. Les autres viennent par lots de trois. Prends un lot à la fois, et utilise-le quelques jours avant le suivant.",
          "Tu peux t'arrêter à n'importe quel lot. Pour un cas que tu ne connais pas encore, tes deux étapes marchent toujours.",
        ],
      },
      known: {
        title: "Tu connais déjà le T",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "C'est ton algorithme pour deux coins assortis. Il échange aussi toujours deux arêtes. Dans ce cas, c'est exactement ce qu'il faut au cube, donc il est résolu d'un coup.",
          "Regarde bien les mouvements. Les trois algorithmes de ton premier lot sont faits avec eux.",
        ],
        notes: [
          "Les quatre mouvements que tu connais.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`. Retiens cette fin !",
        ],
      },
      look: {
        title: "Cherche un côté terminé",
        text: [
          "Quand le haut est jaune, cherche d'abord un côté avec trois autocollants de la même couleur. Ici, il est à droite.",
          "Puis regarde n'importe quel autre côté. Ses deux coins sont pareils ? Alors seules les arêtes sont fausses, et tu sais quoi faire.",
          "Deux autocollants voisins vont ensemble ? C'est un J. Les trois sont différents ? C'est le F.",
        ],
      },
    },
  },
  finishedSide: {
    title: "Lot 1 : un côté terminé",
    steps: {
      jRight: {
        title: "J de la main droite",
        text: [
          "`R U R' F' R U R' U' R' F R2 U' R'`",
          "Tiens le côté terminé à gauche. Devant, les deux autocollants assortis sont à droite, loin du côté terminé.",
          "C'est le T, mais tu commences par sa fin : d'abord `R U R' F'`, puis le T jusqu'à y revenir.",
        ],
        notes: [
          "La fin du T vient en premier.",
          "Maintenant le T depuis son début : les quatre mouvements.",
          "`R' F R2`, comme dans le T.",
          "`U' R'`, et il ne reste que le haut.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      jLeft: {
        title: "J de la main gauche",
        text: [
          "`L' U' L F L' U' L U L F' L2 U L`",
          "Tiens le côté terminé à droite. Devant, les deux autocollants assortis sont à gauche.",
          "C'est l'autre J en miroir : ta main gauche fait ce que faisait ta main droite. Fais les deux lentement, l'un après l'autre.",
        ],
        notes: [
          "`R U R' F'` en miroir.",
          "Les quatre mouvements en miroir.",
          "`L F' L2`",
          "`U L`, et il ne reste que le haut.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      f: {
        title: "Le F",
        text: [
          "`R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`",
          "Tiens le côté terminé à gauche. Sur tous les autres côtés, les trois autocollants sont différents.",
          "Il a l'air long, mais tu n'apprends que le début et la fin. Entre les deux, c'est le T sans son dernier mouvement.",
        ],
        notes: [
          "Le début est nouveau : `R' U' F'`.",
          "À partir d'ici, c'est le T : les quatre mouvements.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R'`. Le T finirait par `F'`, mais pas cette fois.",
          "La fin : `U R` annule le début.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Un côté est terminé. Regarde les autres : une paire, c'est un J, et aucune paire, c'est le F. Pour un J, trouve la main : avec le côté terminé à gauche, une paire loin de lui est pour la main droite.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "C'est comme dans une vraie résolution : tout le haut est jaune, et n'importe lequel des 21 cas peut venir. C'est un de tes trois nouveaux ? Termine d'un seul coup ! Sinon, fais tes deux étapes.",
        ],
      },
    },
  },
  onlyCorners: {
    title: "Lot 2 : seulement les coins",
    steps: {
      look: {
        title: "Deux paires au même coin",
        text: [
          "Cette fois, aucun côté n'est terminé, mais regarde le coin devant à gauche. Il va avec l'arête voisine des deux côtés. Fais glisser le cube pour voir aussi le côté gauche.",
          "Ce coin et les quatre arêtes sont bons. Seuls les trois autres coins doivent changer de place. C'est un A.",
          "Il y en a deux, alors trouve le côté avec deux coins assortis. Ici, il est derrière. Dans l'autre, il est à droite.",
        ],
      },
      aBack: {
        title: "A : coins assortis derrière",
        text: [
          "`R' F R' B2 R F' R' B2 R2`",
          "Tiens le bon coin devant à gauche. Tu fais `R' B2 R` deux fois, avec `F'` entre les deux.",
          "Sur un vrai cube, beaucoup de gens le basculent d'abord avec `x`. Alors `F` devient `U` et `B2` devient `D2`, ce qui est plus facile pour les doigts.",
        ],
        notes: [
          "Le début : `R' F`.",
          "`R' B2 R`. Retiens ces trois-là.",
          "`F'` annule ton `F`.",
          "Encore les trois mêmes. Le dernier `R` devient `R2`, car il annule aussi ton premier mouvement.",
        ],
      },
      aRight: {
        title: "A : coins assortis à droite",
        text: [
          "`R2 B2 R F R' B2 R F' R`",
          "Tiens de nouveau le bon coin devant à gauche.",
          "C'est le premier A joué à l'envers : le dernier mouvement vient en premier, et chaque mouvement tourne dans l'autre sens.",
        ],
        notes: [
          "Les trois mouvements, mais ils commencent par `R2`.",
          "`F`",
          "`R' B2 R`, comme avant.",
          "La fin : `F' R`.",
        ],
      },
      e: {
        title: "Le E",
        text: [
          "Rien ne va ensemble, sur aucun côté : pas de paire, et pas deux coins pareils. Seul le E est comme ça.",
          "Regarde le coin devant à droite. Il doit avoir la couleur de l'arête de devant. Sinon, tourne le haut une fois.",
          "`R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`",
        ],
        notes: [
          "Le début, puis tourne le cube entier avec `y`.",
          "Les quatre mouvements que tu connais.",
          "Et encore.",
          "Une dernière fois sans `U'`, puis ramène le cube.",
          "La fin annule le début.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Y a-t-il un coin avec une paire des deux côtés ? Alors c'est un A : tiens ce coin devant à gauche, et trouve les deux coins assortis.",
          "Rien ne va ensemble ? Alors c'est le E.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "N'importe lequel des 21 cas peut venir. Avec deux lots, tu peux finir plus de la moitié des cubes d'un seul coup. Pour les autres, fais tes deux étapes.",
          "Attention à l'un d'eux : un coin avec deux paires, mais aucun côté avec deux coins assortis. Ce n'est pas un A. Il arrive dans le prochain lot.",
        ],
      },
    },
  },
  countPairs: {
    title: "Lot 3 : une paire ou deux",
    steps: {
      look: {
        title: "Compte les paires",
        text: [
          "Trouve le côté avec deux coins assortis et tiens-le devant. Ici, il a deux coins verts.",
          "Maintenant, compte les paires sur les autres côtés. Il n'y en a qu'une : elle est à gauche, et elle touche l'avant. C'est un R.",
          "Des paires qui touchent l'avant des deux côtés ? C'est le T, et tu le connais. Une paire qui ne touche pas l'avant est un G, qui vient dans un autre lot.",
        ],
      },
      rRight: {
        title: "R de la main droite",
        text: [
          "La paire touche l'avant à gauche.",
          "`R' U2 R U2 R' F R U R' U' R' F' R2`",
          "Tes quatre mouvements sont encore au milieu. `R' F` vient avant eux, et `R' F' R2` après eux.",
        ],
        notes: [
          "Le début est nouveau : `R' U2 R U2`.",
          "`R' F`",
          "Les quatre mouvements que tu connais.",
          "La fin : `R' F' R2`, et il ne reste que le haut.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      rLeft: {
        title: "R de la main gauche",
        text: [
          "La paire touche l'avant à droite.",
          "`L U2 L' U2 L F' L' U' L U L F L2`",
          "C'est l'autre R en miroir, tout comme les deux J. Fais les deux lentement, l'un après l'autre.",
        ],
        notes: [
          "`R' U2 R U2` en miroir.",
          "`L F'`",
          "Les quatre mouvements en miroir.",
          "La fin : `L F L2`.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      v: {
        title: "Le V",
        text: [
          "Un coin a une paire des deux côtés, comme un A. Mais aucun côté n'a deux coins assortis.",
          "Tiens le bon coin devant à gauche : `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
          "Au lieu de `U' y`, beaucoup de gens tournent les deux étages du bas ensemble. Cela s'écrit `d'`, et ça fait la même chose.",
        ],
        notes: [
          "Le début, puis tourne le cube entier avec `y`.",
          "`R' F' R2`",
          "`U' R' U`",
          "La fin : `R' F R F`.",
          "Tourne le haut jusqu'à ce que tout corresponde.",
        ],
      },
      y: {
        title: "Le Y : tu le connais déjà",
        text: [
          "Encore deux paires et pas de coins assortis, mais les paires sont à des coins différents.",
          "Tiens une paire devant à gauche. L'autre est alors sur le côté droit, derrière.",
          "C'est ton algorithme pour les coins sans côté assorti. Tenu comme ça, il termine aussi les arêtes : `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
        ],
        notes: [
          "Le début : `F R U' R' U'`.",
          "`R U R' F'`",
          "Les quatre mouvements que tu connais.",
          "La fin : `R' F R F'`. Les coins et les arêtes sont faits !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Y a-t-il deux coins assortis sur un côté ? Tiens-les devant. Ta main est celle du côté sans la paire.",
          "Sinon, regarde les deux paires. Au même coin, c'est le V, et à des coins différents, c'est le Y.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "N'importe lequel des 21 cas peut venir. Avec trois lots, tu peux finir trois cubes sur quatre d'un seul coup. Pour les autres, fais tes deux étapes.",
          "Ne te presse pas. Regarde d'abord deux ou trois côtés, et dis le nom du cas avant de tourner.",
        ],
      },
    },
  },
  firstGs: {
    title: "Lot 4 : les deux premiers G",
    steps: {
      look: {
        title: "Reconnaître un G",
        text: [
          "Trouve le côté avec deux coins assortis. Cette fois, tiens-le à gauche. Ici, il a deux coins rouges.",
          "Il y a une paire, mais elle ne touche pas le côté gauche. C'est un G. Il y en a quatre, et la place de la paire te dit lequel c'est.",
          "Les G sont les cas les plus difficiles. Alors apprends-en deux maintenant et deux dans le prochain lot.",
        ],
      },
      gFront: {
        title: "G : la paire est devant",
        text: [
          "Tiens les coins assortis à gauche. La paire est devant.",
          "`R2 U R' U R' U' R U' R2 U' D R' U R D'`",
          "Au début, seuls le côté droit et le haut tournent. Puis le haut et le bas tournent ensemble, ce qui est nouveau.",
        ],
        notes: [
          "Le début : `R2 U R' U`.",
          "`R' U' R U' R2`",
          "Tourne le haut et le bas ensemble, comme un seul mouvement.",
          "`R' U R`",
          "`D'` ramène le bas.",
        ],
      },
      gRightBack: {
        title: "G : la paire est à droite",
        text: [
          "Encore les coins assortis à gauche. La paire est sur le côté droit, derrière.",
          "`R' U' R U D' R2 U R' U R U' R U' R2 D`",
          "C'est le premier G joué à l'envers. Un seul mouvement change de place : `D` vient maintenant à la fin au lieu du début.",
        ],
        notes: [
          "`R' U R` à l'envers.",
          "Le haut et le bas ensemble, dans l'autre sens.",
          "`R2 U R' U`, comme le début du premier G.",
          "`R U' R U' R2`",
          "`D` ramène le bas.",
        ],
      },
      nRight: {
        title: "N de la main droite",
        text: [
          "Chaque côté a une paire, et elle est toujours à droite. C'est un N. Tu peux tenir n'importe quel côté devant.",
          "Tu n'as besoin de rien de nouveau : fais `R U R' U`, puis tout le J de la main droite, puis `U2 R U' R'`.",
          "Il est long, mais il ne vient qu'une fois sur 72 cubes.",
        ],
        notes: [
          "Le début : `R U R' U`.",
          "Maintenant tout le J que tu connais.",
          "`U2`",
          "La fin : `R U' R'`.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Chaque côté a une paire ? C'est le N.",
          "Sinon, tiens les deux coins assortis à gauche. Une paire devant, c'est le premier G, et une paire sur le côté droit, c'est le deuxième.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Avec quatre lots, tu peux finir sept cubes sur huit d'un seul coup. Pour les autres, fais tes deux étapes.",
          "Il manque encore deux des quatre G. Si la paire est derrière, ou sur le côté droit devant, attends le prochain lot.",
        ],
      },
    },
  },
  lastGs: {
    title: "Lot 5 : les deux derniers G",
    steps: {
      look: {
        title: "Tout dans l'autre sens",
        text: [
          "Voici encore les coins assortis à gauche, mais la paire est derrière. Fais glisser le cube pour la voir.",
          "Les deux derniers G sont les deux premiers en miroir, avec l'avant et l'arrière échangés. Tu tournes donc les mêmes côtés, mais chaque mouvement va dans l'autre sens.",
          "C'est le dernier lot. Après, tu connais les 21 cas !",
        ],
      },
      gBack: {
        title: "G : la paire est derrière",
        text: [
          "`R2 U' R U' R U R' U R2 U D' R U' R' D`",
          "Coins assortis à gauche, paire derrière. C'est le G avec la paire devant, avec chaque mouvement dans l'autre sens.",
        ],
        notes: [
          "`R2 U' R U'`",
          "`R U R' U R2`",
          "Le haut et le bas ensemble.",
          "`R U' R'`",
          "`D` ramène le bas.",
        ],
      },
      gRightFront: {
        title: "G : la paire est à droite, devant",
        text: [
          "`R U R' U' D R2 U' R U' R' U R' U R2 D'`",
          "Coins assortis à gauche. La paire est encore sur le côté droit, mais maintenant elle est devant.",
          "C'est le G avec la paire à droite derrière, avec chaque mouvement dans l'autre sens.",
        ],
        notes: [
          "`R U R'`",
          "Le haut et le bas ensemble.",
          "`R2 U' R U'`, comme le début de l'autre nouveau G.",
          "`R' U R' U R2`",
          "`D'` ramène le bas.",
        ],
      },
      nLeft: {
        title: "N de la main gauche",
        text: [
          "Chaque côté a une paire, et elle est toujours à gauche.",
          "C'est l'autre N en miroir : `L' U' L U'`, puis tout le J de la main gauche, puis `U2 L' U L`.",
        ],
        notes: [
          "Le début : `L' U' L U'`.",
          "Maintenant tout le J de la main gauche.",
          "`U2`",
          "La fin : `L' U L`.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Chaque côté a une paire ? C'est le N.",
          "Sinon, tiens les deux coins assortis à gauche. La paire est derrière, ou sur le côté droit devant ?",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: [
          "Maintenant, tu connais tous les cas. Quand le haut est jaune, un seul algorithme termine le cube, toujours.",
          "Personne ne les retient tous d'un coup. La révision du jour les ramène au bon moment : quelques minutes par jour suffisent.",
        ],
      },
    },
  },

  ...topLessons,
  ...cornerLessons,
  ...winterLessons,
  ...miniLessons,
  ...pyramidLessons,
  ...bigLessons,
  ...yauLessons,
  ...hugeLessons,
  ...hugeYauLessons,
  ...blindLessons,
};
