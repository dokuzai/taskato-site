// A Saturday in a building open at the front. The first screen puts the hour in the visitor's hand; then each chapter
// stops at one of its moments; at the end the building takes the visitor's name, colour and trade.
import { life, Life, sign } from './scene';
import { hex } from '../lib/city/cities';
import type { City } from '../lib/city/engine';
import { clamp, type V3 } from '../lib/city/math';
import { fill, say } from '../scripts/say';
import { calm } from '../scripts/stage';
import { town, type View } from '../scripts/town';
import { roomOf, ROOMS, STORY, type State } from './day';
import { NOTEBOOK, type Trade } from './hotel';
import { along, clock, LAST_OUT, plan } from './plan';

type Words = { plan: Record<'early' | 'exact' | 'late' | 'both' | 'add' | 'alone' | 'one' | 'two', string>; tips: Record<State, string>; crew: string[] };
const words = say<Words>(), $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!, $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const root = document.documentElement;

/* ---------- where the camera stands, and at what time ---------- */

const VIEWS: Record<string, View> = {
  hero: { wide: { eye: [2, 10.5, 40], look: [12.6, 6, 1], fov: 0.49, hour: 10.3, shift: [0.38, 0.1] }, tall: { eye: [8, 11, 42], look: [11.7, 7.8, 1], fov: 0.74 } },
  h0: { wide: { eye: [5, 4.6, 16], look: [8.6, 2.6, 1.5], fov: 0.46, hour: 8.6, shift: [0.32, 0] }, tall: { eye: [6, 4.8, 19], look: [7.8, 1.9, 1.5], fov: 0.56 }, to: { wide: { eye: [6, 6, 22], look: [10, 4.4, 1.5] }, tall: { eye: [7, 6, 24], look: [9, 2.6, 1.5] } } },
  h1: { wide: { eye: [16.4, 8.4, 14.5], look: [19.2, 6.3, 1.6], fov: 0.46, hour: 11.4, shift: [0.36, 0] }, tall: { eye: [17.4, 8, 19], look: [19.6, 6.4, 1.6], fov: 0.6 } },
  h2: { wide: { eye: [17.6, 10, 11.4], look: [16.7, 8.6, 1.4], fov: 0.46, hour: 12.6, shift: [0.32, 0] }, tall: { eye: [17.6, 9.8, 14], look: [16.6, 8.6, 1.6], fov: 0.56 }, to: { wide: { eye: [12, 8.6, 25], look: [15.6, 5.6, 1.6] }, tall: { eye: [15, 8, 28], look: [16.2, 5.3, 1.6], fov: 0.7 } } },
  h3: { wide: { eye: [18.4, 3.9, 13], look: [16, 2, 2], fov: 0.46, hour: 15.2, shift: [0.32, 0] }, tall: { eye: [17.6, 4, 14.5], look: [16.2, 1.7, 2], fov: 0.54 } },
  h4: { wide: { eye: [4.4, 4, 10], look: [5.4, 1.6, 2.8], fov: 0.46, hour: 18.5, shift: [0.32, 0] }, tall: { eye: [6, 4, 11], look: [6.4, 1.5, 2.8], fov: 0.5 }, to: { wide: { eye: [5, 7, 25], look: [10, 4.6, 1.5] }, tall: { eye: [8, 7, 30], look: [9.6, 4.4, 1.5], fov: 0.66 } } },
  h5: { wide: { eye: [6, 8, 34], look: [13, 6.4, 1], fov: 0.5, hour: 21.9, shift: [0.34, 0] }, tall: { eye: [9, 9, 40], look: [13, 7, 1], fov: 0.68 }, to: { wide: { eye: [9, 14.4, 37], look: [11.6, 8.6, 0], shift: [0.44, 0] }, tall: { eye: [11, 15, 39], look: [10.7, 9.4, 0] } } },
  yours: { wide: { eye: [6, 13.4, 27], look: [10.7, 8, 1], fov: 0.6, hour: 17.6, shift: [0.44, 0.04] }, tall: { eye: [8, 12.6, 36], look: [10.3, 7.4, 1], fov: 0.68 } },
  dawn: { wide: { eye: [26, 9, 46], look: [12, 9, -10], fov: 0.6, hour: 31.7, shift: [0.16, -0.3] }, tall: { eye: [17, 9, 40], look: [10.9, 6.6, 0], fov: 0.74 } },
};
/** On a phone the building stands between the words and the card, wherever they end. */
/** At the end the name on the roof is what matters: it stands clear of the haze. */
const air = (k: string) => (k === 'yours' || k === 'dawn' ? 64 : 14);
const gaps: Record<string, [number, number]> = {};
const forget = () => { for (const k in gaps) delete gaps[k]; };
addEventListener('resize', forget); void document.fonts.ready.then(forget);
for (const k in VIEWS) VIEWS[k].gap = () => gaps[k] ??= (() => {
  const s = $(`[data-view=${k}]`), top = (s.querySelector('.scene') ?? s).getBoundingClientRect().top, below = s.querySelector('[data-below]');
  return [s.querySelector('[data-words]')!.getBoundingClientRect().bottom - top + air(k), (below ? below.getBoundingClientRect().top - top : innerHeight) - 8] as [number, number];
})();
/** The hours that go by while a chapter is on the screen. */
const SPAN: Record<string, [number, number]> = { h0: [8.1, 9.3], h1: [11.33, 11.6], h2: [12.53, 12.71], h3: [14.92, 15.24], h4: [18.3, 18.7], h5: [20.9, 22], yours: [17.6, 17.6], dawn: [22, 22] };

