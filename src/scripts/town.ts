// The town behind the inner pages. Each [data-view] section is a place and an hour; what covers the town hides the move.
import { ASKED, blend, mistAt, type City, type Frame, type Shot } from '../lib/city/engine';
import { at, onRoof, type Place } from '../lib/city/town';
import { clamp, lerp, mix3, type V3 } from '../lib/city/math';
import { calm, header, lift, open, run, steady } from './stage';

export type View = { wide: Shot; tall?: Partial<Shot>; /** where the camera has got to by the end of the section */ to?: { wide: Partial<Shot>; tall?: Partial<Shot> }; /** On a phone: from where to where the town is free of words, in pixels; what the camera looks at goes in the middle. */ gap?: () => [number, number] };
/** What a page adds to each picture: `f` can still be changed, `far` is how much of the section has gone by. */
export type Each = (city: City, f: Frame, name: string, far: number, dt: number) => void;
const root = document.documentElement, rtl = root.dir === 'rtl';

export function town(views: Record<string, View>, each?: Each) {
  const stage = document.querySelector<HTMLElement>('[data-stage]')!, canvas = stage.querySelector('canvas')!;
  const sections = [...document.querySelectorAll<HTMLElement>('[data-view]')];
  const pins = [...document.querySelectorAll<HTMLElement>('[data-pin]')].map((el) => {
    const p = el.dataset.pin!;
    return { el, at: p.includes(',') ? p.split(',').map(Number) as V3 : at(p as Place), views: el.dataset.in?.split(' '), label: el.classList.contains('bubble') ? el.querySelector('span') : null };
  });
  let city: City | null = null;

  const narrow = () => innerHeight > innerWidth * 1.05 || innerWidth <= 820;
  const shotOf = (name: string, far: number): Frame => {
    const v = views[name], s: Shot = narrow() ? { ...v.wide, shift: [0, 0], ...v.tall } : v.wide;
    const f = { ...blend(s, v.to ? { ...s, ...(narrow() ? v.to.tall ?? v.to.wide : v.to.wide) } : s, v.to ? far : 0), lit: s.lit }, room = narrow() && ASKED !== 'centro' ? v.gap?.() : null;
    if (room) {
      const h = canvas.clientHeight; f.shift = [0, 1 - (room[0] + room[1]) / h];
      f.fov = 2 * Math.atan(Math.tan(f.fov / 2) * clamp((0.36 * h) / Math.max(1, room[1] - room[0]), 1, 1.3));
    }
    // The pins spread to the right of what the camera looks at: with the text on that side they need more room.
    if (rtl && !narrow()) f.shift[0] = Math.max(-0.5, f.shift[0] - 0.14);
    return f;
  };
  let now: Frame | null = null, was = '', last = 0, clock = 0, mist = '';
  const settle = steady(stage), rise = lift(stage, document.querySelector<HTMLElement>('.roofs'));

  function frame(time: number, first: boolean) {
    header();
    const mid = innerHeight / 2;
    const seen = sections.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => b.bottom > 0 && b.top < innerHeight)
      .sort((a, b) => Math.abs((a.b.top + a.b.bottom) / 2 - mid) - Math.abs((b.b.top + b.b.bottom) / 2 - mid))[0];
    stage.classList.toggle('off', !seen);
    if (!seen || !city) { was = ''; return; }
    rise();
    if (first) last = time;
    const dt = Math.min(100, time - last); last = time;
    if (!calm) clock += dt / 1000;

    const name = seen.el.dataset.view!, far = clamp(-seen.b.top / Math.max(1, seen.b.height - innerHeight)), want = shotOf(name, far);
    let gap = 0;
    if (!now || calm || !was) now = want;
    else {
      const k = 1 - Math.exp(-dt / 420), a = now;
      gap = Math.hypot(...want.eye.map((v, i) => v - a.eye[i])) + Math.abs(want.hour - a.hour);
      now = {
        eye: mix3(a.eye, want.eye, k), look: mix3(a.look, want.look, k), fov: lerp(a.fov, want.fov, k), hour: lerp(a.hour, want.hour, k),
        route: lerp(a.route, want.route, k), glow: lerp(a.glow, want.glow, k), glowPos: mix3(a.glowPos, want.glowPos, k),
        shift: [lerp(a.shift[0], want.shift[0], k), lerp(a.shift[1], want.shift[1], k)],
        lit: want.lit === undefined ? undefined : lerp(a.lit ?? want.lit, want.lit, k),
      };
    }
    was = name;
    const f: Frame = { ...now, eye: [...now.eye] };
    if (!calm) { f.eye[0] += Math.sin(clock * 0.13) * 0.7; f.eye[1] += Math.sin(clock * 0.17) * 0.35; } // the camera breathes a little
    each?.(city, f, name, far, dt);
    city.draw(f, clock);

    const m = mistAt(Math.round(f.hour * 16) / 16); // in small steps: each new colour paints the page again
    if (m.color !== mist) root.style.setProperty('--mist', mist = m.color);
    if (root.classList.contains('night') !== m.dark) { root.classList.toggle('night', m.dark); header(); }
    // A bubble on a tall roof must not cover the words: on a phone they stand above the town, elsewhere beside it.
    const words = seen.el.querySelector('.lead')?.getBoundingClientRect(), above = narrow();
    for (const p of pins) {
      const on = !p.el.hidden && (!p.views || p.views.includes(name));
      let xy = on ? city.toScreen(p.at) : null;
      const w = p.label?.offsetWidth ?? 0, room = p.el.classList.contains('in') ? 4 : 16; // once hidden it needs more room to come back
      if (xy && p.label && words && xy.y - p.label.offsetHeight - 16 < words.bottom) {
        const left = rtl ? xy.x + 26 - w : xy.x - 26;
        if (above || (xy.y > words.top && left < words.right + room && left + w > words.left - room)) xy = null;
      }
      p.el.classList.toggle('in', !!xy);
      if (xy && p.label) { // a speech bubble slides over its tail to stay on the screen
        const dx = Math.max(12 - xy.x, Math.min(rtl ? 26 - w : -26, innerWidth - 12 - w - xy.x));
        p.el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      } else p.el.classList.toggle('flip', !!xy && (rtl ? xy.x > 230 : xy.x > innerWidth - 230));
      if (xy) p.el.style.transform = `translate(${xy.x.toFixed(1)}px,${xy.y.toFixed(1)}px)`;
    }
    settle(city, dt, gap > 0.5);
  }
  header();
  void open(stage, canvas).then((c) => {
    if (!(city = c)) return;
    for (const p of pins) if (p.el.dataset.pin!.includes(',')) p.at = onRoof(p.at);
    run(canvas, frame, () => { city = null; });
  });
  return {
    views,
    /** Ask for a new picture; only needed when nothing moves by itself. */
    draw: () => document.dispatchEvent(new Event('taskato:draw')),
  };
}

/** Every page ends the next morning. */
export const DAWN: View = { wide: { eye: [30, 21, 58], look: [2, 17, -20], fov: 0.66, hour: 31.7, shift: [0.1, 0] }, tall: { fov: 0.74, shift: [0, 0.06] } };
