// Renders the paid social ad images (Meta: Facebook and Instagram) and the link preview in the owner mosaic chosen by
// EC on 10 Dec 2026 (a full-bleed owner under a navy shade was "I hate theee"): four business owners, each plainly in
// their own premises and labelled with the kind of business, in a grid on warm paper, with the hero line beneath in
// Instrument Serif (second sentence italic, a shade back) and the navy logo. No type over the photos.
// Uses the site's own photos, fonts, logo and copy. Photos are illustrative stock (docs/media.md): labelled with a kind
// of business, never a name, a client, a result or a price.
// `npm run ads` writes .verify/ads/ (`npm run ads -- <folder>` for elsewhere); `--og` draws public/og-image.png instead.
// Uses the installed Microsoft Edge through Playwright; PW_EXECUTABLE for another Chromium.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { siteConfig } = await import('../src/config/site.config.ts');
const { content } = await import('../src/content/site.ts');
const hero = content.home.hero;
const fill = (t) => t.replaceAll('{SITE_NAME}', siteConfig.SITE_NAME);
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const [first, second] = hero.h1.split(/(?<=\.)\s+/);
const logo = readFileSync('src/assets/brand/me2-logo.svg', 'utf8');
const file = (p) => pathToFileURL(resolve(p)).href;
const font = (p) => file(`node_modules/${p}`);

const sizes = {
  feed: { w: 1080, h: 1350 },
  square: { w: 1080, h: 1080 },
  story: { w: 1080, h: 1920 },
  link: { w: 1200, h: 628 },
};
// Two sets of four owners, so the ads can rotate. Photo, label, framing. Avoid photos showing a real business's name.
const sets = {
  a: [['cafe-owner', 'Café owner', '62% 30%'], ['salon-owner', 'Salon owner', '62% 25%'], ['plant-shop-owner', 'Plant shop owner', '50% 30%'], ['shop-owner', 'Shop owner', '60% 25%']],
  b: [['restaurant-owner', 'Restaurant owner', '65% 30%'], ['gym-owner', 'Gym owner', '75% 25%'], ['gift-shop-owner', 'Gift shop owner', '50% 25%'], ['salon-owner', 'Salon owner', '62% 25%']],
};

const align = process.env.AD_ALIGN ?? 'grid';
const page = (tiles, w, h) => {
  const s = w / 1080;
  const wide = w / h > 1.5;
  const tall = h / w > 1.5;
  // Grid box: beside the type when wide, above it otherwise. Stories keep Meta's own top and bottom bars clear.
  const grid = wide
    ? `right:${36 * s}px;top:${36 * s}px;bottom:${36 * s}px;width:${560 * s}px`
    : `left:${48 * s}px;right:${48 * s}px;top:${(tall ? 250 : 48) * s}px;height:${(tall ? 860 : h > w ? 790 : 600) * s}px`;
  const copy = wide
    ? `left:${36 * s}px;width:${440 * s}px;top:${60 * s}px;bottom:${54 * s}px;display:flex;flex-direction:column;justify-content:space-between`
    : `left:${48 * s}px;right:${48 * s}px;bottom:${(tall ? 340 : 48) * s}px${align === 'center' ? ';text-align:center' : ''}`;
  const showSub = !wide && w !== h;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:ISerif;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:ISerif;font-style:italic;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}) format('woff2')}
@font-face{font-family:ISans;src:url(${font('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2')}) format('woff2');font-weight:400 700}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:#f7f2ea;color:#1b232c;font-family:ISans,sans-serif}
.grid{position:absolute;${grid};display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:${12 * s}px}
.t{position:relative;overflow:hidden;border-radius:${6 * s}px}
.t img{width:100%;height:100%;object-fit:cover;display:block}
.t span{position:absolute;left:${(wide ? 12 : 16) * s}px;bottom:${(wide ? 12 : 16) * s}px;display:inline-flex;align-items:center;gap:${10 * s}px;padding:${(wide ? 7 : 9) * s}px ${(wide ? 13 : 16) * s}px;border-radius:999px;background:#fdfaf5;font-size:${(wide ? 16 : 20) * s}px;font-weight:500;white-space:nowrap}
.t span::before{content:'';width:${16 * s}px;height:${2 * s}px;background:#e7785c}
.copy{position:absolute;${copy}}
.copy svg{height:${(wide ? 44 : 40) * s}px;width:auto;display:block}
h1{font-family:ISerif,serif;font-weight:400;margin:0;font-size:${(wide ? 52 : tall ? 104 : h > w ? 96 : 84) * s}px;line-height:1;letter-spacing:-.01em}
h1 span,h1 em{display:block}
h1 em{color:#5b5650}
.sub{margin:${18 * s}px ${align === 'center' && !wide ? 'auto' : '0'} 0;font-size:${25 * s}px;line-height:1.45;max-width:36ch}
.foot{display:flex;align-items:center;justify-content:space-between;margin-top:${28 * s}px;padding-top:${22 * s}px;border-top:1px solid rgb(27 35 44/.14);font-size:${22 * s}px;color:#5b5650}
</style></head><body>
<div class="grid">${tiles.map(([p, l, pos]) => `<div class="t"><img src="${file(`src/assets/photos/${p}.jpg`)}" style="object-position:${pos}" alt=""><span>${esc(l)}</span></div>`).join('')}</div>
<div class="copy">${wide ? `<div>${logo}</div>` : ''}<div>
  <h1><span>${esc(first)}</span><em>${esc(second)}</em></h1>
  ${showSub ? `<p class="sub">${esc(fill(hero.sub))}</p>` : ''}
  <div class="foot"${align === 'center' && !wide ? ' style="justify-content:center;flex-direction:column;gap:' + 14 * s + 'px"' : ''}>${wide ? '' : logo}<span>${esc(siteConfig.SITE_DOMAIN)}</span></div>
</div></div>
</body></html>`;
};

const og = process.argv.includes('--og');
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? '.verify/ads';
mkdirSync('.verify', { recursive: true });
const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : { channel: process.env.PW_CHANNEL ?? 'msedge' });
const shot = async (tiles, w, h, path, type) => {
  const tab = await browser.newPage({ viewport: { width: w, height: h } });
  writeFileSync('.verify/ad.html', page(tiles, w, h));
  await tab.goto(file('.verify/ad.html'), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path, type, ...(type === 'jpeg' ? { quality: 92 } : {}) });
  await tab.close();
  console.log(path);
};
if (og) {
  await shot(sets.a, 1200, 630, 'public/og-image.png', 'png');
} else {
  mkdirSync(out, { recursive: true });
  for (const [set, tiles] of Object.entries(sets))
    for (const [size, { w, h }] of Object.entries(sizes)) await shot(tiles, w, h, `${out}/owners-${set}-${size}-${w}x${h}.jpg`, 'jpeg');
}
await browser.close();
