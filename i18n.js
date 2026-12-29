// i18n.js — the interface in English, Thai and Japanese, shared by both pages.
// Static markup names its string with data-i18n (text), data-i18n-html (trusted
// markup from this table) or data-i18n-attr="attr:key;attr:key"; scripts call
// t(key, ...args). The language follows the browser unless a choice is stored
// in localStorage under "lang" (Display settings); changing it fires
// "langchange" on document so each page can re-render its dynamic text.
// Brand and paper names stay in English: they are names, not descriptions.

// ⌘ on Apple devices, Ctrl elsewhere (Chrome reports "macOS", hence the /i).
const isApple = /mac|iphone|ipad|ipod/i.test(navigator.userAgentData?.platform || navigator.platform || "");

const LANG_NAMES = { en: "English", th: "ไทย", ja: "日本語" };

const STRINGS = {
  en: {
    "title.fix": "Layout Fix — undo text typed in the wrong keyboard layout",
    "desc.fix": "Paste text typed in the wrong keyboard layout, pick both layouts, and get back what you meant to type.",
    "title.kana": "Romaji → Kana converter",
    "desc.kana": "Type Japanese in romaji and get hiragana or katakana back.",
    "brand.home": "Oops/Wrong Layout home",
    "nav.aria": "Tools",
    "nav.fix": "Layout Fix",
    "nav.kana": "Romaji → Kana",
    "settings.title": "Display settings",
    "settings.aria": (paper, mode) => `Display settings: ${paper}, ${mode} mode`,
    "settings.mode": "Mode",
    "settings.paper": "Paper",
    "settings.lang": "Language",
    "mode.system": "System",
    "mode.light": "Light",
    "mode.dark": "Dark",
    "lang.auto": "Auto",
    "paper.parchment": "Warm sheet, ink blue",
    "paper.carbon": "Cool white, indigo carbon",
    "paper.ledger": "Ruled green, jade ink",
    "paper.blueprint": "Drafting blue, pencil yellow",
    "paper.kraft": "Brown wrap, stamp teal",
    copy: "Copy",
    "paste": "Paste",
    "paste.done": "Pasted from the clipboard.",
    "paste.empty": "The clipboard is empty.",
    "paste.fail": "Couldn't read the clipboard. Paste into the box instead.",
    copied: "Copied",
    "copy.done": "Copied to clipboard.",
    "copy.none": "Nothing to copy yet.",
    "copy.fail": "Couldn't copy automatically. Select the result and copy it by hand.",
    "legend.unused": "Unused",
    "legend.used": "Used",
    "legend.most": "Most used",
    chars: (n) => `${n} char${n === 1 ? "" : "s"}`,
    "notes.aria": "About this tool",
    "fix.h1": "Layout Fix",
    "fix.intro": "Typed a whole sentence in the wrong keyboard layout? Paste it, pick the two layouts, get it back.",
    "fix.from": "Typed as",
    "fix.to": "Should have been",
    "fix.swap": "Swap layouts",
    "fix.swapTitle": (keys) => `Swap layouts (${keys})`,
    "fix.auto": "Auto-detect direction",
    "fix.paneA": "A · Typed",
    "fix.paneB": "B · Fixed",
    "fix.placeholder": (example) => `Paste or type the garbled text, e.g. ${example}`,
    "fix.outPlaceholder": "The fixed text appears here as you type.",
    "fix.mapTitle": "Key map",
    "fix.kbAria": "Keyboard showing which keys your text used",
    "fix.empty": "Paste or type the garbled text in box A.",
    "fix.same": "Both layouts are the same, so there is nothing to convert.",
    "fix.mapped": "Mapped",
    "fix.nomatch": "No match",
    "fix.struck": "Keys struck",
    "fix.rule": "Same physical key → same character",
    "fix.misses": (n) => `${n} character${n === 1 ? "" : "s"} had no mapping and ${n === 1 ? "was" : "were"} left as-is.`,
    "fix.swapped": (a, b) => `Layouts swapped: ${a} to ${b}.`,
    "fix.autoSwapped": "Layouts swapped: the text looked like it was typed the other way round.",
    "fix.autoKept": "Direction kept: the layouts already look right.",
    "mixed.toggle": "Mixed text",
    "mixed.title": "Keep the parts that are already right and convert the rest",
    "mixed.kept": "kept",
    "mixed.converted": "converted",
    "mixed.hintKept": "Select to convert it.",
    "mixed.hintConverted": "Select to keep it as typed.",
    "mixed.status": "Kept",
    "mixed.on": "Mixed text on: parts that already look right are kept.",
    "mixed.off": "Mixed text off: the whole text is converted.",
    "mixed.auto": (c, k) =>
      `Mixed text: converted ${c} part${c === 1 ? "" : "s"} and kept ${k} that already looked right. Select a part to change it.`,
    "mixed.flippedKept": (x) => `Kept as typed: ${x}`,
    "mixed.flippedConverted": (x) => `Converted: ${x}`,
    "mixed.stripAria": "Mixed text: each part and whether it was converted",
    "fix.mixed.p":
      "<b>Mixed text</b> is for text where only some words were typed in the wrong layout: it keeps each word that already reads as the layout you meant and converts the rest. It decides by script, so it cannot tell two Latin layouts apart. Every decision shows under the boxes; select a part to reverse it.",
    "fix.autoUnsure": "Can't tell which way round these two Latin layouts go here. Pick the direction by hand.",
    "fix.how.h": "How it works",
    "fix.how.p":
      "Each character is traced back to the physical key that produced it in the layout you typed in, then read off that same key in the layout you meant. No dictionary and no guessing, the same trick tools like Punto Switcher use. On the key map, each key shows its <em>typed as</em> character top-left and its <em>should have been</em> character bottom-right. A key your text mostly typed with Shift shows its Shift characters.",
    "fix.keys.p":
      'Shortcuts: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> copies the result, and <kbd class="mod">{mod}</kbd> <kbd>Shift</kbd> <kbd>S</kbd> swaps the layouts.',
    "fix.limits.h": "Known limits",
    "fix.limits.p":
      "Each key holds its plain and Shift characters, matching the standard layouts. AltGr characters (German <code>@ €</code>, French <code>€ #</code>) are not mapped and pass through unchanged. Accented letters made with a dead key (French <code>ê</code>, Greek <code>ά</code>) convert as the keys pressed. Hebrew keeps letter case: Shift gives Latin capitals, as real Hebrew keyboards do.",
    "kana.h1": "Romaji → Kana",
    "kana.intro": "Type Japanese in romaji, get hiragana or katakana back. Sokuon, ん and long vowels are handled automatically.",
    "kana.output": "Output",
    "kana.hira": "Hiragana ひらがな",
    "kana.kata": "Katakana カタカナ",
    "kana.paneA": "A · Romaji",
    "kana.paneB": "B · Kana",
    "kana.placeholder": "e.g. konnichiwa, kyuuto, kitte",
    "kana.outPlaceholder": "Kana appears here as you type.",
    "kana.moraAria": "Mora strip: each romaji chunk above the kana it became",
    "kana.moreChips": (n) => `+${n.toLocaleString("en")} more`,
    "kana.chartTitle": "Kana chart",
    "kana.hiraName": "Hiragana",
    "kana.kataName": "Katakana",
    "kana.chartAria": "Kana chart showing which kana your result uses",
    "kana.empty": "Type or paste romaji in box A.",
    "kana.count": "Kana",
    "kana.latin": "Left as Latin",
    "kana.rule": "Hepburn spelling rules",
    "kana.rules.h": "Spelling rules",
    "kana.rules.p":
      "Doubled consonants become a small tsu (<code>kitte</code> → きって). ん is used before a consonant or at the end of a word; type <code>n'</code> for ん before a vowel or y (<code>gen'in</code> → げんいん), and a doubled n is ん before an n syllable (<code>kanna</code> → かんな). In katakana, repeated vowels contract into the long-vowel mark (<code>kyuuto</code> → キュート). <code>konnichiwa</code> and <code>konbanwa</code> are spelled with は, matching real usage.",
    "kana.ime.p":
      "Spellings from Japanese keyboards work too: <code>si</code> し, <code>tu</code> つ, <code>hu</code> ふ, <code>zya</code> じゃ, <code>thi</code> てぃ. Put <code>x</code> or <code>l</code> before a kana to make it small (<code>xa</code> → ぁ, <code>xtu</code> → っ). A hyphen straight after kana becomes ー (<code>ra-men</code> → ラーメン).",
    "kana.keys.p": 'Shortcut: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> copies the result.',
    "kana.pinyin.h": "Why no pinyin → hanzi",
    "kana.pinyin.p":
      'Unlike kana, pinyin syllables map to many unrelated characters (ma → <span lang="zh-Hans">妈/麻/马/骂</span>), so it needs a dictionary and a candidate picker rather than a direct conversion.',
    layouts: {},
  },
  th: {
    "title.fix": "แก้แป้นผิดภาษา — คืนข้อความที่พิมพ์ผิดแป้นพิมพ์",
    "desc.fix": "วางข้อความที่พิมพ์ผิดแป้นพิมพ์ เลือกแป้นพิมพ์ทั้งสองแบบ แล้วรับข้อความที่ตั้งใจพิมพ์คืนมา",
    "title.kana": "โรมาจิ → คานะ — แปลงโรมาจิเป็นฮิรางานะหรือคาตากานะ",
    "desc.kana": "พิมพ์ภาษาญี่ปุ่นเป็นโรมาจิ แล้วรับฮิรางานะหรือคาตากานะคืนมา",
    "brand.home": "หน้าแรก Oops/Wrong Layout",
    "nav.aria": "เครื่องมือ",
    "nav.fix": "แก้แป้นผิดภาษา",
    "nav.kana": "โรมาจิ → คานะ",
    "settings.title": "การแสดงผล",
    "settings.aria": (paper, mode) => `การแสดงผล: ${paper}, โหมด${mode}`,
    "settings.mode": "โหมด",
    "settings.paper": "กระดาษ",
    "settings.lang": "ภาษา",
    "mode.system": "ตามระบบ",
    "mode.light": "สว่าง",
    "mode.dark": "มืด",
    "lang.auto": "อัตโนมัติ",
    "paper.parchment": "กระดาษอุ่น หมึกน้ำเงิน",
    "paper.carbon": "ขาวเย็น หมึกคาร์บอนคราม",
    "paper.ledger": "เส้นบรรทัดเขียว หมึกหยก",
    "paper.blueprint": "น้ำเงินเขียนแบบ ดินสอเหลือง",
    "paper.kraft": "กระดาษห่อสีน้ำตาล หมึกตราประทับเขียวหัวเป็ด",
    copy: "คัดลอก",
    "paste": "วาง",
    "paste.done": "วางจากคลิปบอร์ดแล้ว",
    "paste.empty": "คลิปบอร์ดว่างอยู่",
    "paste.fail": "อ่านคลิปบอร์ดไม่ได้ ให้วางลงในช่องแทน",
    copied: "คัดลอกแล้ว",
    "copy.done": "คัดลอกไปยังคลิปบอร์ดแล้ว",
    "copy.none": "ยังไม่มีอะไรให้คัดลอก",
    "copy.fail": "คัดลอกอัตโนมัติไม่ได้ เลือกผลลัพธ์แล้วคัดลอกเอง",
    "legend.unused": "ไม่ได้ใช้",
    "legend.used": "ใช้แล้ว",
    "legend.most": "ใช้มากที่สุด",
    chars: (n) => `${n} อักขระ`,
    "notes.aria": "เกี่ยวกับเครื่องมือนี้",
    "fix.h1": "แก้แป้นผิดภาษา",
    "fix.intro": "พิมพ์ไปทั้งประโยคแล้วเพิ่งรู้ว่าลืมเปลี่ยนภาษา? วางข้อความ เลือกแป้นพิมพ์สองแบบ แล้วรับข้อความที่ตั้งใจพิมพ์คืนมา",
    "fix.from": "พิมพ์ด้วย",
    "fix.to": "ควรเป็น",
    "fix.swap": "สลับแป้นพิมพ์",
    "fix.swapTitle": (keys) => `สลับแป้นพิมพ์ (${keys})`,
    "fix.auto": "ตรวจทิศทางอัตโนมัติ",
    "fix.paneA": "A · ที่พิมพ์",
    "fix.paneB": "B · ที่แก้แล้ว",
    "fix.placeholder": (example) => `วางหรือพิมพ์ข้อความที่ผิดภาษา เช่น ${example}`,
    "fix.outPlaceholder": "ข้อความที่แก้แล้วจะแสดงที่นี่ขณะพิมพ์",
    "fix.mapTitle": "แผนผังแป้น",
    "fix.kbAria": "แป้นพิมพ์ที่แสดงว่าข้อความของคุณใช้แป้นใดบ้าง",
    "fix.empty": "วางหรือพิมพ์ข้อความที่ผิดภาษาในช่อง A",
    "fix.same": "แป้นพิมพ์ทั้งสองเหมือนกัน จึงไม่มีอะไรต้องแปลง",
    "fix.mapped": "แปลงแล้ว",
    "fix.nomatch": "ไม่มีคู่",
    "fix.struck": "แป้นที่กด",
    "fix.rule": "แป้นเดียวกัน → อักขระเดียวกัน",
    "fix.misses": (n) => `มี ${n} อักขระที่ไม่มีคู่ จึงคงไว้ตามเดิม`,
    "fix.swapped": (a, b) => `สลับแป้นพิมพ์แล้ว: ${a} เป็น ${b}`,
    "fix.autoSwapped": "สลับแป้นพิมพ์แล้ว: ข้อความดูเหมือนพิมพ์กลับทิศทาง",
    "fix.autoKept": "คงทิศทางเดิม: แป้นพิมพ์ดูถูกต้องอยู่แล้ว",
    "mixed.toggle": "ข้อความปน",
    "mixed.title": "คงส่วนที่ถูกอยู่แล้วไว้ และแปลงเฉพาะส่วนที่เหลือ",
    "mixed.kept": "คงไว้",
    "mixed.converted": "แปลงแล้ว",
    "mixed.hintKept": "เลือกเพื่อแปลง",
    "mixed.hintConverted": "เลือกเพื่อคงไว้ตามที่พิมพ์",
    "mixed.status": "คงไว้",
    "mixed.on": "เปิดข้อความปน: ส่วนที่ดูถูกอยู่แล้วจะคงไว้",
    "mixed.off": "ปิดข้อความปน: แปลงข้อความทั้งหมด",
    "mixed.auto": (c, k) => `ข้อความปน: แปลง ${c} ส่วน และคงไว้ ${k} ส่วนที่ดูถูกอยู่แล้ว เลือกส่วนใดก็ได้เพื่อเปลี่ยน`,
    "mixed.flippedKept": (x) => `คงไว้ตามที่พิมพ์: ${x}`,
    "mixed.flippedConverted": (x) => `แปลงแล้ว: ${x}`,
    "mixed.stripAria": "ข้อความปน: แต่ละส่วนและสถานะการแปลง",
    "fix.mixed.p":
      "<b>ข้อความปน</b> ใช้กับข้อความที่พิมพ์ผิดภาษาเพียงบางคำ: คำที่อ่านเป็นแป้นพิมพ์ที่ตั้งใจอยู่แล้วจะคงไว้ ส่วนที่เหลือจะถูกแปลง การตัดสินดูจากชนิดอักษร จึงแยกแป้นพิมพ์ละตินสองแบบออกจากกันไม่ได้ ทุกการตัดสินแสดงอยู่ใต้ช่องข้อความ เลือกส่วนใดก็ได้เพื่อกลับการตัดสิน",
    "fix.autoUnsure": "บอกไม่ได้ว่าแป้นพิมพ์ละตินสองแบบนี้ควรไปทางไหน กรุณาเลือกทิศทางเอง",
    "fix.how.h": "ทำงานอย่างไร",
    "fix.how.p":
      "อักขระแต่ละตัวจะถูกย้อนกลับไปหาแป้นจริงที่พิมพ์มันออกมาบนแป้นพิมพ์ที่คุณใช้ แล้วอ่านค่าจากแป้นเดียวกันนั้นบนแป้นพิมพ์ที่คุณตั้งใจ ไม่ใช้พจนานุกรมและไม่เดา เป็นวิธีเดียวกับเครื่องมืออย่าง Punto Switcher บนแผนผังแป้น แต่ละแป้นแสดงอักขระ<em>พิมพ์ด้วย</em>ที่มุมซ้ายบน และอักขระ<em>ควรเป็น</em>ที่มุมขวาล่าง แป้นที่ข้อความของคุณกดพร้อม Shift เป็นส่วนใหญ่จะแสดงอักขระของ Shift",
    "fix.keys.p":
      'ปุ่มลัด: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> คัดลอกผลลัพธ์ และ <kbd class="mod">{mod}</kbd> <kbd>Shift</kbd> <kbd>S</kbd> สลับแป้นพิมพ์',
    "fix.limits.h": "ข้อจำกัด",
    "fix.limits.p":
      "แต่ละแป้นเก็บอักขระปกติและอักขระเมื่อกด Shift ตามแป้นพิมพ์มาตรฐาน อักขระที่ต้องกด AltGr (เยอรมัน <code>@ €</code> ฝรั่งเศส <code>€ #</code>) จะไม่ถูกแปลงและคงไว้ตามเดิม ตัวอักษรที่มีเครื่องหมายซึ่งพิมพ์ด้วยแป้นตาย (dead key) (ฝรั่งเศส <code>ê</code> กรีก <code>ά</code>) จะแปลงตามแป้นที่กด ภาษาฮีบรูคงตัวพิมพ์ใหญ่และเล็กไว้: Shift ให้ตัวพิมพ์ใหญ่ละตินเหมือนแป้นพิมพ์ฮีบรูจริง",
    "kana.h1": "โรมาจิ → คานะ",
    "kana.intro": "พิมพ์ภาษาญี่ปุ่นเป็นโรมาจิ แล้วรับฮิรางานะหรือคาตากานะคืนมา จัดการตัวสะกดซ้อน (っ) ん และสระเสียงยาวให้อัตโนมัติ",
    "kana.output": "ผลลัพธ์",
    "kana.hira": "ฮิรางานะ ひらがな",
    "kana.kata": "คาตากานะ カタカナ",
    "kana.paneA": "A · โรมาจิ",
    "kana.paneB": "B · คานะ",
    "kana.placeholder": "เช่น konnichiwa, kyuuto, kitte",
    "kana.outPlaceholder": "คานะจะแสดงที่นี่ขณะพิมพ์",
    "kana.moraAria": "แถบโมรา: โรมาจิแต่ละช่วงอยู่เหนือคานะที่ได้",
    "kana.moreChips": (n) => `และอีก ${n.toLocaleString("th")} ช่วง`,
    "kana.chartTitle": "ตารางคานะ",
    "kana.hiraName": "ฮิรางานะ",
    "kana.kataName": "คาตากานะ",
    "kana.chartAria": "ตารางคานะที่แสดงว่าผลลัพธ์ใช้คานะตัวใดบ้าง",
    "kana.empty": "พิมพ์หรือวางโรมาจิในช่อง A",
    "kana.count": "คานะ",
    "kana.latin": "คงเป็นละติน",
    "kana.rule": "กฎการสะกดแบบเฮปเบิร์น",
    "kana.rules.h": "กฎการสะกด",
    "kana.rules.p":
      "พยัญชนะซ้อนจะกลายเป็นสึตัวเล็ก (<code>kitte</code> → きって) ใช้ ん ก่อนพยัญชนะหรือท้ายคำ พิมพ์ <code>n'</code> เพื่อให้ได้ ん ก่อนสระหรือ y (<code>gen'in</code> → げんいん) และ n ซ้อนคือ ん ก่อนพยางค์ที่ขึ้นต้นด้วย n (<code>kanna</code> → かんな) ในคาตากานะ สระซ้ำจะย่อเป็นเครื่องหมายเสียงยาว (<code>kyuuto</code> → キュート) <code>konnichiwa</code> และ <code>konbanwa</code> สะกดด้วย は ตามการใช้จริง",
    "kana.ime.p":
      "พิมพ์แบบคีย์บอร์ดญี่ปุ่นก็ได้: <code>si</code> し, <code>tu</code> つ, <code>hu</code> ふ, <code>zya</code> じゃ, <code>thi</code> てぃ ใส่ <code>x</code> หรือ <code>l</code> ไว้หน้าคานะเพื่อให้เป็นตัวเล็ก (<code>xa</code> → ぁ, <code>xtu</code> → っ) ขีดกลางที่ตามหลังคานะทันทีจะกลายเป็น ー (<code>ra-men</code> → ラーメン)",
    "kana.keys.p": 'ปุ่มลัด: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> คัดลอกผลลัพธ์',
    "kana.pinyin.h": "ทำไมไม่มีพินอิน → อักษรจีน",
    "kana.pinyin.p":
      'พินอินต่างจากคานะ เพราะพยางค์หนึ่งตรงกับอักษรจีนหลายตัวที่ไม่เกี่ยวข้องกัน (ma → <span lang="zh-Hans">妈/麻/马/骂</span>) จึงต้องใช้พจนานุกรมและตัวเลือกคำ ไม่ใช่การแปลงโดยตรง',
    layouts: {
      us: "อังกฤษ (US QWERTY)",
      dvorak: "อังกฤษ (Dvorak)",
      colemak: "อังกฤษ (Colemak)",
      thai: "ไทย (เกษมณี)",
      german: "เยอรมัน (QWERTZ)",
      russian: "รัสเซีย (ЙЦУКЕН)",
      ukrainian: "ยูเครน (ЙЦУКЕН)",
      french: "ฝรั่งเศส (AZERTY)",
      spanish: "สเปน (QWERTY ES)",
      hebrew: "ฮีบรู",
      greek: "กรีก",
      arabic: "อาหรับ",
      persian: "เปอร์เซีย",
      hindi: "ฮินดี (InScript)",
      korean: "เกาหลี (2-set)",
    },
  },
  ja: {
    "title.fix": "配列ミス修正 — 間違ったキーボード配列で打った文を元に戻す",
    "desc.fix": "間違った配列で打った文を貼り付け、二つの配列を選ぶと、打ちたかった文に戻ります。",
    "title.kana": "ローマ字 → かな — ローマ字をひらがなかカタカナに変換",
    "desc.kana": "ローマ字で日本語を入力すると、ひらがなかカタカナが返ってきます。",
    "brand.home": "Oops/Wrong Layout ホーム",
    "nav.aria": "ツール",
    "nav.fix": "配列ミス修正",
    "nav.kana": "ローマ字 → かな",
    "settings.title": "表示設定",
    "settings.aria": (paper, mode) => `表示設定: ${paper}、${mode}モード`,
    "settings.mode": "モード",
    "settings.paper": "用紙",
    "settings.lang": "言語",
    "mode.system": "システム",
    "mode.light": "ライト",
    "mode.dark": "ダーク",
    "lang.auto": "自動",
    "paper.parchment": "温かい紙、青いインク",
    "paper.carbon": "冷たい白、藍のカーボン",
    "paper.ledger": "緑の罫線、翡翠のインク",
    "paper.blueprint": "製図の青、黄色い鉛筆",
    "paper.kraft": "茶色の包装紙、青緑のスタンプ",
    copy: "コピー",
    "paste": "貼り付け",
    "paste.done": "クリップボードから貼り付けました。",
    "paste.empty": "クリップボードは空です。",
    "paste.fail": "クリップボードを読み取れませんでした。ボックスに直接貼り付けてください。",
    copied: "コピー済み",
    "copy.done": "クリップボードにコピーしました。",
    "copy.none": "まだコピーするものがありません。",
    "copy.fail": "自動でコピーできませんでした。結果を選択して手動でコピーしてください。",
    "legend.unused": "未使用",
    "legend.used": "使用",
    "legend.most": "最多",
    chars: (n) => `${n} 文字`,
    "notes.aria": "このツールについて",
    "fix.h1": "配列ミス修正",
    "fix.intro": "キーボード配列を間違えたまま一文を打ってしまいましたか？貼り付けて二つの配列を選べば、元の文に戻ります。",
    "fix.from": "入力した配列",
    "fix.to": "本来の配列",
    "fix.swap": "配列を入れ替え",
    "fix.swapTitle": (keys) => `配列を入れ替え (${keys})`,
    "fix.auto": "方向を自動判定",
    "fix.paneA": "A · 入力",
    "fix.paneB": "B · 修正後",
    "fix.placeholder": (example) => `配列を間違えて打った文を貼り付けるか入力（例: ${example}）`,
    "fix.outPlaceholder": "入力すると修正後の文がここに表示されます。",
    "fix.mapTitle": "キーマップ",
    "fix.kbAria": "入力に使われたキーを示すキーボード",
    "fix.empty": "ボックス A に文を貼り付けるか入力してください。",
    "fix.same": "二つの配列が同じなので、変換するものはありません。",
    "fix.mapped": "変換",
    "fix.nomatch": "対応なし",
    "fix.struck": "打鍵したキー",
    "fix.rule": "同じキー → 同じ文字",
    "fix.misses": (n) => `${n} 文字は対応がないため、そのまま残しました。`,
    "fix.swapped": (a, b) => `配列を入れ替えました: ${a} → ${b}`,
    "fix.autoSwapped": "配列を入れ替えました。逆向きに打たれたようです。",
    "fix.autoKept": "方向はそのままです。配列はすでに正しいようです。",
    "mixed.toggle": "混在テキスト",
    "mixed.title": "すでに正しい部分は残し、残りを変換します",
    "mixed.kept": "そのまま",
    "mixed.converted": "変換",
    "mixed.hintKept": "選ぶと変換します。",
    "mixed.hintConverted": "選ぶと入力どおりに戻します。",
    "mixed.status": "そのまま",
    "mixed.on": "混在テキストをオンにしました。すでに正しく見える部分は残します。",
    "mixed.off": "混在テキストをオフにしました。全体を変換します。",
    "mixed.auto": (c, k) => `混在テキスト: ${c} か所を変換し、すでに正しく見える ${k} か所を残しました。部分を選ぶと切り替えられます。`,
    "mixed.flippedKept": (x) => `そのまま残しました: ${x}`,
    "mixed.flippedConverted": (x) => `変換しました: ${x}`,
    "mixed.stripAria": "混在テキスト: 各部分と、変換したかどうか",
    "fix.mixed.p":
      "<b>混在テキスト</b>は、一部の単語だけを間違った配列で打った文に使います。本来の配列としてすでに読める単語は残し、残りを変換します。文字の種類で判断するため、ラテン文字の配列どうしは区別できません。判断はすべてボックスの下に表示され、部分を選ぶと元に戻せます。",
    "fix.autoUnsure": "このラテン文字の配列どうしでは、方向を判定できません。手動で選んでください。",
    "fix.how.h": "しくみ",
    "fix.how.p":
      "各文字を、入力した配列でその文字を出した物理キーまでたどり、本来の配列で同じキーが出す文字に置き換えます。辞書も推測も使いません。Punto Switcher などのツールと同じ方法です。キーマップでは、各キーの左上に<em>入力した配列</em>の文字、右下に<em>本来の配列</em>の文字を表示します。主に Shift を押して打たれたキーは Shift 側の文字を表示します。",
    "fix.keys.p":
      'ショートカット: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> で結果をコピー、<kbd class="mod">{mod}</kbd> <kbd>Shift</kbd> <kbd>S</kbd> で配列を入れ替えます。',
    "fix.limits.h": "制限事項",
    "fix.limits.p":
      "各キーは通常の文字と Shift の文字を持ち、標準の配列に合わせています。AltGr で打つ文字（ドイツ語 <code>@ €</code>、フランス語 <code>€ #</code>）は変換されず、そのまま残ります。デッドキーで打つアクセント付きの文字（フランス語 <code>ê</code>、ギリシャ語 <code>ά</code>）は、押したキーとして変換されます。ヘブライ語は大文字と小文字を保ちます。実際のヘブライ語キーボードと同じく、Shift でラテン文字の大文字になります。",
    "kana.h1": "ローマ字 → かな",
    "kana.intro": "ローマ字で日本語を入力すると、ひらがなかカタカナが返ってきます。促音・ん・長音は自動で処理します。",
    "kana.output": "出力",
    "kana.hira": "ひらがな",
    "kana.kata": "カタカナ",
    "kana.paneA": "A · ローマ字",
    "kana.paneB": "B · かな",
    "kana.placeholder": "例: konnichiwa, kyuuto, kitte",
    "kana.outPlaceholder": "入力するとかながここに表示されます。",
    "kana.moraAria": "モーラ表示: ローマ字の各区切りと、それが変わったかな",
    "kana.moreChips": (n) => `ほか ${n.toLocaleString("ja")} 個`,
    "kana.chartTitle": "かな表",
    "kana.hiraName": "ひらがな",
    "kana.kataName": "カタカナ",
    "kana.chartAria": "結果に使われたかなを示すかな表",
    "kana.empty": "ボックス A にローマ字を入力するか貼り付けてください。",
    "kana.count": "かな",
    "kana.latin": "ラテン文字のまま",
    "kana.rule": "ヘボン式のつづり",
    "kana.rules.h": "つづりのルール",
    "kana.rules.p":
      "子音が重なると小さい「っ」になります（<code>kitte</code> → きって）。ん は子音の前と語末で使われます。母音や y の前で ん にするには <code>n'</code> と打ちます（<code>gen'in</code> → げんいん）。n を重ねると、n で始まる音の前の ん になります（<code>kanna</code> → かんな）。カタカナでは、同じ母音が続くと長音符「ー」になります（<code>kyuuto</code> → キュート）。<code>konnichiwa</code> と <code>konbanwa</code> は、実際の書き方どおり「は」でつづります。",
    "kana.ime.p":
      "日本語入力のつづりも使えます: <code>si</code> し、<code>tu</code> つ、<code>hu</code> ふ、<code>zya</code> じゃ、<code>thi</code> てぃ。<code>x</code> か <code>l</code> を前に付けると小さいかなになります（<code>xa</code> → ぁ、<code>xtu</code> → っ）。かなのすぐ後のハイフンは「ー」になります（<code>ra-men</code> → ラーメン）。",
    "kana.keys.p": 'ショートカット: <kbd class="mod">{mod}</kbd> <kbd>Enter</kbd> で結果をコピーします。',
    "kana.pinyin.h": "ピンイン → 漢字がない理由",
    "kana.pinyin.p":
      'かなと違い、ピンインの音節は関係のない多くの漢字に対応します（ma → <span lang="zh-Hans">妈/麻/马/骂</span>）。そのため、直接の変換ではなく、辞書と候補の選択が必要です。',
    layouts: {
      us: "英語 (US QWERTY)",
      dvorak: "英語 (Dvorak)",
      colemak: "英語 (Colemak)",
      thai: "タイ語 (Kedmanee)",
      german: "ドイツ語 (QWERTZ)",
      russian: "ロシア語 (ЙЦУКЕН)",
      ukrainian: "ウクライナ語 (ЙЦУКЕН)",
      french: "フランス語 (AZERTY)",
      spanish: "スペイン語 (QWERTY ES)",
      hebrew: "ヘブライ語",
      greek: "ギリシャ語",
      arabic: "アラビア語",
      persian: "ペルシア語",
      hindi: "ヒンディー語 (InScript)",
      korean: "韓国語 (2ボル式)",
    },
  },
};

