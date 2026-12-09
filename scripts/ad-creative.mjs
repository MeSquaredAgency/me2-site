// Renders the paid social ad images (Meta: Facebook and Instagram) into ads/ in the live site's style: a business owner
// in their own premises, full bleed, labelled with the kind of business; the hero line in Instrument Serif with the
// second sentence in italic; the light logo; navy shade for the type. Uses the site's own photos, fonts, logo and copy.
// Run with `npm run ads` (writes .verify/ads/; `npm run ads -- <folder>` for elsewhere). `--og` draws public/og-image.png
// (1200×630, the picture shown when the site is shared) in the same style instead.
// Run with `npm run ads` (uses the installed Microsoft Edge through Playwright; PW_EXECUTABLE for another Chromium).
// Photos are illustrative stock (docs/media.md): labelled with a kind of business, never a name, a client or a result.
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { siteConfig } = await import('../src/config/site.config.ts');
const { content } = await import('../src/content/site.ts');
const hero = content.home.hero;
const domain = siteConfig.SITE_DOMAIN;
const name = siteConfig.SITE_NAME;
const fill = (t) => t.replaceAll('{SITE_NAME}', name);
const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const [first, second] = hero.h1.split(/(?<=\.)\s+/);
const logo = readFileSync('src/assets/brand/me2-logo-light.svg', 'utf8');
const file = (p) => pathToFileURL(resolve(p)).href;
const font = (p) => file(`node_modules/${p}`);
const lastMessage = content.hero.chat.messages.at(-1).text;

const sizes = {
  square: { w: 1080, h: 1080 },
  feed: { w: 1080, h: 1350 },
  story: { w: 1080, h: 1920 },
  link: { w: 1200, h: 628 },
};
const ogSize = { w: 1200, h: 630 };
// Each owner: the photo, how to frame it at each shape (object-position), and its label from the hero slides.
const owners = [
  { photo: 'cafe-owner', pos: { square: '72% 30%', feed: '74% 30%', story: '72% 30%', link: '70% 30%' } },
  { photo: 'salon-owner', pos: { square: '78% 30%', feed: '80% 30%', story: '76% 30%', link: '75% 30%' } },
  { photo: 'shop-owner', pos: { square: '64% 25%', feed: '64% 25%', story: '62% 25%', link: '66% 25%' } },
].map((o) => ({ ...o, label: hero.slides.find((s) => s.photo === o.photo).label }));

const css = (w, h) => {
  const s = w / 1080; // scale against the square
  const wide = w / h > 1.5;
  const tall = h / w > 1.5;
  return `
@font-face{font-family:ISerif;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:ISerif;font-style:italic;src:url(${font('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')}) format('woff2')}
@font-face{font-family:ISans;src:url(${font('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2')}) format('woff2');font-weight:400 700;font-stretch:75% 100%}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
body{background:#121d28;color:#fffdf9;font-family:ISans,sans-serif;position:relative}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:
  linear-gradient(180deg,rgb(18 29 40/.72) 0,rgb(18 29 40/.3) ${170 * s}px,transparent ${300 * s}px),
  ${wide ? 'linear-gradient(90deg,rgb(18 29 40/.92) 0%,rgb(18 29 40/.7) 42%,rgb(18 29 40/.1) 78%),' : ''}
  linear-gradient(0deg,rgb(18 29 40/.95) 0%,rgb(18 29 40/.78) ${tall ? 30 : wide ? 20 : 34}%,transparent ${tall ? 58 : wide ? 50 : 66}%)}
.logo{position:absolute;left:${64 * s}px;top:${(tall ? 250 : 58) * s}px}
.logo svg{height:${(wide ? 52 : 60) * s}px;width:auto;display:block}
.label{position:absolute;right:${56 * s}px;top:${(tall ? 254 : 58) * s}px;display:inline-flex;align-items:center;gap:${12 * s}px;height:${52 * s}px;padding:0 ${22 * s}px;
  border-radius:999px;background:rgb(18 29 40/.55);backdrop-filter:blur(8px);font-size:${22 * s}px;font-weight:500;color:#f4efe7}
.label::before{content:'';width:${22 * s}px;height:${2 * s}px;background:#e7785c}
.copy{position:absolute;left:${64 * s}px;right:${64 * s}px;bottom:${(tall ? 340 : 64) * s}px}
h1{font-family:ISerif,serif;font-weight:400;margin:0;font-size:${(wide ? 82 : tall ? 116 : 112) * s}px;line-height:.98;letter-spacing:-.015em;max-width:${wide ? 9 : 8.5}em}
h1 span{display:block}
p.sub{margin:${26 * s}px 0 0;max-width:${wide ? 30 : 36}ch;font-size:${(wide ? 24 : 28) * s}px;line-height:1.45;color:#f4efe7}
.foot{display:flex;align-items:center;justify-content:space-between;gap:${20 * s}px;margin-top:${(wide ? 30 : 40) * s}px;padding-top:${(wide ? 22 : 28) * s}px;border-top:1px solid rgb(244 239 231/.2)}
.url{font-size:${24 * s}px;font-weight:500;color:#f4efe7}
.cta{display:inline-flex;align-items:center;gap:${12 * s}px;height:${(wide ? 56 : 64) * s}px;padding:0 ${28 * s}px;border-radius:${4 * s}px;background:#f4efe7;color:#121d28;font-size:${24 * s}px;font-weight:600}
.cta svg{width:${18 * s}px;height:${18 * s}px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.msg{position:absolute;left:${64 * s}px;top:${(tall ? 520 : h > w ? 360 : 190) * s}px;width:${470 * s}px;background:#fdfaf5;color:#1b232c;border-radius:${26 * s}px;padding:${20 * s}px ${22 * s}px;
  box-shadow:0 ${30 * s}px ${80 * s}px -${20 * s}px rgb(0 0 0/.45)}
.msg .who{display:flex;align-items:center;gap:${12 * s}px;font-size:${19 * s}px;font-weight:600}
.msg .av{width:${36 * s}px;height:${36 * s}px;border-radius:50%;background:#1b3853;display:grid;place-items:center}
.msg .av i{width:${11 * s}px;height:${11 * s}px;border-radius:2px;background:#e7785c}
.msg p{margin:${14 * s}px 0 0;padding:${12 * s}px ${16 * s}px;border-radius:${18 * s}px ${18 * s}px ${18 * s}px ${6 * s}px;background:#eee6da;font-size:${21 * s}px;line-height:1.4}
.msg small{display:block;margin-top:${10 * s}px;font-size:${15 * s}px;color:#5b5650}
`;
};

