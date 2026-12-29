// Engine checks for both tools. Run: node --test tests/*.test.cjs
// The engines are plain browser scripts (no modules), so each test file loads
// them into one shared sandbox exactly as the pages do with <script> tags.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sandbox = {};
vm.createContext(sandbox);
for (const file of ["layouts.js", "kana-data.js", "kana.js"]) {
  // const/function declarations stay in the script scope; expose what we need.
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
}
const { LAYOUTS, SLOTS, convertText, convertMixed, latinDirection, keyUsage, scriptScore, romajiToKana, romajiSegments, kanaToRomaji, kanaSegments, KANA_TABLE, SOKUON_CONSONANTS } = vm.runInContext(
  "({ LAYOUTS, SLOTS, convertText, convertMixed, latinDirection, keyUsage, scriptScore, romajiToKana, romajiSegments, kanaToRomaji, kanaSegments, KANA_TABLE, SOKUON_CONSONANTS })",
  sandbox,
);
const keys = Object.keys(LAYOUTS);

test("every layout covers all 47 physical keys, unshifted and shifted", () => {
  assert.equal(SLOTS.length, 47);
  for (const key of keys) {
    assert.equal(LAYOUTS[key].unshifted.length, 47, `${key} unshifted`);
    assert.equal(LAYOUTS[key].shifted.length, 47, `${key} shifted`);
  }
});

// A key where Shift changes nothing (Korean ㅁ on A and Shift+A) holds one character
// on both levels; that is the only repeat allowed, and it loses case on a round trip.
const repeats = (layout, i) => LAYOUTS[layout].shifted[i] === LAYOUTS[layout].unshifted[i];
// `text` (typed on `from`) as it comes back from a round trip through `via`:
// characters on keys where `via` repeats come back as their plain form.
// Walks the engine's own keystrokes, so a two-letter key (Arabic لإ) stays one key.
const strokes = vm.runInContext("strokes", sandbox);
function foldThrough(text, from, via) {
  const chars = Array.from(text);
  let i = 0;
  let out = "";
  for (const { keys: pressed, span } of strokes(text, LAYOUTS[from])) {
    const source = chars.slice(i, i + span).join("");
    i += span;
    const hit = pressed.length === 1 && LAYOUTS[from].reverse.get(pressed[0]);
    out += hit?.shifted && repeats(via, hit.slotIndex) ? LAYOUTS[from].unshifted[hit.slotIndex] : source;
  }
  return out;
}

test("no layout maps two keys to the same character (that breaks round trips)", () => {
  for (const key of keys) {
    const all = [...LAYOUTS[key].unshifted, ...LAYOUTS[key].shifted];
    const seen = new Map();
    for (const [i, ch] of all.entries()) {
      if (i >= 47 && repeats(key, i - 47)) continue; // Shift changes nothing on this key
      if (seen.has(ch)) {
        assert.fail(`${key}: "${ch}" appears at positions ${seen.get(ch)} and ${i}`);
      }
      seen.set(ch, i);
    }
  }
});

test("each layout's own characters survive a round trip through every other layout", () => {
  for (const from of keys) {
    const text = [...LAYOUTS[from].unshifted, ...LAYOUTS[from].shifted].join(" "); // spaced, so a dead key never meets a letter
    for (const to of keys) {
      if (from === to) continue;
      const there = convertText(text, from, to).text;
      const back = convertText(there, to, from).text;
      assert.equal(back, convertText(foldThrough(text, from, to), from, from).text, `${from} → ${to} → ${from}`);
    }
  }
});

// One word per layout, typed on US keys: [layout, typed on US QWERTY, meant].
// Each pair is checked both ways, so it also pins the reverse lookup.
const KNOWN_WORDS = [
  ["thai", "l;ylfu", "สวัสดี"],
  ["russian", "ghbdtn", "привет"],
  ["ukrainian", "ghbdsn", "привіт"], // і sits where Russian has ы
  ["german", "Y[rich", "Zürich"], // QWERTZ swaps y/z; ü is on [
  ["french", ";qison", "maison"], // AZERTY: m on ;, a on q
  ["spanish", "a;o", "año"], // ñ on ;
  ["hebrew", "akuo", "שלום"],
  ["greek", "geia", "γεια"],
  ["arabic", "lvpfh", "مرحبا"],
  ["persian", "llk,k", "ممنون"],
  ["hindi", "vcmdls", "नमस्ते"], // न म स ् त े on InScript
  ["dvorak", "jdpps", "hello"],
  ["colemak", "hkuu;", "hello"],
  ["korean", "gksrmf", "한글"],
];

