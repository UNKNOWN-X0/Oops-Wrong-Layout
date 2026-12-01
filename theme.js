// theme.js — the Display settings panel shared by both pages.
// Three independent choices, each stored in localStorage:
//   mode:  'light' | 'dark' | absent = System (follow the OS)
//   paper: one of PAPERS (the colouring); absent = Parchment
//   lang:  'en' | 'th' | 'ja' | absent = follow the browser (owned by i18n.js)
// The page reads them as <html data-paper="…" data-scheme="light|dark">.
const PAPERS = {
  parchment: { label: "Parchment", light: ["#f1e7d0", "#2f4f9a"], dark: ["#1b1611", "#93abee"] },
  carbon: { label: "Carbon Copy", light: ["#eceef3", "#3d3bd6"], dark: ["#111318", "#a3a1ff"] },
  ledger: { label: "Ledger Green", light: ["#e8eeea", "#0b7258"], dark: ["#0e1915", "#55c7a4"] },
  blueprint: { label: "Blueprint", light: ["#e5edf6", "#1d5fd1"], dark: ["#0f2a52", "#f4c95d"] },
  kraft: { label: "Kraft", light: ["#e2cdaa", "#165e68"], dark: ["#1c140c", "#62bcc6"] },
};
// Paper names stay in English; their notes and the mode names come from i18n.js.
const MODES = ["system", "light", "dark"];
const MODE_ICONS = {
  system: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
};

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const motionOff = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function store(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice still applies for this visit */
  }
}
function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

// One-time migration from the single "theme" key used before.
(function migrate() {
  const old = load("theme");
  if (old == null) return;
  const paper = { parchment: "parchment", carbon: "carbon", ledger: "ledger", night: "carbon" }[old];
  const mode = { night: "dark", dark: "dark", light: "light" }[old];
  if (paper && !load("paper") && paper !== "parchment") store("paper", paper);
  if (mode && !load("mode")) store("mode", mode);
  store("theme", null);
})();

// Without storage the choices live here for this visit.
const memory = {};
const state = {
  get paper() {
    const p = load("paper") ?? memory.paper;
    return p in PAPERS ? p : "parchment";
  },
  get mode() {
    const m = load("mode") ?? memory.mode;
    return m === "light" || m === "dark" ? m : "system";
  },
  get lang() {
    return storedLang() ?? "auto";
  },
};

function render() {
  const root = document.documentElement;
  const dark = state.mode === "dark" || (state.mode === "system" && darkQuery.matches);
  root.setAttribute("data-paper", state.paper);
  root.setAttribute("data-scheme", dark ? "dark" : "light");
  // Phone browser chrome takes the paper colour too.
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
  syncControls();
}

// True while the colour wipe plays. The wipe is drawn on a layer over the
// whole page, so a click during it must not count as a click outside.
let wiping = false;
let wipe = null;

// Repaint with a circular wipe from the control that was used.
function repaint(origin) {
  if (!document.startViewTransition || motionOff() || !origin) return render();
  const r = origin.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;
  root.classList.add("theme-vt");
  wiping = true;
  const t = document.startViewTransition(render);
  wipe = t;
  t.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 560, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  t.finished.finally(() => {
    if (wipe !== t) return; // a newer wipe has started and owns the state
    root.classList.remove("theme-vt");
    wiping = false;
    wipe = null;
  });
}

const btn = document.getElementById("settingsBtn");
const panel = document.getElementById("settingsPanel");