function storedLang() {
  try {
    const choice = localStorage.getItem("lang");
    return choice in STRINGS ? choice : null;
  } catch {
    return null; // storage blocked: follow the browser
  }
}

function browserLang() {
  for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language || "en"]) {
    const base = tag.toLowerCase().split("-")[0];
    if (base in STRINGS) return base;
  }
  return "en";
}

let lang = storedLang() ?? browserLang();

// The string for `key` in the current language (English when missing); a
// function entry is called with `args`; {mod} becomes this device's modifier key.
function t(key, ...args) {
  const value = STRINGS[lang][key] ?? STRINGS.en[key];
  const text = typeof value === "function" ? value(...args) : value;
  return typeof text === "string" ? text.replaceAll("{mod}", isApple ? "⌘" : "Ctrl") : text;
}

// A layout's name in the current language (the engine's English label otherwise).
const layoutName = (key) => STRINGS[lang].layouts[key] ?? LAYOUTS[key].label;

function applyStrings() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-html]")) el.innerHTML = t(el.dataset.i18nHtml);
  for (const el of document.querySelectorAll("[data-i18n-attr]")) {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr, t(key));
    }
  }
}

// "auto" follows the browser again; a language code is remembered.
function setLang(choice) {
  try {
    if (choice === "auto") localStorage.removeItem("lang");
    else localStorage.setItem("lang", choice);
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
  lang = choice === "auto" ? browserLang() : choice;
  applyStrings();
  document.dispatchEvent(new CustomEvent("langchange"));
}

applyStrings();