test("every layout has a known word, and each converts both ways", async (t) => {
  assert.deepEqual(
    keys.filter((k) => k !== "us").sort(),
    KNOWN_WORDS.map(([k]) => k).sort(),
    "a new layout needs a KNOWN_WORDS entry",
  );
  for (const [layout, typed, meant] of KNOWN_WORDS) {
    await t.test(layout, () => {
      assert.equal(convertText(typed, "us", layout).text, meant);
      assert.equal(convertText(meant, layout, "us").text, typed);
    });
  }
});

// Small seeded generator (mulberry32) so a failing round trip reproduces.
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

test("random text mixing keys and off-keyboard characters round-trips between every pair (seeded)", () => {
  const random = rng(20261201);
  const extra = [" ", "\n", "✓", "…", "😀"]; // never on a key map: must pass through untouched
  for (const from of keys) {
    const pool = [...LAYOUTS[from].unshifted, ...LAYOUTS[from].shifted, ...extra];
    for (const to of keys) {
      if (from === to) continue;
      for (let n = 0; n < 25; n++) {
        const text = Array.from({ length: 1 + Math.floor(random() * 30) }, () => pool[Math.floor(random() * pool.length)]).join("");
        const there = convertText(text, from, to);
        // Arabic: g then h types ل ا, which reads back as the لا key (b); that rule has its own test
        if (LAYOUTS[to].multi?.some((m) => there.text.includes(m.text))) continue;
        assert.equal(there.misses, 0, `${from} → ${to}: ${JSON.stringify(text)}`);
        // a dead key typed before a letter it accents comes back as the accented letter,
        // exactly as the keyboard would make it, so compare with that form
        const expected = convertText(foldThrough(text, from, to), from, from).text;
        assert.equal(convertText(there.text, to, from).text, expected, `${from} → ${to} → ${from}: ${JSON.stringify(text)}`);
      }
    }
  }
});

test("a character keeps its Shift level: unshifted maps to unshifted, shifted to shifted", () => {
  for (const from of keys) {
    for (const to of keys) {
      SLOTS.forEach((_, i) => {
        assert.equal(convertText(LAYOUTS[from].unshifted[i], from, to).text, LAYOUTS[to].unshifted[i]);
        if (repeats(from, i)) return; // one character on both levels: it reads as the plain key
        assert.equal(convertText(LAYOUTS[from].shifted[i], from, to).text, LAYOUTS[to].shifted[i]);
      });
    }
  }
});

test("key usage records the key and Shift level of each character: L is the l key, shifted", () => {
  const slot = SLOTS.indexOf("l");
  const { plain, shifted, slots } = keyUsage("L", "us");
  assert.deepEqual([...slots], [slot]);
  assert.equal(shifted[slot], 1);
  assert.equal(plain[slot], 0);
  // the key map then shows that key's shifted target on Thai
  assert.equal(LAYOUTS.thai.shifted[slot], convertText("L", "us", "thai").text);
});

test("key usage counts plain and shifted uses separately, and skips off-keyboard characters", () => {
  const { plain, shifted, slots } = keyUsage("Ll l ✓", "us");
  const slot = SLOTS.indexOf("l");
  assert.equal(plain[slot], 2);
  assert.equal(shifted[slot], 1);
  assert.deepEqual([...slots], [slot, slot, -1, slot, -1, -1]);
  assert.equal(plain.reduce((a, b) => a + b) + shifted.reduce((a, b) => a + b), 3);
});

test("converting to the same layout changes nothing", () => {
  for (const key of keys) {
    const text = [...LAYOUTS[key].unshifted, ...LAYOUTS[key].shifted].join(" ") + " ✓";
    assert.equal(convertText(text, key, key).text, text);
  }
});

test("every layout has a label for the pickers", () => {
  for (const key of keys) assert.ok(LAYOUTS[key].label, key);
});

test("digits convert by key position; spaces, newlines and off-keyboard symbols pass through", () => {
  const { text, misses } = convertText("l;ylfu 123 ✓\n", "us", "thai");
  assert.equal(text, "สวัสดี ๅ/- ✓\n");
  assert.equal(misses, 0);
});

