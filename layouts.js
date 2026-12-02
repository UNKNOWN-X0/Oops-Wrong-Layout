// layouts.js
// Each layout maps the SAME physical key positions (US keyboard geometry)
// to the characters that key produces on that layout, unshifted and shifted.
// Converting between layouts = find which physical key a character sits on
// in the source layout, then read off what that same physical key produces
// on the target layout.

const SLOTS = [
  "`",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
  "-",
  "=",
  "q",
  "w",
  "e",
  "r",
  "t",
  "y",
  "u",
  "i",
  "o",
  "p",
  "[",
  "]",
  "\\",
  "a",
  "s",
  "d",
  "f",
  "g",
  "h",
  "j",
  "k",
  "l",
  ";",
  "'",
  "z",
  "x",
  "c",
  "v",
  "b",
  "n",
  "m",
  ",",
  ".",
  "/",
];

const LAYOUTS = {
  us: {
    label: "English (US QWERTY)",
    unshifted: [...SLOTS],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "_",
      "+",
      "Q",
      "W",
      "E",
      "R",
      "T",
      "Y",
      "U",
      "I",
      "O",
      "P",
      "{",
      "}",
      "|",
      "A",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      ":",
      '"',
      "Z",
      "X",
      "C",
      "V",
      "B",
      "N",
      "M",
      "<",
      ">",
      "?",
    ],
  },

  dvorak: {
    // xkeyboard-config us(dvorak)
    label: "English (Dvorak)",
    unshifted: [
      "`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "[",
      "]",
      "'",
      ",",
      ".",
      "p",
      "y",
      "f",
      "g",
      "c",
      "r",
      "l",
      "/",
      "=",
      "\\",
      "a",
      "o",
      "e",
      "u",
      "i",
      "d",
      "h",
      "t",
      "n",
      "s",
      "-",
      ";",
      "q",
      "j",
      "k",
      "x",
      "b",
      "m",
      "w",
      "v",
      "z",
    ],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "{",
      "}",
      "\"",
      "<",
      ">",
      "P",
      "Y",
      "F",
      "G",
      "C",
      "R",
      "L",
      "?",
      "+",
      "|",
      "A",
      "O",
      "E",
      "U",
      "I",
      "D",
      "H",
      "T",
      "N",
      "S",
      "_",
      ":",
      "Q",
      "J",
      "K",
      "X",
      "B",
      "M",
      "W",
      "V",
      "Z",
    ],
  },
  colemak: {
    // xkeyboard-config us(colemak)
    label: "English (Colemak)",
    unshifted: [
      "`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "q",
      "w",
      "f",
      "p",
      "g",
      "j",
      "l",
      "u",
      "y",
      ";",
      "[",
      "]",
      "\\",
      "a",
      "r",
      "s",
      "t",
      "d",
      "h",
      "n",
      "e",
      "i",
      "o",
      "'",
      "z",
      "x",
      "c",
      "v",
      "b",
      "k",
      "m",
      ",",
      ".",
      "/",
    ],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "_",
      "+",
      "Q",
      "W",
      "F",
      "P",
      "G",
      "J",
      "L",
      "U",
      "Y",
      ":",
      "{",
      "}",
      "|",
      "A",
      "R",
      "S",
      "T",
      "D",
      "H",
      "N",
      "E",
      "I",
      "O",
      "\"",
      "Z",
      "X",
      "C",
      "V",
      "B",
      "K",
      "M",
      "<",
      ">",
      "?",
    ],
  },
  thai: {
    label: "Thai (Kedmanee)",
    unshifted: [
      "_",
      "ๅ",
      "/",
      "-",
      "ภ",
      "ถ",
      "ุ",
      "ึ",
      "ค",
      "ต",
      "จ",
      "ข",
      "ช",
      "ๆ",
      "ไ",
      "ำ",
      "พ",
      "ะ",
      "ั",
      "ี",
      "ร",
      "น",
      "ย",
      "บ",
      "ล",
      "ฃ",
      "ฟ",
      "ห",
      "ก",
      "ด",
      "เ",
      "้",
      "่",
      "า",
      "ส",
      "ว",
      "ง",
      "ผ",
      "ป",
      "แ",
      "อ",
      "ิ",
      "ื",
      "ท",
      "ม",
      "ใ",
      "ฝ",
    ],
    shifted: [
      "%",
      "+",
      "๑",
      "๒",
      "๓",
      "๔",
      "ู",
      "฿",
      "๕",
      "๖",
      "๗",
      "๘",
      "๙",
      "๐",
      '"',
      "ฎ",
      "ฑ",
      "ธ",
      "ํ",
      "๊",
      "ณ",
      "ฯ",
      "ญ",
      "ฐ",
      ",",
      "ฅ",
      "ฤ",
      "ฆ",
      "ฏ",
      "โ",
      "ฌ",
      "็",
      "๋",
      "ษ",
      "ศ",
      "ซ",
      ".",
      "(",
      ")",
      "ฉ",
      "ฮ",
      "ฺ",
      "์",
      "?",
      "ฒ",
      "ฬ",
      "ฦ",
    ],
  },

  german: {
    label: "German (QWERTZ)",
    // dead keys (xkeyboard-config de): ^ on the ` key, ´ and ` on the = key
    dead: { "\u0302": "^", "\u0301": "´", "\u0300": "`" },
    unshifted: [
      "^",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "ß",
      "´",
      "q",
      "w",
      "e",
      "r",
      "t",
      "z",
      "u",
      "i",
      "o",
      "p",
      "ü",
      "+",
      "#",
      "a",
      "s",
      "d",
      "f",
      "g",
      "h",
      "j",
      "k",
      "l",
      "ö",
      "ä",
      "y",
      "x",
      "c",
      "v",
      "b",
      "n",
      "m",
      ",",
      ".",
      "-",
    ],
    shifted: [
      "°",
      "!",
      '"',
      "§",
      "$",
      "%",
      "&",
      "/",
      "(",
      ")",
      "=",
      "?",
      "`",
      "Q",
      "W",
      "E",
      "R",
      "T",
      "Z",
      "U",
      "I",
      "O",
      "P",
      "Ü",
      "*",
      "'",
      "A",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      "Ö",
      "Ä",
      "Y",
      "X",
      "C",
      "V",
      "B",
      "N",
      "M",
      ";",
      ":",
      "_",
    ],
  },

  russian: {
    label: "Russian (ЙЦУКЕН)",
    unshifted: [
      "ё",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "й",
      "ц",
      "у",
      "к",
      "е",
      "н",
      "г",
      "ш",
      "щ",
      "з",
      "х",
      "ъ",
      "\\",
      "ф",
      "ы",
      "в",
      "а",
      "п",
      "р",
      "о",
      "л",
      "д",
      "ж",
      "э",
      "я",
      "ч",
      "с",
      "м",
      "и",
      "т",
      "ь",
      "б",
      "ю",
      ".",
    ],
    shifted: [
      "Ё",
      "!",
      '"',
      "№",
      ";",
      "%",
      ":",
      "?",
      "*",
      "(",
      ")",
      "_",
      "+",
      "Й",
      "Ц",
      "У",
      "К",
      "Е",
      "Н",
      "Г",
      "Ш",
      "Щ",
      "З",
      "Х",
      "Ъ",
      "/",
      "Ф",
      "Ы",
      "В",
      "А",
      "П",
      "Р",
      "О",
      "Л",
      "Д",
      "Ж",
      "Э",
      "Я",
      "Ч",
      "С",
      "М",
      "И",
      "Т",
      "Ь",
      "Б",
      "Ю",
      ",",
    ],
  },

  ukrainian: {
    label: "Ukrainian (ЙЦУКЕН)",
    unshifted: [
      "'",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "й",
      "ц",
      "у",
      "к",
      "е",
      "н",
      "г",
      "ш",
      "щ",
      "з",
      "х",
      "ї",
      "ґ",
      "ф",
      "і",
      "в",
      "а",
      "п",
      "р",
      "о",
      "л",
      "д",
      "ж",
      "є",
      "я",
      "ч",
      "с",
      "м",
      "и",
      "т",
      "ь",
      "б",
      "ю",
      ".",
    ],
    shifted: [
      "₴",
      "!",
      '"',
      "№",
      ";",
      "%",
      ":",
      "?",
      "*",
      "(",
      ")",
      "_",
      "+",
      "Й",
      "Ц",
      "У",
      "К",
      "Е",
      "Н",
      "Г",
      "Ш",
      "Щ",
      "З",
      "Х",
      "Ї",
      "Ґ",
      "Ф",
      "І",
      "В",
      "А",
      "П",
      "Р",
      "О",
      "Л",
      "Д",
      "Ж",
      "Є",
      "Я",
      "Ч",
      "С",
      "М",
      "И",
      "Т",
      "Ь",
      "Б",
      "Ю",
      ",",
    ],
  },

  french: {
    label: "French (AZERTY)",
    // dead keys (xkeyboard-config fr): ^ and ¨ on the [ key
    dead: { "\u0302": "^", "\u0308": "¨" },
    unshifted: [
      "²",
      "&",
      "é",
      '"',
      "'",
      "(",
      "-",
      "è",
      "_",
      "ç",
      "à",
      ")",
      "=",
      "a",
      "z",
      "e",
      "r",
      "t",
      "y",
      "u",
      "i",
      "o",
      "p",
      "^",
      "$",
      "*",
      "q",
      "s",
      "d",
      "f",
      "g",
      "h",
      "j",
      "k",
      "l",
      "m",
      "ù",
      "w",
      "x",
      "c",
      "v",
      "b",
      "n",
      ",",
      ";",
      ":",
      "!",
    ],
    shifted: [
      "~",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "°",
      "+",
      "A",
      "Z",
      "E",
      "R",
      "T",
      "Y",
      "U",
      "I",
      "O",
      "P",
      "¨",
      "£",
      "µ",
      "Q",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      "M",
      "%",
      "W",
      "X",
      "C",
      "V",
      "B",
      "N",
      "?",
      ".",
      "/",
      "§",
    ],
  },

  spanish: {
    label: "Spanish (QWERTY ES)",
    // dead keys (xkeyboard-config es): ` and ^ on the [ key, ´ and ¨ on the ' key
    dead: { "\u0300": "`", "\u0301": "´", "\u0302": "^", "\u0308": "¨" },
    unshifted: [
      "º",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "'",
      "¡",
      "q",
      "w",
      "e",
      "r",
      "t",
      "y",
      "u",
      "i",
      "o",
      "p",
      "`",
      "+",
      "ç",
      "a",
      "s",
      "d",
      "f",
      "g",
      "h",
      "j",
      "k",
      "l",
      "ñ",
      "´",
      "z",
      "x",
      "c",
      "v",
      "b",
      "n",
      "m",
      ",",
      ".",
      "-",
    ],
    shifted: [
      "ª",
      "!",
      '"',
      "·",
      "$",
      "%",
      "&",
      "/",
      "(",
      ")",
      "=",
      "?",
      "¿",
      "Q",
      "W",
      "E",
      "R",
      "T",
      "Y",
      "U",
      "I",
      "O",
      "P",
      "^",
      "*",
      "Ç",
      "A",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      "Ñ",
      "¨",
      "Z",
      "X",
      "C",
      "V",
      "B",
      "N",
      "M",
      ";",
      ":",
      "_",
    ],
  },

  hebrew: {
    label: "Hebrew",
    unshifted: [
      ";",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "/",
      "'",
      "ק",
      "ר",
      "א",
      "ט",
      "ו",
      "ן",
      "ם",
      "פ",
      "]",
      "[",
      "\\",
      "ש",
      "ד",
      "ג",
      "כ",
      "ע",
      "י",
      "ח",
      "ל",
      "ך",
      "ף",
      ",",
      "ז",
      "ס",
      "ב",
      "ה",
      "נ",
      "מ",
      "צ",
      "ת",
      "ץ",
      ".",
    ],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      ")",
      "(",
      "_",
      "+",
      "Q",
      "W",
      "E",
      "R",
      "T",
      "Y",
      "U",
      "I",
      "O",
      "P",
      "}",
      "{",
      "|",
      "A",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      ":",
      "\"",
      "Z",
      "X",
      "C",
      "V",
      "B",
      "N",
      "M",
      ">",
      "<",
      "?",
    ],
  },
  greek: {
    // xkeyboard-config gr(basic). ; is the dead tonos/dialytika key, held as its spacing form (΄ ¨); Shift+W is ΅ as on Windows Greek, since xkeyboard-config repeats Σ there
    label: "Greek",
    // dead keys: combining mark -> the key character that types it (before the letter)
    dead: { "\u0301": "\u0384", "\u0308": "\u00a8" },
    unshifted: [
      "`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      ";",
      "ς",
      "ε",
      "ρ",
      "τ",
      "υ",
      "θ",
      "ι",
      "ο",
      "π",
      "[",
      "]",
      "\\",
      "α",
      "σ",
      "δ",
      "φ",
      "γ",
      "η",
      "ξ",
      "κ",
      "λ",
      "΄",
      "'",
      "ζ",
      "χ",
      "ψ",
      "ω",
      "β",
      "ν",
      "μ",
      ",",
      ".",
      "/",
    ],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "_",
      "+",
      ":",
      "΅",
      "Ε",
      "Ρ",
      "Τ",
      "Υ",
      "Θ",
      "Ι",
      "Ο",
      "Π",
      "{",
      "}",
      "|",
      "Α",
      "Σ",
      "Δ",
      "Φ",
      "Γ",
      "Η",
      "Ξ",
      "Κ",
      "Λ",
      "¨",
      "\"",
      "Ζ",
      "Χ",
      "Ψ",
      "Ω",
      "Β",
      "Ν",
      "Μ",
      "<",
      ">",
      "?",
    ],
  },
  arabic: {
    // xkeyboard-config ara(basic), except the lam-alef keys: B and Shift+T/G/B type two
    // letters (لا لإ لأ لآ) as on Windows and macOS, where most Arabic text is typed;
    // xkeyboard-config's single ligatures (ﻻ ﻹ ﻷ ﻵ) are still read as those keys
    label: "Arabic",
    unshifted: [
      "ذ",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "ض",
      "ص",
      "ث",
      "ق",
      "ف",
      "غ",
      "ع",
      "ه",
      "خ",
      "ح",
      "ج",
      "د",
      "\\",
      "ش",
      "س",
      "ي",
      "ب",
      "ل",
      "ا",
      "ت",
      "ن",
      "م",
      "ك",
      "ط",
      "ئ",
      "ء",
      "ؤ",
      "ر",
      "لا",
      "ى",
      "ة",
      "و",
      "ز",
      "ظ",
    ],
    shifted: [
      "ّ",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      ")",
      "(",
      "_",
      "+",
      "َ",
      "ً",
      "ُ",
      "ٌ",
      "لإ",
      "إ",
      "`",
      "÷",
      "×",
      "؛",
      "<",
      ">",
      "|",
      "ِ",
      "ٍ",
      "]",
      "[",
      "لأ",
      "أ",
      "ـ",
      "،",
      "/",
      ":",
      "\"",
      "~",
      "ْ",
      "}",
      "{",
      "لآ",
      "آ",
      "'",
      ",",
      ".",
      "؟",
    ],
  },
  persian: {
    // xkeyboard-config ir(pes); the ` key is a zero-width joiner and Shift+B a zero-width non-joiner
    label: "Persian",
    unshifted: [
      "\u200d",
      "۱",
      "۲",
      "۳",
      "۴",
      "۵",
      "۶",
      "۷",
      "۸",
      "۹",
      "۰",
      "-",
      "=",
      "ض",
      "ص",
      "ث",
      "ق",
      "ف",
      "غ",
      "ع",
      "ه",
      "خ",
      "ح",
      "ج",
      "چ",
      "\\",
      "ش",
      "س",
      "ی",
      "ب",
      "ل",
      "ا",
      "ت",
      "ن",
      "م",
      "ک",
      "گ",
      "ظ",
      "ط",
      "ز",
      "ر",
      "ذ",
      "د",
      "پ",
      "و",
      ".",
      "/",
    ],
    shifted: [
      "÷",
      "!",
      "٬",
      "٫",
      "﷼",
      "٪",
      "×",
      "،",
      "*",
      ")",
      "(",
      "ـ",
      "+",
      "ْ",
      "ٌ",
      "ٍ",
      "ً",
      "ُ",
      "ِ",
      "َ",
      "ّ",
      "]",
      "[",
      "}",
      "{",
      "|",
      "ؤ",
      "ئ",
      "ي",
      "إ",
      "أ",
      "آ",
      "ة",
      "»",
      "«",
      ":",
      "؛",
      "ك",
      "ٓ",
      "ژ",
      "ٰ",
      "\u200c",
      "ٔ",
      "ء",
      ">",
      "<",
      "؟",
    ],
  },
  hindi: {
    // xkeyboard-config in(deva), the Devanagari InScript layout
    label: "Hindi (InScript)",
    unshifted: [
      "ॊ",
      "१",
      "२",
      "३",
      "४",
      "५",
      "६",
      "७",
      "८",
      "९",
      "०",
      "-",
      "ृ",
      "ौ",
      "ै",
      "ा",
      "ी",
      "ू",
      "ब",
      "ह",
      "ग",
      "द",
      "ज",
      "ड",
      "़",
      "ॉ",
      "ो",
      "े",
      "्",
      "ि",
      "ु",
      "प",
      "र",
      "क",
      "त",
      "च",
      "ट",
      "ॆ",
      "ं",
      "म",
      "न",
      "व",
      "ल",
      "स",
      ",",
      ".",
      "य",
    ],
    shifted: [
      "ऒ",
      "ऍ",
      "ॅ",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "ः",
      "ऋ",
      "औ",
      "ऐ",
      "आ",
      "ई",
      "ऊ",
      "भ",
      "ङ",
      "घ",
      "ध",
      "झ",
      "ढ",
      "ञ",
      "ऑ",
      "ओ",
      "ए",
      "अ",
      "इ",
      "उ",
      "फ",
      "ऱ",
      "ख",
      "थ",
      "छ",
      "ठ",
      "ऎ",
      "ँ",
      "ण",
      "ऩ",
      "ऴ",
      "ळ",
      "श",
      "ष",
      "।",
      "य़",
    ],
  },
  korean: {
    // Korean 2-set (Dubeolsik, KS X 5002) as libhangul's hangul-keyboard-2 defines it;
    // Shift changes only Q W E R T O P, so other letters repeat on both levels.
    label: "Korean (2-set)",
    hangul: true,
    unshifted: [
      "`",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "0",
      "-",
      "=",
      "ㅂ",
      "ㅈ",
      "ㄷ",
      "ㄱ",
      "ㅅ",
      "ㅛ",
      "ㅕ",
      "ㅑ",
      "ㅐ",
      "ㅔ",
      "[",
      "]",
      "\\",
      "ㅁ",
      "ㄴ",
      "ㅇ",
      "ㄹ",
      "ㅎ",
      "ㅗ",
      "ㅓ",
      "ㅏ",
      "ㅣ",
      ";",
      "'",
      "ㅋ",
      "ㅌ",
      "ㅊ",
      "ㅍ",
      "ㅠ",
      "ㅜ",
      "ㅡ",
      ",",
      ".",
      "/",
    ],
    shifted: [
      "~",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "_",
      "+",
      "ㅃ",
      "ㅉ",
      "ㄸ",
      "ㄲ",
      "ㅆ",
      "ㅛ",
      "ㅕ",
      "ㅑ",
      "ㅒ",
      "ㅖ",
      "{",
      "}",
      "|",
      "ㅁ",
      "ㄴ",
      "ㅇ",
      "ㄹ",
      "ㅎ",
      "ㅗ",
      "ㅓ",
      "ㅏ",
      "ㅣ",
      ":",
      "\"",
      "ㅋ",
      "ㅌ",
      "ㅊ",
      "ㅍ",
      "ㅠ",
      "ㅜ",
      "ㅡ",
      "<",
      ">",
      "?",
    ],
  },
};

