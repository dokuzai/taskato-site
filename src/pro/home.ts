// A day in the visitor's own trade, in a building open at the front. The trade is chosen first of all (switch.ts) and
// everything here follows it. The first screen puts the hour in the visitor's hand; then each chapter stops at one of its
// moments; at the end the building takes the visitor's name and colour.
import { hex } from '../lib/city/cities';
import type { City } from '../lib/city/engine';
import { clamp, type V3 } from '../lib/city/math';
import { fill, say } from '../scripts/say';
import { calm } from '../scripts/stage';
import { town, type View } from '../scripts/town';
import type { State } from './day';
import { along, CHAINS, clock, plan } from './plan';
import type { Trade } from './routes';
import { sign, worldOf } from './scene';
import { onTrade } from './switch';
import type { Scene, World } from './worlds/world';

type Words = { trade: Trade; plan: Record<'early' | 'exact' | 'late' | 'both' | 'add' | 'alone' | 'one' | 'two', string>; tips: Record<State, string>; crew: string[]; place: string[] };
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!, $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const root = document.documentElement;
let words = say<Words>(), life: World = worldOf(words.trade), chain = CHAINS[words.trade];

/* ---------- where the camera stands ---------- */

/** At the end the name on the roof is what matters: it stands clear of the haze. */
const air = (k: string) => (k === 'yours' || k === 'dawn' ? 64 : 14);
const gaps: Record<string, [number, number]> = {};
const forget = () => { for (const k in gaps) delete gaps[k]; };
addEventListener('resize', forget); void document.fonts.ready.then(forget);
/** On a phone the building stands between the words and the card, wherever they end. */
const gapOf = (k: string) => () => gaps[k] ??= (() => {
  const s = $(`[data-view=${k}]`), top = (s.querySelector('.scene') ?? s).getBoundingClientRect().top, below = s.querySelector('[data-below]');
  return [s.querySelector('[data-words]')!.getBoundingClientRect().bottom - top + air(k), (below ? below.getBoundingClientRect().top - top : innerHeight) - 8] as [number, number];
})();
const VIEWS: Record<string, View> = {};
const aim = () => { for (const [k, v] of Object.entries(life.views)) VIEWS[k] = { ...v, gap: gapOf(k) }; };
aim();

/* ---------- the day in the visitor's hand ---------- */

const hour = $<HTMLInputElement>('[data-hour]'), play = $<HTMLButtonElement>('[data-play]'), face = $('[data-clock]'), counts = Object.fromEntries($$('[data-count]').map((el) => [el.dataset.count!, el]));
const PACE = 0.16; // hours of the day per second
let held = life.hero[0], playing = !calm;
function running(on: boolean) { playing = on; play.setAttribute('aria-label', on ? play.dataset.sayPause! : play.dataset.sayPlay!); play.classList.toggle('on', on); }
running(playing);
const write = (el: HTMLElement, s: string) => { if (el.textContent !== s) el.textContent = s; };
function tell() {
  const t = clock(Math.floor(held * 12) / 12);
  write(face, t); hour.setAttribute('aria-valuetext', t); hour.style.setProperty('--at', `${((held - 8) / 14.5) * 100}%`);
  const n: Record<string, number> = { g: 0, o: 0, c: 0, r: 0 };
  for (let i = 0; i < life.places; i++) n[life.state(i)]++;
  for (const k in counts) write(counts[k], String(n[k]));
}
hour.addEventListener('input', () => { held = +hour.value; running(false); draw(); });
play.addEventListener('click', () => { if (!playing && held > 22.3) held = 8; running(!playing); });

/* ---------- the first job ends late, and the others follow ---------- */