test("auto-detect scoring recognises the script of non-Latin layouts", () => {
  assert.equal(scriptScore("สวัสดี", "thai"), 6);
  assert.equal(scriptScore("привет", "russian"), 6);
  assert.equal(scriptScore("привіт", "ukrainian"), 6);
  assert.equal(scriptScore("שלום", "hebrew"), 4);
  assert.equal(scriptScore("γεια", "greek"), 4);
  assert.equal(scriptScore("مرحبا", "arabic"), 5);
  assert.equal(scriptScore("ممنون", "persian"), 5);
  assert.equal(scriptScore("नमस्ते", "hindi"), 6);
  assert.equal(scriptScore("hello", "thai"), 0);
});

test("auto-detect prefers the right direction for each known word", () => {
  for (const [layout, typed, meant] of KNOWN_WORDS) {
    if (["german", "french", "spanish", "dvorak", "colemak"].includes(layout)) continue; // Latin vs Latin: no script signal
    assert.ok(scriptScore(meant, layout) > scriptScore(meant, "us"), `${layout}: ${meant}`);
    assert.ok(scriptScore(typed, "us") > scriptScore(typed, layout), `${layout}: ${typed}`);
  }
});

test("romaji → kana follows the Hepburn rules the page documents", () => {
  const cases = [
    ["konnichiwa", "hiragana", "こんにちは"],
    ["konbanwa", "hiragana", "こんばんは"],
    ["kitte", "hiragana", "きって"],
    ["gen'in", "hiragana", "げんいん"],
    ["kyuu", "hiragana", "きゅう"],
    ["kyuuto", "katakana", "キュート"],
    ["shinbun", "hiragana", "しんぶん"],
    ["arigatou", "hiragana", "ありがとう"],
  ];
  for (const [romaji, type, kana] of cases) {
    assert.equal(romajiToKana(romaji, type), kana, `${romaji} (${type})`);
  }
});

test("letters that form no syllable are left as Latin", () => {
  assert.equal(romajiToKana("qx", "hiragana"), "qx");
  assert.equal(romajiToKana("sh", "hiragana"), "sh");
});

test("every kana table entry converts on its own, in hiragana and katakana", async (t) => {
  for (const [romaji, entry] of Object.entries(KANA_TABLE)) {
    await t.test(romaji, () => {
      assert.equal(romajiToKana(romaji, "hiragana"), entry.hira);
      assert.equal(romajiToKana(romaji, "katakana"), entry.kata);
      assert.match(entry.vowel, /^[aiueo]$/, "the long-vowel rule needs the ending vowel");
      assert.equal(romaji.at(-1), entry.vowel, "an entry ends on the vowel it records");
    });
  }
});

test("rule: a doubled consonant becomes a small tsu, for every consonant that can double", () => {
  assert.equal(romajiToKana("kitte", "hiragana"), "きって");
  assert.equal(romajiToKana("zasshi", "hiragana"), "ざっし");
  assert.equal(romajiToKana("kakko", "katakana"), "カッコ");
  for (const c of SOKUON_CONSONANTS) {
    // pick any table entry that starts with this consonant, then double the consonant
    const [romaji, entry] = Object.entries(KANA_TABLE).find(([r]) => r[0] === c);
    assert.equal(romajiToKana("a" + c + romaji, "hiragana"), "あっ" + entry.hira, c);
    assert.equal(romajiToKana("a" + c + romaji, "katakana"), "アッ" + entry.kata, c);
  }
});

test("rule: n is ん before a consonant or at the end of a word", () => {
  assert.equal(romajiToKana("shinbun", "hiragana"), "しんぶん");
  assert.equal(romajiToKana("hon", "hiragana"), "ほん");
  assert.equal(romajiToKana("hon desu", "hiragana"), "ほん です");
  assert.equal(romajiToKana("n", "katakana"), "ン");
});

test("rule: n' gives ん before a vowel or y; a bare n there starts a syllable", () => {
  assert.equal(romajiToKana("gen'in", "hiragana"), "げんいん");
  assert.equal(romajiToKana("genin", "hiragana"), "げにん");
  assert.equal(romajiToKana("kan'ya", "hiragana"), "かんや");
  assert.equal(romajiToKana("kanya", "hiragana"), "かにゃ");
});

test("rule: a doubled n is ん before an n syllable, and a trailing nn is one ん", () => {
  assert.equal(romajiToKana("kanna", "hiragana"), "かんな");
  assert.equal(romajiToKana("honn", "hiragana"), "ほん");
  assert.equal(romajiToKana("honn desu", "katakana"), "ホン デス");
});

