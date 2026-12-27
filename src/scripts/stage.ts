// What every page with the live town shares: drawing it without flicker, and the header over it.
import type { City } from '../lib/city/engine';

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

/** Call it after each frame: it shows the town once it runs evenly and gives up sharpness, once, if the machine struggles. */
export function steady(stage: HTMLElement) {
  const warm: number[] = []; // the first frames, drawn before anyone sees them
  let slow = 0;
  return (city: City, dt: number, travelling: boolean) => {
    // Never so far that the windows shimmer, and only while the camera travels, when the change can't be seen.
    // Phones saving battery draw 30 times a second: that is not slow.
    if (dt > 42 && dt < 100) slow++; else if (slow > 0) slow -= 0.5;
    if (slow > 30 && city.scale > 1.25 && travelling) { city.scale = 1.25; slow = 0; }

    // The town appears once it is running evenly, already at the sharpness it will keep.
    if (!stage.classList.contains('ready')) {
      warm.push(dt);
      if (calm || warm.length > 9) {
        if (!calm && warm.slice(3).sort((a, b) => a - b)[3] > 42) city.scale = Math.min(city.scale, 1.25);
        requestAnimationFrame(() => stage.classList.add('ready'));
      }
    }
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

/** Draws while the page is in view. With reduced motion, only when the page moves or `taskato:draw` is sent. */
export function run(canvas: HTMLCanvasElement, frame: (now: number, first: boolean) => void, lost: () => void) {
  let running = 0, first = true;
  const loop = (now: number) => { frame(now, first); first = false; running = requestAnimationFrame(loop); };
  const start = () => { cancelAnimationFrame(running); first = true; if (!document.hidden) running = requestAnimationFrame(loop); };
  if (calm) {
    let due = 0;
    const once = () => { due ||= requestAnimationFrame((n) => { due = 0; frame(n, false); }); };
    addEventListener('scroll', once, { passive: true }); addEventListener('resize', once); document.addEventListener('taskato:draw', once); once();
  } else { start(); document.addEventListener('visibilitychange', start); }
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(running); lost(); root.classList.add('no-city'); });
}