// Rebuilt when the language changes; the change listener is attached once below.
function buildPanel() {
  const modeRadios = MODES.map(
    (v) =>
      `<label><input type="radio" name="mode" value="${v}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${MODE_ICONS[v]}</svg>${t(`mode.${v}`)}</label>`,
  ).join("");
  const langRadios = ["auto", ...Object.keys(LANG_NAMES)]
    .map((v) => `<label><input type="radio" name="lang" value="${v}">${v === "auto" ? t("lang.auto") : LANG_NAMES[v]}</label>`)
    .join("");
  const paperRadios = Object.entries(PAPERS)
    .map(
      ([v, p]) => `<label class="paper">
        <input type="radio" name="paper" value="${v}">
        <span class="paper-swatch" aria-hidden="true" style="--l-bg:${p.light[0]};--l-ac:${p.light[1]};--d-bg:${p.dark[0]};--d-ac:${p.dark[1]}"><i></i><i></i></span>
        <span class="paper-text"><span class="paper-name">${p.label}</span><span class="paper-note">${t(`paper.${v}`)}</span></span>
        <svg class="icon check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
      </label>`,
    )
    .join("");
  panel.innerHTML = `
    <div class="set-group">
      <span class="label" id="modeLabel">${t("settings.mode")}</span>
      <div class="segmented mode-switch" role="radiogroup" aria-labelledby="modeLabel">${modeRadios}</div>
    </div>
    <div class="set-group">
      <span class="label" id="paperLabel">${t("settings.paper")}</span>
      <div class="papers" role="radiogroup" aria-labelledby="paperLabel">${paperRadios}</div>
    </div>
    <div class="set-group">
      <span class="label" id="langLabel">${t("settings.lang")}</span>
      <div class="segmented lang-switch" role="radiogroup" aria-labelledby="langLabel">${langRadios}</div>
    </div>`;
  syncControls();
}

function onPanelChange(e) {
  const input = e.target;
  const value = input.value;
  if (input.name === "lang") {
    setLang(value); // fires langchange, which rebuilds this panel in the new language
    panel.querySelector(`input[name="lang"][value="${value}"]`)?.focus();
    return;
  }
  if (input.name === "mode") {
    memory.mode = value;
    store("mode", value === "system" ? null : value);
  }
  if (input.name === "paper") {
    memory.paper = value;
    store("paper", value === "parchment" ? null : value);
  }
  repaint(input.closest("label"));
}

function syncControls() {
  if (!panel || !btn) return;
  for (const input of panel.querySelectorAll("input")) {
    input.checked = input.value === state[input.name];
  }
  const p = PAPERS[state.paper];
  btn.querySelector(".theme-name").textContent = p.label;
  btn.querySelector(".mode-icon").innerHTML = MODE_ICONS[state.mode];
  btn.setAttribute("aria-label", t("settings.aria", p.label, t(`mode.${state.mode}`)));
}

function openPanel() {
  panel.hidden = false;
  btn.setAttribute("aria-expanded", "true");
  (panel.querySelector('input[name="mode"]:checked') || panel.querySelector("input")).focus();
}
function closePanel(returnFocus) {
  if (panel.hidden) return;
  panel.hidden = true;
  btn.setAttribute("aria-expanded", "false");
  if (returnFocus) btn.focus();
}

if (btn && panel) {
  buildPanel();
  panel.addEventListener("change", onPanelChange);
  document.addEventListener("langchange", buildPanel);
  btn.addEventListener("click", () => (panel.hidden ? openPanel() : closePanel(false)));
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel(true);
  });
  // A click during the wipe lands on the page root, not on what is under the
  // pointer. End the wipe at once and hand the click to the real element.
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!wiping || !wipe || e.target !== document.documentElement) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      wipe.skipTransition();
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el?.closest(".settings")) el.closest("label, button")?.click();
      else if (!panel.hidden) closePanel(false);
    },
    true,
  );
  const outside = (e) => !panel.hidden && !wiping && !e.target.closest(".settings");
  document.addEventListener("pointerdown", (e) => {
    if (outside(e)) closePanel(false);
  });
  document.addEventListener("focusin", (e) => {
    if (outside(e)) closePanel(false);
  });
}

// The OS switched light/dark while in System mode, or another tab changed a setting.
darkQuery.addEventListener("change", render);
window.addEventListener("storage", (e) => {
  if (e.key === "paper" || e.key === "mode") render();
});

render();
