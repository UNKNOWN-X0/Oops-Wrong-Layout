// script.js — Layout Fix page wiring: layout pickers, live conversion, the
// keyboard key map and the typed-out result. Conversion itself lives in layouts.js.
const els = {
  input: document.getElementById("input"),
  output: document.getElementById("output"),
  fromSelect: document.getElementById("fromLayout"),
  toSelect: document.getElementById("toLayout"),
  swapBtn: document.getElementById("swapBtn"),
  autoBtn: document.getElementById("autoBtn"),
  mixedBtn: document.getElementById("mixedBtn"),
  runs: document.getElementById("runs"),
  copyBtn: document.getElementById("copyBtn"),
  inCount: document.getElementById("inCount"),
  outCount: document.getElementById("outCount"),
  status: document.getElementById("status"),
  announce: document.getElementById("announce"),
  keyboard: document.getElementById("keyboard"),
  panes: document.querySelector(".panes"),
  mapPair: document.getElementById("mapPair"),
};

// Physical rows of the shared SLOTS order (see layouts.js).
// Physical rows of the shared SLOTS order (see layouts.js): [start, split, end].
// The split is where a phone-width screen breaks the board into two halves.
const KB_ROWS = [
  [0, 7, 13],
  [13, 19, 26],
  [26, 31, 37],
  [37, 42, 47],
];

let caps = []; // slot index -> cap element
let capLevel = []; // slot index -> the level its legends show: "unshifted" | "shifted"
let sourceSlots = []; // code-point index of the input -> slot index (or -1)
let resultSlots = []; // code-point index of the result -> slot index (or -1)
// Mixed text: keep the parts that already look right. `flipped` holds the run
// indexes the person reversed; any edit to the text or layouts clears it.
let mixed = false;
const flipped = new Set();

const writer = createTypewriter(els.output, {
  placeholder: t("fix.outPlaceholder"),
  onStroke: (start, end) => {
    for (let i = start; i < end; i++) strike(resultSlots[i]);
  },
});

function populateSelects() {
  for (const [key, layout] of Object.entries(LAYOUTS)) {
    els.fromSelect.add(new Option(layoutName(key), key));
    els.toSelect.add(new Option(layoutName(key), key));
  }
  els.fromSelect.value = "thai";
  els.toSelect.value = "us";
  // A shared link (index.html?from=us&to=thai) picks the pair; unknown keys are ignored.
  const query = new URLSearchParams(location.search);
  for (const [name, select] of [["from", els.fromSelect], ["to", els.toSelect]]) {
    const key = query.get(name);
    if (Object.hasOwn(LAYOUTS, key)) select.value = key;
  }
}

// Keep the address bar on the current pair so the page can be shared as a fix.
// Only the two layout keys go in the URL, never the text (privacy invariant).
function syncUrl() {
  const url = new URL(location.href);
  url.searchParams.set("from", els.fromSelect.value);
  url.searchParams.set("to", els.toSelect.value);
  try {
    history.replaceState(history.state, "", url);
  } catch {
    // some browsers refuse replaceState on file:// pages; the pickers still work
  }
}

// A combining mark (Thai vowel and tone marks) is shown on a dotted circle;
// an invisible joiner key (Persian) is named instead.
const JOINERS = { "\u200c": "zwnj", "\u200d": "zwj" };
const legend = (ch) => JOINERS[ch] ?? (ch && /\p{M}/u.test(ch) ? "◌" + ch : ch || "");

function renderKeyboard() {
  const from = LAYOUTS[els.fromSelect.value];
  caps = [];
  capLevel = [];
  els.keyboard.replaceChildren(
    ...KB_ROWS.map(([a, split, b], r) => {
      const row = document.createElement("div");
      row.className = "kb-row";
      const halves = [document.createElement("div"), document.createElement("div")];
      halves[0].className = "seg l";
      halves[1].className = "seg r";
      row.append(...halves);
      for (let i = a; i < b; i++) {
        const cap = document.createElement("span");
        cap.className = "cap";
        cap.style.setProperty("--i", i - a + r); // stagger for the legend roll
        cap.innerHTML = '<span class="from"></span><span class="to"></span><span class="n"></span>';
        caps[i] = cap;
        setLegends(i, "unshifted");
        halves[i < split ? 0 : 1].append(cap);
      }
      return row;
    }),
  );
  els.mapPair.textContent = `${shortName(els.fromSelect.value)} → ${shortName(els.toSelect.value)}`;
  // The example matches the layout picked under "Typed as".
  els.input.placeholder = t("fix.placeholder", from.unshifted.slice(26, 31).join(""));
}

// A key shows the characters of one level: plain, or Shift when the text typed it with Shift.
function setLegends(i, level) {
  if (capLevel[i] === level) return;
  capLevel[i] = level;
  caps[i].querySelector(".from").textContent = legend(LAYOUTS[els.fromSelect.value][level][i]);
  caps[i].querySelector(".to").textContent = legend(LAYOUTS[els.toSelect.value][level][i]);
}

const shortName = (key) => layoutName(key).replace(/\s*\(.*\)/, "");

