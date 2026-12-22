// Builds dist/index.html from src/template.html + src/cases.mjs.
// Locked cases are encrypted with AES-GCM using a key derived from CASE_PASSWORD (PBKDF2),
// so their text is not in the page source. Usage:
//   CASE_PASSWORD="your-password" node build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";
import { cases } from "./src/cases.mjs";
import { ui as en } from "./src/i18n/en.mjs";
import * as pt from "./src/i18n/pt.mjs";
import * as fr from "./src/i18n/fr.mjs";
import * as es from "./src/i18n/es.mjs";

// Translations: each case gets tr.{pt,fr}, overlaid on the English source in the page.
const LANGS = { pt, es, fr };
const TEASER = ["tag", "year", "title", "summary", "status"];
const LISTS = { stats: "stats", process: "process", d: "d", outcomes: "outcomes", caps: "screens", figs: "figures" };
for (const c of cases) {
  c.tr = {};
  for (const [k, mod] of Object.entries(LANGS)) {
    const o = mod.cases[c.slug];
    if (!o) throw new Error(`${k}: missing case ${c.slug}`);
    for (const [ok, ck] of Object.entries(LISTS)) {
      const n = (c[ck] || []).length, m = (o[ok] || []).length;
      if (n !== m) throw new Error(`${k}/${c.slug}: ${ok} has ${m} items, English has ${n}`);
    }
    c.tr[k] = o;
  }
}
import { logos } from "./src/logos.mjs";
import { seo } from "./seo.mjs";

const password = process.env.CASE_PASSWORD || "";
const b64 = (u8) => Buffer.from(u8).toString("base64");

async function encrypt(obj) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" },
    base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(obj)));
  return { salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) };
}

// Images: src/img/<name>.webp (+ .tiny.webp). Public cases ship them as files;
// locked cases carry them as data URIs inside the encrypted payload.
const imgDir = new URL("./src/img/", import.meta.url);
const dataUri = (f) => "data:image/webp;base64," + readFileSync(new URL(f, imgDir)).toString("base64");
mkdirSync(new URL("./dist/img/", import.meta.url), { recursive: true });
function pic(name, cap, inline) {
  if (!existsSync(new URL(`${name}.webp`, imgDir))) throw new Error(`Missing image src/img/${name}.webp`);
  const tiny = dataUri(`${name}.tiny.webp`);
  if (inline) return { src: dataUri(`${name}.webp`), tiny, cap };
  copyFileSync(new URL(`${name}.webp`, imgDir), new URL(`./dist/img/${name}.webp`, import.meta.url));
  return { src: `img/${name}.webp`, tiny, cap };
}
function withMedia(c) {
  const inline = !!c.locked;
  return {
    ...c,
    cover: (c.cover || []).map((n) => pic(n, "", inline)),
    screens: (c.screens || []).map(([n, cap]) => pic(n, cap, inline)),
    figures: (c.figures || []).map(([n, cap]) => pic(n, cap, inline)),
  };
}

const out = [];
for (const raw of cases) {
  if (raw.hidden) continue; // hidden: kept in the source, left out of the site
  const c = withMedia(raw);
  // Public teaser fields stay readable so the case can appear in the index.
  // A locked case shows only a 24px blurred cover as its teaser.
  const blur = raw.cover?.[0] ? dataUri(`${raw.cover[0]}.tiny.webp`) : "";
  const teaser = { slug: c.slug, client: c.client, tag: c.tag, kind: c.kind, year: c.year, title: c.title, summary: c.summary, art: c.art, status: c.status, shows: c.shows, blur,
    tr: Object.fromEntries(Object.entries(c.tr).map(([k, o]) => [k, Object.fromEntries(TEASER.map((f) => [f, o[f]]))])) };
  if (c.locked) {
    // The encrypted case lives in its own file, fetched only when someone unlocks it.
    mkdirSync(new URL("./dist/enc/", import.meta.url), { recursive: true });
    writeFileSync(new URL(`./dist/enc/${c.slug}.json`, import.meta.url), JSON.stringify(await encrypt(c)));
    out.push({ ...teaser, locked: true, box: `enc/${c.slug}.json` });
  } else out.push(c);
}

const tpl = readFileSync(new URL("./src/template.html", import.meta.url), "utf8");
const json = JSON.stringify(out).replace(/</g, "\\u003c");
mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
// Trust bar: official logos, pre-rendered to one-colour PNGs in src/logos/<file>.png.
mkdirSync(new URL("./dist/logos/", import.meta.url), { recursive: true });
const logoData = logos.filter((l) => existsSync(new URL(`./src/logos/${l.file}.png`, import.meta.url))).map((l) => {
  copyFileSync(new URL(`./src/logos/${l.file}.png`, import.meta.url), new URL(`./dist/logos/${l.file}.png`, import.meta.url));
  return { name: l.name, src: `logos/${l.file}.png`, h: l.h || 26, url: l.url || "" };
});
const logoJson = JSON.stringify(logoData).replace(/</g, "\\u003c");
const page = (tpl.replace("/*CASES*/[]", () => json).replace("/*LOGOS*/[]", () => logoJson).replace("/*UI*/{}", () => JSON.stringify({ en, pt: pt.ui, es: es.ui, fr: fr.ui }).replace(/</g, "\\u003c")));
for (const f of ["me.jpg", "me-about.jpg", "Marcelo_Porto_CV.pdf", "Marcelo_Porto_CV.docx", "cv.md", "favicon.svg", "logo.svg"]) {
  const photo = new URL(`./src/${f}`, import.meta.url);
  if (existsSync(photo)) copyFileSync(photo, new URL(`./dist/${f}`, import.meta.url));
}
// Live prototypes, served next to the page and embedded in their cases.
{
  const { readdirSync } = await import("node:fs");
  const dir = new URL("./src/proto/", import.meta.url);
  if (existsSync(dir)) {
    const { cpSync } = await import("node:fs");
    cpSync(dir, new URL("./dist/proto/", import.meta.url), { recursive: true });
  }
}
// Visual identity: "Cosmic Cliffs" in the Carina Nebula. Credit: NASA, ESA, CSA, STScI.
for (const f of ["nebula.jpg", "nebula-sm.jpg"]) {
  const src = new URL(`./src/${f}`, import.meta.url);
  if (existsSync(src)) copyFileSync(src, new URL(`./dist/${f}`, import.meta.url));
}
const nPages = seo({ html: page, cases: out, en, root: new URL("./", import.meta.url) });
console.log(`SEO: ${nPages} case pages, sitemap.xml, robots.txt`);
console.log(`Built dist/index.html: ${out.length} cases, ${out.filter((c) => c.locked).length} locked.`);
