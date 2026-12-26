// All the Arabic words. They have the same structure as en.js, where the comments
// are. Moves go between backticks, and what is written from left to right without
// them goes into keepLeftToRight.
import { bigLessons, makeBigExplanations } from "./arBig.js";
import {
  blindExplanations,
  blindLessons,
  blindUi,
  makeBlindQuestions,
} from "./arBlind.js";
export { coach } from "./arCoach.js";
export { sheet } from "./arSheet.js";
import { hugeLessons, makeHugeExplanations } from "./arHuge.js";
import { hugeYauLessons, makeHugeYauExplanations } from "./arHugeYau.js";
import { makeMiniExplanations, miniLessons } from "./arMini.js";
import { makeQuestions, quiz } from "./arQuestions.js";
import { cornerCases, cornerExplanations, cornerLessons } from "./arCorners.js";
import { topCases, topExplanations, topLessons } from "./arWholeTop.js";
import { winterCases, winterExplanations, winterLessons } from "./arWinter.js";
import {
  ownPyramid,
  pyramidExplanations,
  pyramidLessons,
  pyramidQuestions,
} from "./arPyramid.js";
import { makeYauExplanations, yauLessons } from "./arYau.js";

// Two signs that nobody sees. Without them, the ' of R' is on the wrong side.
const keepLeftToRight = (text) => `\u2066${text}\u2069`;

// The same words for every exercise from memory.
const MEMORY_HELP =
  "تمتلئ الخانات في الأسفل مع كل حركة صحيحة. توقفت؟ المصباح يبيّن الحركة التالية.";

export const ui = {
  // Beside the cube, on a computer.
  contents: "الدروس والخطوات",
  keysHelp: {
    title: "بلوحة المفاتيح",
    turn: "تدوير جانب",
    turnCorner: "تدوير زاوية",
    otherWay: "في الاتجاه الآخر",
    oneMove: "حركة واحدة إلى الخلف أو إلى الأمام",
    space: "المسافة",
    play: "تشغيل أو إيقاف مؤقت",
  },
  // A lesson for a whole room.
  coach: {
    tip: "تقدّم بالسهم → أو بجهاز التحكم في العروض، وارجع بالسهم ←. يشغّل مفتاح المسافة كل الحركات، ويملأ F5 الشاشة.",
  },
  lesson: "الدرس",
  levels: [
    "المستوى 0: تعرّف على المكعب",
    "المستوى 1: أول حلّ لك",
    "المستوى 2: حلّ أسرع",
    "المستوى 3: الإنهاء دفعة واحدة",
    "المستوى 4: كل الأصفر دفعة واحدة",
    "2x2: أول حلّ لك",
    "2x2: حلّ أسرع",
    "4x4: أول حلّ لك",
    "5x5: أول حلّ لك",
    "4x4: حلّ أسرع",
    "إضافي: الزوايا دفعة واحدة",
    "5x5: حلّ أسرع",
    "إضافي: الزوج الأخير يفعل أكثر",
    "دون نظر: الأحرف",
    "دون نظر: مكعب 2x2",
    "دون نظر: الحوافّ",
    "دون نظر: المفاجآت",
    "دون نظر: مكعب 3x3 كامل",
    "دون نظر: الحوافّ أسرع",
    "دون نظر: زاويتان معًا",
    "دون نظر: حافتان معًا",
    "دون نظر: أنصاف الحوافّ في 4x4",
    "دون نظر: المراكز في 4x4",
    "دون نظر: مكعب 4x4 كامل",
    "دون نظر: مراكز الحوافّ في 5x5",
    "دون نظر: مكعب 5x5 كامل",
    "Pyraminx: أول حلّ لك",
  ],
  language: "اللغة",
  step: (number, total) => `الخطوة ${number} من ${total}`,
  steps: "الخطوات",
  goToStep: (number, title) => `اذهب إلى الخطوة ${number}: ${title}`,
  done: "تمّ",
  clearProgress: "امسح تقدّمي",
  confirmClear:
    "هل تريد حذف كل العلامات ونتائج المدرّب وأوقات الحلّ؟ لا يمكن التراجع عن ذلك.",
  back: "السابق",
  next: "التالي",
  // A label on the cube.
  front: "الأمام",
  yourTurn: "دورك",
  solveForTick: "حُلّه لتحصل على ✓",
  watchForTick: "شاهد كل الحركات لتحصل على ✓",
  watched: "شاهدتها كلها",
  topFromAbove: "الأعلى كما يُرى من فوق",
  turnMode: (name) => `ما الذي يديره الإصبع أو الفأرة: ${name}`,
  turnModes: {
    faces: "الأوجه فقط، والوسط مقفل",
    layers: "أي طبقة، والوسط أيضًا",
    wide: "طبقتان معًا: R تصبح r، وتُكتب أيضًا Rw",
  },
  bigTurnModes: {
    layers: "أي طبقة. والطبقة المجاورة لوجه تأخذ ذلك الوجه معها",
    wide: "طبقتان معًا: R تصبح r، وتُكتب أيضًا Rw",
  },
  lockedHints: {
    faces: "الوسط مقفل. المس القفل لفتحه.",
    wide: "ابدأ على طبقة خارجية لتدير طبقتين.",
  },
  otherSide: "انظر من الجهة الأخرى",
  // The light bulb while the app makes the moves.
  focus: {
    title: "عندما يدير التطبيق المكعب، أظهِر",
    lights: {
      all: "القطع والأسهم",
      pieces: "القطع فقط",
      arrows: "الأسهم فقط",
      off: "لا شيء",
    },
  },
  hint: {
    label: "تلميح: أي القطع؟",
    moveLabel: "تلميح: أي حركة؟",
    offLabel: "إيقاف التلميح",
    on: "هذه هي القطع التالية. اسحب في مكان فارغ لتنظر من كل الجهات، أو المس مرة أخرى لترى الحركة التالية.",
    move: (notation) => `الحركة التالية: ${keepLeftToRight(notation)}`,
    back: (notation) =>
      `هذا يبعدك عن الحل. ارجع بالحركة ${keepLeftToRight(notation)}`,
    off: "أُوقف التلميح.",
  },
  // Opens "My own cube".
  lostWithRealCube: "هل ضعت مع مكعبك الحقيقي؟",
  lostWithRealPyramid: "هل ضعت مع هرمك الحقيقي؟",
  withoutHint: "أحسنت! جرّب الآن مكعبًا آخر دون الضوء.",
  // A whole cube that was solved without the light and without its moves.
  alone: {
    label: "حُلّ دون مساعدة",
    praise: "حللته دون أي مساعدة!",
    task: "جرّب الآن مكعبًا دون أي مساعدة، لتفوز بالكأس",
  },
  // Making an algorithm without reading its moves.
  memory: {
    wrong: "ليست هذه. تراجع عنها وجرّب غيرها.",
    again: "مرة أخرى",
    withoutHint: "أحسنت! والآن مرة أخرى، دون الضوء.",
    places: (count, total) => `الحركات الصحيحة: ${count} من ${total}`,
  },
  question: {
    left: (count) =>
      count === 1 ? "السؤال الأخير" : `الأسئلة الباقية: ${count}`,
    next: "السؤال التالي",
    comesBack: "سيعود هذا السؤال في النهاية.",
    shown: "الإجابة تضيء الآن بالأخضر. المسها.",
    allDone: "أجبت عن كل الأسئلة. يمكنك أن تتابع!",
    again: "ابدأ من جديد",
    forTick: "أجب عن الكل لتحصل على ✓",
  },
  middleNotNeeded: "لا تحتاج هنا إلى طبقات الوسط.",
  pauses: (count, time) => `الحركات: ${count} · أطول توقّف: ${time} ث`,
  makeTheseMoves: "قم بهذه الحركات:",
  wellDone: "أحسنت!",
  tryAnother: "جرّب غيره",
  showMoves: "أرني",
  tryMyself: "دعني أحاول",
  stages: "المراحل",
  goToStage: (title) => `اذهب إلى المرحلة ${title}`,
  method: "الطريقة",
  speed: (name) => `السرعة: ${name}`,
  speeds: { slow: "بطيء", normal: "عادي", fast: "سريع" },
  restart: "من البداية",
  previousMove: "الحركة السابقة",
  nextMove: "الحركة التالية",
  play: "تشغيل",
  pause: "إيقاف",
  moves: "الحركات",
  times: (number, total) => `المرة ${number} من ${total}`,
  blind: blindUi,
  algorithms: {
    rightHand: "اليد اليمنى",
    leftHand: "اليد اليسرى",
    sandwich: "الشطيرة",
    bigSandwich: "الشطيرة الكبيرة",
    edgeRight: "الحافة إلى اليمين",
    edgeLeft: "الحافة إلى اليسار",
    lift: "المصعد",
    sune: "Sune",
    antisune: "Antisune",
    niklas: "Niklas",
    cornerSwap: "التبديل",
    longMoves: "الحركات الطويلة",
  },
  goToMove: (number, notation) =>
    `اذهب إلى الحركة ${number}: ${keepLeftToRight(notation)}`,
  scramble: "اخلط",
  solve: "حُلّ",
  status: {
    solving: "جارٍ البحث عن حلّ…",
    // For the 5x5, on a phone.
    solvingLong: "قد يستغرق هذا نصف دقيقة في المرة الأولى.",
    start: "اخلط، أو أدر بإصبعك",
    startWithMouse: "اخلط، أو اسحب بالفأرة لتدير",
    undoing: (number, total, notation) =>
      `التراجع عن الحركة ${number} من ${total}: ${keepLeftToRight(notation)}`,
    move: (number, total, notation) =>
      `الحركة ${number} من ${total}: ${keepLeftToRight(notation)}`,
    nextMove: (number, total, notation) =>
      `الحركة التالية ${number} من ${total}: ${keepLeftToRight(notation)}`,
    solvedIn: (total) => `تمّ الحلّ. عدد الحركات: ${total}`,
    solved: "تمّ الحلّ!",
    yourMoves: (total) => `حركاتك: ${total}`,
  },
  turnTheCube: "أزرار الحركات",
  // They open and close like the keyboard of a phone.
  turnKeys: {
    show: "أظهر أزرار الحركات",
    hide: "أخفِ الأزرار",
    wrong: (notation) =>
      `الحركة التالية هي ${keepLeftToRight(notation)}. ولتسلك طريقًا آخر، اسحب بإصبعك أو بالفأرة.`,
  },
  turn: (notation) => `أدر ${keepLeftToRight(notation)}`,
  // The corners of a pyramid, and their tips.
  pyramidLayers: {
    U: "الزاوية العلوية",
    L: "الزاوية اليسرى",
    R: "الزاوية اليمنى",
    B: "الزاوية الخلفية",
    u: "الرأس العلوي",
    l: "الرأس الأيسر",
    r: "الرأس الأيمن",
    b: "الرأس الخلفي",
    y: "الهرم كله، مثل U",
  },
  layers: {
    U: "الوجه العلوي",
    D: "الوجه السفلي",
    L: "الوجه الأيسر",
    R: "الوجه الأيمن",
    F: "الوجه الأمامي",
    B: "الوجه الخلفي",
    M: "طبقة الوسط، بين اليسار واليمين",
    E: "طبقة الوسط، بين الأعلى والأسفل",
    S: "طبقة الوسط، بين الأمام والخلف",
    x: "المكعب كله، مثل R",
    y: "المكعب كله، مثل U",
    z: "المكعب كله، مثل F",
    r: "الطبقتان على اليمين",
    l: "الطبقتان على اليسار",
    u: "الطبقتان العلويتان",
    d: "الطبقتان السفليتان",
    f: "الطبقتان الأماميتان",
    b: "الطبقتان الخلفيتان",
    "2R": "الطبقة الثانية من اليمين",
    "2L": "الطبقة الثانية من اليسار",
    "2U": "الطبقة الثانية من الأعلى",
    "2D": "الطبقة الثانية من الأسفل",
    "2F": "الطبقة الثانية من الأمام",
  },
  clockwise: (layer) => `${layer}، مع عقارب الساعة`,
  counterClockwise: (layer) => `${layer}، عكس عقارب الساعة`,
  enterFullscreen: "ملء الشاشة",
  exitFullscreen: "الخروج من ملء الشاشة",
  cubeFailed: "عذرًا، تعذّر عرض المكعب.",
  backToMainMenu: "العودة إلى القائمة الرئيسية",
  whichCube: "أي مكعب",
  cubeSize: (size) => `${size}x${size}`,
  methods: {
    beginner: "مبتدئ",
    fast: "أسرع",
    full: "خبير",
    computer: "الحاسوب",
  },
};