const out = $<HTMLInputElement>('[data-out]'), two = $<HTMLButtonElement>('[data-two]'), verdict = $('[data-verdict]');
let both = false, shown: number | null = null; // the hour the visitor's change asks to see
function replan(at?: number) {
  if (+out.value > chain.last) out.value = String(chain.last);
  const p = plan(+out.value, both, chain), t = clock(p.prep[1]), late = p.slack < 0;
  out.setAttribute('aria-valuetext', clock(p.out));
  write($('[data-t=out]'), clock(p.out));
  for (const k of ['clean', 'prep'] as const) {
    write($(`[data-t=${k}]`), clock(p[k][0]));
    const b = $(`[data-bar=${k}]`); b.style.setProperty('--a', `${along(p[k][0], chain)}%`); b.style.setProperty('--b', `${along(p[k][1], chain)}%`);
  }
  write($('[data-who]'), both ? '' : words.plan.one);
  write(verdict, fill(words.plan[!late ? (p.slack ? 'early' : 'exact') : both ? 'both' : 'late'], { t, n: Math.abs(p.slack) }));
  verdict.classList.toggle('late', late);
  write(two, both ? words.plan.alone : words.plan.add); two.setAttribute('aria-pressed', String(both));
  life.plan({ out: p.out, two: both });
  shown = at ?? null; draw();
}
out.addEventListener('input', () => replan(+out.value + 0.06));
two.addEventListener('click', () => { both = !both; const p = plan(+out.value, both, chain); replan(p.clean[0] + (p.clean[1] - p.clean[0]) * 0.45); });
$('[data-plan]').addEventListener('submit', (e) => e.preventDefault());

/* ---------- pins, the message that goes to Marco, and what is going on in each place ---------- */

const crew = $$('.crew'), tip = $('[data-tip]'), tipText = tip.querySelector('span')!, arc = document.querySelector<SVGPathElement>('[data-arc]')!;
const IDS = ['giulia', 'marco', 'elena', 'sara'];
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
  if (near) for (let i = 0; i < life.places; i++) {
    const c = life.corners(i).map((p) => near!.toScreen(p));
    if (c.every((p, j) => { const q = c[(j + 1) % 4]; return p && q && (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x) <= 0; })) return i;
  }
  return -1;
}
const free = (e: Event) => !(e.target as Element).closest('a,button,input,label,.card,.dial,.top,.solid,.sheet,.foot,.pick');
addEventListener('click', (e) => { if (scene !== 'hero' && scene !== 'h5') return; const i = free(e) ? roomAt(e.clientX, e.clientY) : -1; room = i === room ? -1 : i; draw(); });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse = free(e) ? [e.clientX, e.clientY] : null; }, { passive: true });
function describe(i: number) {
  const { state, at, who } = life.tip(i), where = words.place.length > 1 ? words.place[i] : fill(words.place[0], { n: i + 1 });
  return `${where}. ${fill(words.tips[state], { t: clock(Math.round(at * 12) / 12), who: who === 'both' ? words.plan.two : words.crew[who] })}`;
}

