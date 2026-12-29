// kana.js
// Converts romaji (Latin-letter Japanese input) into hiragana or katakana,
// following Hepburn and the spellings a Japanese keyboard (IME) accepts:
//   - doubled consonant -> small tsu (kitte -> きって), also t before ch (matcha -> まっちゃ)
//   - "n" before a consonant, or at the end of the word -> ん
//   - "nn" -> ん + continue (konnichiwa -> こんにちは); a trailing "nn" is one ん,
//     as IME typists end a word (honn -> ほん)
//   - "n'" -> ん explicitly, the way to get ん before a vowel or y (gen'in -> げんいん)
//   - repeated vowel: hiragana spells it out (kyuu -> きゅう),
//     katakana contracts it to a long-vowel mark (kyuu -> キュー)
//   - "-" straight after kana -> ー in both scripts (ra-men -> ラーメン)

// A few extremely common words are spelled with は (historical particle
// spelling) but typed and pronounced "wa". No phonetic rule derives them, so
// they are whole-word overrides, applied to each word of the input.
const WORD_EXCEPTIONS = {
  konnichiwa: { hira: "こんにちは", kata: "コンニチハ" },
  konbanwa: { hira: "こんばんは", kata: "コンバンハ" },
};

function romajiToKana(input, kanaType) {
  return romajiSegments(input, kanaType)
    .map(([, kana]) => kana)
    .join("");
}

// The conversion as [source, output] pairs that join back to the input and to
// the result: one pair per mora, small tsu, ん, long-vowel mark, exception word,
// and per character left as it is. The Romaji page draws its mora strip from it.
function romajiSegments(input, kanaType) {
  const key = kanaType === "katakana" ? "kata" : "hira";
  const segments = [];
  // Words are runs of letters and apostrophes. Every rule below stops at a
  // non-letter, so converting word by word changes nothing except that the
  // exceptions match per word.
  for (const [, word, other] of input.matchAll(/([a-zA-Z']+)|([^a-zA-Z']+)/g)) {
    if (other) {
      for (const ch of other) {
        // after anything but converted kana (3-4, a - b) a hyphen is just a hyphen
        const [source, kana] = segments.at(-1) ?? [];
        segments.push([ch, ch === "-" && source !== kana ? "ー" : ch]);
      }
      continue;
    }
    const exception = WORD_EXCEPTIONS[word.toLowerCase()];
    if (exception) segments.push([word, exception[key]]);
    else segments.push(...hepburn(word, kanaType));
  }
  return segments;
}

// The Hepburn rules for one word (letters and apostrophes only), as segments.
function hepburn(word, kanaType) {
  const key = kanaType === "katakana" ? "kata" : "hira";
  const tsu = kanaType === "katakana" ? "ッ" : "っ";
  const n = kanaType === "katakana" ? "ン" : "ん";
  const segments = [];
  let lastVowel = null;
  let i = 0;
  // take `len` letters of the word as one segment that became `kana`
  const take = (len, kana, vowel = null) => {
    segments.push([word.slice(i, i + len), kana]);
    lastVowel = vowel;
    i += len;
  };

  while (i < word.length) {
    const lower = word.slice(i).toLowerCase();
    const c0 = lower[0];
    const c1 = lower[1];

    // sokuon: doubled consonant (not n), or Hepburn's tch -> small tsu, consume one letter
    if ((c1 && c0 === c1 && c0 !== "n" && SOKUON_CONSONANTS.has(c0)) || lower.startsWith("tch")) {
      take(1, tsu);
      continue;
    }

    if (c0 === "n") {
      if (c1 === "'") {
        take(2, n);
        continue;
      }
      if (c1 === "n") {
        // nothing left for the second n to start, so it was typed only to close ん
        take(lower[2] ? 1 : 2, n);
        continue;
      }
      if (!c1 || !/[aiueoy]/.test(c1)) {
        take(1, n);
        continue;
      }
      // else fall through to normal table lookup (na, ni, nya, ...)
    }

    // greedy longest-match against the mora table (4 letters down to 1)
    const len = [4, 3, 2, 1].find((l) => lower.length >= l && KANA_TABLE[lower.slice(0, l)]);
    if (len) {
      const entry = KANA_TABLE[lower.slice(0, len)];
      // bare-vowel repeat in katakana -> long-vowel mark instead of the vowel kana
      const long = kanaType === "katakana" && len === 1 && c0 === lastVowel;
      take(len, long ? "ー" : entry[key], entry.vowel);
    } else {
      take(1, word[i]); // unrecognized letter or apostrophe, e.g. a stray consonant
    }
  }

  return segments;
}

