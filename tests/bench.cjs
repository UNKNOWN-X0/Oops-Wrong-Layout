// Engine timing on long text (#44). Not part of CI: run `node tests/bench.cjs`.
// Times convertText, keyUsage and convertMixed on 1, 20 and 100 KB of text
// for a few representative pairs (plain, dead keys, two-letter keys, Hangul).
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sandbox = {};
vm.createContext(sandbox);
for (const file of ["layouts.js", "kana-data.js", "kana.js"]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox);
const { convertText, convertMixed, keyUsage, romajiSegments } = vm.runInContext("({ convertText, convertMixed, keyUsage, romajiSegments })", sandbox);

// Text typed on US keys: words and spaces, with line breaks, sized in bytes.
function sample(bytes) {
  const words = ["l;ylfu", "ghbdtn", "gksrmf", ";alfa", "the", "keyboard", "hello", "world", "f[ete"];
  let text = "";
  for (let i = 0; text.length < bytes; i++) text += words[i % words.length] + (i % 12 === 11 ? "\n" : " ");
  return text.slice(0, bytes);
}

function time(fn, runs = 5) {
  fn(); // warm up
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < runs; i++) fn();
  return Number(process.hrtime.bigint() - t0) / 1e6 / runs;
}

const rows = [];
for (const kb of [1, 20, 100]) {
  const text = sample(kb * 1024);
  for (const [from, to] of [["us", "thai"], ["us", "greek"], ["us", "arabic"], ["us", "korean"]]) {
    const there = convertText(text, from, to).text;
    rows.push({
      size: `${kb} KB`,
      pair: `${from}→${to}`,
      convertText: time(() => convertText(text, from, to)).toFixed(1),
      keyUsage: time(() => keyUsage(text, from)).toFixed(1),
      convertMixed: time(() => convertMixed(text + there, from, to)).toFixed(1),
      back: time(() => convertText(there, to, from)).toFixed(1),
    });
  }
  rows.push({ size: `${kb} KB`, pair: "romaji→kana", convertText: time(() => romajiSegments(sample(kb * 1024).replace(/[;\[]/g, "a"), "hiragana")).toFixed(1) });
}
console.table(rows);
console.log("milliseconds per call, mean of 5 after one warm-up run");