/* ---------- the day in the visitor's hand ---------- */

const hour = $<HTMLInputElement>('[data-hour]'), play = $<HTMLButtonElement>('[data-play]'), face = $('[data-clock]'), counts = Object.fromEntries($$('[data-count]').map((el) => [el.dataset.count!, el]));
const FROM = 10.33, UNTIL = 16.4, PACE = 0.16; // hours of the building per second
let held = FROM, playing = !calm;
function running(on: boolean) { playing = on; play.setAttribute('aria-label', on ? play.dataset.sayPause! : play.dataset.sayPlay!); play.classList.toggle('on', on); }
running(playing);
const write = (el: HTMLElement, s: string) => { if (el.textContent !== s) el.textContent = s; };
function tell() {
  const t = clock(Math.floor(held * 12) / 12);
  write(face, t); hour.setAttribute('aria-valuetext', t); hour.style.setProperty('--at', `${((held - 8) / 14.5) * 100}%`);
  const n: Record<string, number> = { g: 0, o: 0, c: 0, r: 0 };
  ROOMS.forEach((_, i) => n[life.state(i)]++);
  for (const k in counts) write(counts[k], String(n[k]));
}
hour.addEventListener('input', () => { held = +hour.value; running(false); draw(); });
play.addEventListener('click', () => { if (!playing && held > 22.3) held = 8; running(!playing); });

/* ---------- 204 leaves late ---------- */

const out = $<HTMLInputElement>('[data-out]'), two = $<HTMLButtonElement>('[data-two]'), verdict = $('[data-verdict]');
let both = false, shown: number | null = null; // the hour the visitor's change asks to see
function replan(look?: number) {
  if (+out.value > LAST_OUT) out.value = String(LAST_OUT);
  const p = plan(+out.value, both), t = clock(p.prep[1]), late = p.slack < 0;
  out.setAttribute('aria-valuetext', clock(p.out));
  write($('[data-t=out]'), clock(p.out));
  for (const k of ['clean', 'prep'] as const) {
    write($(`[data-t=${k}]`), clock(p[k][0]));
    const b = $(`[data-bar=${k}]`); b.style.setProperty('--a', `${along(p[k][0])}%`); b.style.setProperty('--b', `${along(p[k][1])}%`);
  }
  write($('[data-who]'), both ? '' : words.plan.one);
  write(verdict, fill(words.plan[!late ? (p.slack ? 'early' : 'exact') : both ? 'both' : 'late'], { t, n: Math.abs(p.slack) }));
  verdict.classList.toggle('late', late);
  write(two, both ? words.plan.alone : words.plan.add); two.setAttribute('aria-pressed', String(both));
  life.plan({ out: p.out, two: both });
  shown = look ?? null; draw();
}
out.addEventListener('input', () => replan(+out.value + 0.06));
two.addEventListener('click', () => { both = !both; const p = plan(+out.value, both); replan(p.clean[0] + (p.clean[1] - p.clean[0]) * 0.45); });
$('[data-plan]').addEventListener('submit', (e) => e.preventDefault());

/* ---------- pins, the message that goes down to Marco, and what is inside each room ---------- */