const page = (o, size, { message = false } = {}) => {
  const { w, h } = sizes[size] ?? ogSize;
  const arrow = '<svg viewBox="0 0 16 16"><path d="M3 8h9M8.5 4l4 4-4 4"/></svg>';
  const msg = message
    ? `<div class="msg"><div class="who"><span class="av"><i></i></span>${esc(fill(content.hero.chat.who))}</div><p>${esc(lastMessage)}</p><small>${esc(content.hero.chat.note)}</small></div>`
    : '';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css(w, h)}</style></head><body>
<img class="bg" src="${file(`src/assets/photos/${o.photo}.jpg`)}" style="object-position:${o.pos[size] ?? o.pos.link}" alt="">
<div class="shade"></div>
<div class="logo">${logo}</div>
<div class="label">${esc(o.label)}</div>
${msg}
<div class="copy">
  <h1><span>${esc(first)}</span><em>${esc(second)}</em></h1>
  ${w / h > 1.5 ? '' : `<p class="sub">${esc(fill(hero.sub))}</p>`}
  <div class="foot"><span class="url">${esc(domain)}</span><span class="cta">Talk to us ${arrow}</span></div>
</div>
</body></html>`;
};

const og = process.argv.includes('--og');
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? '.verify/ads';
mkdirSync(out, { recursive: true });
mkdirSync('.verify', { recursive: true });
const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : { channel: process.env.PW_CHANNEL ?? 'msedge' });
const jobs = [];
if (og) {
  // The salon owner: the café photo shows a card terminal maker's name.
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  writeFileSync('.verify/ad.html', page(owners[1], 'og'));
  await tab.goto(file('.verify/ad.html'), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: 'public/og-image.png' });
  await browser.close();
  console.log('public/og-image.png 1200×630');
  process.exit(0);
}
for (const o of owners) for (const size of Object.keys(sizes)) jobs.push({ o, size, message: false });
jobs.push({ o: owners[0], size: 'square', message: true });
for (const o of owners.slice(0, 2)) jobs.push({ o, size: 'feed', message: true });
for (const { o, size, message } of jobs) {
  const { w, h } = sizes[size];
  const tab = await browser.newPage({ viewport: { width: w, height: h } });
  const html = page(o, size, { message });
  writeFileSync('.verify/ad.html', html);
  await tab.goto(file('.verify/ad.html'), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  const name = `${out}/${o.photo}-${message ? 'message-' : ''}${size}-${w}x${h}.jpg`;
  await tab.screenshot({ path: name, type: 'jpeg', quality: 92 });
  await tab.close();
  console.log(name);
}
await browser.close();