test("rule: hiragana spells repeated vowels out; katakana contracts them to ー", () => {
  assert.equal(romajiToKana("okaasan", "hiragana"), "おかあさん");
  assert.equal(romajiToKana("okaasan", "katakana"), "オカーサン");
  assert.equal(romajiToKana("raamen", "katakana"), "ラーメン");
  assert.equal(romajiToKana("kyuu", "katakana"), "キュー");
  assert.equal(romajiToKana("kyouto", "hiragana"), "きょうと");
});

test("rule: only the same vowel contracts, and a break resets it", () => {
  assert.equal(romajiToKana("aoi", "katakana"), "アオイ");
  assert.equal(romajiToKana("a a", "katakana"), "ア ア"); // a space ends the word
  assert.equal(romajiToKana("kitte", "katakana"), "キッテ"); // sokuon is not a vowel
  assert.equal(romajiToKana("onna", "katakana"), "オンナ"); // ん breaks a run too
});

test("rule: konnichiwa and konbanwa are spelled with は wherever they stand as a word", () => {
  for (const [word, hira, kata] of [
    ["konnichiwa", "こんにちは", "コンニチハ"],
    ["konbanwa", "こんばんは", "コンバンハ"],
    ["Konnichiwa", "こんにちは", "コンニチハ"],
  ]) {
    assert.equal(romajiToKana(word, "hiragana"), hira);
    assert.equal(romajiToKana(word, "katakana"), kata);
  }
  assert.equal(romajiToKana("konnichiwa sensei", "hiragana"), "こんにちは せんせい");
  assert.equal(romajiToKana("konbanwa minna", "hiragana"), "こんばんは みんな");
  assert.equal(romajiToKana("Konnichiwa, Tanaka-san!", "katakana"), "コンニチハ, タナカーサン!");
  assert.equal(romajiToKana("sensei\nkonbanwa", "hiragana"), "せんせい\nこんばんは");
  // only the whole word: a longer word that starts the same is spelled phonetically
  assert.equal(romajiToKana("konnichiwasan", "hiragana"), "こんにちわさん");
});

test("a sentence without exception words converts exactly as the Hepburn rules alone", () => {
  assert.equal(romajiToKana("watashi wa gakusei desu", "hiragana"), "わたし わ がくせい です");
  assert.equal(romajiToKana("kitte to shinbun, onegaishimasu.", "hiragana"), "きって と しんぶん, おねがいします.");
  assert.equal(romajiToKana("raamen to koohii", "katakana"), "ラーメン ト コーヒー");
});

test("rule: the spellings a Japanese keyboard accepts", () => {
  for (const [romaji, hira] of [
    ["tukue", "つくえ"],
    ["syasin", "しゃしん"],
    ["hutari", "ふたり"],
    ["zisyo", "じしょ"],
    ["tuduku", "つづく"],
    ["xtu", "っ"],
    ["kakko xtu", "かっこ っ"],
    ["axtsuto", "あっと"],
    ["fixa", "ふぃぁ"],
  ]) {
    assert.equal(romajiToKana(romaji, "hiragana"), hira, romaji);
  }
  assert.equal(romajiToKana("pa-thi-", "katakana"), "パーティー");
  assert.equal(romajiToKana("webusaito", "katakana"), "ウェブサイト");
});

test("rule: tch is a small tsu before ch", () => {
  assert.equal(romajiToKana("matcha", "hiragana"), "まっちゃ");
  assert.equal(romajiToKana("kotchi", "katakana"), "コッチ");
  assert.equal(romajiToKana("tc", "hiragana"), "tc");
});

test("rule: a hyphen straight after kana is ー, anywhere else a hyphen", () => {
  assert.equal(romajiToKana("ra-men", "katakana"), "ラーメン");
  assert.equal(romajiToKana("ra-men", "hiragana"), "らーめん");
  assert.equal(romajiToKana("sutoroberi-", "katakana"), "ストロベリー");
  assert.equal(romajiToKana("a--", "hiragana"), "あーー");
  for (const same of ["-", "3-4", "- 5", "q-", "漢-"]) assert.equal(romajiToKana(same, "hiragana"), same);
  assert.equal(romajiToKana("a - i", "hiragana"), "あ - い");
});

test("romaji is matched without regard to case; other characters pass through", () => {
  assert.equal(romajiToKana("KITTE", "hiragana"), "きって");
  assert.equal(romajiToKana("Tokyo-eki, 3!", "hiragana"), "ときょーえき, 3!");
});

