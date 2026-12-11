// Renders public/og-image.png (1200×630), the picture shown when someone sends or shares the site's link.
// It is the home page's first screen (the Dec 2026 redesign): the first hero photo full bleed under the hero's navy shade,
// the logo, and the hero line in Instrument Serif with the second sentence in italic, set larger than on the page
// so it reads at preview size (EC, 11 Dec 2026: the small line under it "doesn't read very easily", so it is left out),
// and the photo's label. Uses the site's own photo, fonts, logo and copy.
// Run with `npm run og` (uses the installed Microsoft Edge through Playwright; PW_EXECUTABLE for another Chromium).
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { content } = await import('../src/content/site.ts');
const hero = content.home.hero;
const [first, second] = hero.h1.split(/(?<=\.)\s+/);
const slide = hero.slides[0];
const logo = readFileSync('src/assets/brand/me2-logo-light.svg', 'utf8');
const file = (p) => pathToFileURL(resolve(p)).href;
const font = (p) => file(`node_modules/${p}`);
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:ISerif;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:ISerif;font-style:italic;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}) format('woff2')}
@font-face{font-family:ISans;src:url(${font('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2')}) format('woff2');font-weight:400 700}
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#121d28;font-family:ISans,sans-serif}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${slide.position}}
.shade{position:absolute;inset:0;background:
  linear-gradient(180deg,rgb(18 29 40/.75) 0,rgb(18 29 40/.3) 130px,transparent 220px),
  linear-gradient(90deg,rgb(18 29 40/.92) 0%,rgb(18 29 40/.7) 48%,rgb(18 29 40/.15) 85%),
  linear-gradient(0deg,rgb(18 29 40/.85) 0%,transparent 50%)}
.logo{position:absolute;left:64px;top:52px}
.logo svg{height:52px;width:auto;display:block}
h1{position:absolute;left:64px;bottom:60px;margin:0;font-family:ISerif,serif;font-weight:400;font-size:104px;line-height:.98;letter-spacing:-.015em;color:#fffdf9}
h1 span,h1 em{display:block}
.label{position:absolute;right:56px;top:54px;display:inline-flex;align-items:center;gap:12px;height:48px;padding:0 20px;border-radius:999px;background:rgb(18 29 40/.6);color:#f4efe7;font-size:21px;font-weight:500}
.label::before{content:'';width:20px;height:2px;background:#e7785c}
</style></head><body>
<img class="bg" src="${file(`src/assets/photos/${slide.photo}.jpg`)}" alt="">
<div class="shade"></div>
<div class="logo">${logo}</div>
<h1><span>${esc(first)}</span><em>${esc(second)}</em></h1>
<div class="label">${esc(slide.label)}</div>
</body></html>`;

const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : { channel: process.env.PW_CHANNEL ?? 'msedge' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
// Load from a file so the local font and photo files are allowed to load.
mkdirSync('.verify', { recursive: true });
writeFileSync('.verify/og.html', html);
await page.goto(file('.verify/og.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
console.log('public/og-image.png 1200×630');
