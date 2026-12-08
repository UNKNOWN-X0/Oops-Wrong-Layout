// Site checks: the offline cache (sw.js) must hold every file the pages use,
// and every file it lists must exist, or the installed app breaks offline.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

// Run sw.js with a stub `self` just to read its FILES list.
const sandbox = { self: { addEventListener() {} }, importScripts: (file) => vm.runInContext(read(file), sandbox) };
vm.createContext(sandbox);
vm.runInContext(read("sw.js"), sandbox);
const cached = new Set(vm.runInContext("FILES", sandbox));
const lazy = new Set(vm.runInContext("LAZY", sandbox));

function localRefs() {
  const refs = new Set();
  for (const page of ["index.html", "romaji.html"]) {
    refs.add(page);
    for (const [, url] of read(page).matchAll(/(?:src|href)="([^"#?]+)"/g)) refs.add(url);
  }
  for (const [, url] of read("style.css").matchAll(/url\("([^"]+)"\)/g)) refs.add(url);
  for (const icon of JSON.parse(read("manifest.webmanifest")).icons) refs.add(icon.src);
  return [...refs].filter((url) => !/^[a-z]+:/.test(url));
}

test("the offline cache lists every file the pages, styles and manifest use", () => {
  for (const url of localRefs()) assert.ok(cached.has(url) || lazy.has(url), `sw.js FILES (or LAZY) is missing ${url}`);
});

test("every file in the offline cache exists", () => {
  for (const url of [...cached, ...lazy]) {
    if (url === "./") continue;
    assert.ok(fs.existsSync(path.join(root, url)), `sw.js lists ${url}, which does not exist`);
  }
});

test("the manifest's start URL and shortcuts point at real pages", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  for (const url of [manifest.start_url, ...manifest.shortcuts.map((s) => s.url)]) {
    assert.ok(fs.existsSync(path.join(root, url)), url);
  }
});

test("each page has a complete share card whose image exists at 1200 × 630", () => {
  const base = "https://unknown-x0.github.io/Oops-Wrong-Layout/";
  for (const page of ["index.html", "romaji.html"]) {
    const html = read(page);
    const meta = (key) => html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1];
    for (const key of ["og:type", "og:title", "og:description", "og:url", "og:image", "og:image:alt", "twitter:card"]) assert.ok(meta(key), `${page}: ${key}`);
    assert.equal(meta("og:url"), base + page, `${page}: og:url`);
    assert.equal(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1], base + page, `${page}: canonical`);
    assert.equal(meta("twitter:card"), "summary_large_image");
    const image = meta("og:image");
    assert.ok(image.startsWith(base), `${page}: og:image is absolute on the live site`);
    const file = path.join(root, image.slice(base.length));
    assert.ok(fs.existsSync(file), `${page}: ${image} exists`);
    const png = fs.readFileSync(file);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], `${page}: image size`); // PNG IHDR width, height
  }
});

test("the version in version.js is the newest release in the CHANGELOG", () => {
  const version = read("version.js").match(/const VERSION = "([^"]+)"/)?.[1];
  assert.match(version ?? "", /^\d+\.\d+\.\d+$/, "version.js holds a semantic version");
  const newest = read("CHANGELOG.md").match(/^## \[(\d+\.\d+\.\d+)\] - \d{4}-\d{2}-\d{2}$/m)?.[1];
  assert.equal(version, newest, "bump version.js and add its CHANGELOG entry together");
});