const inside = (p: V3, i: number) => { const [a, , c] = life.corners(i); return p[0] > a[0] && p[0] < c[0] && Math.abs(p[1] - a[1]) < 1; };
const haze = $('.mist'), upright = matchMedia('(max-width:820px),(max-aspect-ratio:21/20)');
let now = life.hero[0], alive = false, edge = -1;
const { draw } = town(VIEWS, (city, f, name, far, dt) => {
  if (near !== city) { near = city; city.change(life, true); void document.fonts.ready.then(() => city.relabel()); }
  if (scene !== name) { scene = name; room = -1; root.dataset.now = name; if (name !== 'h1') shown = null; $$('[data-view]').forEach((el) => el.classList.toggle('on', el.dataset.view === name)); }
  if (name === 'hero') {
    if (playing) { held += (dt / 1000) * PACE * (held > 22 ? 0 : 1); if (held > life.hero[1] && !alive) { alive = true; running(false); } if (held >= 22.4) running(false); hour.value = String(held); }
  }
  const [a, b] = name === 'hero' ? [held, held] : life.span[name as Exclude<Scene, 'hero'>], want = name === 'hero' ? held : name === 'h1' && shown !== null ? shown : a + (b - a) * far;
  now = calm || Math.abs(want - now) < 0.004 ? want : now + (want - now) * (1 - Math.exp(-dt / (name === 'hero' ? 90 : 420)));
  life.hour = now; life.scene = name as Scene;
  if (name === 'hero') { f.hour = clamp(now, 8, 22); tell(); }

  if (mouse && (name === 'hero' || name === 'h5')) { const i = roomAt(...mouse); root.style.cursor = i < 0 ? '' : 'pointer'; if (i >= 0) room = i; else if (!('ontouchstart' in window)) room = -1; } else root.style.cursor = '';
  // Until the visitor points at another place, one of them tells its own story.
  const r = room < 0 && name === 'hero' ? life.first[innerWidth <= 820 ? 1 : 0] : room;
  tip.hidden = r < 0;
  if (r >= 0) { const c = life.corners(r); write(tipText, describe(r)); place(tip, city.toScreen([(c[0][0] + c[1][0]) / 2, c[2][1] + 0.02, c[0][2]])); tip.classList.remove('flip'); tip.style.setProperty('--dx', `${dxFor()}px`); }

  // Who is where.
  floor = Math.max(70, $(`[data-view=${name}] [data-words]`).getBoundingClientRect().bottom + 50);
  { const to = VIEWS[name].gap!()[0] - air(name) + 60; edge = calm || edge < 0 ? to : edge + (to - edge) * (1 - Math.exp(-dt / 260)); haze.style.transform = upright.matches ? `translateY(${edge.toFixed(1)}px)` : ''; }
  crew.forEach((el, i) => {
    const n = life.where(IDS[i]), on = (life.crewIn[name as Scene] ?? []).includes(i) && n.seen && n.size > 0.6 && !(name === 'h1' && i === 1 && !both) && !(name === 'hero' && r >= 0 && inside(n.p, r));
    el.classList.toggle('small', name === 'hero'); el.classList.toggle('mute', name === 'h1' && both);
    place(el, on ? city.toScreen([n.p[0], n.p[1] + 1.55, n.p[2]]) : null);
  });
  // What Elena says travels to Marco; what she photographs goes to the places it is about.
  const narrow = innerWidth <= 820;
  let d = '';
  const send = (A: V3, B: V3, k: number, bow: number) => {
    const pts: string[] = [];
    for (let j = 0; j <= 26 * k; j++) { const q = j / 26, xy = city.toScreen([A[0] + (B[0] - A[0]) * q - Math.sin(q * Math.PI) * bow, A[1] + (B[1] - A[1]) * q, A[2] + (B[2] - A[2]) * q + Math.sin(q * Math.PI) * 2.5]); if (xy) pts.push(`${xy.x.toFixed(1)} ${xy.y.toFixed(1)}`); }
    if (pts.length > 1) d += `M${pts.join('L')}`;
  };
  if (name === 'h2') { const [A, B, bow] = life.said(); send(A, B, clamp((far - 0.45) / 0.3), narrow ? bow * 0.4 : bow); }
  if (name === 'h4') {
    if (byHand === null) shoot(far > 0.3);
    const k = page.classList.contains('shot') ? clamp((far - 0.5) / 0.3) : 0;
    for (const [A, B, bow] of life.noted()) send(A, B, k, bow);
  }
  arc.setAttribute('d', d);
});
function dxFor() { const m = /translate\(([-\d.]+)px/.exec(tip.style.transform), x = m ? +m[1] : 0, w = tipText.offsetWidth; return Math.max(12 - x, Math.min(-w / 2, innerWidth - 12 - w - x)).toFixed(1); }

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
let paint = life.own, named = false;
function called() {
  const n = name.value.trim() || name.defaultValue; sign.name = n; near?.relabel(); draw();
  $$('[data-shown]').forEach((el) => write(el, n)); $$('[data-initial]').forEach((el) => write(el, [...n][0].toUpperCase()));
}
name.addEventListener('input', () => { named = !!name.value.trim(); called(); });
name.addEventListener('keydown', (e) => { if (e.key === 'Enter') name.blur(); });
$$<HTMLInputElement>('[name=colour]').forEach((r) => r.addEventListener('change', () => { $('[data-phone]').style.setProperty('--own', r.value); paint = life.own = hex(r.value); draw(); }));
replan();

/* ---------- another trade: the words have already changed; the building, its day and the camera follow ---------- */

onTrade(() => {
  words = say<Words>();
  const next = worldOf(words.trade);
  if (next === life) return;
  life = next; life.own = paint; chain = CHAINS[words.trade];
  $('.lanes').style.setProperty('--guests', String(along(chain.deadline, chain) / 100));
  out.min = String(chain.open); out.max = String(chain.close); out.value = String(chain.out);
  both = false; byHand = null; room = -1; alive = false; held = now = life.hero[0]; hour.value = String(held);
  shoot(false); running(!calm); aim(); forget();
  if (!named) name.value = name.defaultValue;
  near?.change(life, calm); called(); replan();
});