export const app = {
  name: "Cubeable",
  loading: {
    title: "جارٍ التحميل…",
    failed:
      "لم يمكن تحميل هذا الجزء من التطبيق. تحقّق من اتصالك بالإنترنت، ثم حاول مرة أخرى.",
    again: "حاول مرة أخرى",
  },
  mainMenu: "القائمة الرئيسية",
  // على جهاز فيه كل الملفات.
  offline: {
    title: "يعمل بدون إنترنت",
    text: "كل شيء موجود الآن على هذا الجهاز. لذلك يمكنك فتح هذا الموقع في الحافلة أو في الطائرة، على العنوان نفسه كالمعتاد. أضفه إلى الإشارات المرجعية لتجده بسرعة.",
    inOwnWindow:
      "كل شيء موجود الآن على هذا الجهاز. لذلك يُفتح التطبيق أيضًا في الحافلة أو في الطائرة.",
  },
  // وضع الموقع على الشاشة الرئيسية.
  install: {
    title: "ثبّت التطبيق",
    why: "عندها تصبح له أيقونته ونافذته الخاصة، مع مساحة أكبر للمكعب. إنه مجاني وصغير جدًا.",
    button: "تثبيت",
    // لأجهزة iPhone و iPad، بكلمات قائمتها.
    byHand:
      "في المتصفح، اضغط على مشاركة: المربع الذي فيه سهم يصعد. ثم اختر «إضافة إلى الشاشة الرئيسية». افتح الأيقونة الجديدة مرة واحدة وأنت متصل بالإنترنت.",
    takeProgress:
      "يبدأ التطبيق الجديد فارغًا. لتأخذ تقدّمك معك، اضغط هنا على «احفظ تقدّمي»، وهناك على «استرجع تقدّمي».",
  },
  // النسخة الاحتياطية في Google Drive الخاص بالمستخدم.
  drive: {
    title: "نسخة احتياطية في Google Drive",
    why: "احتفظ بتقدّمك في Google Drive الخاص بك. إذا اشتريت هاتفًا جديدًا، فاختر حساب Google نفسه ليعود كل شيء.",
    connect: "اربط Google Drive",
    what: "يحفظ التطبيق دروسك وأوقاتك وأرقامك القياسية ومراجعاتك اليومية وأيام تدريبك ومكعبك أنت وإعداداتك.",
    hidden:
      "يوضع كل ذلك في مجلد مخفي في Google Drive لا يفتحه إلا هذا التطبيق. ولا يستطيع التطبيق رؤية ملفاتك الأخرى.",
    tap: "يخبرك التطبيق عندما تكون النسخة جاهزة. عندها يكفي أن تضغط مرة واحدة.",
    privacy: "ماذا يحدث لبياناتي؟",
    choose: "اختر حساب Google",
    goOn: "متابعة",
    notNow: "ليس الآن",
    working: "لحظة من فضلك…",
    account: "الحساب:",
    none: "لا توجد نسخة بعد",
    last: (date) => `آخر نسخة: ${date}`,
    now: "انسخ الآن",
    saved: "تم! تقدّمك محفوظ في Google Drive الخاص بك.",
    nothing: "تم ربط Google Drive. ستأتي أول نسخة بعد أول تمرين لك.",
    howOften: "كم مرة؟",
    every: {
      daily: "كل يوم",
      weekly: "كل أسبوع",
      monthly: "كل شهر",
      never: "أبدًا",
    },
    due: {
      daily: "نسخة اليوم جاهزة.",
      weekly: "نسخة هذا الأسبوع جاهزة.",
      monthly: "نسخة هذا الشهر جاهزة.",
    },
    later: "لاحقًا",
    bringBack: "استرجع نسخة",
    usedBefore: "هل استعملت التطبيق من قبل؟ استرجع تقدّمك",
    sameAccount: "اختر حساب Google الذي استعملته لحفظ نسختك.",
    found: "وجدنا تقدّمك!",
    pick: "اضغط على نسخة لاسترجاعها. ستُضاف إلى ما هو موجود على هذا الجهاز، فلا يضيع شيء.",
    thisDevice: "من هذا الجهاز",
    otherDevice: "من جهاز آخر",
    contents: (numSteps, numSolves) =>
      `الخطوات المنجزة: ${numSteps} · الحلول الموقوتة: ${numSolves}`,
    disconnect: "افصل Google Drive",
    confirmDisconnect:
      "هل تريد فصل Google Drive؟ لن يحفظ التطبيق نسخًا أخرى. أما النسخ الموجودة فتبقى في Google Drive الخاص بك.",
    offer: {
      text: "لقد تعلّمت الكثير! هل تريد أن تحافظ عليه ليوم تشتري فيه هاتفًا جديدًا؟",
      yes: "أرني كيف",
      no: "لا، شكرًا",
    },
    errors: {
      offline:
        "لا يردّ Google Drive. تأكد من اتصالك بالإنترنت ثم حاول مرة أخرى.",
      blocked:
        "لم يسمح المتصفح بفتح نافذة Google. اسمح بالنوافذ لهذا الموقع ثم حاول مرة أخرى.",
      closed:
        "أُغلقت نافذة Google قبل الأوان. لم يتغيّر شيء. يمكنك أن تحاول مرة أخرى.",
      refused:
        "لم يسمح Google للتطبيق بالدخول. حاول مرة أخرى، واسمح له باستعمال مجلده الخاص.",
      full: "امتلأ Google Drive الخاص بك. أفرغ بعض المساحة ثم حاول مرة أخرى. آخر نسخة لك ما زالت محفوظة.",
      failed: "لم ينجح ذلك. حاول مرة أخرى بعد قليل. لم يضع شيء.",
      noBackup:
        "لا توجد نسخة في حساب Google هذا. ربما استعملت حسابًا آخر؟ حاول مرة أخرى واختر ذلك الحساب.",
    },
  },
  // التقدّم في ملف.
  backup: {
    title: "حافظ على تقدّمك",
    why: "تقدّمك محفوظ في هذا المتصفح فقط. لن تجده في هاتف جديد أو بعد مسح بيانات المتصفح. لذلك احفظه من وقت لآخر في ملف، واحتفظ بهذا الملف.",
    // عندما توجد أيضًا نسخة في Google Drive.
    orFile:
      "يمكنك أيضًا أن تحتفظ بتقدّمك في ملف. لا يحتاج ذلك إلى حساب ولا إلى إنترنت.",
    save: "احفظ تقدّمي",
    saved: "الملف موجود مع التنزيلات. يمكنك أيضًا أن ترسله إلى نفسك.",
    unsaved:
      "تقدّمك آمن ما دام التطبيق مفتوحًا، لكن هذا الجهاز لا يستطيع حفظه الآن. ربما امتلأت ذاكرته. لتحتفظ به، احفظه في ملف أو أفرغ بعض المساحة.",
    understood: "حسنًا",
    bringBack: "استرجع تقدّمي",
    isBack: "عاد تقدّمك! أُضيف إلى ما كان موجودًا هنا، ولم يضع شيء.",
    wrongFile:
      "هذا الملف ليس من هذا التطبيق. اختر الملف الذي يبدأ اسمه بـ rubiks-cube.",
  },
  // عدد أيام التدريب، ولا ينقص أبدًا.
  days: {
    today: (count) => `أيام التدريب: ${count}. أحسنت اليوم!`,
    notYet: (count) =>
      `أيام التدريب حتى الآن: ${count}. تمرين واحد اليوم يضيف يومًا آخر.`,
    welcomeBack: (count) => `أهلًا بعودتك! لم يضع شيء. أيام تدريبك: ${count}.`,
    lastDays: "الأيام السبعة الأخيرة",
  },
  settings: {
    title: "الإعدادات",
    close: "إغلاق",
    colours: "الألوان",
    themes: { system: "تلقائي", light: "فاتح", dark: "داكن" },
    system: "الوضع التلقائي يتبع هاتفك أو حاسوبك.",
    textSize: "حجم النص",
    textSizes: { normal: "عادي", large: "كبير", largest: "كبير جدًا" },
    // For people who mix up some of the colours.
    sound: "نقرة خفيفة مع كل حركة",
    signs: "رموز على الملصقات",
    offOn: { off: "لا", on: "نعم" },
    wideLetters: "كتابة لفّة طبقتين معًا",
    others: "الملصقات التي لا تهمّ بعد",
    othersLooks: { grey: "رمادية في الدروس", dim: "ألوان خافتة دائمًا" },
    othersWhileSolving:
      "عندما تحل مكعبًا كاملًا، تكون ألوانها خافتة دائمًا، ليشبه المكعب مكعبًا حقيقيًا.",
  },
  backToMenu: "العودة إلى القائمة",
  tabs: {
    teach: "علّم",
    learn: "تعلّم",
    practise: "تدرّب",
    solve: "حُلّ",
    me: "أنا",
  },

  // The first card, for somebody who has never been here.
  firstVisit: {
    title: "حُلّ مكعبك الأول",
    text: "من الصفر، خطوة صغيرة في كل مرة، على مكعب يمكنك تدويره. هل لديك مكعب حقيقي؟ أمسكه بيدك. مجاني، بلا إعلانات وبلا حساب.",
    mixed: "مكعبي مخلوط",
    known: "أعرف كيف أحلّه",
  },
  startHere: "ابدأ من هنا",
  // An installed app has no button of the browser for this.
  refresh: "أعد تحميل التطبيق",
  newVersion: { text: "نسخة جديدة من التطبيق جاهزة.", open: "افتحها" },
  // Below a list that only shows where the user is.
  showLess: "أظهر أقل",
  showAllLessons: (count) => `أظهر كل الدروس (${count})`,
  showAllExercises: (count) => `أظهر كل التمارين (${count})`,
  showAllLevels: "أظهر كل المستويات",
  whereYouStopped: "حيث توقّفت",
  start: "ابدأ",
  continue: "تابع",
  puzzle: (size) => `مكعب ${size}x${size}`,
  blindfolded: "دون نظر",
  blindfoldedFor: "لمن يعرف كيف يحلّ مكعبًا",
  blindPuzzle: (size) => `${size}x${size} دون نظر`,
  pyramid: "الهرم (Pyraminx)",
  puzzleBefore: {
    blind3: "ابدأ بمكعب 2x2 دون نظر، ففيه تتعلّم الأحرف والزوايا.",
    blind4: "ابدأ بمكعب 3x3 دون نظر، حتى M2. ستحتاج إليها هنا.",
    blind5: "ابدأ بمكعب 4x4 دون نظر. كل ما فيه تقريبًا يعود هنا.",
  },
  lessonsDone: (count, total) => `الدروس المكتملة: ${count} من ${total}`,
  stepsDone: (count, total) => `الخطوات: ${count} من ${total}`,
  exercisesDone: (count, total) => `التمارين المحلولة: ${count} من ${total}`,
  exercisesLeft: (count) => `تمارين للحلّ: ${count}`,

  practiseIntro: "كل تمارين الدروس، مع مكعب جديد في كل مرة.",

  screens: {
    learn3: { title: "تعلّم" },
    learn2: { title: "تعلّم" },
    learn4: { title: "تعلّم" },
    learn5: { title: "تعلّم" },
    learnblind2: { title: "تعلّم" },
    learnblind3: { title: "تعلّم" },
    learnblind4: { title: "تعلّم" },
    learnblind5: { title: "تعلّم" },
    trainer: { title: "مدرّب الخوارزميات" },
    review: { title: "المراجعة اليومية" },
    pairs: { title: "أزواج الأحرف: الزوايا" },
    edgePairs: { title: "أزواج الأحرف: الحوافّ" },
    own: {
      title: "مكعبي أنا",
      details: "أدخل ألوانه، وشاهد كيف يُحلّ خطوة بخطوة. وللهرم أيضًا.",
    },
    own2: { title: "مكعبي أنا" },
    own3: { title: "مكعبي أنا" },
    own4: { title: "مكعبي أنا" },
    own5: { title: "مكعبي أنا" },
    ownpyraminx: { title: "هرمي أنا" },
    replay2: { title: "حلّ هذه الخلطة" },
    replay3: { title: "حلّ هذه الخلطة" },
    replay4: { title: "حلّ هذه الخلطة" },
    replay5: { title: "حلّ هذه الخلطة" },
    cube3: {
      title: "مكعب 3x3",
      details: "اخلطه وأدره، وشاهد كيف يُحلّ خطوة بخطوة",
    },
    cube2: {
      title: "مكعب 2x2",
      details: "زوايا فقط: اخلطه وأدره، وشاهد كيف يُحلّ",
    },
    cubepyraminx: {
      title: "الهرم (Pyraminx)",
      details: "4 أوجه فقط: اخلطه وأدره، وشاهد كيف يُحلّ",
    },
    cube4: {
      title: "مكعب 4x4",
      details: "أدر طبقة أو طبقتين، وشاهد كيف يصبح 3x3",
    },
    cube5: {
      title: "مكعب 5x5",
      details: "ابنِ مراكز أكبر وحوافّ أطول",
    },
    example: {
      title: "ساحة التجربة",
      details: "أي حجم، مع كل الإعدادات",
    },
  },

  yourProgress: "تقدّمك",
  about: "حول التطبيق",
  trademark:
    "Rubik’s Cube علامة تجارية لمالكها. هذا التطبيق مستقل: لم يصنعه المالك ولم يوافق عليه.",
  credits: "مبني على rubiks-cube من Jonathan Taylor.",
  license: "الرخصة",
};

export const trainer = {
  title: "مدرّب الخوارزميات",
  intro: "حُلّ حالات عشوائية مع قياس الوقت. الحالات الصعبة عليك تعود أكثر.",
  start: "ابدأ التدريب",
  chooseCases: "اختر الحالات",
  chosen: (count, total) => `الحالات المختارة: ${count} من ${total}`,
  all: "الكل",
  none: "لا شيء",
  chooseAll: (title) => `اختر الكل: ${title}`,
  chooseNone: (title) => `لا تختر شيئًا: ${title}`,
  best: (time) => `الأفضل: ${time} ث`,
  notSolvedYet: "لم تُحلّ بعد",
  level: (level, max) => `الإتقان: ${level} من ${max}`,

  time: "الوقت",
  newBest: "رقم شخصي جديد!",
  tooManyMoves: (count, needed) =>
    `عدد حركات حلّك: ${count}. الخوارزمية تحتاج إلى ${needed} فقط، فحاول أن تتذكرها في المرة القادمة.`,
  solvedAfterHelp: "جيد. ستعود هذه الحالة قريبًا.",

  pairs: {
    titles: { corners: "أزواج الأحرف: الزوايا", m2: "أزواج الأحرف: الحوافّ" },
    intros: {
      corners:
        "زاويتان بخوارزمية واحدة، للحل دون نظر. اختر الأحرف الأولى. لا يكون الجديد أكثر من خمسة أزواج في كل مرة.",
      m2: "حافتان بخوارزمية واحدة، للحل دون نظر. اختر الأحرف الأولى. لا يكون الجديد أكثر من خمسة أزواج في كل مرة.",
    },
    firstLetters: "الأحرف الأولى",
    learned: (count, total) => `الأزواج التي تعلّمتها: ${count} من ${total}`,
    start: "تدرّب على الأزواج",
    name: (one, other) => `${one} و ${other}`,
    goals: {
      corners: "اقرأ الحرفين بدءًا من A، وحلّهما معًا.",
      m2: "اقرأ الحرفين بدءًا من U، وحلّهما معًا.",
    },
  },

  goals: {
    fastYellowCross: "اصنع علامة الزائد الصفراء.",
    yellowFace: "اجعل كل الملصقات الصفراء في الأعلى.",
    lastCorners: "ضع الزوايا في أماكنها.",
    lastEdges: "ضع الحوافّ الأخيرة في أماكنها.",
    lastPieces: "أنهِ المكعب بخوارزمية واحدة.",
    wholeTop: "اجعل الأعلى كله أصفر بخوارزمية واحدة.",
    topCorners: "اجعل الأعلى أصفر وحُلّ زواياه دفعة واحدة.",
    winterTop: "أدخل الزوج الأخير واجعل الأعلى كله أصفر.",
    miniTop: "اجعل الأعلى كله أصفر.",
    miniEnds: "أنهِ الطبقتين بخوارزمية واحدة.",
    bigEdges: "أكمل الحافتين الأخيرتين.",
    yauRest: "أنهِ المكعب.",
    hugeSides: "أكمل المركزين الأخيرين.",
    hugeLast: "أكمل الحوافّ الأخيرة.",
    hugeYauSides: "أكمل المراكز وأبقِ الحوافّ البيضاء معًا.",
    hugeYauRest: "ضع الحوافّ الأخيرة في أماكنها.",
  },
  cases: {
    "fastYellowCross/line": "خط",
    "fastYellowCross/angle": "شكل L",
    "fastYellowCross/dot": "المركز فقط",
    "yellowFace/sune": "Sune",
    "yellowFace/antisune": "Antisune",
    "yellowFace/headlights": "المصابيح",
    "yellowFace/tShape": "T",
    "yellowFace/bowTie": "ربطة الفراشة",
    "yellowFace/twoSides": "جانبان",
    "yellowFace/oneSide": "جانب واحد",
    "lastCorners/same": "اثنتان بلون واحد",
    "lastCorners/diagonal": "لا جانب متطابق",
    "lastEdges/frontToRight": "الأمامية تذهب يمينًا",
    "lastEdges/frontToLeft": "الأمامية تذهب يسارًا",
    "lastEdges/opposite": "جانبان متقابلان",
    "lastEdges/neighbours": "حوافّ متجاورة",
    "lastPieces/jRight": "J، اليد اليمنى (Jb)",
    "lastPieces/jLeft": "J، اليد اليسرى (Ja)",
    "lastPieces/f": "F",
    "lastPieces/aBack": "A، الزاويتان المتطابقتان في الخلف (Aa)",
    "lastPieces/aRight": "A، الزاويتان المتطابقتان على اليمين (Ab)",
    "lastPieces/e": "E",
    "lastPieces/rRight": "R، اليد اليمنى (Rb)",
    "lastPieces/rLeft": "R، اليد اليسرى (Ra)",
    "lastPieces/v": "V",
    "lastPieces/y": "Y",
    "lastPieces/gFront": "G، الزوج في الأمام (Ga)",
    "lastPieces/gRightBack": "G، الزوج على اليمين، في الخلف (Gb)",
    "lastPieces/nRight": "N، اليد اليمنى (Na)",
    "lastPieces/gBack": "G، الزوج في الخلف (Gc)",
    "lastPieces/gRightFront": "G، الزوج على اليمين، في الأمام (Gd)",
    "lastPieces/nLeft": "N، اليد اليسرى (Nb)",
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
    "miniTop/headlights": "المصابيح",
    "miniTop/tShape": "T",
    "miniTop/bowTie": "ربطة الفراشة",
    "miniTop/twoSides": "جانبان فيهما مصابيح",
    "miniTop/oneSide": "مصابيح، ولا أصفر في الأعلى",
    "miniEnds/onePair": "طبقة مكتملة، وزوج واحد",
    "miniEnds/noPair": "طبقة مكتملة، ولا زوج",
    "miniEnds/twoPairs": "زوج في كلتا الطبقتين",
    "miniEnds/pairAbove": "زوج في طبقة واحدة فقط",
    "miniEnds/noPairs": "لا زوج في الطبقتين",
    "bigEdges/pair": "النصفان في الأعلى",
    "bigEdges/over": "نصف في الأعلى ونصف في الأسفل",
    "yauRest/flip": "حافة واحدة مقلوبة",
    "yauRest/swap": "حافتان متبادلتان",
    "yauRest/both": "واحدة مقلوبة، ثم اثنتان متبادلتان",
    "hugeSides/corner": "قطعة ركن واحدة",
    "hugeSides/side": "قطعة جانب واحدة",
    "hugeLast/exchange": "بدّل جزأين خارجيين",
    "hugeLast/over": "اقلب حافة، ثم بدّل",
    "hugeLast/flip": "الأجزاء الخارجية مقلوبة",
    "hugeYauSides/back": "قطعة خاطئة في الأمام على اليمين",
    "hugeYauSides/front": "قطعة خاطئة في الخلف على اليسار",
    "hugeYauRest/frontToRight": "الأمامية تذهب يمينًا",
    "hugeYauRest/frontToLeft": "الأمامية تذهب يسارًا",
    "hugeYauRest/opposite": "جانبان متقابلان",
    "hugeYauRest/neighbours": "حوافّ متجاورة",
  },
};

export const review = {
  title: "المراجعة اليومية",
  toDo: (count) =>
    `حالات للمراجعة حتى لا تنساها: ${count}. المدة نحو ${Math.ceil(count / 2)} د.`,
  start: "ابدأ المراجعة",
  left: (count) => `الباقي: ${count}`,
  done: "انتهيت لهذا اليوم!",
  next: (days, count) =>
    `الحالات التي ستعود ${days === 1 ? "غدًا" : `بعد ${days} أيام`}: ${count}.`,
  enough:
    "ما تحلّه دون مساعدة يعود بعد مدة أطول فأطول. بضع دقائق في اليوم تكفي.",
  close: "إنهاء",
};