// Restart a one-shot CSS animation class on an element.
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
function replay(el, cls, ms) {
  if (calm.matches) return; // reduced motion: no one-shot effects at all
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  clearTimeout(el[`_${cls}`]);
  el[`_${cls}`] = setTimeout(() => el.classList.remove(cls), ms);
}

function strike(slot) {
  const cap = caps[slot];
  if (!cap) return;
  cap.classList.remove("strike");
  void cap.offsetWidth; // restart the animation
  cap.classList.add("strike");
}

function updateKeyHeat({ plain, shifted }) {
  const counts = plain.map((n, i) => n + shifted[i]);
  const max = Math.max(0, ...counts);
  caps.forEach((cap, i) => {
    const n = counts[i];
    // the level the text used most on this key; a tie stays plain
    setLegends(i, shifted[i] > plain[i] ? "shifted" : "unshifted");
    // Used keys start at a light tint; the most-used key is solid.
    // "Most used" only when some key really is used more than another.
    const heat = n === 0 ? 0 : n === max && max > 1 ? 1 : 0.12 + 0.28 * (n / max);
    cap.style.setProperty("--heat", heat);
    cap.classList.toggle("used", n > 0);
    cap.classList.toggle("hot", heat === 1);
    cap.querySelector(".n").textContent = n > 1 ? n : "";
  });
}


function setStatus(parts) {
  els.status.replaceChildren(
    ...parts.map(([cls, html]) => {
      const span = document.createElement("span");
      span.className = cls;
      span.innerHTML = html;
      return span;
    }),
  );
}

// animate: type the result out (paste, swap, layout change); typing a single
// character updates instantly and strikes just that key.
function doConvert({ animate = false } = {}) {
  const text = els.input.value;
  const fromKey = els.fromSelect.value;
  const toKey = els.toSelect.value;

  els.inCount.textContent = t("chars", Array.from(text).length);

  const usage = keyUsage(text, fromKey);
  sourceSlots = usage.slots;

  let result = text;
  let misses = 0;
  resultSlots = sourceSlots; // same layout: the result is the input
  let runs = null;
  if (fromKey !== toKey && mixed) ({ text: result, misses, slots: resultSlots, runs } = convertMixed(text, fromKey, toKey, flipped));
  else if (fromKey !== toKey) ({ text: result, misses, slots: resultSlots } = convertText(text, fromKey, toKey));
  renderRuns(runs);

  writer.set(result, { animate });
  if (animate && text) replay(els.status, "tick", 500);
  els.outCount.textContent = t("chars", Array.from(result).length);
  els.copyBtn.disabled = !result;
  updateKeyHeat(usage);

  if (!text) {
    setStatus([["message", t("fix.empty")]]);
  } else if (fromKey === toKey) {
    setStatus([["message", t("fix.same")]]);
  } else {
    const mapped = sourceSlots.filter((s) => s >= 0).length - misses;
    const struck = usage.plain.filter((n, i) => n + usage.shifted[i] > 0).length;
    setStatus([
      ["lead", `${t("fix.mapped")} <b>${mapped}</b>`],
      [misses ? "warn" : "", `${t("fix.nomatch")} <b>${misses}</b>`],
      ["", `${t("fix.struck")} <b>${struck}</b>`],
      ...(runs ? [["", `${t("mixed.status")} <b>${runs.filter((r) => r.keep).length}</b>`]] : []),
      ["rule", t("fix.rule")],
    ]);
    if (misses)
      els.announce.textContent = t("fix.misses", misses);
  }
}

// One chip per run under the panes: what it became, and whether it was kept.
// Chips are reused when their run did not change, so typing in long text
// rewrites only the chip being typed into (#44). One listener handles them all.
function renderRuns(runs) {
  const shown = (runs ?? []).flatMap((run, i) => (run.output.trim() ? [{ i, keep: run.keep, text: run.output.trim() }] : []));
  els.runs.hidden = shown.length === 0;
  shown.forEach(({ i, keep, text }, position) => {
    let li = els.runs.children[position];
    if (!li) {
      li = document.createElement("li");
      li.innerHTML = '<button type="button"><span class="r"></span> <span class="k"></span><span class="sr-only"></span></button>';
      els.runs.append(li);
    }
    li.dataset.run = i;
    const key = `${keep}\u0000${text}\u0000${lang}`;
    if (li._key === key) return;
    li._key = key;
    // the visible "kept / text" is the accessible name; the hint is read after it
    li.className = keep ? "kept" : "converted";
    li.querySelector(".r").textContent = t(keep ? "mixed.kept" : "mixed.converted");
    li.querySelector(".k").textContent = text;
    li.querySelector(".sr-only").textContent = ` ${t(keep ? "mixed.hintKept" : "mixed.hintConverted")}`;
  });
  while (els.runs.children.length > shown.length) els.runs.lastElementChild.remove();
}

els.runs.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const i = Number(li.dataset.run);
  const wasKept = li.classList.contains("kept");
  const text = li.querySelector(".k").textContent;
  const position = [...els.runs.children].indexOf(li);
  if (flipped.has(i)) flipped.delete(i);
  else flipped.add(i);
  doConvert();
  els.runs.children[position]?.querySelector("button")?.focus(); // keep focus on this chip
  els.announce.textContent = t(wasKept ? "mixed.flippedConverted" : "mixed.flippedKept", text);
});