test("Hebrew keeps letter case: Shift gives Latin capitals, as real Hebrew keyboards do", () => {
  assert.equal(convertText("Hello", "us", "hebrew").text, "Hקךךם");
  assert.equal(convertText("Hקךךם", "hebrew", "us").text, "Hello");
});

test("Thai shift row matches the Kedmanee standard", () => {
  // Shift + ` i o [ ] j n / on Kedmanee (TIS 820-2538, as xkeyboard-config th(basic) and Windows ship it).
  assert.equal(convertText("~IO{}JN?", "us", "thai").text, "%ณฯฐ,๋์ฦ");
});

test("Greek accents: dead keys make ά from ; then a, and accented letters convert as the keys typed", () => {
  assert.equal(convertText(";alfa", "us", "greek").text, "άλφα");
  assert.equal(convertText("άλφα", "greek", "us").text, ";alfa");
  assert.equal(convertText("Ά", "greek", "us").text, ";A");
  assert.equal(convertText(":i", "us", "greek").text, "ϊ"); // Shift+; is the dialytika
  assert.equal(convertText(":;i", "us", "greek").text, "ΐ"); // dialytika then tonos
  assert.equal(convertText("ΐ", "greek", "us").text, ":;i");
  assert.equal(convertText("; ", "us", "greek").text, "΄ "); // a dead key before a space stays a mark
  const usage = keyUsage("ά", "greek");
  assert.equal(usage.plain[SLOTS.indexOf(";")], 1);
  assert.equal(usage.plain[SLOTS.indexOf("a")], 1);
  assert.deepEqual([...usage.slots], [SLOTS.indexOf("a")]);
});

test("convertText reports the key behind every character of the result, through dead keys", () => {
  const k = (...keys) => keys.map((key) => SLOTS.indexOf(key));
  const toUs = convertText("άλφα", "greek", "us");
  assert.equal(toUs.text, ";alfa");
  assert.deepEqual([...toUs.slots], k(";", "a", "l", "f", "a"));
  const toGreek = convertText(";alfa ✓", "us", "greek");
  assert.equal(toGreek.text, "άλφα ✓");
  assert.deepEqual([...toGreek.slots], [...k("a", "l", "f", "a"), -1, -1]);
  // one slot per code point of the result, for every pair
  for (const from of keys) {
    const text = [...LAYOUTS[from].unshifted, ...LAYOUTS[from].shifted].join("") + " ✓";
    for (const to of keys) {
      const { text: out, slots } = convertText(text, from, to);
      assert.equal(slots.length, Array.from(out).length, `${from} → ${to}`);
    }
  }
});

test("Arabic لا is the B key, as Windows and macOS type it, and the ligature forms read the same", () => {
  assert.equal(convertText("about", "us", "arabic").text, "شلاخعف");
  assert.equal(convertText("شلاخعف", "arabic", "us").text, "about");
  for (const [arabic, us] of [["لا", "b"], ["ﻻ", "b"], ["لأ", "G"], ["ﻷ", "G"], ["لإ", "T"], ["ﻹ", "T"], ["لآ", "B"], ["ﻵ", "B"]]) {
    assert.equal(convertText(arabic, "arabic", "us").text, us, arabic);
  }
  // the documented cost: g then h also types ل ا, so it reads back as b
  assert.equal(convertText("gh", "us", "arabic").text, "لا");
  assert.equal(convertText("لا", "arabic", "us").text, "b");
  const usage = keyUsage("لا", "arabic");
  assert.equal(usage.plain[SLOTS.indexOf("b")], 1);
  assert.deepEqual([...usage.slots], [SLOTS.indexOf("b"), SLOTS.indexOf("b")]);
  const out = convertText("b", "us", "arabic");
  assert.deepEqual([...out.slots], [SLOTS.indexOf("b"), SLOTS.indexOf("b")]); // one slot per code point
});

test("French, German and Spanish accents convert as their dead keys", () => {
  const cases = [
    ["french", "fête", "f[ete"], // ^ on the [ key, then e
    ["french", "Noël", "No{el"], // ¨ is Shift+[
    ["german", "Café", "Caf=e"], // ´ on the = key
    ["german", "Crème", "Cr+eme"], // ` is Shift+=
    ["german", "Rôle", "R`ole"], // ^ on the ` key
    ["spanish", "canción", "canci'on"], // ´ on the ' key
    ["spanish", "pingüino", 'ping"uino'], // ¨ is Shift+'
    ["spanish", "año", "a;o"], // ñ is its own key, no dead key
  ];
  for (const [layout, word, typed] of cases) {
    assert.equal(convertText(word, layout, "us").text, typed, `${layout}: ${word}`);
    assert.equal(convertText(typed, "us", layout).text, word, `${layout}: ${typed}`);
  }
  // a dead key before a letter it cannot accent stays a mark, as on the keyboard
  assert.equal(convertText("[x", "us", "french").text, "^x");
});