export const own = {
  pyramid: ownPyramid,
  allSides: "كل الأوجه",
  sides: {
    F: "الأمام",
    R: "اليمين",
    B: "الخلف",
    L: "اليسار",
    U: "الأعلى",
    D: "الأسفل",
  },
  sideTitle: (number, side) => `الوجه ${number} من 6: ${side}`,
  howToHold: {
    normal: {
      F: "أمسك المكعب والمركز الأخضر أمامك، والأصفر في الأعلى.",
      R: "أدر المكعب كله إلى اليسار. يصبح المركز البرتقالي أمامك، ويبقى الأصفر في الأعلى.",
      B: "أدره إلى اليسار مرة أخرى. يصبح المركز الأزرق أمامك، ويبقى الأصفر في الأعلى.",
      L: "أدره إلى اليسار مرة أخرى. يصبح المركز الأحمر أمامك، ويبقى الأصفر في الأعلى.",
      U: "عُد إلى المركز الأخضر، ثم أمِل الأعلى نحوك. يصبح المركز الأصفر أمامك، والأزرق في الأعلى.",
      D: "عُد إلى المركز الأخضر، ثم أمِل الأسفل نحوك. يصبح المركز الأبيض أمامك، والأخضر في الأعلى.",
    },
    mini: {
      F: "اختر أي وجه ليكون الأمام. تذكّره، وتذكّر ما في الأعلى.",
      R: "أدر المكعب كله إلى اليسار، ليصبح وجهه الأيمن أمامك. ويبقى الأعلى في الأعلى.",
      B: "أدره إلى اليسار مرة أخرى. ويبقى الأعلى في الأعلى.",
      L: "أدره إلى اليسار مرة أخرى. ويبقى الأعلى في الأعلى.",
      U: "عُد إلى الأمام. ثم أمِل الأعلى نحوك.",
      D: "عُد إلى الأمام. ثم أمِل الأسفل نحوك.",
    },
  },
  colours: {
    U: "أصفر",
    D: "أبيض",
    F: "أخضر",
    B: "أزرق",
    R: "برتقالي",
    L: "أحمر",
  },
  onTop: {
    D: "الأبيض في الأعلى",
    U: "الأصفر في الأعلى",
    B: "الأزرق في الأعلى",
    F: "الأخضر في الأعلى",
  },
  turnSide: "أدر هذا الوجه",
  comma: "، ",
  compare: {
    title: "هل هذا هو مكعبك؟",
    text: "أمسك مكعبك كما في كل صورة. هل هناك شيء مختلف؟ المس ذلك الوجه لتصحّحه.",
    button: "قارن",
  },
  turned: {
    title: "بعض الوجوه التُقطت باتجاه آخر",
    normal: (list) => `أدار التطبيق الوجوه التي مراكزها: ${list}.`,
    mini: (list) => `أدار التطبيق هذه الوجوه: ${list}.`,
  },
  moved: {
    title: "رتّب التطبيق الوجوه",
    text: "كان بعضها في مكان آخر. وما زال الوجه الأول في الأمام.",
  },
  swap: {
    button: "بدّل وجهين",
    title: "تبديل وجهين",
    first: "المس الوجه الأول من الوجهين في الصورتين. سيظهر عليه الرقم 1.",
    second: "المس الآن الوجه الذي يتبادل المكان مع الوجه 1.",
    done: "تبادل الوجهان 1 و2 مكانيهما. إذا كان أحدهما مُدارًا الآن، فالمسه واختر «أدر هذا الوجه».",
    cancel: "إلغاء",
  },
  noColour: "بلا لون بعد",
  sticker: (number, colour) => `الملصق ${number}: ${colour}`,
  chooseColour: "الألوان",
  colourLeft: (colour, count) => `${colour}، الباقي ${count}`,
  clear: "امسح",
  confirmClear: "هل تريد مسح كل ألوان هذا المكعب؟",
  nextSide: "الوجه التالي",
  solve: "حُلّه",
  solving: "أفكّر…",
  problems: {
    title: "هناك شيء لا يتوافق بعد",
    empty: "بعض الملصقات بلا لون بعد.",
    tooMany: (colour, count, needed) =>
      `${colour}: عدد ملصقات هذا اللون ${count}، ويجب أن يكون ${needed}. قارن كل وجه بمكعبك من جديد.`,
    noSuchPiece:
      "الملصقات المعلَّمة لها ألوان لا تجتمع أبدًا على قطعة واحدة. قارنها بمكعبك من جديد. إذا كان وجه كامل مُدارًا، المس «أدر هذا الوجه».",
    twice:
      "قطعتان من القطع المعلَّمة لهما الألوان نفسها، لكن كل قطعة موجودة مرة واحدة فقط. قارنها بمكعبك من جديد. إذا كان وجه كامل مُدارًا، المس «أدر هذا الوجه».",
    twistedCorner:
      "كل القطع موجودة، لكن إحدى الزوايا ملتوية، ولا يمكن لأي حركة أن تفعل ذلك. قارن الزوايا بمكعبك من جديد. إذا كانت صحيحة، فقد لوى أحدهم زاوية بيده. الوِ أي زاوية، وصحّح ألوانها هنا. وإذا لم ينجح ذلك، فالوِها مرة أخرى.",
    flippedEdge:
      "كل القطع موجودة، لكن إحدى الحوافّ مقلوبة، ولا يمكن لأي حركة أن تفعل ذلك. قارن الحوافّ بمكعبك من جديد. إذا كانت صحيحة، فقد فكّك أحدهم المكعب. أخرج أي حافة واقلبها، وصحّح ألوانها هنا.",
    swappedPieces:
      "كل القطع موجودة، لكن قطعتين تبادلتا مكانيهما، ولا يمكن لأي حركة أن تفعل ذلك. قارن كل وجه بمكعبك من جديد. إذا كان كل شيء صحيحًا، فقد فكّك أحدهم المكعب. أخرج أي حافتين وبدّل بينهما، وصحّح ألوانهما هنا.",
    failed: "لم ينجح ذلك. حاول مرة أخرى.",
  },
  finished: "هذا المكعب محلول. لحل مكعب آخر، غيّر الألوان.",
  holdColours: {
    U: "الأصفر",
    D: "الأبيض",
    F: "الأخضر",
    B: "الأزرق",
    R: "البرتقالي",
    L: "الأحمر",
  },
  check: {
    title: "هل مكعبك مثل هذا؟",
    hold: (front, top) => `أمسك مكعبك و${front} في الأمام و${top} في الأعلى.`,
    holdMiniAtStart: "أمسك مكعبك والوجه الذي اخترته في الأمام، كما في البداية.",
    holdMini: "أمسك مكعبك بنفس طريقة هذا المكعب.",
    look: "قارن كل الأوجه التي تراها. الزر بجانب المكعب يُظهر الأوجه الأخرى.",
    broken:
      "يبدو الآن مخلوطًا. هذا طبيعي هنا، وسيعود كل شيء في النهاية. لكن مكعبك يجب أن يبدو مثله.",
    same: "نعم، تابع",
    different: "إنه مختلف",
    endTitle: "هل مكعبك محلول أيضًا؟",
    solved: "نعم، محلول!",
    helpTitle: "لا مشكلة، هذا يحدث للجميع",
    help: "انظر إليه مرة أخرى بهذه الطريقة. هل هو مثله الآن؟ إذا توقفت في المنتصف، فشاهد الحركات الأخيرة من جديد.",
    seeAgain: "شاهد الحركات من جديد",
    stillDifferent: "ما زال مختلفًا",
    nowSame: "الآن هو مثله",
    typeTitle: "لنعرف ماذا حدث",
    sides: {
      F: "أمسكه كما كان. ما الألوان التي تراها في الأمام؟ أدخلها.",
      R: "هذا لا يكفي بعد. أدر المكعب كله إلى اليسار، وأدخل الوجه الذي يأتي إلى الأمام.",
      B: "وجه آخر. أدر المكعب كله إلى اليسار مرة أخرى.",
      L: "الوجه الأخير. أدر المكعب كله إلى اليسار مرة أخرى.",
    },
    back: "رجوع",
    findIt: "ابحث",
    foundTitle: "وجدناه!",
    found: "هكذا يجب أن يبدو مكعبك الآن. هل هو مثله؟",
    slips: {
      same: () => "مكعبك صحيح: ألوانه مثل ألوان هذا المكعب.",
      stopped: (moves) => `ما زالت هذه الحركات ناقصة: \`${moves}\`.`,
      leftOut: (moves) => `يبدو أن \`${moves}\` لم تُنفَّذ.`,
      instead: (moves, needed) =>
        `يبدو أنك نفّذت \`${moves}\` بدلًا من \`${needed}\`.`,
      extra: (moves) => `يبدو أن \`${moves}\` نُفِّذت مرة زائدة.`,
    },
    mine: "نعم، ساعدني لأتابع",
    notMine: "لا",
    lostTitle: "إذن نبدأ من مكعبك كما هو",
    lost: "ليست حركة واحدة خاطئة فقط. لا بأس: أدخل كل الألوان من جديد، وسيجد التطبيق الطريق من هناك.",
    lostWithoutCentres:
      "لا بأس. اعرض كل الوجوه على الكاميرا من جديد، أو أدخل ألوانها، وسيجد التطبيق الطريق من هناك.",
    tryAgain: "حاول مرة أخرى",
    typeAll: "أدخل الألوان",
  },
  // The colours of a real cube, from the camera.
  camera: {
    open: "الكاميرا",
    // On the screen, the button to take a picture is on the right or on the left.
    otherHand: "الزر لليد الأخرى",
    close: "أغلق الكاميرا",
    waiting: "نطلب الإذن لاستعمال الكاميرا…",
    refused:
      "لا يُسمح للتطبيق باستعمال الكاميرا. اسمح بذلك في إعدادات المتصفح، أو أدخل الألوان بنفسك.",
    failed: "لم تعمل الكاميرا. أغلقها وحاول مرة أخرى، أو أدخل الألوان بنفسك.",
    fit: "اجعل الوجه يملأ المربع، وأبعد الهاتف قليلًا حتى لا يقع ظله على المكعب. تبيّن النقاط الألوان التي يراها التطبيق.",
    zoom: "التقريب",
    edges:
      "الألوان حول المربع هي المراكز المجاورة لهذا الوجه. أدر مكعبك حتى تصبح في الأماكن نفسها.",
    private: "تبقى الصور على جهازك.",
    shiny:
      "هل تُظهر نقطة لونًا خاطئًا؟ ربما ينعكس الضوء على الملصق، فأمِل المكعب قليلًا. ويمكنك أيضًا تصحيح اللون في النهاية.",
    previous: "الوجه السابق",
    take: "التقط هذا الوجه",
    takeAnyway: "التقطه على أي حال",
    doneTitle: "اكتملت الوجوه الستة",
    done: "في ضوء المصباح يتشابه الأحمر والبرتقالي والأصفر، فانظر جيدًا.",
    sameSide: "هذا ما زال الوجه السابق.",
    shownSide: "يبدو أنك عرضت هذا الوجه من قبل. اعرض وجهًا لم تعرضه بعد.",
    anyOrder:
      "لا تعرف أي وجه هو التالي؟ اعرض أي وجه لم تعرضه بعد، وسيجد التطبيق مكانه.",
    otherSide: (colour) =>
      `لا يظهر ${colour} في المركز. هل هذا هو الوجه الصحيح؟`,
  },
  changeColours: "تغيير الألوان",
};

const namePuzzle = (size) =>
  size === "pyraminx" ? "الهرم" : `${size}x${size}`;

export const timer = {
  title: "مؤقّت الحلّ",
  titleOf: (size) => `مؤقّت ${namePuzzle(size)}`,
  intro:
    "اخلط مكعبك أو هرمك وحُلّه، وانظر كم أنت سريع. يحفظ أفضل وقت لك ومتوسطاتك.",
  start: "شغّل المؤقّت",
  summary: (count, best) => `الحلول: ${count} · الأفضل: ${best}`,

  howToHold:
    "أمسك مكعبك والأبيض في الأعلى والأخضر في الأمام. ثم قم بهذه الحركات، وقارنه بالصورة.",
  scramble: "خلطتك",
  mixing: "جارٍ الخلط…",
  picture: "المكعب المخلوط مفرودًا، والأبيض في الأعلى والأخضر في الأمام",
  newScramble: "خلطة جديدة",

  hints: {
    idle: "اضغط هنا مطوّلًا، ثم ارفع إصبعك لتبدأ.",
    inspect: "المس هنا لتبدأ الفحص.",
    inspecting: "انظر إليه من كل الجهات. ثم اضغط هنا مطوّلًا، وارفع إصبعك لتبدأ.",
    keyboard: "مفتاح المسافة يعمل أيضًا.",
    holding: "استمرّ في الضغط…",
    ready: "ارفع إصبعك لتبدأ!",
    running: "المس أي مكان للإيقاف",
    stopped: "توقّف",
  },
  newBest: "رقم شخصي جديد (PB)!",

  solves: (count) => `الحلول: ${count}`,
  last: "الأخير",
  best: "الأفضل",
  time: "الوقت",
  averageOf: (count) => `متوسط ${count} (Ao${count})`,

  lastSolve: "آخر حلّ",
  plusTwo: keepLeftToRight("+2"),
  notSolved: "DNF",
  delete: "احذف",

  times: {
    title: "كل أوقاتك",
    titleOf: (size) => `أوقاتك في ${namePuzzle(size)}`,
    open: (count) => (count === 1 ? "انظر حلّك" : `انظر كل الحلول: ${count}`),
    empty: "لا أوقات بعد. حُلّ خلطة مع المؤقّت، وسيُحفظ وقتك هنا.",
    noDate: "بلا تاريخ",
    more: "أظهر الأوقات الأقدم",

    solve: "حلّ واحد",
    close: "أغلق",
    best: "رقمك الشخصي (PB)",
    typed: "كُتب باليد",
    correct: "صحّح هذا الحلّ",
    penalties: `${keepLeftToRight("+2")}: تُضاف ثانيتان، لأن لفّة واحدة كانت تنقص في النهاية أو لأن الفحص طال كثيرًا. DNF تعني «did not finish»، أي لم يكتمل: توقّفت قبل أن ينتهي الحلّ.`,
    mix: "الخلطة",
    noMix: "خلطة هذا الحلّ لم تُحفظ.",
    show: "أرني كيف يُحلّ",
    replay:
      "لتتابع بمكعبك، اخلطه أولًا بالطريقة نفسها، والأبيض في الأعلى والأخضر في الأمام.",

    series: {
      choice: "أي أوقات",
      now: "هذه الجلسة",
      all: "كل الأوقات",
      start: "ابدأ جلسة جديدة",
      help: "تبدأ نتائجك من الصفر من جديد. وتبقى الأوقات السابقة في «كل الأوقات».",
      started: "بدأت جلسة جديدة",
      empty: "لا أوقات في هذه الجلسة بعد.",
    },

    deleted: "حُذف",
    undo: "تراجع",
    undoDelete: "تراجع عن الحذف",
  },

  hint: {
    open: "تلميح",
    title: "تلميح للبداية",
    next: "التلميح التالي",
    whole: "أرني الحلّ كاملًا",
    pyramid: {
      count: (count) =>
        `ابدأ بالقطع السهلة: الرؤوس الصغيرة، والمراكز التي تحتها مباشرة. يكفي لضبطها هذا العدد من الحركات: ${count}. هل ترى كيف؟`,
      done: "الرؤوس الصغيرة مضبوطة أصلًا، والأصفر في المراكز في الأسفل. فتابع بالحوافّ.",
      tips: (moves) =>
        `أولًا الرؤوس الصغيرة. أدر كل رأس حتى يطابق المركز الذي تحته: \`${moves}\`.`,
      centres: (moves) =>
        `والآن المراكز السفلية. أدر زواياها حتى يصير لونها الأصفر في الأسفل: \`${moves}\`. ثم تابع بالحوافّ.`,
    },
    cross: {
      count: (count) =>
        `يمكن عمل علامة الزائد البيضاء بهذا العدد من الحركات: ${count}. هل ترى كيف؟`,
      done: "علامة الزائد البيضاء موجودة أصلًا!",
    },
    layer: {
      count: (count) =>
        `يمكن إنهاء الوجه الأبيض بهذا العدد من الحركات: ${count}، والألوان حوله متطابقة. هل ترى كيف؟`,
      done: "الوجه الأبيض منتهٍ أصلًا!",
    },
    big: (size) =>
      `في ${size}x${size} ابدأ بالمركز الأبيض: اجمع قطعه البيضاء وعددها ${(size - 2) ** 2} على وجه واحد.`,
  },

  pyramid: {
    howToHold:
      "أمسك هرمك والأصفر في الأسفل والأخضر في الأمام. قم بهذه الحركات، وقارنه بالصورة. الحرف الصغير يدير الرأس الصغير فقط.",
    picture: "الهرم المخلوط مفرودًا، والأخضر في الأمام والأصفر في الأسفل",
    replay:
      "لتتابع بهرمك، اخلطه أولًا بالطريقة نفسها، والأصفر في الأسفل والأخضر في الأمام.",
    useScramble:
      "اكتب خلطة الهرم (Pyraminx) أو الصقها. أمسكه والأصفر في الأسفل والأخضر في الأمام.",
    wrongMove: (part) =>
      `«${keepLeftToRight(part)}» ليست حركة للهرم. استعمل الحروف U وL وR وB، أو الحروف الصغيرة للرؤوس، وبعدها ' للإدارة في الاتجاه الآخر.`,
  },

  inspection: {
    title: "الفحص (inspection)",
    details: "15 ثانية لتنظر قبل أن تبدأ، كما في المسابقات",
    leave: "ألغِ الفحص",
  },

  extras: {
    open: "المزيد",
    title: "المزيد للمؤقّت",
    mix: {
      title: "استعمل خلطة أخرى",
      details: "مثل خلطة صديق، أو خلطة من مسابقة",
      help: (size) =>
        `اكتب الخلطة أو الصقها لمكعب ${size}x${size}. أمسك المكعب والأبيض في الأعلى والأخضر في الأمام.`,
      label: "الخلطة",
      wrong: (part, isBig) =>
        `«${keepLeftToRight(part)}» ليست حركة لهذا المكعب. استعمل الحروف U وD وL وR وF وB${isBig ? "، ومعها w لطبقتين" : ""}، وبعدها ' أو 2.`,
      use: "استعمل هذه الخلطة",
    },
    time: {
      title: "اكتب وقتًا",
      details: "من مؤقّت آخر أو من ساعة",
      help: "وقت آخر حلّ لك، من مؤقّت آخر أو من ساعة.",
      minutes: "الدقائق",
      seconds: "الثواني",
      result: (time) => `وقتك: ${time}`,
      wrong: "هذا ليس وقتًا. مثال: 1 دقيقة و5.30 ثوانٍ.",
      thisMix: "استعملت الخلطة التي على هذه الشاشة",
      add: "أضف هذا الوقت",
    },
    bring: {
      title: "أحضر حلولك من مؤقّت آخر",
      details: "من نسخة احتياطية لتطبيق Twisty Timer",
      help: "في تطبيق Twisty Timer، افتح القائمة واختر «التصدير/الاستيراد»، ثم «تصدير»، ثم «للنسخ الاحتياطي». ينتج عن ذلك ملف يبدأ اسمه بكلمة «Backup». اختر هذا الملف هنا.",
      choose: "اختر الملف",
      stays: "يبقى الملف على جهازك، وتبقى الحلول التي عندك هنا أيضًا.",
      wrong:
        "لا توجد في هذا الملف حلول يستطيع التطبيق قراءتها. اختر الملف الذي أنشأه Twisty Timer «للنسخ الاحتياطي».",
      added: (count) =>
        count === 0
          ? "لا يوجد شيء جديد في هذا الملف."
          : `أُضيفت الحلول، كلّ حلّ في تاريخه. عددها: ${count}`,
      ofCube: (size, count) =>
        `${size === "pyraminx" ? namePuzzle(size) : keepLeftToRight(namePuzzle(size))}: ${count}`,
      known: (count) => `موجودة هنا من قبل: ${count}`,
      tooOld: (count) =>
        `حلول قديمة لم تُضف: ${count}. يحتفظ المؤقّت بآخر 5000 حلّ لكل لغز.`,
      other: (count) =>
        `حلول لم تُضف: ${count}، لأنها لألغاز أخرى أو لفئة أخرى مثل الحلّ بيد واحدة. هذا المؤقّت للمكعبات من 2x2 إلى 5x5 وللهرم (Pyraminx).`,
      see: "انظر إلى أوقاتك",
    },
    challenge: {
      title: "تحدَّ صديقًا",
      details: "أرسل رابطًا فيه خلطة آخر حلّ لك ووقته. من الأسرع؟",
      nothingYet: "حُلّ خلطة أولًا، ثم يمكنك أن ترسلها إلى صديق.",
    },
  },

  progress: {
    month: {
      faster: (time) => `أنت أسرع من الشهر الماضي بفارق ${time}.`,
      slower: (time) =>
        `كنت في الشهر الماضي أسرع بفارق ${time}. هذا طبيعي حين تتعلّم شيئًا جديدًا.`,
      same: () => "سرعتك مثل الشهر الماضي.",
    },
    start: {
      faster: (time) => `أنت أسرع من البداية بفارق ${time}.`,
      slower: (time) =>
        `كنت في البداية أسرع بفارق ${time}. هذا طبيعي حين تتعلّم شيئًا جديدًا.`,
      same: () => "سرعتك مثل البداية.",
    },
    chart: (count) => `رسم بياني لأوقاتك من الأول إلى الأخير. الحلول: ${count}`,
    solve: "حلّ واحد",
    record: "الرقم الشخصي (PB)",
  },

  seconds: (number) => `${number} ث`,

  challenge: {
    message: (size, time) =>
      `حللت خلطة ${namePuzzle(size)} هذه في ${time}. هل تستطيع أن تكون أسرع؟`,
    copied: "نُسخ الرابط. أرسله الآن إلى صديقك.",
    open: (time) => `حلّ صديق هذه الخلطة في ${time}. هل تستطيع أن تكون أسرع؟`,
    faster: (time) => `كنت أسرع من صديقك بفارق ${time}!`,
    slower: (time) => `كان صديقك أسرع بفارق ${time}.`,
    same: (time) => `احتجتما كلاكما إلى ${time}!`,
    notSolved: (time) => `حلّها صديقك في ${time}.`,
    useMix: "استعمل خلطة صديقك",
    sendBack: "أرسل وقتك إلى صديقك",
    learn: "جديد هنا؟ تعلّم كيف يُحلّ",
    close: "أغلق التحدّي",
  },

  advice: {
    title: "ما الذي يجعلك أسرع الآن",
    average: (time) => `متوسط آخر خمسة حلول لك: ${time}.`,
    knowTheMoves:
      "معظم وقتك يذهب في التفكير في الخطوة التالية. يتحسّن ذلك مع كل حلّ، وأكثر من ذلك حين تحفظ المراحل عن ظهر قلب.",
    fewerMoves:
      "الآن عدد الحركات هو المهم. إدخال الزوايا والحوافّ معًا يوفّر أكثر شيء، ثم الطبقة الأخيرة.",
    moreAlgorithms:
      "أنت سريع. كل حالة تحلّها بخوارزمية واحدة بدلًا من اثنتين توفّر ثانية أو أكثر.",
    lookAhead:
      "أنت تعرف الحركات. ابحث الآن عن الحافة التالية بينما ما زالت يداك تديران. وقبل أن تبدأ، خطّط للرؤوس الصغيرة والمراكز والحافة الأولى.",
    bothLayers:
      "الآن يجب أن تكون كل مرحلة خوارزمية واحدة. جعل الأعلى كله أصفر دفعة واحدة، ثم إنهاء الطبقتين معًا، يوفّر أكثر شيء.",
    bigStages:
      "معظم الوقت يذهب في المراكز والحوافّ، لا في حلّ 3x3 في النهاية. ابحث عن القطع التالية بينما ما زالت يداك تديران.",
    whiteEdgesFirst:
      "الآن المهم عدد أقل من الحركات. جمع ثلاث حوافّ بيضاء قبل المراكز الأخرى يوفّر نحو 100 منها.",
    next: (title) => `التالي: ${title}`,
    allDone: "أكملت كل دروس هذا المكعب. تدرّب على الحالات التي ما زالت بطيئة.",
    train: "تدرّب على الحالات",
  },
};

