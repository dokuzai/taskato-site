// Takes the pictures the home pages open with (public/img/inicio): exactly what the live town draws first.
// npm run build, serve .vercel/output/static, and then:
//   node tools/stills.mjs http://localhost:4330 [name…]      (needs Playwright and ffmpeg; a graphics chip only makes it faster)
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { rmSync } from 'node:fs';
import { pageOf, PRO_LANGS, PRO_ROUTES, stillOf, TRADES } from '../src/pro/routes.ts';
const { chromium } = createRequire(import.meta.url)('playwright');

const [address, ...only] = process.argv.slice(2), origin = address.replace(/\/$/, "");
const PATHS = { es: '/', en: '/en/', it: '/it/', tr: '/tr/', ar: '/ar/', ru: '/ru/', el: '/el/', sq: '/sq/' };
for (const t of TRADES) for (const l of PRO_LANGS) PATHS[stillOf(t, l)] = PRO_ROUTES[pageOf(t)][l]; // one for each trade of Taskato Pro
// Wider than any window that uses them (see Still.astro).
const SHAPES = { movil: [500, 800], tableta: [856, 900], ancha: [1512, 560] };
const PRO = { ...SHAPES, movil: [660, 800], tableta: [816, 680] }; // here the picture also gets smaller, to fit between the words and the dial
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
for (const [name, path] of Object.entries(PATHS)) for (const [shape, [width, height]] of Object.entries(name.startsWith('pro-') ? PRO : SHAPES)) {
  if (only.length && !only.includes(name) && !only.includes(`${name}-${shape}`)) continue;
  // Reduced motion: the clock of the town stands at zero, as in its first picture.
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.goto(`${origin}${path}?3d=centro`);
  await page.addStyleTag({ content: 'body *{visibility:hidden!important}.stage canvas{visibility:visible!important;transform:none!important;transition:none!important}.stage::after{display:none!important}html{scrollbar-width:none}' });
  await page.waitForSelector('.stage.ready', { state: 'attached', timeout: 60000 });
  await page.waitForTimeout(400);
  const png = `/tmp/${name}-${shape}.png`, out = new URL(`../public/img/inicio/${name}-${shape}.webp`, import.meta.url).pathname;
  await page.screenshot({ path: png });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-c:v', 'libwebp', '-quality', shape === 'movil' ? '62' : '70', '-compression_level', '6', out]);
  rmSync(png); await page.close(); console.log(name, shape);
}
await browser.close();