test("every Greek vowel with tonos or dialytika can be typed", () => {
  for (const ch of "άέήίόύώΆΈΉΊΌΎΏϊϋΪΫΐΰ") {
    const keys = convertText(ch, "greek", "us").text;
    assert.notEqual(keys, ch, ch);
    assert.equal(convertText(keys, "us", "greek").text, ch, ch);
  }
});

test("AltGr characters are not mapped, so they pass through unchanged", () => {
  assert.equal(convertText("€", "german", "us").text, "€");
  // € is AltGr-only on these layouts: on no key's plain or Shift level
  for (const key of ["german", "french", "spanish"]) {
    const onKeys = new Set([...LAYOUTS[key].unshifted, ...LAYOUTS[key].shifted]);
    assert.ok(!onKeys.has("€"), key);
    assert.equal(convertText("€", key, "thai").text, "€");
  }
});

// Mora strip: segments are [romaji, kana] pairs; plain arrays for deepEqual across realms.
const segs = (text, type = "hiragana") => Array.from(romajiSegments(text, type), ([r, k]) => [r, k]);

test("mora segments split sokuon, ん and long vowels into their own chunks", () => {
  assert.deepEqual(segs("kitte"), [["ki", "き"], ["t", "っ"], ["te", "て"]]);
  assert.deepEqual(segs("shinbun"), [["shi", "し"], ["n", "ん"], ["bu", "ぶ"], ["n", "ん"]]);
  assert.deepEqual(segs("gen'in"), [["ge", "げ"], ["n'", "ん"], ["i", "い"], ["n", "ん"]]);
  assert.deepEqual(segs("kanna"), [["ka", "か"], ["n", "ん"], ["na", "な"]]);
  assert.deepEqual(segs("honn"), [["ho", "ほ"], ["nn", "ん"]]);
  assert.deepEqual(segs("kyuuto", "katakana"), [["kyu", "キュ"], ["u", "ー"], ["to", "ト"]]);
  assert.deepEqual(segs("konnichiwa sensei"), [["konnichiwa", "こんにちは"], [" ", " "], ["se", "せ"], ["n", "ん"], ["se", "せ"], ["i", "い"]]);
  assert.deepEqual(segs("qa!"), [["q", "q"], ["a", "あ"], ["!", "!"]]);
});

test("mora segments always join back to the input and to the output (seeded)", () => {
  const random = rng(10);
  const alphabet = "aiueokstnhmyrwgzdbpjcfvlqxKN' ,.-!\n";
  const words = ["konnichiwa", "Konbanwa", "kitte", "honn", "gen'in", "kyuuto"];
  for (let n = 0; n < 3000; n++) {
    let text = Array.from({ length: 1 + Math.floor(random() * 25) }, () => alphabet[Math.floor(random() * alphabet.length)]).join("");
    if (random() < 0.3) text += " " + words[Math.floor(random() * words.length)];
    for (const type of ["hiragana", "katakana"]) {
      const pairs = romajiSegments(text, type);
      assert.equal(pairs.map(([r]) => r).join(""), text, JSON.stringify(text));
      assert.equal(pairs.map(([, k]) => k).join(""), romajiToKana(text, type), JSON.stringify(text));
      assert.ok(pairs.every(([r]) => r.length > 0), "no empty chunk");
    }
  }
});

// Kana → Romaji (#46)
test("kana → romaji reads Hepburn, in either script", () => {
  for (const [kana, romaji] of [
    ["こんにちは", "konnichiwa"],
    ["コンバンハ", "konbanwa"],
    ["キュート", "kyuuto"],
    ["きって", "kitte"],
    ["まっちゃ", "matcha"],
    ["ざっし", "zasshi"],
    ["しんぶん", "shinbun"],
    ["げんいん", "gen'in"],
    ["かんや", "kan'ya"],
    ["かんな", "kanna"],
    ["ラーメン", "raamen"],
    ["パーティー", "paathii"],
    ["アーー", "aaa"],
    ["ふじさん", "fujisan"],
    ["つづく はなぢ", "tsuzuku hanaji"],
    ["あっ", "axtu"],
    ["んー", "n-"],
    ["んん", "n'n"],
    ["っっか", "kkka"],
  ]) {
    assert.equal(kanaToRomaji(kana), romaji, kana);
  }
});