// Build a fast reverse lookup per layout: char -> { slotIndex, shifted }
function buildReverseIndex(layout) {
  const map = new Map();
  layout.unshifted.forEach((ch, i) => {
    if (!map.has(ch)) map.set(ch, { slotIndex: i, shifted: false });
  });
  layout.shifted.forEach((ch, i) => {
    if (!map.has(ch)) map.set(ch, { slotIndex: i, shifted: true });
  });
  return map;
}

// For a layout with dead keys: every accented letter they make (ά = ΄ then α,
// ΐ = ¨ ΄ ι) -> the keys typed, and back. Built from Unicode normalization, so
// the list cannot drift from the layout.
function buildCompose(layout) {
  const compose = new Map(); // composed char -> key sequence
  const marks = Object.keys(layout.dead);
  const orders = [...marks.map((m) => [m]), ...marks.flatMap((a) => marks.filter((b) => b !== a).map((b) => [a, b]))];
  for (const letter of [...layout.unshifted, ...layout.shifted]) {
    if (!/\p{L}/u.test(letter)) continue;
    for (const order of orders) {
      const ch = (letter + order.join("")).normalize("NFC");
      if (Array.from(ch).length !== 1 || layout.reverse.has(ch) || compose.has(ch)) continue;
      compose.set(ch, order.map((m) => layout.dead[m]).join("") + letter);
    }
  }
  return { compose, decompose: new Map([...compose].map(([ch, keys]) => [keys, ch])), deadStarts: new Set(Object.values(layout.dead)) };
}