// ---------- the reverse direction: kana -> romaji ----------
// Each kana's Hepburn spelling: the first one KANA_TABLE lists for it. ぢ and づ
// are read ji and zu, so those two come back as じ and ず.
const ROMAJI_OF = new Map([
  ["ぢ", "ji"],
  ["づ", "zu"],
]);
for (const [romaji, { hira }] of Object.entries(KANA_TABLE)) if (!ROMAJI_OF.has(hira)) ROMAJI_OF.set(hira, romaji);
const SMALL_KANA = new Set("ぁぃぅぇぉゃゅょゎ"); // the second kana of every two-kana entry
const WORD_OF = new Map(Object.entries(WORD_EXCEPTIONS).map(([romaji, { hira }]) => [hira, romaji]));

// Katakana and hiragana sit at a fixed distance in Unicode; ー and the rest stay.
const toHiragana = (text) => text.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));

function kanaToRomaji(input) {
  return kanaSegments(input)
    .map(([, romaji]) => romaji)
    .join("");
}

// The conversion as [source, output] pairs, like romajiSegments. The words of
// the last call are kept, so a keystroke in a long text reads only the word it
// changed; callers must not edit the pairs.
let lastWords = new Map();
function kanaSegments(input) {
  const segments = [];
  const words = new Map();
  // Words are runs of kana, so an exception matches only when it stands alone.
  for (const [, word, other] of input.matchAll(/([ぁ-ゖァ-ヶー]+)|([^ぁ-ゖァ-ヶー]+)/g)) {
    if (other) {
      for (const ch of other) segments.push([ch, ch]);
      continue;
    }
    let read = words.get(word) ?? lastWords.get(word);
    if (!read) {
      const hira = toHiragana(word);
      read = WORD_OF.has(hira) ? [[word, WORD_OF.get(hira)]] : readKana(word, hira);
    }
    words.set(word, read);
    for (const segment of read) segments.push(segment);
  }
  lastWords = words;
  return segments;
}

// One run of kana. っ and ん depend on what follows them, so they are filled in
// on a second pass, from the end.
function readKana(word, hira) {
  const segments = [];
  let vowel = null; // the vowel ー would lengthen
  for (let i = 0; i < word.length; ) {
    const pair = SMALL_KANA.has(hira[i + 1]) && ROMAJI_OF.has(hira[i] + hira[i + 1]);
    const kana = pair ? hira[i] + hira[i + 1] : hira[i];
    const source = pair ? word[i] + word[i + 1] : word[i];
    i += kana.length;
    if (kana === "ー") {
      // after ん or っ there is no vowel to repeat; a leading ー stays as it is
      segments.push([source, vowel ?? (segments.length ? "-" : source)]);
      continue;
    }
    const romaji = kana === "ん" ? "n" : (ROMAJI_OF.get(kana) ?? source);
    segments.push([source, romaji]);
    vowel = kana === "ん" || kana === "っ" || romaji === source ? null : romaji.at(-1);
  }
  let next = ""; // the romaji after this kana
  for (let i = segments.length - 1; i >= 0; i--) {
    const kana = segments[i][0];
    if ((kana === "ん" || kana === "ン") && /^(?:[aiueoy]|n(?:$|'))/.test(next) && segments[i + 1]) {
      segments[i][1] = "n'";
    } else if (kana === "っ" || kana === "ッ") {
      if (next.startsWith("ch")) segments[i][1] = "t";
      else if (SOKUON_CONSONANTS.has(next[0])) segments[i][1] = next[0];
    }
    next = segments[i][1];
  }
  return segments;
}
