// Renders the link-preview ("Open Graph") images: one per page and language,
// 1200x630, saved to public/og/<page>-<lang>.jpg and committed.
// Not part of the normal build (it needs a browser): run it when titles or
// photos change, with Playwright available (a local install, or a global one:
//   NODE_PATH="$(npm root -g)" node scripts/build-og.mjs ).
import { createRequire } from "node:module";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const file = (p) => pathToFileURL(path.join(ROOT, p)).href;

/** Titles as on the site (src/content/dictionaries); update both together. */
const PAGES = {
  home: { photo: "window-lamps", lines: { en: ["Beyond", "the menu."], hy: ["Ավելին, քան", "ճաշացանկը։"], ru: ["Больше,", "чем меню."] } },
  menu: { photo: "pasta-pass", lines: { en: ["Menu"], hy: ["Ճաշացանկ"], ru: ["Меню"] } },
  about: { photo: "neon-sign", lines: { en: ["About"], hy: ["Մեր մասին"], ru: ["О нас"] } },
  locations: { photo: "terrace", lines: { en: ["Locations"], hy: ["Հասցեներ"], ru: ["Адреса"] } },
  contact: { photo: "coffee-table", lines: { en: ["Contact"], hy: ["Կապ"], ru: ["Контакты"] } },
};
const SUB = {
  en: "Cafe & Kitchen in Yerevan · Cascade · Rio Mall · Dalma Garden Mall",
  hy: "Սրճարան և խոհանոց Երևանում · Կասկադ · Ռիո Մոլ · Դալմա Գարդեն Մոլ",
  ru: "Кафе и кухня в Ереване · Каскад · Rio Mall · Dalma Garden Mall",
};

const fonts = `
@font-face { font-family: Manrope; font-weight: 200 800; src: url(${file("node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2")}) format("woff2-variations"); }
@font-face { font-family: Manrope; font-weight: 200 800; unicode-range: U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; src: url(${file("node_modules/@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2")}) format("woff2-variations"); }
@font-face { font-family: NotoArm; font-weight: 100 900; src: url(${file("node_modules/@fontsource-variable/noto-sans-armenian/files/noto-sans-armenian-armenian-wght-normal.woff2")}) format("woff2-variations"); }`;

const logo = await readFile(path.join(ROOT, "public/brand/logo.svg"), "utf8");

function html(page, lang) {
  const { photo, lines } = PAGES[page];
  const big = page === "home";
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Manrope,NotoArm,sans-serif;color:#eeede8;background:#16443a}
.photo{position:absolute;inset:0;background:url(${file(`src/assets/photos/${photo}.jpg`)}) center/cover}
.shade{position:absolute;inset:0;background:linear-gradient(100deg,rgba(16,26,23,.78) 0%,rgba(16,26,23,.45) 48%,rgba(16,26,23,.05) 80%)}
.logo{position:absolute;left:64px;top:52px;width:170px}
.logo svg{width:100%;height:auto;display:block}
h1{position:absolute;left:64px;bottom:118px;font-weight:500;letter-spacing:-.045em;line-height:.9;font-size:${big ? (lang === "hy" ? 104 : 128) : lang === "hy" ? 120 : 144}px}
h1 span{display:block}
p{position:absolute;left:64px;bottom:56px;font-size:24px;letter-spacing:-.01em;opacity:.9}
</style></head><body>
<div class="photo"></div><div class="shade"></div>
<div class="logo">${logo}</div>
<h1>${lines[lang].map((l) => `<span>${l}</span>`).join("")}</h1>
<p>${SUB[lang]}</p>
</body></html>`;
}

await mkdir(path.join(ROOT, "public/og"), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// Rendered from a temporary file so the page may load local photos and fonts.
const tmp = path.join(os.tmpdir(), `brunch-og-${process.pid}.html`);
for (const p of Object.keys(PAGES)) {
  for (const lang of ["en", "hy", "ru"]) {
    await writeFile(tmp, html(p, lang));
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(ROOT, `public/og/${p}-${lang}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 86 });
    console.log("wrote", path.relative(ROOT, out));
  }
}
await browser.close();
await rm(tmp, { force: true });
