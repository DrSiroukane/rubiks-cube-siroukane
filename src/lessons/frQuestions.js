// The French words of the questions, which belong to fr.js.
import { getHour } from "./clock.js";

export const quiz = {
  title: "Tu le trouves ?",
  text: [
    "Réponds en touchant le cube. Fais-le glisser pour voir les autres côtés. Prends ton temps : une mauvaise réponse n'est pas grave.",
  ],
};

const KINDS = {
  1: "C'est un centre : il a 1 autocollant.",
  2: "C'est une arête : elle a 2 autocollants.",
  3: "C'est un coin : il a 3 autocollants.",
};

const MEANINGS = {
  R: "right, la droite",
  L: "left, la gauche",
  U: "up, le haut",
  D: "down, le bas",
  F: "front, l'avant",
  B: "back, l'arrière",
};

const sayHour = (move) => `le 12 va vers le ${getHour(move)}`;

const WRONG_HOUR =
  "Pas là. Une lettre seule : le 12 va vers le 3. Avec un `'`, il va vers le 9, et avec un `2`, vers le 6.";

const sayKind = ({ count }) => KINDS[count];

export const makeQuestions = (nameColours) => {
  const betweenCentres = ({ piece }) =>
    `Pas là. Ses couleurs sont ${nameColours(piece)}. Trouve les centres de ces couleurs : sa place finale est entre eux.`;

  return {
    corner: {
      ask: "Touche un coin.",
      right: "Oui ! Un coin a 3 autocollants.",
      wrong: sayKind,
    },
    edge: {
      ask: "Touche une arête.",
      right: "Oui ! Une arête a 2 autocollants.",
      wrong: sayKind,
    },
    centre: {
      ask: "Touche un centre.",
      right:
        "Oui ! Un centre a 1 autocollant, et il ne change jamais de place.",
      wrong: sayKind,
    },
    topLayer: {
      ask: "Touche une pièce de l'étage du haut.",
      right: "Oui ! L'étage du haut est celui du centre jaune.",
      wrong:
        "Cette pièce est plus bas. Trouve le centre jaune, et touche une pièce à côté.",
    },
    edgePlace: {
      ask: ({ piece }) =>
        `L'arête ${nameColours(piece)} s'allume. Où est-elle quand le cube est résolu ? Touche cette place.`,
      right:
        "Oui ! Sa place finale est entre les deux centres de ses couleurs.",
      wrong: betweenCentres,
    },
    letter: {
      ask: ({ letter }) =>
        `Touche la face que \`${letter}\` fait tourner. Si tu ne la vois pas, fais glisser le cube.`,
      right: ({ letter }) =>
        `Oui ! \`${letter}\` vient de l'anglais ${MEANINGS[letter]}.`,
      wrong: ({ letter }) =>
        `Pas cette face. \`${letter}\` vient de l'anglais ${MEANINGS[letter]}.`,
    },
    clock: {
      ask: ({ move }) =>
        `Où va le 12 avec \`${move}\` ? Touche ce nombre sur le cube.`,
      right: ({ move }) => `Oui ! Avec \`${move}\`, ${sayHour(move)}.`,
      wrong: WRONG_HOUR,
    },
    hiddenClock: {
      ask: ({ move, letter }) =>
        `Maintenant sans nombres. Imagine l'horloge sur la face \`${letter}\`, avec le 12 en haut. Touche l'arête où va le 12 avec \`${move}\`.`,
      right: ({ move }) => `Oui ! Avec \`${move}\`, ${sayHour(move)}.`,
      wrong: ({ letter }) =>
        `${WRONG_HOUR} Regarde \`${letter}\` bien en face.`,
    },
    whiteEdge: {
      ask: "Touche une arête avec du blanc.",
      right: "Oui ! C'est une des quatre arêtes blanches.",
      wrong: ({ count }) =>
        count === 2
          ? "C'est bien une arête, mais elle n'a pas de blanc."
          : `${KINDS[count]} Cherche du blanc sur une arête.`,
    },
    flippedPetal: {
      ask: "Une arête blanche de l'étage du haut est retournée. Touche-la.",
      right:
        "Oui ! Son autocollant blanc est sur le côté. Il devrait être en haut.",
      wrong:
        "Pas celle-là. Cherche une arête de l'étage du haut avec le blanc sur le côté, et pas dessus.",
    },
    petal: {
      ask: "Regarde les couleurs de côté des arêtes blanches en haut. L'une d'elles est déjà au-dessus de son propre centre. Touche-la.",
      right:
        "Oui ! Sa couleur de côté correspond au centre en dessous. Cette face peut maintenant tourner deux fois.",
      wrong:
        "Pas celle-là. Compare la couleur de côté de chaque arête blanche avec le centre en dessous. Fais glisser le cube pour voir les quatre.",
    },
    whiteCorner: {
      ask: "Touche un coin blanc de l'étage du haut.",
      right: "Oui ! Tu peux mettre ce coin à sa place finale.",
      wrong: ({ count }) =>
        count === 3
          ? "Ce coin n'a pas de blanc, ou il n'est pas à l'étage du haut."
          : `${KINDS[count]} Cherche du blanc sur un coin.`,
    },
    cornerPlace: {
      ask: ({ piece }) =>
        `Le coin ${nameColours(piece)} s'allume. Où est-il quand le cube est résolu ? Touche cette place.`,
      right:
        "Oui ! À sa place finale, le blanc est en bas, et les deux autres couleurs correspondent aux centres des côtés.",
      wrong:
        "Pas là. Quand le cube est résolu, le blanc est en bas. Regarde les deux autres couleurs, et trouve la place entre ces deux centres.",
    },
    noYellow: {
      ask: "Touche une arête de l'étage du haut sans jaune.",
      right: "Oui ! Sa place finale est à l'étage du milieu.",
      wrong:
        "Pas celle-là. Regarde les arêtes de l'étage du haut. Les deux autocollants comptent : celui du dessus et celui du côté.",
    },
    middlePlace: {
      ask: ({ piece }) =>
        `L'arête ${nameColours(piece)} s'allume. Où est-elle quand le cube est résolu ? Touche cette place.`,
      right:
        "Oui ! Sa place finale est à l'étage du milieu, entre ses deux centres.",
      wrong: betweenCentres,
    },
    matchingEdge: {
      ask: "Touche une arête de l'étage du haut qui correspond au centre en dessous.",
      right: "Oui ! Sa couleur de côté est la même que celle de ce centre.",
      wrong:
        "Pas celle-là. Compare la couleur de côté de chaque arête du haut avec le centre en dessous.",
    },
    placedCorner: {
      ask: "Un coin jaune est déjà à sa place finale. Touche-le.",
      right: "Oui ! Il est entre les centres de ses couleurs.",
      wrong:
        "Pas celui-là. Les trois couleurs du coin doivent être celles des trois faces autour de lui, même s'il est mal orienté.",
    },
    twistedCorner: {
      ask: "Touche un coin encore mal orienté.",
      right: "Oui ! Son autocollant jaune n'est pas en haut.",
      wrong:
        "Pas celui-là. Regarde les coins du haut : sur un coin mal orienté, le jaune est sur le côté.",
    },
    workingCorner: {
      ask: "Où tiens-tu un coin mal orienté pour faire `R' D' R D` ? Touche cette place.",
      right:
        "Oui ! En haut, devant à droite. Pour le coin suivant, tu tournes seulement le haut.",
      wrong: "Pas là. C'est à l'étage du haut, près de ta main droite.",
    },
  };
};
