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