const crew = $$('.crew'), tip = $('[data-tip]'), tipText = tip.querySelector('span')!, arc = document.querySelector<SVGPathElement>('[data-arc]')!;
const IDS = ['giulia', 'marco', 'elena', 'sara'];
const WITH: Record<string, number[]> = { hero: [0, 1, 2, 3], h0: [1], h1: [0, 1], h2: [1, 2], h3: [1], h4: [2], h5: [2] };
let room = -1, near: City | null = null, scene = '', mouse: [number, number] | null = null;
let floor = 70; // on a phone the words are above the building: no pin goes over them
function place(el: HTMLElement, xy: { x: number; y: number } | null) {
  const on = !!xy && xy.y > (innerWidth <= 820 ? floor : 70) && xy.x > 8 && xy.x < innerWidth - 8;
  el.classList.toggle('in', on);
  if (!on) return;
  el.classList.toggle('flip', xy!.x > innerWidth - 150);
  el.style.transform = `translate(${xy!.x.toFixed(1)}px,${xy!.y.toFixed(1)}px)`;
}
function roomAt(x: number, y: number) {
  if (!near) return -1;
  return ROOMS.findIndex((_, i) => {
    const c = Life.corners(i).map((p) => near!.toScreen(p));
    return c.every((p, j) => { const q = c[(j + 1) % 4]; return p && q && (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x) <= 0; });
  });
}
const free = (e: Event) => !(e.target as Element).closest('a,button,input,label,.card,.dial,.top,.solid,.sheet,.foot');
addEventListener('click', (e) => { if (scene !== 'hero' && scene !== 'h5') return; const i = free(e) ? roomAt(e.clientX, e.clientY) : -1; room = i === room ? -1 : i; draw(); });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse = free(e) ? [e.clientX, e.clientY] : null; }, { passive: true });
function describe(i: number) {
  const s = life.state(i), t = life.list.find((x) => x.n === ROOMS[i].n), who = { 101: 3, 102: 3, 204: 0, 303: 2 }[ROOMS[i].n] ?? 0;
  const at = !t ? 0 : s === 'o' ? t.out : s === 'c' ? t.ready : t.in - 0.5;
  return `${ROOMS[i].n}. ${fill(words.tips[s], { t: clock(Math.round(at * 12) / 12), who: ROOMS[i].n === STORY && both ? words.plan.two : words.crew[who] })}`;
}