function setMixed(on, { announce = true } = {}) {
  mixed = on;
  flipped.clear();
  els.mixedBtn.setAttribute("aria-pressed", String(on));
  doConvert({ animate: true });
  if (announce) els.announce.textContent = t(on ? "mixed.on" : "mixed.off");
}

function onLayoutChange() {
  flipped.clear();
  syncUrl();
  renderKeyboard();
  replay(els.keyboard, "roll", 900);
  doConvert({ animate: true });
}

// keepText: Auto-detect found the direction backwards, so the input is right as
// it stands; the Swap button instead carries the result over for a round trip.
function swapLayouts({ announce = true, keepText = false } = {}) {
  const f = els.fromSelect.value;
  els.fromSelect.value = els.toSelect.value;
  els.toSelect.value = f;
  els.fromSelect._sync?.();
  els.toSelect._sync?.();
  replay(els.panes, "swapping", 600);
  // Also swap the text, so swap then convert round-trips naturally.
  if (writer.value && !keepText) els.input.value = writer.value;
  onLayoutChange();
  if (announce)
    els.announce.textContent = t("fix.swapped", shortName(els.fromSelect.value), shortName(els.toSelect.value));
}

function autoDetect() {
  const text = els.input.value;
  if (!text.trim()) return;
  // Some parts already look right and some don't: keep each where it stands
  // (Mixed text) instead of swapping the whole text, and say what was decided.
  if (els.fromSelect.value !== els.toSelect.value) {
    const { runs } = convertMixed(text, els.fromSelect.value, els.toSelect.value);
    const kept = runs.filter((r) => r.keep && r.source.trim()).length;
    const converted = runs.filter((r) => !r.keep && r.source.trim()).length;
    if (kept && converted) {
      setMixed(true, { announce: false });
      els.announce.textContent = t("mixed.auto", converted, kept);
      return;
    }
  }
  // Two Latin layouts: no script signal, so ask the letter-pair statistic.
  const latin = latinDirection(text, els.fromSelect.value, els.toSelect.value);
  if (latin === "unsure") {
    doConvert({ animate: true });
    els.announce.textContent = t("fix.autoUnsure");
    return;
  }
  // If the text already looks more like the "to" layout's script than the
  // "from" layout's (or reads better the other way round, for Latin layouts),
  // the layouts are probably backwards: swap them.
  const looksLikeFrom = scriptScore(text, els.fromSelect.value);
  const looksLikeTo = scriptScore(text, els.toSelect.value);
  if (latin === "swap" || (latin === null && looksLikeTo > looksLikeFrom)) {
    swapLayouts({ announce: false, keepText: true });
    for (const s of [els.fromSelect, els.toSelect]) replay(s.closest(".select"), "flash", 900);
    els.announce.textContent = t("fix.autoSwapped");
  } else {
    doConvert({ animate: true });
    els.announce.textContent = t("fix.autoKept");
  }
}

populateSelects();
// Each layout previews its home-row keys (a s d f g) in the picker.
const homeRow = (key) => LAYOUTS[key].unshifted.slice(26, 31).join("");
enhanceSelect(els.fromSelect, { preview: homeRow });
enhanceSelect(els.toSelect, { preview: homeRow });
renderKeyboard();
doConvert();

els.input.addEventListener("input", (e) => {
  flipped.clear(); // run indexes no longer match the edited text
  const single = e.inputType === "insertText" && e.data && Array.from(e.data).length === 1;
  doConvert({ animate: !single && e.inputType !== "deleteContentBackward" && e.inputType !== "deleteContentForward" });
  if (single) {
    const pos = Array.from(els.input.value.slice(0, els.input.selectionStart)).length - 1;
    strike(sourceSlots[pos]);
  }
});
els.fromSelect.addEventListener("change", onLayoutChange);
els.toSelect.addEventListener("change", onLayoutChange);
els.swapBtn.addEventListener("click", () => swapLayouts());
// ⌘/Ctrl+Shift+S swaps; the tooltip names the key for this device.
const swapTitle = () => (els.swapBtn.title = t("fix.swapTitle", isApple ? "⌘⇧S" : "Ctrl+Shift+S"));
swapTitle();

// Another language: relabel the pickers, then redraw everything that holds text.
document.addEventListener("langchange", () => {
  for (const select of [els.fromSelect, els.toSelect]) {
    for (const opt of select.options) opt.textContent = layoutName(opt.value);
    select._relabel?.();
  }
  writer.setPlaceholder(t("fix.outPlaceholder"));
  swapTitle();
  renderKeyboard();
  doConvert();
});
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() !== "s" || !e.shiftKey || !hasMod(e)) return;
  e.preventDefault();
  swapLayouts();
});
els.autoBtn.addEventListener("click", autoDetect);
els.mixedBtn.addEventListener("click", () => setMixed(!mixed));
wireCopy(els.copyBtn, () => writer.value, els.announce);
wirePaste(document.getElementById("pasteBtn"), els.input, els.announce);
