// What every page with the live town shares: drawing it without flicker, and the header over it.
import { City } from '../lib/city/engine';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* ---------- the header, over whatever is under it ---------- */

const top = document.querySelector<HTMLElement>('.top')!, under = [...document.querySelectorAll<HTMLElement>('[data-top]')];
export function header() {
  const s = under.find((el) => { const b = el.getBoundingClientRect(); return b.top <= 36 && b.bottom > 36; });
  const name = s?.dataset.top ?? (root.classList.contains('night') ? 'on-sky-night' : '');
  for (const c of ['on-light', 'on-ink', 'on-night', 'on-sky-night', 'on-own', 'away']) top.classList.toggle(c, c === name);
  if (s && name === 'on-own') { // the section's own colours, which may change
    const c = getComputedStyle(s);
    top.style.setProperty('--own', c.backgroundColor); top.style.setProperty('--own-fg', c.color);
    for (const v of ['--top-btn', '--top-btn-fg']) top.style.setProperty(v, c.getPropertyValue(v));
  }
}
addEventListener('scroll', header, { passive: true });

/* ---------- a steady picture ---------- */

/**
 * Prepares the live town once the page has loaded and has nothing else to do. Until then, and for good where it can't run,
 * the page shows its still picture: on the home pages, the same view, so the change can't be seen.
 */
export async function open(stage: HTMLElement, canvas: HTMLCanvasElement): Promise<City | null> {
  if (document.readyState !== 'complete') await new Promise((go) => addEventListener('load', go, { once: true }));
  // Arriving in the middle of the page, the picture of its first screen would be out of place.
  if (location.hash || scrollY > innerHeight / 2) stage.classList.add('elsewhere');
  await new Promise<unknown>((go) => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 200)));
  try { return await City.open(canvas); } catch { root.classList.add('no-city'); return null; }
}

/** The first pictures, drawn before anyone sees them, say how the machine does. The very first ones are always slow. */
function prove(stage: HTMLElement, city: City) {
  if (calm) return void requestAnimationFrame(() => stage.classList.add('ready'));
  const times = (city.trial ??= []).slice(2);
  // Under eight pictures a second it is better off with the still one.
  if (times.length > 1 && times.slice(-2).every((t) => t > 125)) return void city.canvas.dispatchEvent(new Event('webglcontextlost'));
  if (times.length < 6) return;
  // The town appears already at the sharpness it will keep.
  if (times.sort((a, b) => a - b)[2] > 42) city.scale = Math.min(city.scale, 1.25);
  city.trial = null;
  requestAnimationFrame(() => stage.classList.add('ready'));
}

/** Call it after each frame: it shows the town once it runs evenly, gives up sharpness, once, if the machine struggles, and the town itself if it can't draw it. */
export function steady(stage: HTMLElement) {
  let slow = 0;
  return (city: City, dt: number, travelling: boolean) => {
    if (!stage.classList.contains('ready')) return prove(stage, city);
    // Never so far that the windows shimmer, and only while the camera travels, when the change can't be seen.
    // Phones saving battery draw 30 times a second: that is not slow.
    if (dt > 42 && dt < 100) slow++; else if (slow > 0) slow -= 0.5;
    if (slow > 30 && city.scale > 1.25 && travelling) { city.scale = 1.25; slow = 0; }
  };
}

/**
 * As the footer comes up, the town goes up with it, a little slower: over the footer there are roofs, not empty sky.
 * Slower, so that a frame that arrives late on a phone can't be told apart.
 */
export function lift(...layers: (HTMLElement | null)[]) {
  const foot = document.querySelector<HTMLElement>('.foot');
  let was = 0;
  return () => {
    const up = Math.round(Math.max(0, innerHeight - (foot?.getBoundingClientRect().top ?? innerHeight)) * 0.7);
    if (up !== was) for (const l of layers) if (l) l.style.translate = up ? `0 ${-up}px` : '';
    was = up;
  };
}

const night = root.classList.contains('night'), mist = root.style.getPropertyValue('--mist'); // as the page was sent
/** Draws while the page is in view. With reduced motion, only when the page moves or `taskato:draw` is sent. */
export function run(canvas: HTMLCanvasElement, frame: (now: number, first: boolean) => void, lost: () => void) {
  let running = 0, first = true, over = false;
  const loop = (now: number) => { frame(now, first); first = false; if (!over) running = requestAnimationFrame(loop); };
  const start = () => { cancelAnimationFrame(running); first = true; if (!document.hidden && !over) running = requestAnimationFrame(loop); };
  if (calm) {
    let due = 0;
    const once = () => { due ||= requestAnimationFrame((n) => { due = 0; frame(n, false); }); };
    addEventListener('scroll', once, { passive: true }); addEventListener('resize', once); document.addEventListener('taskato:draw', once); once();
  } else { start(); document.addEventListener('visibilitychange', start); }
  canvas.addEventListener('webglcontextlost', () => {
    if (over) return;
    over = true; cancelAnimationFrame(running); lost();
    root.classList.add('no-city'); root.classList.toggle('night', night); root.style.setProperty('--mist', mist);
    canvas.parentElement!.classList.remove('off'); header();
    canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
  });
}