let trade: Trade = 0; // only at the end: the story is about apartments
const inside = (p: V3, i: number) => { const [a, , c] = Life.corners(i); return p[0] > a[0] && p[0] < c[0] && Math.abs(p[1] - a[1]) < 1; };
const haze = $('.mist'), upright = matchMedia('(max-width:820px),(max-aspect-ratio:21/20)');
let now = FROM, alive = false, edge = -1;
const { draw } = town(VIEWS, (city, f, name, far, dt) => {
  if (near !== city) { near = city; city.enliven(life); void document.fonts.ready.then(() => city.relabel()); }
  if (scene !== name) { scene = name; room = -1; root.dataset.now = name; if (name !== 'h1') shown = null; $$('[data-view]').forEach((el) => el.classList.toggle('on', el.dataset.view === name)); }
  if (name === 'hero') {
    if (playing) { held += (dt / 1000) * PACE * (held > 22 ? 0 : 1); if (held > UNTIL && !alive) { alive = true; running(false); } if (held >= 22.4) running(false); hour.value = String(held); }
  }
  const [a, b] = SPAN[name] ?? [held, held], want = name === 'hero' ? held : name === 'h1' && shown !== null ? shown : a + (b - a) * far;
  now = calm || Math.abs(want - now) < 0.004 ? want : now + (want - now) * (1 - Math.exp(-dt / (name === 'hero' ? 90 : 420)));
  life.as(name === 'yours' || name === 'dawn' ? trade : 0);
  life.hour = now; life.drip = name === 'h2' || (now > 12.4 && now < 14.3);
  if (name === 'hero') { f.hour = clamp(now, 8, 22); tell(); }

  if (mouse && (name === 'hero' || name === 'h5')) { const i = roomAt(...mouse); root.style.cursor = i < 0 ? '' : 'pointer'; if (i >= 0) room = i; else if (!('ontouchstart' in window)) room = -1; } else root.style.cursor = '';
  // Until the visitor points at another room, 204 tells its own story. On a phone it is out of the picture: 102 does.
  const r = room < 0 && name === 'hero' ? roomOf(innerWidth <= 820 ? 102 : STORY) : room;
  tip.hidden = r < 0;
  if (r >= 0) { const c = Life.corners(r); write(tipText, describe(r)); place(tip, city.toScreen([(c[0][0] + c[1][0]) / 2, c[2][1] + 0.02, c[0][2]])); tip.classList.remove('flip'); tip.style.setProperty('--dx', `${dxFor()}px`); }

  // Who is where.
  floor = Math.max(70, $(`[data-view=${name}] [data-words]`).getBoundingClientRect().bottom + 50);
  { const to = VIEWS[name].gap!()[0] - air(name) + 60; edge = calm || edge < 0 ? to : edge + (to - edge) * (1 - Math.exp(-dt / 260)); haze.style.transform = upright.matches ? `translateY(${edge.toFixed(1)}px)` : ''; }
  crew.forEach((el, i) => {
    const n = life.where(IDS[i]), on = (WITH[name] ?? []).includes(i) && n.seen && n.size > 0.6 && !(name === 'h1' && i === 1 && !both) && !(name === 'hero' && r >= 0 && inside(n.p, r));
    el.classList.toggle('small', name === 'hero'); el.classList.toggle('mute', name === 'h1' && both);
    place(el, on ? city.toScreen([n.p[0] + (n.act === 'clean' && i === 1 ? 0.7 : 0), n.p[1] + 1.55, n.p[2]]) : null);
  });
  // What Elena says travels down to Marco; what she photographs goes to the rooms it is about.
  const E = life.where('elena'), M = life.where('marco'), narrow = innerWidth <= 820;
  let d = '';
  const send = (A: V3, B: V3, k: number, bow: number) => {
    const pts: string[] = [];
    for (let j = 0; j <= 26 * k; j++) { const q = j / 26, xy = city.toScreen([A[0] + (B[0] - A[0]) * q - Math.sin(q * Math.PI) * bow, A[1] + (B[1] - A[1]) * q, A[2] + (B[2] - A[2]) * q + Math.sin(q * Math.PI) * 2.5]); if (xy) pts.push(`${xy.x.toFixed(1)} ${xy.y.toFixed(1)}`); }
    if (pts.length > 1) d += `M${pts.join('L')}`;
  };
  if (name === 'h2') send([E.p[0], E.p[1] + 1.5, E.p[2]], [M.p[0], M.p[1] + 1.7, M.p[2]], clamp((far - 0.45) / 0.3), narrow ? 1.3 : 3.2);
  if (name === 'h4') {
    if (byHand === null) shoot(far > 0.3);
    const k = page.classList.contains('shot') ? clamp((far - 0.5) / 0.3) : 0;
    for (const n of [102, 201]) { const [a, , c] = Life.corners(roomOf(n)); send(NOTEBOOK, [(a[0] + c[0]) / 2, a[1] + 0.2, a[2]], k, 0.4); }
  }
  arc.setAttribute('d', d);
});
function dxFor() { const m = /translate\(([-\d.]+)px/.exec(tip.style.transform), x = m ? +m[1] : 0, w = tipText.offsetWidth; return Math.max(12 - x, Math.min(-w / 2, innerWidth - 12 - w - x)).toFixed(1); }
replan();

/* ---------- the page of the notebook ---------- */

const page = $('[data-page]'), shutter = $<HTMLButtonElement>('[data-shoot]');
let byHand: boolean | null = null; // scrolling takes the photo, until the visitor does it
function shoot(on: boolean) {
  if (page.classList.contains('shot') === on) return;
  page.classList.toggle('shot', on); write(shutter, on ? shutter.dataset.sayAgain! : shutter.dataset.sayShoot!);
}
shutter.addEventListener('click', () => { byHand = !page.classList.contains('shot'); shoot(byHand); draw(); });

/* ---------- the visitor's own business ---------- */

const name = $<HTMLInputElement>('[data-name]');
name.addEventListener('input', () => {
  const n = name.value.trim() || name.defaultValue; sign.name = n; near?.relabel(); draw();
  $$('[data-shown]').forEach((el) => write(el, n)); $$('[data-initial]').forEach((el) => write(el, [...n][0].toUpperCase()));
});
name.addEventListener('keydown', (e) => { if (e.key === 'Enter') name.blur(); });
$$<HTMLInputElement>('[name=colour]').forEach((r) => r.addEventListener('change', () => { $('[data-phone]').style.setProperty('--own', r.value); life.own = hex(r.value); draw(); }));
$$('[data-trade]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-trade]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-job]').forEach((j) => { j.hidden = j.dataset.job !== b.dataset.trade; });
  trade = +b.dataset.trade! as Trade; draw();
}));