// "The edge of the white and the green": like this, the words of the colours are
// right for every kind of piece.
const colours = {
  U: "الأصفر",
  D: "الأبيض",
  L: "الأحمر",
  R: "البرتقالي",
  F: "الأخضر",
  B: "الأزرق",
};

const nameColours = (piece) =>
  [...piece].map((letter) => colours[letter]).join(" و");

const sideNames = {
  U: "في الأعلى",
  D: "في الأسفل",
  L: "على اليسار",
  R: "على اليمين",
  F: "في الأمام",
  B: "في الخلف",
};

const placeNames = {
  frontLeft: "في الأمام على اليسار",
  backRight: "في الخلف على اليمين",
  backLeft: "في الخلف على اليسار",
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
  slip: () => "هذه هي الحركات التي نفّذتها.",
  goBack: () =>
    "هذه الحركات تعيدك إلى حيث كان كل شيء صحيحًا. ثم تستمر طريقة الحل.",

  whiteBelow: () => "أمسك المكعب والأبيض في الأسفل والأصفر في الأعلى.",

  lift: ({ piece }) =>
    `حافة ${nameColours(piece)} في الطبقة الوسطى. أفسح لها مكانًا في الأعلى إن لزم، ثم ارفعها بجانب المركز الأصفر.`,
  liftTwice: ({ piece }) =>
    `حافة ${nameColours(piece)} في الأسفل. أفسح لها مكانًا في الأعلى إن لزم، ثم أدر وجهها مرتين.`,
  flip: ({ piece }) =>
    `الملصق الأبيض في حافة ${nameColours(piece)} يتجه إلى الجانب. انقل الحافة أولًا إلى الطبقة الوسطى، ثم ارفعها.`,
  lower: ({ piece }) =>
    `ضع حافة ${nameColours(piece)} فوق المركز ${getSideColour(piece)}. ثم أدر ذلك الوجه مرتين لتنزل.`,

  hintEdges: ({ pieces }) => {
    if (pieces.length === 0) return "يكفي أن تدير الوجه الأبيض.";
    const names = pieces.map(nameColours).join("؛ ");
    return pieces.length === 1
      ? `ابدأ بهذه الحافة: ${names}.`
      : `ابدأ بهذه الحوافّ معًا: ${names}.`;
  },
  hintCross: ({ moves, colour }) =>
    `اقلب المكعب كله: الأبيض في الأسفل، و${colours[colour]} في الأمام. ثم قم بـ \`${moves}\`.`,
  hintSide: ({ letter }) => `سيكون الوجه الأبيض عندها ${sideNames[letter]}.`,
  hintLayer: ({ moves }) =>
    `أمسك المكعب كما للخلط، وقم بـ \`${moves}\`. ثم أدر المكعب كله ليصير الأبيض في الأسفل.`,

  crossEdge: ({ pieces }) =>
    pieces.length === 1
      ? `ضع حافة ${nameColours(pieces[0])} في الأسفل، والأبيض إلى الأسفل. يكفي أن تكون في مكانها الصحيح بالنسبة إلى الحوافّ البيضاء الأخرى، لأن الأسفل ما زال يمكنه الدوران.`
      : `هذا يضع ${pieces.length} من الحوافّ في الأسفل معًا: ${pieces.map(nameColours).join("، ")}.`,
  turnBottom: () =>
    "الحوافّ البيضاء مرتّبة ترتيبًا صحيحًا فيما بينها. أدر الأسفل حتى تطابق مراكزها.",

  aboveCorner: ({ piece }) =>
    `ضع زاوية ${nameColours(piece)} فوق مكانها النهائي، في الأمام على اليمين.`,
  insertCorner: ({ count }) =>
    ({
      1: "الأبيض يتجه إلى اليمين: قم بـ `R U R' U'` مرة واحدة.",
      3: "الأبيض يتجه إلى الأعلى: قم بـ `R U R' U'` ثلاث مرات.",
      5: "الأبيض يواجهك: قم بـ `R U R' U'` خمس مرات. وهناك اختصار، `U R U' R'`، يعطي النتيجة نفسها.",
    })[count],
  takeOutCorner: ({ piece }) =>
    `لا توجد زاوية بيضاء في الأعلى. زاوية ${nameColours(piece)} عالقة في الأسفل، و \`R U R' U'\` تخرجها.`,

  matchEdge: ({ piece }) =>
    `ضع اللون الجانبي لحافة ${nameColours(piece)} فوق مركزه، وأمسك ذلك الجانب في الأمام.`,
  edgeRight: () =>
    "اللون في أعلى الحافة يطابق المركز الذي على اليمين: `U R U' R' U' F' U F`.",
  edgeLeft: () =>
    "اللون في أعلى الحافة يطابق المركز الذي على اليسار: `U' L' U L U F U' F'`.",
  takeOutEdge: ({ piece }) =>
    `كل الحوافّ الباقية في الأعلى فيها أصفر. حافة ${nameColours(piece)} عالقة في الطبقة الوسطى، فضع حافة أخرى في ذلك الموضع، فتخرج العالقة.`,

  line: () =>
    "الحوافّ الصفراء تشكّل خطًا. أمسكه من اليسار إلى اليمين، ثم قم بـ `F R U R' U' F'` مرة واحدة.",
  angle: () =>
    "الحوافّ الصفراء تشكّل L. أمسكه في الخلف وعلى اليسار، ثم قم بـ `F R U R' U' F'` مرتين.",
  dot: () =>
    "لا توجد حافة صفراء في الأعلى بعد. قم بـ `F R U R' U' F'` في أي وضع لتحصل على L.",

  neighbours: () =>
    "أدر الأعلى حتى تتطابق حافتان متجاورتان. أمسكهما في الخلف وعلى اليمين، ثم قم بـ `R U R' U R U2 R'`.",
  opposite: () =>
    "لا تتطابق إلا حوافّ متقابلة. قم بـ `R U R' U R U2 R'` مرة واحدة، وبعدها ستتطابق حافتان متجاورتان.",
  matchTop: () => "أدر الأعلى حتى تطابق كل الحوافّ مراكزها.",

  cornerPlaced: () =>
    "أمسك زاوية موجودة في مكانها النهائي في الأمام على اليمين. ثم `U R U' L' U R' U' L` تنقل الثلاث الأخرى.",
  noCornerPlaced: () =>
    "لا توجد زاوية في مكانها النهائي بعد. قم بـ `U R U' L' U R' U' L` في أي وضع، وبعدها ستكون واحدة في مكانها النهائي.",

  twist: ({ count }) =>
    count === 2
      ? "أدر الأعلى فقط لتأتي زاوية ملتوية إلى الأمام على اليمين. ملصقها الأصفر يتجه إلى اليمين: قم بـ `R' D' R D` مرتين. سيبدو الباقي مخرّبًا حتى آخر زاوية. هذا طبيعي."
      : "أدر الأعلى فقط لتأتي زاوية ملتوية إلى الأمام على اليمين. ملصقها الأصفر يواجهك: قم بـ `R' D' R D` أربع مرات. سيبدو الباقي مخرّبًا حتى آخر زاوية. هذا طبيعي.",
  twistSameWay: ({ moves }) =>
    `أدر الأعلى فقط لتأتي الزاوية الملتوية التالية إلى الموضع نفسه. ثم كرّر الحركات نفسها، \`${moves}\`، حتى يصبح ملصقها الأصفر في الأعلى.`,
  finishTwist: ({ moves }) =>
    `أنت في منتصف لفّ زاوية. يبدو باقي المكعب مخرّبًا، لكنه سيعود. أكمل \`${moves}\` حتى تعود الزاوية إلى الأعلى.`,
  lastTurn: () => "كل الزوايا صحيحة. أدر الأعلى حتى يتطابق كل شيء.",

  bringPair: ({ piece }) =>
    `أمسك المكان النهائي لزوج ${nameColours(piece)} في الأمام على اليمين، وأدر الأعلى حتى تصل القطعتان إلى الوضع الصحيح.`,
  preparePair: ({ piece }) =>
    `أمسك المكان النهائي لزوج ${nameColours(piece)} في الأمام على اليمين. ثم حرّك الزاوية والحافة حتى يسهل إدخالهما.`,
  joinedFront: () => "الزوج ملتصق، في الأمام في الأعلى. `R U' R'` تدخله.",
  joinedRight: () => "الزوج ملتصق، على اليمين في الأعلى. `F' U F` تدخله.",
  apartBack: () =>
    "الأبيض يتجه إلى اليمين والحافة في الخلف. `R U R'` تجمعهما وتدخلهما.",
  apartLeft: () =>
    "الأبيض يواجهك والحافة على اليسار. `F' U' F` تجمعهما وتدخلهما.",
  insertPair: () => "ثلاث حركات تجمع الزوج وتدخله.",
  prepareThere: ({ piece, place }) =>
    `مكان زوج ${nameColours(piece)} ${placeNames[place]}. حرّك الزاوية والحافة حتى يسهل إدخالهما، دون أن تدير المكعب كله.`,
  insertThere: ({ piece, place }) =>
    `ثلاث حركات تدخل زوج ${nameColours(piece)}، ${placeNames[place]}.`,
  takeOutPair: () => "زاوية أو حافة عالقة في المكان الخطأ. أخرجها أولًا.",

  fastLine: () =>
    "الحوافّ الصفراء تشكّل خطًا. أمسكه من اليسار إلى اليمين، ثم قم بـ `F R U R' U' F'`.",
  fastAngle: () =>
    "الحوافّ الصفراء تشكّل L. أمسكه في الأمام وعلى اليمين، ثم قم بـ `f R U R' U' f'`.",
  fastDot: () =>
    "لا توجد حافة صفراء في الأعلى. قم بـ `F R U R' U' F'` ثم `f R U R' U' f'`.",

  sune: () =>
    "زاوية واحدة صفراء في الأعلى: أمسكها في الأمام على اليسار. الأصفر يواجهك على اليمين، فقم بـ `R U R' U R U2 R'`.",
  antisune: () =>
    "زاوية واحدة صفراء في الأعلى: أمسكها في الخلف على اليمين. ثم قم بـ `R U2 R' U' R U' R'`.",
  headlights: () =>
    "ملصقان أصفران يتجهان إلى الجانب نفسه: أمسكهما في الأمام. ثم قم بـ `R2 D R' U2 R D' R' U2 R'`.",
  tShape: () =>
    "الزاويتان الصفراوان على اليمين، والأخريان تتجهان إلى الأمام والخلف. قم بـ `r U R' U' r' F R F'`.",
  bowTie: () =>
    "الزاويتان الصفراوان متقابلتان قطريًا. أمسك المكعب بحيث يواجهك الأصفر في الأمام على اليمين، ثم قم بـ `F' r U R' U' r' F R`.",
  twoSides: () =>
    "لا زاوية صفراء في الأعلى، والأصفر يتجه مرتين إلى اليسار ومرتين إلى اليمين. قم بـ `R U R' U R U' R' U R U2 R'`.",
  oneSide: () =>
    "لا زاوية صفراء في الأعلى، وعلى أحد الجوانب ملصقان أصفران: أمسكه على اليسار. قم بـ `R U2 R2 U' R2 U' R2 U2 R`.",

  matchCorners: () => "أدر الأعلى حتى تطابق الزوايا مراكزها.",
  sameCorners: () =>
    "على أحد الجوانب زاويتان بلون واحد: أمسكه على اليسار. ثم قم بـ `R U R' U' R' F R2 U' R' U' R U R' F'`.",
  diagonalCorners: () =>
    "لا يوجد جانب فيه زاويتان بلون واحد. قم بـ `F R U' R' U' R U R' F' R U R' U' R' F R F'` من أي جانب.",

  frontToRight: () =>
    "أمسك الجانب المكتمل في الخلف. الحافة الأمامية مكانها على اليمين: `M2 U M U2 M' U M2`.",
  frontToLeft: () =>
    "أمسك الجانب المكتمل في الخلف. الحافة الأمامية مكانها على اليسار: `M2 U' M U2 M' U' M2`.",
  oppositeEdges: () =>
    "كل حافة مكانها في الجانب المقابل: `M2 U M2 U2 M2 U M2`.",
  neighbourEdges: () =>
    "كل حافة تتبادل المكان مع جارتها. أمسك المكعب بحيث يكون مكان الحافة الأمامية على اليسار: `M' U M2 U M2 U M' U2 M2 U'`.",

  jRight: () =>
    "أحد الجوانب مكتمل: أمسكه على اليسار. الملصقان المتطابقان في الأمام على اليمين، فقم بـ `R U R' F' R U R' U' R' F R2 U' R'`.",
  jLeft: () =>
    "أحد الجوانب مكتمل: أمسكه على اليمين. الملصقان المتطابقان في الأمام على اليسار، فقم بـ `L' U' L F L' U' L U L F' L2 U L`.",
  f: () =>
    "أحد الجوانب مكتمل، ولا شيء يتطابق في الجوانب الأخرى. أمسكه على اليسار وقم بـ `R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`.",
  aBack: () =>
    "إحدى الزوايا لها زوج متطابق على الجهتين: أمسكها في الأمام على اليسار. الجانب ذو الزاويتين المتطابقتين في الخلف، فقم بـ `R' F R' B2 R F' R' B2 R2`.",
  aRight: () =>
    "إحدى الزوايا لها زوج متطابق على الجهتين: أمسكها في الأمام على اليسار. الجانب ذو الزاويتين المتطابقتين على اليمين، فقم بـ `R2 B2 R F R' B2 R F' R`.",
  e: () =>
    "لا شيء يتطابق على أي جانب. أدر الأعلى حتى يكون للزاوية في الأمام على اليمين لون الحافة الأمامية، ثم قم بـ `R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`.",
  rRight: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه في الأمام. الزوج الوحيد يلامسه من اليسار، فقم بـ `R' U2 R U2 R' F R U R' U' R' F' R2`.",
  rLeft: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه في الأمام. الزوج الوحيد يلامسه من اليمين، فقم بـ `L U2 L' U2 L F' L' U' L U L F L2`.",
  v: () =>
    "إحدى الزوايا لها زوج متطابق على الجهتين، لكن لا يوجد جانب فيه زاويتان متطابقتان. أمسك الزاوية الصحيحة في الأمام على اليسار وقم بـ `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
  y: () =>
    "لا يوجد جانب فيه زاويتان متطابقتان، وهناك زوجان عند زاويتين مختلفتين. أمسك زوجًا في الأمام على اليسار والآخر على الجانب الأيمن في الخلف. ثم قم بـ `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
  gFront: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه على اليسار. الزوج الوحيد في الأمام، فقم بـ `R2 U R' U R' U' R U' R2 U' D R' U R D'`.",
  gRightBack: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه على اليسار. الزوج الوحيد على الجانب الأيمن في الخلف، فقم بـ `R' U' R U D' R2 U R' U R U' R U' R2 D`.",
  nRight: () =>
    "على كل جانب زوج، ودائمًا على اليمين. قم بـ `R U R' U`، ثم J باليد اليمنى، ثم `U2 R U' R'`.",
  gBack: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه على اليسار. الزوج الوحيد في الخلف، فقم بـ `R2 U' R U' R U R' U R2 U D' R U' R' D`.",
  gRightFront: () =>
    "على أحد الجوانب زاويتان متطابقتان: أمسكه على اليسار. الزوج الوحيد على الجانب الأيمن في الأمام، فقم بـ `R U R' U' D R2 U' R U' R' U R' U R2 D'`.",
  nLeft: () =>
    "على كل جانب زوج، ودائمًا على اليسار. قم بـ `L' U' L U'`، ثم J باليد اليسرى، ثم `U2 L' U L`.",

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
    title: "تعرّف على المكعب",
    steps: {
      faces: {
        title: "ستة أوجه، ستة ألوان",
        text: [
          "هذا المكعب محلول: لكل وجه لون واحد. هذا هو الهدف، وستصل إليه خطوة بخطوة.",
          "يدور المكعب لترى أوجهه الستة: الأبيض والأصفر والأخضر والأزرق والبرتقالي والأحمر. ويمكنك أيضًا أن تسحبه بنفسك.",
          "في هذه الدروس يكون الأبيض دائمًا في الأسفل والأصفر في الأعلى.",
        ],
      },
      turns: {
        title: "مخلوط، ثم محلول من جديد",
        text: [
          "كل وجه يمكنه الدوران. وبعد بضع حركات تختلط الألوان. هذه هي الخلطة، ويسمّيها هواة المكعب scramble.",
          "لا تحاول أن تحفظ الحركات لترجع. ستتعلّم أن تحلّ أي مكعب بخطوات صغيرة، وبالترتيب نفسه دائمًا.",
        ],
        notes: [
          "ثلاث حركات، والمكعب مخلوط.",
          "الحركات نفسها بالعكس، فيُحلّ المكعب.",
        ],
      },
      pieces: {
        title: "ثلاثة أنواع من القطع",
        text: [
          "المكعب مصنوع من قطع صغيرة. والمربعات الملوّنة التي عليها تُسمّى ملصقات.",
          "عُدّ ملصقات القطعة فتعرف اسمها. للمركز 1، وللحافة 2، وللزاوية 3.",
          "ستقرأ هذه الكلمات في كل درس. والخطوات التالية تعرضها واحدة بعد أخرى.",
        ],
      },
      centres: {
        title: "المراكز لا تتحرك أبدًا",
        text: [
          "الآن للمراكز وحدها لون، وكل القطع الأخرى رمادية. راقبها بينما تدور الأوجه: المركز يدور في مكانه فقط، ولا ينتقل أبدًا إلى مكان آخر.",
          "لذلك يخبرك المركز بلون وجهه. الأبيض دائمًا مقابل الأصفر، والأخضر مقابل الأزرق، والبرتقالي مقابل الأحمر.",
        ],
        notes: [
          "المركز البرتقالي يبقى على اليمين.",
          "المركز الأصفر يبقى في الأعلى.",
          "المركز الأخضر يبقى في الأمام.",
          "المركز الأحمر يبقى على اليسار.",
        ],
      },
      edges: {
        title: "للحوافّ لونان",
        text: [
          "تقع الحافة بين مركزين، ولها ملصقان. هناك 12 حافة.",
          "لكل حافة مكان نهائي واحد: حيث تكون عندما يكون المكعب محلولًا. وهو بين مركزَي لونيها. حافة الأبيض والأخضر مكانها النهائي بين المركز الأبيض والمركز الأخضر.",
        ],
      },
      flipped: {
        title: "المكان صحيح، والاتجاه خطأ",
        text: [
          "هذه حافة الأخضر والبرتقالي. إنها بين المركز الأخضر والمركز البرتقالي، فهي في مكانها النهائي. لكن أخضرها على الجانب البرتقالي، وبرتقاليّها على الجانب الأخضر.",
          "هذه حافة مقلوبة. إنها ليست محلولة بعد. عليها أن تخرج وتعود بالاتجاه الآخر.",
        ],
        notes: [
          "تخرج الحافة من مكانها.",
          "تنتقل إلى الجانب الآخر.",
          "تعود، والآن يطابق لوناها المراكز. إنها محلولة!",
        ],
      },
      corners: {
        title: "للزوايا ثلاثة ألوان",
        text: [
          "تقع الزاوية عند رأس المكعب، ولها ثلاثة ملصقات. هناك 8 زوايا.",
          "لكل زاوية أيضًا مكان نهائي واحد: حيث تلتقي الأوجه الثلاثة بألوانها. وقد تكون فيه بالاتجاه الخطأ. عندها تكون ملتوية.",
          "الزاوية لا تبادل مكانها إلا مع الزوايا، والحافة لا تبادله إلا مع الحوافّ.",
        ],
      },
      slices: {
        title: "ثلاث طبقات",
        text: [
          "تخيّل كعكة من ثلاث طبقات: واحدة في الأسفل، وواحدة في الوسط، وواحدة في الأعلى.",
          "نحلّ المكعب كما نبني هذه الكعكة: الطبقة السفلى أولًا، ثم الوسطى، والعليا في النهاية.",
        ],
        notes: [
          "هذه هي الطبقة السفلى. فيها المركز الأبيض وأربع حوافّ وأربع زوايا.",
          "تعود إلى مكانها.",
          "هذه هي الطبقة العليا، وفيها المركز الأصفر.",
          "ما بقي ثابتًا بينهما هو الطبقة الوسطى. ليس فيها زوايا، بل حوافّ ومراكز فقط.",
        ],
      },
      layers: {
        title: "حُلّ طبقات، لا أوجهًا",
        text: [
          "أنت تنظر من الأسفل. الوجه الأبيض مكتمل، لكن انظر إلى الجوانب: ألوانها لا تطابق المراكز.",
          "هذا أكثر أخطاء المبتدئين شيوعًا. نحن نحلّ المكعب طبقة بعد طبقة، فيجب أن تتطابق الجوانب أيضًا.",
        ],
        notes: ["أعد الأسفل إلى مكانه فتتطابق الجوانب. هذه طبقة محلولة."],
      },
      quiz,
    },
  },
  moves: {
    title: "اقرأ الحركات",
    steps: {
      letters: {
        title: "حرف لكل وجه",
        text: [
          "تخيّل ساعة على كل وجه. الحرف يعني: أدر ذلك الوجه ربع لفّة، فيذهب 12 إلى 3.",
          "انظر دائمًا مباشرة إلى الوجه لتقرأ ساعته. هنا يدور المكعب ليساعدك.",
        ],
        notes: [
          "`R` هو الوجه الأيمن (right). انظر من اليمين: 12 يذهب إلى 3.",
          "`L` هو الوجه الأيسر (left). انظر من اليسار: 12 يذهب إلى 3 من جديد.",
          "`U` هو الوجه العلوي (up). انظر من الأعلى: الرقم 12 في الخلف.",
          "`D` هو الوجه السفلي (down). انظر من الأسفل: الرقم 12 في الأمام.",
          "`F` هو الوجه الأمامي (front)، وهو الذي يواجهك.",
          "`B` هو الوجه الخلفي (back). انظر من الخلف: الرقم 12 في الأعلى من جديد.",
        ],
      },
      quiz,
      sides: {
        title: "اليمين واليسار",
        text: [
          "من الأمام تصعد `R` وتنزل `L`. تبدوان متعاكستين، وهنا يضيع كثير من المبتدئين.",
          "الساعة تساعدك: انظر إلى كل وجه من جهته، وسيذهب 12 دائمًا إلى 3.",
        ],
        notes: [
          "`R` من جهة اليمين: 12 يذهب إلى 3.",
          "`L` من جهة اليسار: 12 يذهب إلى 3 أيضًا.",
          "`R` مرة أخرى، لكن من الأمام. الرقم 3 في الخلف، لذلك يصعد الجانب القريب منك.",
          "`L` مرة أخرى، لكن من الأمام. الرقم 3 في الأمام، لذلك ينزل الجانب القريب منك.",
        ],
      },
      first: {
        title: "لفّتك الأولى",
        text: [
          "تنقص هذا المكعب حركة واحدة ليُحلّ. ترى حرفها في الأسفل.",
          "مرّر إصبعك على المكعب، أو اسحب بالفأرة، كأنك تدفع تلك الطبقة. أو استعمل الزر الذي عليه ذلك الحرف.",
          "هل أدرت شيئًا آخر؟ ارجع حركة واحدة بالسهم، وحاول من جديد.",
        ],
      },
      amounts: {
        title: "الاتجاه الآخر، ومرتان",
        text: [
          "العلامة `'` بعد الحرف تعني الاتجاه الآخر: 12 يذهب إلى 9.",
          "والرقم `2` يعني نصف لفّة: 12 يذهب إلى 6. النتيجة واحدة في الاتجاهين.",
        ],
        notes: [
          "`R`: 12 يذهب إلى 3.",
          "`R'`: 12 يذهب إلى 9. إنها تلغي `R`.",
          "`R2`: 12 يذهب إلى 6.",
          "`U`: الرقم 12 في الخلف، ويذهب إلى 3.",
          "`U'`: 12 يذهب إلى 9.",
          "`U2`: 12 يذهب إلى 6.",
        ],
      },
      clock: quiz,
      holding: {
        title: "أدر المكعب كله",
        text: [
          "الحروف الصغيرة `x` و `y` و `z` تدير المكعب كله بين يديك. لا شيء يختلط.",
          "ستستعمل `y` أكثر من غيرها: إنها تأتي بجانب آخر إلى الأمام وتبقي الأبيض في الأسفل.",
        ],
        notes: [
          "`y` تدير المكعب مثل `U`.",
          "`y'` تعيده.",
          "`x` تدير المكعب مثل `R`.",
          "`x'` تعيده.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "قم بالحركات أدناه، من اليسار إلى اليمين، فيُحلّ المكعب. اقرأ حركة واحدة، ونفّذها، وبعد ذلك فقط اقرأ التالية.",
          "لست متأكدًا من الاتجاه؟ تخيّل الساعة على ذلك الوجه.",
          "من أجل `2` أدر مرتين. أخطأت؟ ارجع حركة إلى الوراء. وتنفع أيضًا حروف لوحة المفاتيح، مع Shift من أجل `'`.",
        ],
      },
    },
  },
  cross: {
    title: "1. علامة الزائد البيضاء",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "أنت تنظر الآن من الأسفل، لأن الأبيض في الأسفل. نبدأ بالحوافّ البيضاء الأربع. إنها تصنع علامة زائد بيضاء حول المركز الأبيض.",
          "انظر أيضًا إلى الجوانب: يجب أن تطابق كل حافة المركز الذي بجانبها. القطع الداكنة لا تهمّ بعد.",
        ],
      },
      daisy: {
        title: "الحيلة: ابدأ من الأعلى",
        text: [
          "العمل في الأسفل صعب، لأنك لا ترى الكثير هناك. لذلك نضع أولًا الحوافّ البيضاء الأربع في الأعلى، حول المركز الأصفر.",
          "إنها تنتظر هناك فقط، وستنزل لاحقًا إلى أماكنها النهائية. لذلك لا يهمّ ترتيبها بعد.",
        ],
      },
      lift: {
        title: "ارفع حافة إلى الأعلى",
        text: [
          "ابحث عن حافة بيضاء في الطبقة الوسطى. أدر الوجه الذي بجانبها حتى تصعد والأبيض في الأعلى.",
          "هل نزلت بدل أن تصعد؟ إذن أدر ذلك الوجه في الاتجاه الآخر.",
        ],
        notes: ["الملصق الأبيض في الأمام على اليمين. `R` ترفعه إلى الأعلى."],
      },
      room: {
        title: "أفسح المجال أولًا",
        text: [
          "نريد أن نرفع الحافة البيضاء التي في الأمام. لكن فوقها مباشرة حافة بيضاء أخرى في الأعلى. إذا رفعت الأولى الآن، تذهب الأخرى.",
          "لذلك أدر الأعلى أولًا، حتى يصبح فوق الحافة موضع فارغ. ثم ارفعها.",
        ],
        notes: [
          "الحافة البيضاء في الأمام على اليمين. `U` تدير الأعلى، والآن فوقها موضع فارغ.",
          "`R` ترفع الحافة إلى ذلك الموضع.",
        ],
      },
      twice: {
        title: "حافة في الأسفل",
        text: [
          "هذه الحافة البيضاء في الطبقة السفلى، في الأمام. ترى جانبها الأخضر فقط، لأن الأبيض يتجه إلى الأسفل.",
          "أدر وجهها مرتين، فتصعد إلى الأعلى. هل توجد فوقها حافة بيضاء أخرى؟ إذن أفسح المجال أولًا.",
        ],
        notes: ["`F2` تنقل الحافة من الأسفل إلى الأعلى."],
      },
      flip: {
        title: "أصلح حافة مقلوبة",
        text: [
          "هذه الحافة في الطبقة العليا، لكن ملصقها الأبيض يتجه إلى الجانب. إذن هي مقلوبة. وقد يحدث ذلك في الطبقة السفلى أيضًا.",
          "أدر ذلك الوجه مرة واحدة لتنتقل الحافة إلى الطبقة الوسطى. ثم ارفعها كما فعلت من قبل.",
        ],
        notes: [
          "`F` تنقل الحافة إلى الطبقة الوسطى.",
          "`R` ترفعها، والآن الأبيض في الأعلى.",
        ],
      },
      lower: {
        title: "من الأعلى إلى المكان النهائي",
        text: [
          "الحوافّ البيضاء الأربع في الأعلى. انظر إلى اللون الجانبي لإحداها. أدر الأعلى حتى يصبح ذلك اللون فوق مركزه.",
          "ثم أدر ذلك الوجه مرتين، فتنزل الحافة إلى مكانها النهائي، بجانب المركز الأبيض. افعل الشيء نفسه مع الأربع.",
        ],
        notes: [
          "أدر الأعلى حتى يصبح البرتقالي فوق البرتقالي. ثم `R2` تنزله.",
          "ضع الأخضر فوق الأخضر، ثم `F2`.",
          "ضع الأحمر فوق الأحمر، ثم `L2`.",
          "الأزرق في الخلف. أدر المكعب كله بالحركة `y` لتراه. هو فوق مركزه بالفعل، لذلك `R2` تنزله. ها هي علامة الزائد!",
        ],
      },
      quiz,
      practice: {
        title: "تدريب: أكمل علامة الزائد",
        text: [
          "ما زالت بعض الحوافّ البيضاء في الأعلى. طابق اللون الجانبي لكل واحدة مع مركزه أولًا، ثم أدر ذلك الوجه مرتين.",
          "انظر دائمًا إلى اللون الجانبي للحافة، لا إلى الأبيض.",
        ],
      },
      mixed: {
        title: "تدريب: علامة الزائد كاملة",
        text: [
          "هذا المكعب مخلوط تمامًا. ضع الحوافّ البيضاء الأربع حول المركز الأصفر، ثم أنزلها واحدة واحدة. خذ وقتك وابحث عن حافة بيضاء واحدة في كل مرة.",
          "هل توقفت؟ هل الحافة في الطبقة الوسطى، أم في الأسفل، أم مقلوبة؟ هل توجد حافة بيضاء أخرى في الطريق؟ الخطوات السابقة تريك ما تفعله.",
        ],
      },
    },
  },
  corners: {
    title: "2. الزوايا البيضاء",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "أنت تنظر من الأسفل مرة أخرى. الآن تذهب الزوايا البيضاء الأربع بين الحوافّ البيضاء. بذلك تكتمل الطبقة الأولى.",
          "في كل زاوية أبيض ولونان آخران. يتجه الأبيض إلى الأسفل، ويجب أن يطابق اللونان الآخران المراكز على الجوانب.",
        ],
      },
      find: {
        title: "ضع الزاوية فوق مكانها النهائي",
        text: [
          "ابحث عن زاوية فيها أبيض في الطبقة العليا. لوناها الآخران يخبرانك بمكانها النهائي: في الأسفل، بين هذين المركزين.",
          "أدر الأعلى حتى تصبح الزاوية فوق ذلك المكان مباشرة، لكن ليس فيه بعد. أمسك المكعب بحيث تكون في الأمام على اليمين.",
        ],
        notes: [
          "أبيض وأخضر وبرتقالي: مكانها النهائي في الأسفل، بين الأخضر والبرتقالي. لفّة واحدة للأعلى، فتصبح فوقه مباشرة.",
        ],
      },
      once: {
        title: "أربع حركات عليك حفظها",
        text: [
          "`R U R' U'` هي أنفع سلسلة حركات في المكعب. كرّرها حتى تصبح الزاوية في مكانها النهائي والأبيض في الأسفل.",
          "إذا كان الأبيض يتجه إلى اليمين، تكفي مرة واحدة. يدك اليمنى تستطيع القيام بها كلها، لذلك نسمّيها اليد اليمنى.",
        ],
        notes: [
          "`R` ترفع الموضع الفارغ.",
          "`U` تضع الزاوية فيه.",
          "`R'` تنزل الزاوية.",
          "`U'` تعيد الأعلى.",
        ],
      },
      threeTimes: {
        title: "الأبيض في الأعلى: ثلاث مرات",
        text: [
          "إذا كان الملصق الأبيض يتجه إلى الأعلى، تحتاج إلى الحركات الأربع نفسها ثلاث مرات.",
          "لا تقلق بشأن العدّ. كرّر الحركات حتى تصبح الزاوية صحيحة.",
        ],
        notes: ["المرة الأولى.", "المرة الثانية.", "المرة الثالثة: انتهينا."],
      },
      fiveTimes: {
        title: "الأبيض في الأمام: خمس مرات",
        text: [
          "إذا كان الملصق الأبيض يواجهك، فكرّر الحركات خمس مرات. توجد طرق أقصر، لكن هذه لا تحتاج إلى شيء جديد.",
        ],
        notes: [
          "المرة الأولى.",
          "المرة الثانية.",
          "المرة الثالثة.",
          "المرة الرابعة.",
          "المرة الخامسة: انتهينا.",
        ],
      },
      stuck: {
        title: "زاوية عالقة في الأسفل",
        text: [
          "لا توجد زاوية بيضاء في الأعلى، لكن الطبقة لم تكتمل؟ إذن هناك واحدة في الأسفل في المكان الخطأ، أو ملتوية كما هنا.",
          "أمسكها في الأمام على اليمين وقم بـ `R U R' U'` مرة واحدة لتخرجها. ثم أدخلها كما فعلت من قبل.",
        ],
        notes: [
          "مرة واحدة، فتصبح الزاوية في الأعلى.",
          "الآن يتجه الأبيض إلى الأعلى، فقم بالحركات ثلاث مرات أخرى.",
        ],
      },
      quiz,
      practice: {
        title: "تدريب: زاوية واحدة",
        text: [
          "تنقص زاوية واحدة. أدر الأعلى حتى تصبح فوق مكانها النهائي، في الأمام على اليمين. ثم كرّر `R U R' U'`.",
          "لا تحتاج إلى العدّ: الصف فوق الأزرار يبيّن كم مرة قمت بالحركات الأربع كلها.",
        ],
      },
      memory: {
        title: "من الذاكرة: اليد اليمنى",
        text: [
          "قم بالحركات الأربع لليد اليمنى دون أن تقرأها. مرة واحدة تكفي، وتنزل الزاوية إلى مكانها.",
          "هذا يساعدك: يصعد الجانب الأيمن، ثم يدور الأعلى إلى اليسار، ثم ينزل الجانب الأيمن، ثم يعود الأعلى.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: الطبقة كاملة",
        text: [
          "علامة الزائد جاهزة. ضع كل الزوايا البيضاء. استعمل `y` لتأتي بالموضع الفارغ التالي إلى الأمام.",
          "أكمل دائمًا الحركات الأربع قبل أن تدير المكعب، وإلا خربت علامة الزائد.",
        ],
      },
    },
  },
  middle: {
    title: "3. الطبقة الوسطى",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "الآن الطبقة الوسطى. المراكز صحيحة بالفعل، فلا تنقصها إلا أربع حوافّ. إنها الحوافّ التي لا أصفر فيها.",
        ],
      },
      find: {
        title: "يسار أم يمين؟",
        text: [
          "ابحث في الأعلى عن حافة لا أصفر فيها. أدر الأعلى حتى يطابق لونها الجانبي المركز الذي تحته. أمسك ذلك الجانب في الأمام.",
          "انظر الآن إلى لونها العلوي، وابحث عن المركز بهذا اللون. هل هو على اليمين؟ إذن المكان النهائي للحافة على اليمين أيضًا. هل هو على اليسار؟ إذن مكانها على اليسار.",
        ],
        notes: [
          "يصبح الأخضر فوق الأخضر. والأعلى برتقالي، والبرتقالي على اليمين. إذن مكانها النهائي على اليمين، بين الأخضر والبرتقالي.",
        ],
      },
      right: {
        title: "إلى اليمين",
        text: [
          "تبتعد الحافة أولًا عن مكانها النهائي. هذا طبيعي. تخرج الزاوية البيضاء لحظة، ثم تعود مع الحافة.",
        ],
        notes: [
          "أبعد الحافة، وأخرج الزاوية البيضاء.",
          "أدخل الزاوية والحافة معًا.",
        ],
      },
      left: {
        title: "إلى اليسار",
        text: ["هذه صورة المرآة: اليسار بدل اليمين، وكل لفّة في الاتجاه الآخر."],
        notes: [
          "أبعد الحافة، وأخرج الزاوية البيضاء.",
          "أدخل الزاوية والحافة معًا.",
        ],
      },
      stuck: {
        title: "حافة عالقة",
        text: [
          "هنا في كل حوافّ الأعلى أصفر، لكن الطبقة الوسطى لم تكتمل. حافة الأخضر والبرتقالي مقلوبة.",
          "قم بالحركات مرة واحدة، كأنك تضع حافة هناك. هذا يخرجها. ثم أعدها بالاتجاه الصحيح.",
        ],
        notes: [
          "تدخل أي حافة، وتخرج الحافة المقلوبة.",
          "أدر الأعلى حتى يصبح الأخضر فوق الأخضر.",
          "أعلاها برتقالي، إذن تذهب يمينًا. الآن هي محلولة.",
        ],
      },
      quiz,
      practice: {
        title: "تدريب: حافة واحدة",
        text: [
          "طابق اللون الجانبي أولًا. ثم قرّر: يسار أم يمين؟",
          "يمين: `U R U' R' U' F' U F`. يسار: `U' L' U L U F U' F'`.",
        ],
      },
      memory: {
        title: "من الذاكرة: يسار أم يمين",
        text: [
          "الاسم في الأسفل يقول لك أيهما: الحافة إلى اليمين أو الحافة إلى اليسار. قم بها الآن دون أن تقرأ الحركات.",
          "هذا يساعدك: يبتعد الأعلى دائمًا عن المكان أولًا. واليسرى هي اليمنى نفسها كما تراها في المرآة.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: الطبقة كاملة",
        text: [
          "ضع الحوافّ الأربع كلها. طابق اللون الجانبي أولًا. ثم يخبرك اللون العلوي: يسارًا أم يمينًا.",
          "إذا كان في كل حوافّ الأعلى أصفر، فهناك واحدة عالقة في الطبقة الوسطى. ضع أي حافة أخرى في ذلك الموضع، فتخرج العالقة.",
        ],
      },
    },
  },
  yellowCross: {
    title: "4. علامة الزائد الصفراء",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "اكتملت الطبقتان الأوليان، ولم تبقَ إلا الطبقة العليا. نصنع أولًا علامة الزائد الصفراء هذه.",
          "لا تهمّ إلا الملصقات الصفراء على الحوافّ العليا. وليس على الجوانب أن تتطابق بعد.",
        ],
      },
      line: {
        title: "خط",
        text: [
          "انظر فقط إلى الحوافّ الصفراء في الأعلى. إذا كانت تشكّل خطًا، فأمسكه من اليسار إلى اليمين وقم بهذا مرة واحدة.",
          "فكّر في شطيرة: `F` و `F'` هما الخبز. وفي الداخل اليد اليمنى، أي الحركات الأربع التي تعرفها.",
          "تُظهر الصورة الصغيرة الأعلى كما يُرى من فوق. والشريط الأصفر بجانبها هو ملصق أصفر على الجانب.",
        ],
        notes: ["أدر الأمام.", "الحركات الأربع التي تعرفها.", "أعد الأمام."],
      },
      angle: {
        title: "شكل L",
        text: [
          "إذا شكّلت حافتان صفراوان حرف L، فأمسكهما في الخلف وعلى اليسار. ثم قم بالحركات نفسها مرتين.",
        ],
        notes: ["المرة الأولى تصنع خطًا.", "المرة الثانية تصنع علامة الزائد."],
      },
      dot: {
        title: "المركز فقط",
        text: [
          "إذا لم تكن أي حافة صفراء في الأعلى، فقم بالحركات مرة واحدة في أي وضع. ستحصل على L.",
          "أمسك L في الخلف وعلى اليسار، وتابع كما من قبل.",
        ],
        notes: [
          "هذا يصنع L، في الأمام وعلى اليمين.",
          "أدر الأعلى ليصبح L في الخلف وعلى اليسار. أو اتركه، وأدر المكعب كله بـ `y2`.",
          "يتحول L إلى خط.",
          "يتحول الخط إلى علامة زائد.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل هو خط أم L أم المركز فقط؟ أمسكه بالشكل الصحيح، ثم استعمل `F R U R' U' F'`.",
        ],
      },
      memory: {
        title: "من الذاكرة: الشطيرة",
        text: [
          "اصنع الشطيرة دون أن تقرأ حركاتها، فتظهر علامة الزائد الصفراء.",
          "هذا يساعدك: خبز، ثم اليد اليمنى، ثم خبز. الخبز هو الوجه الأمامي، وفي النهاية يعود إلى الوراء.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "الطبقتان الأوليان جاهزتان. اصنع علامة الزائد الصفراء بـ `F R U R' U' F'`.",
        ],
      },
    },
  },
  yellowEdges: {
    title: "5. طابق الحوافّ الصفراء",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "يجب أن تطابق الحوافّ الصفراء المراكز على جوانبها. بعد ذلك لا يبقى إلا الزوايا.",
          "من الآن فصاعدًا، الخلف مهمّ أيضًا. لذلك يريك المكعب أولًا كل جوانبه، ثم يقوم بالحركات. ومع مكعبك أنت، انظر إليه من كل الجهات أيضًا.",
        ],
      },
      neighbours: {
        title: "حافتان متجاورتان",
        text: [
          "أدر الأعلى حتى تطابق حافتان بالضبط مركزيهما. أمسك هاتين الحافتين في الخلف وعلى اليمين.",
          "الحركات تبدّل الحافتين الأخريين. يسمّيها هواة المكعب Sune. ثم أدر الأعلى حتى يتطابق كل شيء.",
          "في الصورة الصغيرة، يبيّن سهم أي الحوافّ تتبادل الأماكن.",
        ],
        notes: [
          "بدّل الحافتين في الأمام وعلى اليسار.",
          "أدر الأعلى لتتطابق الجوانب.",
        ],
      },
      opposite: {
        title: "حافتان متقابلتان",
        text: [
          "إذا كانت الحافتان المتطابقتان متقابلتين، فقم بالحركات مرة واحدة في ذلك الوضع. بعدها ستتطابق حافتان متجاورتان.",
        ],
        notes: [
          "قم بالحركات مرة واحدة.",
          "أدر الأعلى حتى تتطابق حافتان.",
          "أمسكهما في الخلف وعلى اليمين.",
          "قم بالحركات مرة أخرى.",
          "أدر الأعلى لتتطابق الجوانب.",
        ],
      },
      quiz,
      practice: {
        title: "تدريب",
        text: [
          "أدر الأعلى حتى تتطابق حافتان. أمسكهما في الخلف وعلى اليمين، ثم استعمل `R U R' U R U2 R'`.",
          "قد تتطابق الأربع كلها دفعة واحدة. عندها تكون هذه المرحلة منتهية.",
        ],
      },
      memory: {
        title: "من الذاكرة: Sune",
        text: [
          "قم بـ Sune دون أن تقرأ حركاتها، فتتطابق كل الحواف الصفراء.",
          "هذا يساعدك: يصعد الجانب الأيمن وينزل ثم يصعد وينزل. وبين ذلك يدور الأعلى دائمًا في الاتجاه نفسه. وفي آخر مرة يدور مرتين.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "علامة الزائد الصفراء جاهزة. طابق حوافّها بـ `R U R' U R U2 R'`.",
        ],
      },
    },
  },
  placeCorners: {
    title: "6. ضع الزوايا الصفراء في أماكنها",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "الآن تذهب كل زاوية صفراء إلى مكانها النهائي: بين المراكز الثلاثة بألوانها. هنا الزوايا الأربع كلها هناك.",
          "ما زالت اثنتان منها ملتويتين، والأصفر على الجانب. هذا لا يهمّ بعد. سنصلحه في المرحلة الأخيرة.",
        ],
      },
      cycle: {
        title: "انقل ثلاث زوايا",
        text: [
          "ابحث عن زاوية موجودة في مكانها النهائي، حتى لو كانت ملتوية. أمسكها في الأمام على اليمين.",
          "الزوايا الثلاث الأخرى تتبادل الأماكن، وهذه تبقى. يسمّي هواة المكعب هذه الحركات Niklas. يتناوب الجانبان: اليمين يصعد، اليسار يصعد، اليمين ينزل، اليسار ينزل.",
        ],
        notes: ["الزاوية في الأمام على اليمين تبقى حيث هي."],
      },
      twice: {
        title: "أحيانًا مرتين",
        text: [
          "إذا لم تصبح كل الزوايا في أماكنها النهائية بعد المرة الأولى، فأعد الحركات والزاوية نفسها في الأمام على اليمين.",
          "وإذا لم تكن أي زاوية في مكانها النهائي، فقم بالحركات مرة واحدة في أي وضع. بعدها ستكون واحدة في مكانها النهائي.",
        ],
        notes: [
          "المرة الأولى: ليست كلها في أماكنها النهائية بعد.",
          "المرة الثانية تضع كل زاوية في مكانها النهائي.",
        ],
      },
      quiz,
      practice: {
        title: "تدريب",
        text: [
          "ابحث عن الزاوية الموجودة في مكانها النهائي وأمسكها في الأمام على اليمين. ثم استعمل `U R U' L' U R' U' L`.",
        ],
      },
      memory: {
        title: "من الذاكرة: Niklas",
        text: [
          "قم بـ Niklas دون أن تقرأ حركاتها، فتذهب ثلاث زوايا إلى أماكنها النهائية.",
          "هذا يساعدك: يصعد الجانب الأيمن أولًا ثم الأيسر. بعد ذلك ينزل الأيمن ثم الأيسر. وقبل كل منها يدور الأعلى، مرة في اتجاه ومرة في الاتجاه الآخر.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "كل الحوافّ جاهزة. ضع الزوايا في أماكنها النهائية بـ `U R U' L' U R' U' L`.",
        ],
      },
    },
  },
  twistCorners: {
    title: "7. لُفّ الزوايا الصفراء",
    steps: {
      goal: {
        title: "الهدف",
        text: [
          "كل زاوية في مكانها النهائي، لكن بعضها ما زال ملتويًا، مثل الاثنتين هنا. اجعل الأصفر في الأعلى على كل منها، فيُحلّ المكعب.",
        ],
      },
      warning: {
        title: "اقرأ هذا أولًا!",
        text: [
          "في منتصف هذه المرحلة يبدو المكعب مخرّبًا، كما هنا. هذا طبيعي، وهو يصلح نفسه في النهاية.",
          "كثيرون يستسلمون هنا لهذا السبب. اتبع هذه القواعد الثلاث وستنجح في كل مرة.",
          "1. أمسك المكعب بالطريقة نفسها من البداية إلى النهاية.",
          "2. أكمل دائمًا الحركات الأربع `R' D' R D`، حتى لو أصبح الأصفر في الأعلى.",
          "3. للانتقال إلى الزاوية التالية، أدر الأعلى فقط.",
        ],
      },
      two: {
        title: "زاويتان ملتويتان",
        text: [
          "أمسك زاوية ملتوية في الأمام على اليمين. كرّر `R' D' R D` حتى يصبح ملصقها الأصفر في الأعلى.",
          "فكّر في مصعد: جولة تنزل الزاوية، والتالية تصعد بها من جديد. تحتاج إلى جولتين إذا كان الأصفر يتجه إلى اليمين، وأربع إذا كان يواجهك.",
        ],
        notes: [
          "جولتان، وأصبح الأصفر في الأعلى. الباقي يبدو مخرّبًا: تابع.",
          "أدر الأعلى فقط، لتأتي الزاوية الملتوية التالية.",
          "هذه تحتاج إلى أربع جولات. وقد صلحت الطبقتان السفليتان.",
          "أعد الأعلى. تمّ الحلّ!",
        ],
      },
      three: {
        title: "ثلاث زوايا ملتوية",
        text: [
          "الأمر نفسه مع زوايا أكثر. أصلح واحدة، أدر الأعلى، ثم أصلح التالية.",
        ],
        notes: [
          "الزاوية الأولى.",
          "هات التالية.",
          "الزاوية الثانية.",
          "هات التالية.",
          "الزاوية الثالثة. كل شيء يعود إلى مكانه.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      quiz,
      practice: {
        title: "تدريب",
        text: [
          "هات زاوية ملتوية إلى الأمام على اليمين. كرّر `R' D' R D` حتى يصبح الأصفر في الأعلى. ثم أدر الأعلى فقط.",
        ],
      },
      memory: {
        title: "من الذاكرة: المصعد",
        text: [
          "قم بالمصعد مرتين دون أن تقرأ حركاته. يبدو الباقي مخرّبًا للحظة، ثم يصبح المكعب محلولًا.",
          "هذا يساعدك: ينزل الجانب الأيمن، ثم يدور الأسفل إلى اليسار، ثم يصعد الجانب الأيمن، ثم يعود الأسفل.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: ["كل زاوية في مكانها النهائي، لكن بعضها ملتوٍ. أنهِ المكعب!"],
      },
    },
  },
  solve: {
    title: "أول حلّ لك",
    steps: {
      full: {
        title: "حُلّ المكعب كله",
        text: [
          "أنت الآن تعرف كل المراحل. هذا مكعب مخلوط: حُلّه من البداية إلى النهاية.",
          "تُظهر القائمة المراحل المنتهية. قد تختفي علامة في وسط سلسلة حركات ثم تعود في نهايتها.",
          "تسمّى هذه الطريقة لحلّ المكعب طريقة المبتدئين، أو طبقة بعد طبقة. وبالإنجليزية layer by layer.",
        ],
      },
    },
  },
  shortCross: {
    title: "1. علامة الزائد البيضاء، مباشرة في الأسفل",
    steps: {
      goal: {
        title: "مباشرة إلى الأسفل",
        text: [
          "في المستوى 1، تصعد الحوافّ البيضاء أولًا ثم تنزل من جديد. يحتاج ذلك إلى نحو 11 حركة. أما مباشرة في الأسفل فتكفي نحو 6 حركات، ولا تحتاج أبدًا إلى أكثر من 8.",
          "يلزمه بعض التدريب، فلا تستعجل. وإذا ضعت، فالطريقة التي تعرفها ما زالت تنفع.",
          "يقودك هذا المستوى إلى CFOP، طريقة معظم السريعين. حروفها الأربعة هي cross (علامة الزائد) و F2L و OLL و PLL. ستتعرّف عليها واحدة بعد أخرى.",
        ],
      },
      middle: {
        title: "حركة واحدة تكفي",
        text: [
          "انظر إلى الملصقين الأبيضين في الأمام، في الطبقة الوسطى. كل حافة بجانب جهتها.",
          "لا ترفع هاتين الحافتين إلى الأعلى. لفّة واحدة للجانب تنزل كل واحدة مباشرة.",
        ],
        notes: [
          "ينتقل الأبيض من الأمام إلى الأسفل، ويبقى البرتقالي على اليمين.",
          "صورة المرآة على اليسار.",
        ],
      },
      flippedTop: {
        title: "مقلوبة في الأعلى",
        text: [
          "الحافة الخضراء في الأعلى، لكن الأبيض يواجهك. `F2` ستدخلها مقلوبة.",
          "مرّرها عبر الطبقة الوسطى بدلًا من ذلك. تبتعد الحافة التي تحتها لحظة ثم تعود.",
        ],
        notes: [
          "هات الحافة إلى اليمين.",
          "الآن الأخضر في الأمام، بجانب مركزه. وقد ابتعدت الحافة البرتقالية.",
          "`F` تنزل الحافة الخضراء، والأبيض في الأسفل.",
          "أعد الحافة البرتقالية.",
        ],
      },
      flippedBottom: {
        title: "مقلوبة في الأسفل",
        text: [
          "هنا الحافة الخضراء في مكانها، لكن الأبيض يواجهك.",
          "الحيلة أن تدير الأسفل، ليأتي المكان الصحيح إلى الحافة.",
        ],
        notes: [
          "أخرج الحافة. الأبيض ما زال في الأمام.",
          "أدر الأسفل. يأتي المكان الفارغ للحافة الخضراء إلى اليمين.",
          "أنزل الحافة فيه.",
          "أعد الأسفل. الحوافّ الأربع كلها تتطابق.",
        ],
      },
      order: {
        title: "صحيحة فيما بينها",
        text: [
          "ثلاث حوافّ بيضاء في الأسفل، ولا واحدة منها تطابق مركزها. لا بأس: إنها في الترتيب الصحيح.",
          "عند الدوران نحو اليمين يكون الترتيب دائمًا أخضر، برتقالي، أزرق، أحمر. ضع الحوافّ بهذا الترتيب، وأدر الأسفل مرة واحدة فقط، في النهاية.",
        ],
        notes: [
          "تذهب الحافة الخضراء بين الحمراء والبرتقالية، حيث مكانها.",
          "لفّة واحدة للأسفل، وتتطابق الأربع كلها.",
        ],
      },
      practice: {
        title: "تدريب: الحركات الأخيرة",
        text: [
          "تفصلك عن علامة الزائد أربع حركات أو أقل. ابحث عن الحوافّ البيضاء أولًا، وفكّر قبل أن تدير.",
          "هل إحدى الحوافّ مقلوبة؟ مرّرها عبر الطبقة الوسطى.",
        ],
      },
      mixed: {
        title: "تدريب: علامة الزائد كاملة",
        text: [
          "هذا المكعب مخلوط تمامًا. ابحث عن حافة بيضاء تحتاج إلى حركة أو حركتين فقط، وابدأ بها.",
          "ثم خطّط أكثر قبل أن تبدأ: حافتين أولًا، ولاحقًا الأربع كلها. حلّ التطبيق هو دائمًا من أقصر الحلول.",
        ],
      },
    },
  },
  pairs: {
    title: "2. أزواج الزاوية والحافة",
    steps: {
      goal: {
        title: "قطعتان دفعة واحدة",
        text: [
          "في المستوى 1 كنت تضع الزوايا البيضاء أولًا ثم حوافّ الوسط. الآن تدخل كل زاوية مع حافتها.",
          "هذا يوفّر أكثر الوقت: يحتاج الحلّ كله إلى نحو 75 حركة بدلًا من 170. وكثيرًا ما يسمّى F2L، أي أول طبقتين.",
          "ليس هناك الكثير لتحفظه. راقب كيف تجتمع القطعتان.",
        ],
      },
      joinedFront: {
        title: "زوج ملتصق في الأمام",
        text: [
          "الزاوية والحافة متجاورتان، وألوانهما متطابقة على الجهتين. هذا زوج ملتصق.",
          "أمسك مكانه، ويسمّى slot، في الأمام على اليمين. هنا الزوج في الأمام، والأخضر في الأعلى: `R U' R'`.",
        ],
        notes: [
          "`R` تفتح المكان.",
          "`U'` تنقل الزوج فوقه.",
          "`R'` تغلقه والزوج في داخله.",
        ],
      },
      joinedRight: {
        title: "زوج ملتصق على اليمين",
        text: [
          "هذه صورة المرآة. الزوج على اليمين، والبرتقالي في الأعلى: `F' U F`.",
          "هل زوجك في مكان آخر في الأعلى؟ أدر الأعلى أولًا ليصل إلى أحد هذين الوضعين.",
        ],
        notes: [
          "`F'` تفتح المكان.",
          "`U` تنقل الزوج فوقه.",
          "`F` تغلقه والزوج في داخله.",
        ],
      },
      apartBack: {
        title: "الأبيض يتجه إلى اليمين",
        text: [
          "الزاوية فوق مكانها والأبيض يتجه إلى اليمين. واللونان في أعلى الزاوية والحافة مختلفان.",
          "أدر الحافة إلى الخلف، ثم `R U R'` تجمعهما وتدخلهما.",
        ],
        notes: ["تذهب الزاوية إلى الحافة، وتنزلان معًا."],
      },
      apartLeft: {
        title: "الأبيض يواجهك",
        text: [
          "صورة المرآة: الزاوية فوق مكانها، والأبيض يواجهك، والحافة على اليسار.",
          "هذه المرة هي `F' U' F`.",
        ],
        notes: ["تذهب الزاوية إلى الحافة، وتنزلان معًا."],
      },
      whiteUp: {
        title: "الأبيض في الأعلى",
        text: [
          "حين يتجه الأبيض إلى الأعلى لا يمكنك جمع القطعتين بعد. أدر الزاوية أولًا ليتجه الأبيض إلى الجانب.",
          "حاول أن تفهم بدل أن تحفظ: كل الحالات الأخرى تُحلّ هكذا، بالوصول إلى حالة تعرفها.",
        ],
        notes: [
          "هذا يعيد الزاوية والأبيض على الجانب.",
          "أوصل القطعتين إلى الحالة التي تعرفها.",
          "الأبيض يتجه إلى اليمين والحافة في الخلف.",
        ],
      },
      stuck: {
        title: "قطعة موجودة في الأسفل",
        text: [
          "أحيانًا تكون الزاوية في مكانها لكنها ملتوية، أو تكون قطعة عالقة في مكان آخر من الطبقتين السفليتين.",
          "أخرجها بثلاث حركات، ثم حُلّ الزوج في الأعلى.",
        ],
        notes: [
          "أخرج الزاوية.",
          "أوصل القطعتين إلى الحالة التي تعرفها.",
          "الأبيض يتجه إلى اليمين والحافة في الخلف.",
        ],
      },
      practice: {
        title: "تدريب: زوج واحد",
        text: [
          "ينقص زوج واحد. ابحث عن الزاوية وحافتها، وأمسك مكانهما في الأمام على اليمين.",
          "ملتصق: `R U' R'` أو `F' U F`. منفصل: `R U R'` أو `F' U' F`.",
        ],
      },
      mixed: {
        title: "تدريب: الأزواج الأربعة",
        text: [
          "علامة الزائد جاهزة. أدخل الأزواج الأربعة. ابدأ بالذي يبدو أسهل.",
          "تمهّل وابحث عن الزوج التالي بينما تدير. عدم التوقّف أهم من سرعة اللفّ.",
        ],
      },
    },
  },
  fastYellowCross: {
    title: "3. علامة الزائد الصفراء، أسرع",
    steps: {
      goal: {
        title: "لا تكرار بعد اليوم",
        text: [
          "أنت تعرف علامة الزائد الصفراء. بخوارزمية واحدة إضافية لن تضطر أبدًا إلى تكرار الحركات نفسها.",
          "يسمّي محبّو المكعب هذه المرحلة والتي تليها ⁦2-look OLL⁩: يصبح الأعلى كله أصفر، وتنظر إليه مرتين.",
        ],
      },
      wide: {
        title: "أدر طبقتين",
        text: [
          "الحرف الصغير، أو حرف w بعد الحرف الكبير، يعني: أدر الوجه مع طبقة الوسط التي خلفه. `f` تدير الطبقتين الأماميتين.",
          "عند التدريب ستجد أيضًا أزرارًا لـ `r` و `f` و `M`.",
        ],
        notes: ["`f` هي `F` بطبقتين.", "`f'` تعيدهما."],
      },
      angle: {
        title: "شكل L دفعة واحدة",
        text: [
          "`f R U R' U' f'`",
          "إنها الخوارزمية التي تعرفها، مع `f` بدل `F`.",
          "انتبه: الآن يكون L في الأمام وعلى اليمين، لا في الخلف.",
        ],
        notes: [
          "أدر الطبقتين الأماميتين.",
          "الحركات الأربع التي تعرفها.",
          "أعدهما.",
        ],
      },
      dot: {
        title: "المركز فقط",
        text: [
          "قم بخوارزمية الخط ثم بخوارزمية L. لا حاجة إلى إدارة الأعلى بينهما.",
        ],
        notes: ["أولًا مع `F`.", "ثم مع `f`."],
      },
      practice: {
        title: "تدريب",
        text: [
          "خط، من اليسار إلى اليمين: `F R U R' U' F'`. شكل L، في الأمام وعلى اليمين: `f R U R' U' f'`. المركز فقط: كلتاهما.",
        ],
      },
      memory: {
        title: "من الذاكرة: الشطيرة الكبيرة",
        text: [
          "اصنع الشطيرة الكبيرة دون أن تقرأ حركاتها، فيصبح شكل L علامة الزائد الصفراء.",
          "هذا يساعدك: إنها الشطيرة التي تعرفها، لكن بخبز أسمك. الخبز هو الوجه الأمامي مع طبقة الوسط التي خلفه. وزره هو `f`.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: ["الطبقتان الأوليان جاهزتان. اصنع علامة الزائد الصفراء."],
      },
    },
  },
  yellowFace: {
    title: "4. الوجه الأصفر",
    steps: {
      goal: {
        title: "سبع حالات",
        text: [
          "الآن تنتقل كل الملصقات الصفراء إلى الأعلى بخوارزمية واحدة. وليس على الجوانب أن تتطابق بعد.",
          "عُدّ أولًا الزوايا الصفراء في الأعلى. واحدة: إنها Sune أو Antisune. اثنتان: المصابيح أو T أو ربطة الفراشة. لا شيء: جانبان أو جانب واحد.",
          "تعلّم حالة واحدة في كل مرة، ولا تبدأ التالية إلا حين لا تحتاج إلى التفكير.",
          "هذا هو النصف الثاني من ⁦2-look OLL⁩.",
        ],
      },
      sune: {
        title: "زاوية واحدة: Sune",
        text: [
          "`R U R' U R U2 R'`",
          "أنت تعرف هذه الحركات من المستوى 1. أمسك الزاوية الصفراء في الأمام على اليسار. إذا كان الأصفر يواجهك عندها على اليمين، فهي Sune.",
        ],
        notes: ["ستة أرباع لفّة ونصف لفّة، بانسياب واحد."],
      },
      antisune: {
        title: "زاوية واحدة: Antisune",
        text: [
          "`R U2 R' U' R U' R'`",
          "إذا لم يواجهك الأصفر في ذلك الوضع، فهي Antisune. أمسك الزاوية الصفراء في الخلف على اليمين.",
          "إنها Sune بالعكس.",
        ],
        notes: ["حركات Sune بترتيب معكوس، وكل واحدة ملغاة."],
      },
      headlights: {
        title: "زاويتان: المصابيح",
        text: [
          "`R2 D R' U2 R D' R' U2 R'`",
          "ملصقان أصفران ينظران إلى الجانب نفسه، مثل مصابيح السيارة. أمسكهما في الأمام.",
        ],
        notes: ["حتى أول `U2`.", "من هنا إلى النهاية."],
      },
      tShape: {
        title: "زاويتان: T",
        text: [
          "`r U R' U' r' F R F'`",
          "الزاويتان الصفراوان على الجانب نفسه: أمسكهما على اليمين. والأخريان تتجهان إلى الأمام والخلف.",
        ],
        notes: ["مثل `R U R' U'`، لكنها تبدأ بطبقتين.", "أعد الطبقتين وأكمل."],
      },
      bowTie: {
        title: "زاويتان: ربطة الفراشة",
        text: [
          "`F' r U R' U' r' F R`",
          "الزاويتان الصفراوان متقابلتان قطريًا. أمسك المكعب بحيث يواجهك الأصفر في الأمام على اليمين.",
          "هذه حركات T، لكن `F'` تأتي أولًا.",
        ],
        notes: [
          "آخر حركة في T أصبحت الأولى.",
          "كما في T.",
          "والنهاية نفسها، دون `F'`.",
        ],
      },
      twoSides: {
        title: "لا زاوية: جانبان",
        text: [
          "`R U R' U R U' R' U R U2 R'`",
          "ملصقان أصفران يتجهان إلى اليسار وملصقان إلى اليمين.",
        ],
        notes: [
          "تبدأ مثل Sune.",
          "الجزء الإضافي في الوسط.",
          "وتنتهي مثل Sune.",
        ],
      },
      oneSide: {
        title: "لا زاوية: جانب واحد",
        text: [
          "`R U2 R2 U' R2 U' R2 U2 R`",
          "جانب واحد فقط فيه ملصقان أصفران. أمسكه على اليسار. والآخران يتجهان إلى الأمام والخلف.",
        ],
        notes: [
          "البداية.",
          "الشيء نفسه مرتين: `U' R2`.",
          "النهاية مثل البداية، بالعكس.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "كم زاوية صفراء في الأعلى؟ اعرف الحالة، وأمسكها بالشكل الصحيح، وقم بخوارزميتها.",
          "لا تقلق إن احتجت إلى مراجعة إحداها: استعمل «أرني».",
        ],
      },
      memory: {
        title: "من الذاكرة: Antisune",
        text: [
          "قم بـ Antisune دون أن تقرأ حركاتها، فيصبح الأعلى كله أصفر.",
          "هذا يساعدك: كما في Sune، يصعد الجانب الأيمن وينزل ثم يصعد وينزل. لكن بين ذلك يدور الأعلى في الاتجاه الآخر. ويدور مرتين في المرة الأولى، لا في الأخيرة.",
          MEMORY_HELP,
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "علامة الزائد الصفراء جاهزة. اجعل كل الملصقات الصفراء في الأعلى.",
        ],
      },
    },
  },
  lastCorners: {
    title: "5. الزوايا الأخيرة",
    steps: {
      goal: {
        title: "حالتان فقط",
        text: [
          "الأعلى أصفر. الآن يجب أن تطابق الزوايا المراكز. هناك حالتان فقط.",
          "انظر إلى الجوانب: هل على أحدها زاويتان بلون واحد؟",
          "يسمّي محبّو المكعب هذه المرحلة والتي تليها ⁦2-look PLL⁩: تذهب القطع الأخيرة إلى أماكنها النهائية، وتنظر مرتين.",
        ],
      },
      same: {
        title: "اثنتان بلون واحد",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "أمسك الجانب ذا الزاويتين المتطابقتين على اليسار. الحركات تبدّل الزاويتين على اليمين.",
          "إذا كانت على الجوانب الأربعة كلها زوايا متطابقة، فهذه المرحلة منتهية: أدر الأعلى حتى تطابق مراكزها.",
        ],
        notes: [
          "الحركات الأربع التي تعرفها.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`، والزوايا صحيحة.",
        ],
      },
      diagonal: {
        title: "لا جانب متطابق",
        text: [
          "`F R U' R' U' R U R' F' R U R' U' R' F R F'`",
          "هذه أطول خوارزمية في المستوى 2، لكنك لا تحتاج إليها كثيرًا. ويمكنك القيام بها من أي جانب.",
          "هل هي كثيرة عليك الآن؟ قم بالخوارزمية الأولى من أي جانب: بعدها ستجد جانبًا متطابقًا.",
        ],
        notes: [
          "`F R U' R' U'`",
          "`R U R' F'`",
          "الحركات الأربع التي تعرفها.",
          "نهاية T نفسها: `R' F R F'`.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "ابحث عن جانب فيه زاويتان بلون واحد، وأمسكه على اليسار. وفي النهاية أدر الأعلى حتى تتطابق الزوايا.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: ["الأعلى كله أصفر. ضع الزوايا في أماكنها."],
      },
    },
  },
  lastEdges: {
    title: "6. الحوافّ الأخيرة",
    steps: {
      goal: {
        title: "آخر أربع حوافّ",
        text: [
          "لا يمكن أن يبقى خاطئًا إلا آخر أربع حوافّ، وهناك أربع حالات فقط. بعدها يُحلّ المكعب.",
          "هذا هو النصف الثاني من ⁦2-look PLL⁩.",
        ],
      },
      middle: {
        title: "طبقة الوسط",
        text: [
          "`M` تدير الطبقة بين اليسار واليمين، في اتجاه `L` نفسه. يسمّيها هواة المكعب M slice.",
          "على مكعب حقيقي ادفعها من الخلف ببنصرك. تتحرك المراكز أيضًا، لكنها تعود.",
        ],
        notes: ["`M` تنزل الأمام.", "`M'` تعيده.", "`M2` نصف لفّة."],
      },
      frontToRight: {
        title: "ثلاث حوافّ: الأمامية يمينًا",
        text: [
          "`M2 U M U2 M' U M2`",
          "أحد الجوانب مكتمل: أمسكه في الخلف. انظر إلى الحافة الأمامية. إذا كان مكان لونها على اليمين، فقم بهذه الحركات.",
        ],
        notes: ["كل `U` تدور مع عقارب الساعة.", "الوسط: `U2`.", "ثم العودة."],
      },
      frontToLeft: {
        title: "ثلاث حوافّ: الأمامية يسارًا",
        text: [
          "`M2 U' M U2 M' U' M2`",
          "إذا كان مكان الحافة الأمامية على اليسار، يتغير اتجاه الأعلى فقط: `U'` بدل `U`.",
        ],
        notes: ["كل `U'` تدور عكس عقارب الساعة.", "الوسط: `U2`.", "ثم العودة."],
      },
      opposite: {
        title: "أربع حوافّ: جانبان متقابلان",
        text: [
          "`M2 U M2 U2 M2 U M2`",
          "لا جانب مكتمل، ومكان الحافة الأمامية في الخلف.",
        ],
        notes: ["`M2 U M2`", "الوسط: `U2`.", "`M2 U M2` مرة أخرى."],
      },
      neighbours: {
        title: "أربع حوافّ: متجاورة",
        text: [
          "`M' U M2 U M2 U M' U2 M2 U'`",
          "لا جانب مكتمل، ومكان كل حافة في الجانب المجاور. أمسك المكعب بحيث يكون مكان الحافة الأمامية على اليسار.",
        ],
        notes: [
          "`M' U M2 U`",
          "`M2 U M' U2`",
          "`M2`، والأخيرة `U'` تجعل كل شيء يتطابق.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل أحد الجوانب مكتمل؟ أمسكه في الخلف وانظر إلى الحافة الأمامية. وإن لم يكن، فانظر أين مكان الحافة الأمامية.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: ["الزوايا جاهزة. أنهِ المكعب!"],
      },
    },
  },
  solveFaster: {
    title: "حلّك الأسرع",
    steps: {
      full: {
        title: "حُلّ بالطريقة الجديدة",
        text: [
          "هذا مكعب مخلوط. استعمل ما تعلّمته: علامة الزائد، ثم الأزواج، ثم أربع مراحل قصيرة للأعلى.",
          "اصنع علامة الزائد البيضاء مباشرة في الأسفل، دون المرور بالأعلى أولًا. وخطّط لها قبل حركتك الأولى.",
        ],
      },
    },
  },
  freePairs: {
    title: "أزواج من أي مكان",
    steps: {
      goal: {
        title: "أبقِ المكعب ثابتًا",
        text: [
          "حتى الآن كنت تدير المكعب كله لتأتي بكل مكان إلى الأمام على اليمين. وبعد كل دورة كهذه عليك أن تبحث عن قطعك من جديد.",
          "هنا تتعلّم إدخال الأزواج في الأماكن الثلاثة الأخرى أيضًا، وماذا تفعل حين تكون قطعة في الأسفل من قبل.",
        ],
      },
      left: {
        title: "في الأمام على اليسار",
        text: [
          "صورة المرآة لما تعرفه. الزوج الملتصق في الأمام يدخل بـ `L' U L`.",
          "وحين يتجه الأبيض إلى اليسار والحافة في الخلف، `L' U' L` تجمعهما وتدخلهما.",
        ],
        notes: [
          "`L'` تفتح المكان على اليسار.",
          "`U` تنقل الزوج فوقه.",
          "`L` تغلقه والزوج في داخله.",
        ],
      },
      back: {
        title: "في الخلف",
        text: [
          "الزوج الملتصق في الخلف يدخل بـ `R' U R` على اليمين، أو `L U' L'` على اليسار.",
          "وحين يتجه الأبيض إلى الجانب والحافة في الأمام، تكون `R' U' R` على اليمين، أو `L U L'` على اليسار.",
          "لا يمكنك رؤية الخلف، لكن الألوان في الأعلى تخبرك بما يكفي.",
        ],
        notes: [
          "زوج البرتقالي والأزرق في الخلف، والأزرق في الأعلى. يدخل على اليمين.",
          "زوج الأحمر والأزرق على اليمين. انقله إلى الخلف.",
          "يدخل على اليسار.",
        ],
      },
      cornerIn: {
        title: "الزاوية في مكانها",
        text: [
          "الزاوية صحيحة، وحافتها فقط في الأعلى. أنت تعرف هذه الحالة من الطبقة الوسطى في المستوى 1.",
          "انظر إليها من جديد: الحركات الأربع الأولى تصنع زوجًا ملتصقًا!",
        ],
        notes: ["تخرج الزاوية وتلتصق بالحافة.", "يعود الزوج معًا إلى الداخل."],
      },
      edgeIn: {
        title: "الحافة في مكانها",
        text: [
          "الحافة صحيحة، وزاويتها فوقها والأبيض في الأعلى.",
          "قم بـ `R U R'` ثلاث مرات، و `U'` بينها.",
        ],
        notes: [
          "تخرج الحافة.",
          "الآن الأبيض يتجه إلى اليمين والحافة في الخلف.",
          "الحالة التي تعرفها.",
        ],
      },
      bothIn: {
        title: "الحافة مقلوبة",
        text: [
          "القطعتان في مكانهما، لكن الحافة مقلوبة. هذه من أطول الحالات.",
          "اتبع الأجزاء الثلاثة: أخرجهما، اجمعهما، أدخلهما.",
        ],
        notes: [
          "تخرج القطعتان.",
          "هذا يصنع زوجًا ملتصقًا على اليمين.",
          "`F' U F` تدخله.",
        ],
      },
      practice: {
        title: "تدريب: زوج واحد",
        text: [
          "ينقص زوج واحد، في أي من الأماكن الأربعة. حاول أن تحلّه دون إدارة المكعب كله.",
        ],
      },
      mixed: {
        title: "تدريب: الأزواج الأربعة",
        text: [
          "قبل كل زوج، انظر إلى كل القطع في الأعلى واختر أسهل زوج، أينما كان مكانه.",
          "ما زال مسموحًا أن تدير المكعب كله. حاول فقط أن تفعل ذلك أقل.",
        ],
      },
    },
  },
  lookAhead: {
    title: "انظر إلى الأمام: lookahead",
    steps: {
      pauses: {
        title: "التوقّف هو ما يكلّف أكثر",
        text: [
          "حلّ من 70 حركة بسرعة حركتين في الثانية يستغرق 35 ثانية. ومع ثمانية توقّفات من ثلاث ثوانٍ يستغرق 59.",
          "إذن لا تحتاج بعد إلى يدين أسرع. تحتاج إلى معرفة حركاتك التالية قبل انتهاء السابقة.",
          "السرّ يبدو غريبًا: أدر ببطء أكثر، لتجد عيناك الوقت للبحث عن الزوج التالي. يسمّي هواة المكعب هذا lookahead.",
        ],
      },
      next: {
        title: "لا تنظر إلى يديك",
        text: [
          "أنت تعرف `R U' R'` جيدًا، فيمكن ليديك القيام بها وحدهما. استعمل ذلك الوقت لتنظر إلى القطع الأخرى.",
          "قبل أن تبدأ، ابحث عن زوج الأحمر والأخضر. إنه في الخلف، ملتصق من قبل. إلى أين سيذهب؟",
        ],
        notes: [
          "يدخل الزوج الأول. راقب زوج الأحمر والأخضر وهو ينتقل من الخلف إلى اليسار.",
          "أنت تعرف أين هو، فتابع فورًا: هاته إلى الأمام.",
          "وأدخله. دون أي توقّف!",
        ],
      },
      mixed: {
        title: "تدريب: أربعة أزواج، دون عجلة",
        text: [
          "علامة الزائد جاهزة. ابحث عن الزوج الأول كما تشاء من الوقت، فالمؤقّت لا يبدأ إلا مع حركتك الأولى.",
          "ثم أدر ببطء وانتظام، وابحث عن الزوج التالي بينما تدير. يُظهر التطبيق أطول توقّف لك. حاول أن تقصّره في كل مرة.",
        ],
      },
      flow: {
        title: "تدريب: من علامة الزائد إلى الأزواج",
        text: [
          "خطّط لعلامة الزائد كلها قبل حركتك الأولى. عندها يمكنك البحث عن الزوج الأول بينما تصنعها.",
          "تابع مع الأزواج الأربعة. كثيرون يتوقّفون أطول وقت بعد علامة الزائد مباشرة. وأنت؟",
        ],
      },
    },
  },
  lastPieces: {
    title: "القطع الأخيرة دفعة واحدة",
    steps: {
      goal: {
        title: "خوارزمية بدل اثنتين",
        text: [
          "أنت تنهي المكعب في خطوتين: الزوايا أولًا، ثم الحوافّ. يمكن لخوارزمية واحدة أن تفعل الاثنتين. يسمّيها محبّو المكعب خوارزميات PLL.",
          "عددها 21، وأنت تعرف ستًا منها. أما الأخرى فتأتي في مجموعات من ثلاث. خذ مجموعة واحدة في كل مرة، واستعملها بضعة أيام قبل التالية.",
          "يمكنك التوقّف عند أي مجموعة. وللحالة التي لا تعرفها بعد، تنفع خطوتاك دائمًا.",
        ],
      },
      known: {
        title: "أنت تعرف T من قبل",
        text: [
          "`R U R' U' R' F R2 U' R' U' R U R' F'`",
          "هذه خوارزميتك للزاويتين المتطابقتين. وهي تبدّل دائمًا حافتين أيضًا. في هذه الحالة هذا بالضبط ما يحتاجه المكعب، فيُحلّ دفعة واحدة.",
          "راقب الحركات جيدًا. خوارزميات مجموعتك الأولى الثلاث كلها مصنوعة منها.",
        ],
        notes: [
          "الحركات الأربع التي تعرفها.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R' F'`. تذكّر هذه النهاية!",
        ],
      },
      look: {
        title: "ابحث عن جانب مكتمل",
        text: [
          "حين يصبح الأعلى أصفر، ابحث أولًا عن جانب فيه ثلاثة ملصقات بلون واحد. هنا هو على اليمين.",
          "ثم انظر إلى أي جانب آخر. هل زاويتاه متماثلتان؟ إذن الحوافّ فقط خاطئة، وأنت تعرف ما عليك فعله.",
          "هل يتطابق ملصقان متجاوران؟ هذه J. هل الثلاثة مختلفة؟ هذه F.",
        ],
      },
    },
  },
  finishedSide: {
    title: "المجموعة 1: جانب واحد مكتمل",
    steps: {
      jRight: {
        title: "J باليد اليمنى",
        text: [
          "`R U R' F' R U R' U' R' F R2 U' R'`",
          "أمسك الجانب المكتمل على اليسار. في الأمام، الملصقان المتطابقان على اليمين، بعيدًا عن الجانب المكتمل.",
          "إنها T، لكنك تبدأ بنهايتها: أولًا `R U R' F'`، ثم T حتى تعود إلى هناك.",
        ],
        notes: [
          "نهاية T تأتي أولًا.",
          "الآن T من بدايتها: الحركات الأربع.",
          "`R' F R2`، كما في T.",
          "`U' R'`، ولم يبقَ إلا الأعلى.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      jLeft: {
        title: "J باليد اليسرى",
        text: [
          "`L' U' L F L' U' L U L F' L2 U L`",
          "أمسك الجانب المكتمل على اليمين. في الأمام، الملصقان المتطابقان على اليسار.",
          "إنها J الأخرى في مرآة: يدك اليسرى تفعل ما فعلته يدك اليمنى. قم بهما ببطء، واحدة بعد الأخرى.",
        ],
        notes: [
          "`R U R' F'` في المرآة.",
          "الحركات الأربع في المرآة.",
          "`L F' L2`",
          "`U L`، ولم يبقَ إلا الأعلى.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      f: {
        title: "حالة F",
        text: [
          "`R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`",
          "أمسك الجانب المكتمل على اليسار. على كل الجوانب الأخرى، الملصقات الثلاثة مختلفة.",
          "تبدو طويلة، لكنك تتعلّم البداية والنهاية فقط. وبينهما T دون حركتها الأخيرة.",
        ],
        notes: [
          "البداية جديدة: `R' U' F'`.",
          "من هنا هي T: الحركات الأربع.",
          "`R' F R2`",
          "`U' R' U'`",
          "`R U R'`. كانت T ستنتهي بـ `F'`، لكن ليس هذه المرة.",
          "النهاية: `U R` تلغي البداية.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "أحد الجوانب مكتمل. انظر إلى الأخرى: وجود زوج يعني J، وعدم وجوده يعني F. ومن أجل J، اعرف اليد: والجانب المكتمل على اليسار، الزوج البعيد عنه لليد اليمنى.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "هكذا يكون الأمر في حلّ حقيقي: الأعلى كله أصفر، وقد تأتي أي حالة من الحالات الـ 21. هل هي واحدة من حالاتك الثلاث الجديدة؟ أنهِ المكعب دفعة واحدة! وإلا فقم بخطوتيك.",
        ],
      },
    },
  },
  onlyCorners: {
    title: "المجموعة 2: الزوايا فقط",
    steps: {
      look: {
        title: "زوجان عند زاوية واحدة",
        text: [
          "الآن لا جانب مكتمل، لكن انظر إلى الزاوية في الأمام على اليسار. إنها تطابق الحافة المجاورة لها على الجهتين. اسحب المكعب لترى الجانب الأيسر أيضًا.",
          "تلك الزاوية والحوافّ الأربع كلها صحيحة. الزوايا الثلاث الأخرى فقط عليها أن تتبادل الأماكن. هذه A.",
          "هناك اثنتان منها، فابحث عن الجانب ذي الزاويتين المتطابقتين. هنا هو في الخلف. وفي الأخرى يكون على اليمين.",
        ],
      },
      aBack: {
        title: "A: الزاويتان المتطابقتان في الخلف",
        text: [
          "`R' F R' B2 R F' R' B2 R2`",
          "أمسك الزاوية الصحيحة في الأمام على اليسار. تقوم بـ `R' B2 R` مرتين، و `F'` بينهما.",
          "على مكعب حقيقي، كثيرون يميلونه أولًا بـ `x`. عندها تصبح `F` هي `U` و `B2` هي `D2`، وهذا أسهل على الأصابع.",
        ],
        notes: [
          "البداية: `R' F`.",
          "`R' B2 R`. تذكّر هذه الثلاث.",
          "`F'` تلغي `F` التي قمت بها.",
          "الثلاث نفسها مرة أخرى. وتصبح `R` الأخيرة `R2`، لأنها تلغي أيضًا حركتك الأولى.",
        ],
      },
      aRight: {
        title: "A: الزاويتان المتطابقتان على اليمين",
        text: [
          "`R2 B2 R F R' B2 R F' R`",
          "أمسك الزاوية الصحيحة في الأمام على اليسار من جديد.",
          "إنها A الأولى بالعكس: الحركة الأخيرة تأتي أولًا، وكل حركة تدور في الاتجاه الآخر.",
        ],
        notes: [
          "الحركات الثلاث، لكنها تبدأ بـ `R2`.",
          "`F`",
          "`R' B2 R`، كما من قبل.",
          "النهاية: `F' R`.",
        ],
      },
      e: {
        title: "حالة E",
        text: [
          "لا شيء يتطابق على أي جانب: لا زوج ولا زاويتان متماثلتان. وحدها E تبدو هكذا.",
          "انظر إلى الزاوية في الأمام على اليمين. يجب أن يكون لها لون الحافة الأمامية. وإن لم يكن، فأدر الأعلى مرة واحدة.",
          "`R2 U R' U' y R U R' U' R U R' U' R U R' y' R U' R2`",
        ],
        notes: [
          "البداية، ثم أدر المكعب كله بـ `y`.",
          "الحركات الأربع التي تعرفها.",
          "ومرة أخرى.",
          "مرة أخيرة دون `U'`، ثم أعد المكعب.",
          "النهاية تلغي البداية.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل توجد زاوية لها زوج على الجهتين؟ إذن هي A: أمسك تلك الزاوية في الأمام على اليسار، وابحث عن الزاويتين المتطابقتين.",
          "لا شيء يتطابق إطلاقًا؟ إذن هي E.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "قد تأتي أي حالة من الحالات الـ 21. بمجموعتين يمكنك إنهاء أكثر من نصف المكعبات دفعة واحدة. وللأخرى قم بخطوتيك.",
          "انتبه إلى واحدة منها: زاوية لها زوجان، لكن لا جانب فيه زاويتان متطابقتان. هذه ليست A. ستأتي في المجموعة التالية.",
        ],
      },
    },
  },
  countPairs: {
    title: "المجموعة 3: زوج أو زوجان",
    steps: {
      look: {
        title: "عُدّ الأزواج",
        text: [
          "ابحث عن الجانب ذي الزاويتين المتطابقتين وأمسكه في الأمام. هنا فيه زاويتان خضراوان.",
          "الآن عُدّ الأزواج على الجوانب الأخرى. هناك واحد فقط: إنه على اليسار، ويلامس الأمام. هذه R.",
          "أزواج تلامس الأمام من الجهتين؟ هذه T، وأنت تعرفها. والزوج الذي لا يلامس الأمام هو G، وستأتي في مجموعة لاحقة.",
        ],
      },
      rRight: {
        title: "R باليد اليمنى",
        text: [
          "الزوج يلامس الأمام من اليسار.",
          "`R' U2 R U2 R' F R U R' U' R' F' R2`",
          "حركاتك الأربع في الوسط من جديد. تأتي `R' F` قبلها، و `R' F' R2` بعدها.",
        ],
        notes: [
          "البداية جديدة: `R' U2 R U2`.",
          "`R' F`",
          "الحركات الأربع التي تعرفها.",
          "النهاية: `R' F' R2`، ولم يبقَ إلا الأعلى.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      rLeft: {
        title: "R باليد اليسرى",
        text: [
          "الزوج يلامس الأمام من اليمين.",
          "`L U2 L' U2 L F' L' U' L U L F L2`",
          "إنها R الأخرى في مرآة، تمامًا مثل حالتي J. قم بهما ببطء، واحدة بعد الأخرى.",
        ],
        notes: [
          "`R' U2 R U2` في المرآة.",
          "`L F'`",
          "الحركات الأربع في المرآة.",
          "النهاية: `L F L2`.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      v: {
        title: "حالة V",
        text: [
          "إحدى الزوايا لها زوج على الجهتين، مثل A. لكن لا جانب فيه زاويتان متطابقتان.",
          "أمسك الزاوية الصحيحة في الأمام على اليسار: `R' U R' U' y R' F' R2 U' R' U R' F R F`.",
          "بدل `U' y` يدير كثيرون الطبقتين السفليتين معًا. وتُكتب `d'`، وتعطي النتيجة نفسها.",
        ],
        notes: [
          "البداية، ثم أدر المكعب كله بـ `y`.",
          "`R' F' R2`",
          "`U' R' U`",
          "النهاية: `R' F R F`.",
          "أدر الأعلى حتى يتطابق كل شيء.",
        ],
      },
      y: {
        title: "حالة Y: أنت تعرفها من قبل",
        text: [
          "زوجان من جديد ولا زوايا متطابقة، لكن الزوجين عند زاويتين مختلفتين.",
          "أمسك زوجًا في الأمام على اليسار. عندها يكون الآخر على الجانب الأيمن في الخلف.",
          "هذه خوارزميتك للزوايا دون جانب متطابق. وحين تمسك المكعب هكذا، تنهي الحوافّ أيضًا: `F R U' R' U' R U R' F' R U R' U' R' F R F'`.",
        ],
        notes: [
          "البداية: `F R U' R' U'`.",
          "`R U R' F'`",
          "الحركات الأربع التي تعرفها.",
          "النهاية: `R' F R F'`. الزوايا والحوافّ جاهزة!",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل على أحد الجوانب زاويتان متطابقتان؟ أمسكهما في الأمام. يدك هي التي في الجهة الخالية من الزوج.",
          "وإن لم يكن، فانظر إلى الزوجين. عند الزاوية نفسها هي V، وعند زاويتين مختلفتين هي Y.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "قد تأتي أي حالة من الحالات الـ 21. بثلاث مجموعات يمكنك إنهاء ثلاثة مكعبات من كل أربعة دفعة واحدة. وللأخرى قم بخطوتيك.",
          "لا تستعجل. انظر إلى جانبين أو ثلاثة أولًا، وقل اسم الحالة قبل أن تدير.",
        ],
      },
    },
  },
  firstGs: {
    title: "المجموعة 4: أول حالتين من G",
    steps: {
      look: {
        title: "كيف تعرف G",
        text: [
          "ابحث عن الجانب ذي الزاويتين المتطابقتين. هذه المرة أمسكه على اليسار. هنا فيه زاويتان حمراوان.",
          "هناك زوج واحد، لكنه لا يلامس الجانب الأيسر. هذه G. وهناك أربع منها، ومكان الزوج يخبرك أي واحدة هي.",
          "حالات G هي الأصعب. فخذ اثنتين الآن واثنتين في المجموعة التالية.",
        ],
      },
      gFront: {
        title: "G: الزوج في الأمام",
        text: [
          "أمسك الزاويتين المتطابقتين على اليسار. الزوج في الأمام.",
          "`R2 U R' U R' U' R U' R2 U' D R' U R D'`",
          "في البداية لا يدور إلا الجانب الأيمن والأعلى. ثم يدور الأعلى والأسفل معًا، وهذا جديد.",
        ],
        notes: [
          "البداية: `R2 U R' U`.",
          "`R' U' R U' R2`",
          "أدر الأعلى والأسفل معًا، كأنهما حركة واحدة.",
          "`R' U R`",
          "`D'` تعيد الأسفل.",
        ],
      },
      gRightBack: {
        title: "G: الزوج على اليمين",
        text: [
          "الزاويتان المتطابقتان على اليسار من جديد. الزوج على الجانب الأيمن في الخلف.",
          "`R' U' R U D' R2 U R' U R U' R U' R2 D`",
          "هذه G الأولى بالعكس. حركة واحدة فقط لها مكان آخر: `D` تأتي الآن في النهاية بدل البداية.",
        ],
        notes: [
          "`R' U R` بالعكس.",
          "الأعلى والأسفل معًا، في الاتجاه الآخر.",
          "`R2 U R' U`، مثل بداية G الأولى.",
          "`R U' R U' R2`",
          "`D` تعيد الأسفل.",
        ],
      },
      nRight: {
        title: "N باليد اليمنى",
        text: [
          "على كل جانب زوج، وهو دائمًا على اليمين. هذه N. يمكنك أن تمسك أي جانب في الأمام.",
          "لا تحتاج إلى شيء جديد: قم بـ `R U R' U`، ثم J كاملة باليد اليمنى، ثم `U2 R U' R'`.",
          "إنها طويلة، لكنها لا تأتي إلا مرة في 72 مكعبًا.",
        ],
        notes: [
          "البداية: `R U R' U`.",
          "الآن J كاملة التي تعرفها.",
          "`U2`",
          "النهاية: `R U' R'`.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل على كل جانب زوج؟ هذه N.",
          "وإن لم يكن، فأمسك الزاويتين المتطابقتين على اليسار. الزوج في الأمام هو G الأولى، والزوج على الجانب الأيمن هو الثانية.",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "بأربع مجموعات يمكنك إنهاء سبعة مكعبات من كل ثمانية دفعة واحدة. وللأخرى قم بخطوتيك.",
          "ما زالت تنقص اثنتان من حالات G الأربع. إذا كان الزوج في الخلف، أو على الجانب الأيمن في الأمام، فانتظر المجموعة التالية.",
        ],
      },
    },
  },
  lastGs: {
    title: "المجموعة 5: آخر حالتين من G",
    steps: {
      look: {
        title: "كل شيء في الاتجاه الآخر",
        text: [
          "الزاويتان المتطابقتان على اليسار من جديد، لكن الزوج في الخلف. اسحب المكعب لتراه.",
          "آخر حالتين من G هما الأوليان في مرآة، مع تبديل الأمام والخلف. فتدير الجوانب نفسها، لكن كل لفّة تذهب في الاتجاه الآخر.",
          "هذه آخر مجموعة. بعدها تعرف كل الحالات الـ 21!",
        ],
      },
      gBack: {
        title: "G: الزوج في الخلف",
        text: [
          "`R2 U' R U' R U R' U R2 U D' R U' R' D`",
          "الزاويتان المتطابقتان على اليسار، والزوج في الخلف. إنها G ذات الزوج في الأمام، وكل لفّة في الاتجاه الآخر.",
        ],
        notes: [
          "`R2 U' R U'`",
          "`R U R' U R2`",
          "الأعلى والأسفل معًا.",
          "`R U' R'`",
          "`D` تعيد الأسفل.",
        ],
      },
      gRightFront: {
        title: "G: الزوج على اليمين، في الأمام",
        text: [
          "`R U R' U' D R2 U' R U' R' U R' U R2 D'`",
          "الزاويتان المتطابقتان على اليسار. الزوج على الجانب الأيمن من جديد، لكنه الآن في الأمام.",
          "إنها G ذات الزوج على اليمين في الخلف، وكل لفّة في الاتجاه الآخر.",
        ],
        notes: [
          "`R U R'`",
          "الأعلى والأسفل معًا.",
          "`R2 U' R U'`، مثل بداية G الجديدة الأخرى.",
          "`R' U R' U R2`",
          "`D'` تعيد الأسفل.",
        ],
      },
      nLeft: {
        title: "N باليد اليسرى",
        text: [
          "على كل جانب زوج، وهو دائمًا على اليسار.",
          "إنها N الأخرى في مرآة: `L' U' L U'`، ثم J كاملة باليد اليسرى، ثم `U2 L' U L`.",
        ],
        notes: [
          "البداية: `L' U' L U'`.",
          "الآن J كاملة باليد اليسرى.",
          "`U2`",
          "النهاية: `L' U L`.",
        ],
      },
      practice: {
        title: "تدريب",
        text: [
          "هل على كل جانب زوج؟ هذه N.",
          "وإن لم يكن، فأمسك الزاويتين المتطابقتين على اليسار. هل الزوج في الخلف، أم على الجانب الأيمن في الأمام؟",
        ],
      },
      mixed: {
        title: "تدريب: مكعبات عشوائية",
        text: [
          "أنت الآن تعرف كل الحالات. حين يكون الأعلى أصفر، خوارزمية واحدة تنهي المكعب، دائمًا.",
          "لا أحد يتذكرها كلها دفعة واحدة. المراجعة اليومية تعيدها في وقتها، فتكفي بضع دقائق في اليوم.",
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