Object.values(LAYOUTS).forEach((layout) => {
  layout.reverse = buildReverseIndex(layout);
  if (layout.dead) Object.assign(layout, buildCompose(layout));
  Object.assign(layout, buildMulti(layout));
});

// Hangul (Korean 2-set): keys type jamo, and the keyboard assembles them into
// syllable blocks (ㅎ ㅏ ㄴ → 한) by Unicode's arithmetic: 0xAC00 + (L × 21 + V) × 28 + T.
// Compound vowels and finals are typed as two keys (ㅘ = ㅗ ㅏ, ㄺ = ㄹ ㄱ). A
// doubled consonant comes only from its Shift key (ㄲ is Shift+R, never ㄱ ㄱ),
// so every syllable has exactly one key sequence and converts back unchanged.
const HANGUL = {
  L: Array.from("ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"),
  V: Array.from("ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"),
  T: ["", ...Array.from("ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ")],
  pairs: { ㅘ: "ㅗㅏ", ㅙ: "ㅗㅐ", ㅚ: "ㅗㅣ", ㅝ: "ㅜㅓ", ㅞ: "ㅜㅔ", ㅟ: "ㅜㅣ", ㅢ: "ㅡㅣ", ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ" },
};
HANGUL.join = Object.fromEntries(Object.entries(HANGUL.pairs).map(([one, two]) => [two, one]));
// sets and index maps for the automaton, which looks these up for every key
HANGUL.isL = new Set(HANGUL.L);
HANGUL.isV = new Set(HANGUL.V);
HANGUL.isT = new Set(HANGUL.T.filter(Boolean));
HANGUL.index = (list) => new Map(list.map((jamo, i) => [jamo, i]));
HANGUL.Li = HANGUL.index(HANGUL.L);
HANGUL.Vi = HANGUL.index(HANGUL.V);
HANGUL.Ti = HANGUL.index(HANGUL.T);

// The keys (jamo) behind one character of Korean text, or null if it is not Hangul.
function splitHangul(ch) {
  const code = ch.codePointAt(0) - 0xac00;
  const split = (jamo) => Array.from(HANGUL.pairs[jamo] ?? jamo);
  if (code >= 0 && code < 11172) {
    const t = code % 28;
    const v = Math.floor(code / 28) % 21;
    const l = Math.floor(code / 588);
    return [HANGUL.L[l], ...split(HANGUL.V[v]), ...(t ? split(HANGUL.T[t]) : [])];
  }
  return HANGUL.pairs[ch] ? split(ch) : null;
}

// Typed jamo pieces ({ ch, slot }) assembled into syllables, as a 2-set
// keyboard does: initial + vowel (+ second vowel) + final (+ second final),
// where a final stays with the next syllable when a vowel follows it.
// A merged syllable keeps the key of its last piece.
function composeHangul(pieces) {
  const ch = (i) => pieces[i]?.ch;
  const isV = (i) => HANGUL.isV.has(ch(i));
  const isL = (i) => HANGUL.isL.has(ch(i));
  const out = [];
  for (let i = 0; i < pieces.length; ) {
    if (isL(i) && isV(i + 1)) {
      let j = i + 2;
      let vowel = ch(i + 1);
      if (HANGUL.isV.has(HANGUL.join[vowel + ch(j)])) vowel = HANGUL.join[vowel + ch(j++)];
      let final = "";
      if (HANGUL.isT.has(ch(j)) && !isV(j + 1)) {
        final = ch(j++);
        const pair = HANGUL.join[final + ch(j)];
        if (HANGUL.isT.has(pair) && !isV(j + 1)) {
          final = pair;
          j++;
        }
      }
      const code = 0xac00 + (HANGUL.Li.get(ch(i)) * 21 + HANGUL.Vi.get(vowel)) * 28 + HANGUL.Ti.get(final);
      out.push({ ch: String.fromCodePoint(code), slot: pieces[j - 1].slot });
      i = j;
    } else if (isV(i) && HANGUL.isV.has(HANGUL.join[ch(i) + ch(i + 1)])) {
      out.push({ ch: HANGUL.join[ch(i) + ch(i + 1)], slot: pieces[i + 1].slot }); // a lone compound vowel
      i += 2;
    } else {
      out.push(pieces[i]);
      i++;
    }
  }
  return out;
}

// Keys that type more than one character (Arabic لا), longest first, and the
// single compatibility characters that mean the same key (the ligature ﻻ),
// found through Unicode compatibility normalization, not a hand-kept list.
function buildMulti(layout) {
  const multi = [...layout.unshifted, ...layout.shifted].filter((ch) => Array.from(ch).length > 1);
  if (!multi.length) return {};
  multi.sort((a, b) => Array.from(b).length - Array.from(a).length);
  // only a character that starts a two-letter key is worth a closer look
  const multiStarts = new Set(multi.map((m) => Array.from(m)[0]));
  const aliases = new Map();
  for (let code = 0xfb50; code <= 0xfeff; code++) {
    const ch = String.fromCodePoint(code);
    const same = ch.normalize("NFKC");
    if (same !== ch && multi.includes(same)) aliases.set(ch, same);
  }
  return { multi: multi.map((m) => ({ text: m, length: Array.from(m).length })), multiStarts, aliases };
}

// `text` as keystrokes on `layout`, one token per thing typed: the keys pressed
// (an accented letter made with dead keys is several) and how many code points
// of the text it covers (a two-letter key like لا covers two).
function strokes(text, layout) {
  const chars = Array.from(text);
  const tokens = [];
  for (let i = 0; i < chars.length; ) {
    const multi = layout.multiStarts?.has(chars[i]) && layout.multi.find((m) => chars.slice(i, i + m.length).join("") === m.text);
    if (multi) {
      tokens.push({ keys: [multi.text], span: multi.length });
      i += multi.length;
      continue;
    }
    const ch = layout.aliases?.get(chars[i]) ?? chars[i];
    const keys = layout.compose?.has(ch) ? Array.from(layout.compose.get(ch)) : layout.hangul ? splitHangul(ch) : null;
    tokens.push({ keys: keys ?? [ch], span: 1 });
    i++;
  }
  return tokens;
}

// Apply `layout`'s dead keys to typed pieces ({ ch, slot }): a dead key followed
// by a letter it accents becomes the accented letter, as the keyboard itself
// would produce; the merged piece keeps the letter's key.
function applyDeadKeys(pieces, layout) {
  if (!layout.decompose) return pieces;
  const out = [];
  const starts = layout.deadStarts;
  for (let i = 0; i < pieces.length; i++) {
    // only a dead key's own character can begin a sequence
    const len = starts.has(pieces[i].ch) && [3, 2].find((n) => i + n <= pieces.length && layout.decompose.has(pieces.slice(i, i + n).map((p) => p.ch).join("")));
    if (len) {
      const keys = pieces.slice(i, i + len);
      out.push({ ch: layout.decompose.get(keys.map((p) => p.ch).join("")), slot: keys[len - 1].slot });
      i += len - 1;
    } else out.push(pieces[i]);
  }
  return out;
}

// Convert a string typed in `fromKey` layout into what it would be
// if the same physical keystrokes had happened in `toKey` layout.
// `slots` gives, per code point of the result, the key it came from (-1 for
// characters on no key), so the page can strike the right key as it types out.
function convertText(text, fromKey, toKey) {
  const from = LAYOUTS[fromKey];
  const to = LAYOUTS[toKey];
  const out = []; // one entry per keystroke
  const keySlots = [];
  let misses = 0;

  for (const ch of keystrokes(text, from)) {
    const hit = from.reverse.get(ch);
    if (!hit) {
      out.push(ch); // space, newline, punctuation not on the map, etc.
      keySlots.push(-1);
      continue;
    }
    const mapped = hit.shifted ? to.shifted[hit.slotIndex] : to.unshifted[hit.slotIndex];
    if (mapped === undefined) misses++;
    out.push(mapped ?? ch);
    keySlots.push(hit.slotIndex);
  }
  // Dead keys and Hangul merge keystrokes into one character, so they need the
  // per-piece path; everything else maps one keystroke to one string.
  let chars = out;
  let charSlots = keySlots;
  if (to.hangul || to.decompose) {
    const typed = (to.hangul ? composeHangul : (pieces) => applyDeadKeys(pieces, to))(out.map((ch, i) => ({ ch, slot: keySlots[i] })));
    chars = typed.map((p) => p.ch);
    charSlots = typed.map((p) => p.slot);
  }
  // one slot per code point of the result
  const slots = [];
  chars.forEach((ch, i) => {
    if (ch.length === 1) slots.push(charSlots[i]);
    else for (let n = Array.from(ch).length; n > 0; n--) slots.push(charSlots[i]); // a two-letter key (لا), or an astral character
  });
  return { text: chars.join(""), misses, slots };
}

// The keys pressed for `text` on `layout`, in order. Layouts with nothing to
// split or merge (most of them) skip the token step entirely.
function keystrokes(text, layout) {
  if (!layout.multi && !layout.compose && !layout.hangul) return Array.from(text);
  return strokes(text, layout).flatMap((t) => t.keys);
}

// Direction between two Latin layouts, where the script gives no signal. Each
// reading (as typed one way, or the other) is scored by how many of its letter
// pairs are among the most frequent pairs of the target language. A fixed,
// inspectable statistic, not a dictionary: it only decides with a clear margin
// and otherwise says it cannot tell.
const LATIN_LANG = { us: "en", dvorak: "en", colemak: "en", german: "de", french: "fr", spanish: "es" };
const LETTER_PAIRS = {
  en: "th he in er an re on at en nd ti es or te of ed is it al ar st to nt ng se ha as ou io le ve co me de hi ri ro ic ne ea ra ce li ch ll be ma si om ur",
  de: "en er ch de ei te in nd ie ge st ne be es un re an he au ng se it di ic sc le da ns is me ue ss li el ra ri at ur ht ar ab lt",
  fr: "es le de en on nt re er te el an se et la ai it me ou em ie ur qu ne ra ue is ce ti co ns un ar ll pa tr ss eu io ec",
  es: "de es en el la os ue ar ra re er as on st ad al an ta co se ci or nt ro do to te ri ac ca un tr ab ia lo cu ie io qu",
};
const PAIR_SETS = Object.fromEntries(Object.entries(LETTER_PAIRS).map(([lang, pairs]) => [lang, new Set(pairs.split(" "))]));

// Share of the letter pairs inside words that are common in `lang`, and how many pairs there were.
function pairScore(text, lang) {
  let hits = 0;
  let total = 0;
  for (const word of text.toLowerCase().match(/\p{L}+/gu) ?? []) {
    const letters = Array.from(word);
    for (let i = 1; i < letters.length; i++) {
      total++;
      if (PAIR_SETS[lang].has(letters[i - 1] + letters[i])) hits++;
    }
  }
  return { share: total ? hits / total : 0, total };
}

// "keep" (the pickers are right), "swap" (they are the wrong way round) or
// "unsure"; null when either layout is not a Latin one (use scriptScore).
function latinDirection(text, fromKey, toKey) {
  if (!LATIN_LANG[fromKey] || !LATIN_LANG[toKey]) return null;
  const forward = pairScore(convertText(text, fromKey, toKey).text, LATIN_LANG[toKey]);
  const backward = pairScore(convertText(text, toKey, fromKey).text, LATIN_LANG[fromKey]);
  if (Math.min(forward.total, backward.total) < 6) return "unsure"; // too short to say
  const margin = forward.share - backward.share;
  return margin >= 0.12 ? "keep" : margin <= -0.12 ? "swap" : "unsure";
}

// Mixed text: only parts of it were typed in the wrong layout. Split it into
// runs of words; a word is kept when it already reads as the target layout's
// script more than the source's, otherwise converted. Words with no letters
// (numbers, punctuation) and whitespace join the run before them. `flipped`
// holds run indexes the person reversed. Every decision is returned, so the
// page can show it and let it be undone.
function convertMixed(text, fromKey, toKey, flipped = new Set()) {
  const runs = [];
  for (const part of text.match(/\s+|\S+/g) ?? []) {
    const blank = part.trim() === "";
    const from = blank ? 0 : scriptScore(part, fromKey);
    const to = blank ? 0 : scriptScore(part, toKey);
    const neutral = blank || from === to;
    const last = runs[runs.length - 1];
    const keep = neutral && last ? last.keep : to > from;
    if (last && last.keep === keep) last.parts.push(part);
    else runs.push({ parts: [part], keep });
  }
  const out = [];
  let misses = 0;
  const slots = [];
  runs.forEach((run, i) => {
    run.source = run.parts.join("");
    delete run.parts;
    if (flipped.has(i)) run.keep = !run.keep;
    if (run.keep) {
      run.output = run.source;
      for (const _ of run.source) slots.push(-1); // loops, not push(...big array): long text would overflow the stack
    } else {
      const converted = convertText(run.source, fromKey, toKey);
      run.output = converted.text;
      misses += converted.misses;
      for (const slot of converted.slots) slots.push(slot);
    }
    out.push(run.output);
  });
  return { text: out.join(""), misses, slots, runs };
}

// Which physical key, and which Shift level, produced each character of `text`
// typed in `fromKey`: per-slot plain and shifted counts, plus the slot of each
// code point (-1 when the character is on no key). The key map uses it to light
// keys and to show the level the text used.
function keyUsage(text, fromKey) {
  const reverse = LAYOUTS[fromKey].reverse;
  const plain = new Array(SLOTS.length).fill(0);
  const shifted = new Array(SLOTS.length).fill(0);
  // an accented letter counts every key it took, and its slot is the letter's key;
  // a two-letter key (لا) counts once and gives both code points its slot
  const layout = LAYOUTS[fromKey];
  if (!layout.multi && !layout.compose && !layout.hangul) {
    // one character, one key: no tokens needed
    const slots = Array.from(text, (ch) => {
      const hit = reverse.get(ch);
      if (!hit) return -1;
      (hit.shifted ? shifted : plain)[hit.slotIndex]++;
      return hit.slotIndex;
    });
    return { plain, shifted, slots };
  }
  const slots = strokes(text, layout).flatMap(({ keys, span }) => {
    let slot = -1;
    for (const key of keys) {
      const hit = reverse.get(key);
      if (!hit) continue;
      (hit.shifted ? shifted : plain)[hit.slotIndex]++;
      slot = hit.slotIndex;
    }
    return new Array(span).fill(slot);
  });
  return { plain, shifted, slots };
}

// Rough heuristic: score how "plausible" a string looks for a layout's script,
// used to guess which direction the user probably meant.
const SCRIPT_RANGES = {
  thai: [[0x0e00, 0x0e7f]],
  russian: [[0x0400, 0x04ff]],
  ukrainian: [[0x0400, 0x04ff]],
  hebrew: [[0x0590, 0x05ff]],
  greek: [[0x0370, 0x03ff], [0x1f00, 0x1fff]],
  arabic: [[0x0600, 0x06ff], [0xfb50, 0xfdff], [0xfe70, 0xfeff]],
  persian: [[0x0600, 0x06ff], [0xfb50, 0xfdff], [0xfe70, 0xfeff]],
  hindi: [[0x0900, 0x097f]],
  korean: [[0x1100, 0x11ff], [0x3130, 0x318f], [0xac00, 0xd7af]],
};

function scriptScore(text, key) {
  const ranges = SCRIPT_RANGES[key];
  let count = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0);
    // Latin layouts (us, dvorak, colemak, german, french, spanish): count a-z as a weak signal
    if (ranges ? ranges.some(([lo, hi]) => code >= lo && code <= hi) : (code >= 65 && code <= 90) || (code >= 97 && code <= 122)) count++;
  }
  return count;
}