test("kana → romaji: the は words match only as whole words; anything else passes through", () => {
  assert.equal(kanaToRomaji("こんにちは、せんせい！"), "konnichiwa、sensei！");
  assert.equal(kanaToRomaji("こんにちはせんせい"), "konnichihasensei");
  assert.equal(kanaToRomaji("東京タワー 3-4 ok"), "東京tawaa 3-4 ok");
  assert.equal(kanaToRomaji("ーゐ"), "ーゐ");
  assert.equal(kanaToRomaji(""), "");
});

test("kana → romaji → kana gives the same kana (every table entry, words, seeded text)", () => {
  const lossy = /[ぢづ]/; // read ji and zu
  for (const { hira, kata } of Object.values(KANA_TABLE)) {
    if (lossy.test(hira)) continue;
    assert.equal(romajiToKana(kanaToRomaji(hira), "hiragana"), hira);
    assert.equal(romajiToKana(kanaToRomaji(kata), "katakana"), kata);
  }
  for (const word of ["kitte", "zasshi", "shinbun", "gen'in", "kanna", "hon", "kyouto", "okaasan", "konnichiwa", "konbanwa", "matcha", "tsukue"]) {
    assert.equal(kanaToRomaji(romajiToKana(word, "hiragana")), word);
    assert.equal(kanaToRomaji(romajiToKana(word, "katakana")), word);
  }
  const random = rng(46);
  const units = [...new Set(Object.values(KANA_TABLE).map((e) => e.hira))].filter((k) => !lossy.test(k)).concat("ん", "っ", " ", "、");
  for (let n = 0; n < 3000; n++) {
    const text = Array.from({ length: 1 + Math.floor(random() * 12) }, () => units[Math.floor(random() * units.length)]).join("");
    const pairs = kanaSegments(text);
    assert.equal(pairs.map(([k]) => k).join(""), text, text);
    assert.equal(romajiToKana(kanaToRomaji(text), "hiragana"), text, `${text} → ${kanaToRomaji(text)}`);
  }
});

// Mixed text (#12): plain objects for deepEqual across realms
const runs = (r) => Array.from(r.runs, ({ source, output, keep }) => ({ source, output, keep }));

test("mixed text: lines already in the target script are kept, mistyped lines converted", () => {
  const r = convertMixed("hello there\n้ำสสน\nok", "thai", "us");
  assert.equal(r.text, "hello there\nhello\nok");
  assert.deepEqual(runs(r), [
    { source: "hello there\n", output: "hello there\n", keep: true },
    { source: "้ำสสน\n", output: "hello\n", keep: false },
    { source: "ok", output: "ok", keep: true },
  ]);
});

test("mixed text: works per word inside one line; a word with no letters follows the run before it", () => {
  const r = convertMixed("สวัสดี l;ylfu 123 ครับ", "us", "thai");
  // 123 follows the mistyped word, so it converts too, as the Thai number row would give it
  assert.equal(r.text, "สวัสดี สวัสดี ๅ/- ครับ");
  assert.deepEqual(Array.from(r.runs, (x) => x.keep), [true, false, true]);
});

test("mixed text: a flipped run is undone, and the slots still line up with the result", () => {
  const r = convertMixed("สวัสดี l;ylfu", "us", "thai", new Set([1]));
  assert.equal(r.text, "สวัสดี l;ylfu");
  // flipping the kept Thai word converts it from US, where those characters are on no key
  const back = convertMixed("สวัสดี l;ylfu", "us", "thai", new Set([0]));
  assert.equal(back.text, "สวัสดี สวัสดี");
  assert.equal(back.runs[0].keep, false);
  for (const res of [r, back]) assert.equal(res.slots.length, Array.from(res.text).length);
});

test("mixed text: two Latin layouts give no signal, so everything converts as before", () => {
  const r = convertMixed("jdpps hello", "us", "dvorak");
  assert.equal(r.text, convertText("jdpps hello", "us", "dvorak").text);
  assert.ok(r.runs.every((x) => !x.keep));
});

test("mixed text: text that is all mistyped converts exactly like the whole-text conversion", () => {
  for (const [layout, typed] of KNOWN_WORDS) {
    const text = `${typed} ${typed}\n${typed}`;
    assert.equal(convertMixed(text, "us", layout).text, convertText(text, "us", layout).text, layout);
  }
});

// Latin auto-detect (#29): a sentence per language, typed with every other Latin layout active
const SENTENCES = {
  en: "the weather is nice and the children are playing in the garden today",
  de: "das wetter ist schön und die kinder spielen draußen im garten",
  fr: "le chat dort sur le canapé et les enfants jouent dans le jardin",
  es: "el perro corre en el parque y los niños juegan con la pelota",
};
const LATIN = { us: "en", dvorak: "en", colemak: "en", german: "de", french: "fr", spanish: "es" };

test("Latin auto-detect is never wrong: it finds the direction or says it cannot tell", () => {
  let decided = 0;
  for (const to of Object.keys(LATIN)) {
    for (const from of Object.keys(LATIN)) {
      if (from === to) continue;
      const typed = convertText(SENTENCES[LATIN[to]], to, from).text; // meant `to`, typed with `from` active
      const right = latinDirection(typed, from, to);
      const reversed = latinDirection(typed, to, from);
      assert.ok(right === "keep" || right === "unsure", `${from} → ${to}: ${right}`);
      assert.ok(reversed === "swap" || reversed === "unsure", `${to} → ${from} (reversed): ${reversed}`);
      decided += (right !== "unsure") + (reversed !== "unsure");
    }
  }
  assert.ok(decided >= 56, `decided ${decided} of 60`); // only US/German vs French stay unsure (see README)
});

test("Latin auto-detect decides the clearly different pairs", () => {
  const typed = convertText(SENTENCES.en, "dvorak", "us").text; // meant Dvorak, typed on QWERTY
  assert.equal(latinDirection(typed, "us", "dvorak"), "keep");
  assert.equal(latinDirection(typed, "dvorak", "us"), "swap");
  const es = convertText(SENTENCES.es, "spanish", "colemak").text;
  assert.equal(latinDirection(es, "colemak", "spanish"), "keep");
});

test("Latin auto-detect says it cannot tell for short text, and stays out of non-Latin pairs", () => {
  assert.equal(latinDirection("jdpps", "us", "dvorak"), "unsure");
  assert.equal(latinDirection("l;ylfu", "us", "thai"), null);
});

// Korean 2-set (#20): keys type jamo, the keyboard assembles syllables
test("Korean: every one of the 11,172 Hangul syllables converts to its keys and back", () => {
  for (let code = 0xac00; code <= 0xd7a3; code++) {
    const syllable = String.fromCodePoint(code);
    const typed = convertText(syllable, "korean", "us").text;
    assert.equal(convertText(typed, "us", "korean").text, syllable, `${syllable} → ${typed}`);
  }
});

test("Korean: random syllable text round-trips (seeded)", () => {
  const random = rng(20);
  for (let n = 0; n < 2000; n++) {
    const text = Array.from({ length: 1 + Math.floor(random() * 6) }, () => String.fromCodePoint(0xac00 + Math.floor(random() * 11172))).join(random() < 0.3 ? " " : "");
    assert.equal(convertText(convertText(text, "korean", "us").text, "us", "korean").text, text, text);
  }
});

test("Korean: a final moves to the next syllable before a vowel; compound and Shift doubles", () => {
  const cases = [
    ["gksrmf", "한글"],
    ["dkssudgktpdy", "안녕하세요"],
    ["rkqtdl", "값이"], // ㅂㅅ final, then ㅇ starts the next syllable
    ["rkqtl", "갑시"], // ㅅ before a vowel opens the next syllable instead
    ["ekfr", "닭"], // ㄹㄱ compound final
    ["dhlrnr", "외국"], // ㅗㅣ compound vowel
    ["Rkcl", "까치"], // ㄲ is Shift+R
    ["rrk", "ㄱ가"], // a doubled letter is never ㄲ: only Shift makes it
    ["hk", "ㅘ"], // a compound vowel on its own
  ];
  for (const [typed, korean] of cases) {
    assert.equal(convertText(typed, "us", "korean").text, korean, typed);
    assert.equal(convertText(korean, "korean", "us").text, typed, korean);
  }
});

test("Korean: key usage counts every key of a syllable, and strikes follow the result", () => {
  const usage = keyUsage("한", "korean");
  for (const key of ["g", "k", "s"]) assert.equal(usage.plain[SLOTS.indexOf(key)], 1, key);
  const out = convertText("gksrmf", "us", "korean");
  assert.deepEqual([...out.slots], [SLOTS.indexOf("s"), SLOTS.indexOf("f")]); // one per syllable: its last key
  assert.equal(scriptScore("한글", "korean"), 2);
});
