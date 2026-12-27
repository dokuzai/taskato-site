// The Saturday of eight houses: the plan that moves when the guests leave late, the board, and the visitor's own name on the app.
import { HOUSES, roofOf } from '../lib/city/bay';
import { fill, say } from '../scripts/say';
import { town, type View } from '../scripts/town';
import { along, clock, DAY, LAST_OUT, plan, TALK } from './plan';

type Words = { plan: Record<'early' | 'exact' | 'late' | 'both' | 'add' | 'alone' | 'one' | 'two', string>; states: Record<string, string> };
const words = say<Words>(), $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!, $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];

/* ---------- the plan ---------- */

const out = $<HTMLInputElement>('[data-out]'), two = $<HTMLButtonElement>('[data-two]'), verdict = $('[data-verdict]'), lemon = $('.pin[data-house="0"]');
let both = false, scene = -1; // -1 is the first screen
function replan() {
  if (+out.value > LAST_OUT) out.value = String(LAST_OUT);
  const p = plan(+out.value, both), t = clock(p.prep[1]), late = p.slack < 0;
  out.setAttribute('aria-valuetext', clock(p.out));
  $('[data-t=out]').textContent = clock(p.out);
  for (const k of ['clean', 'prep'] as const) {
    $(`[data-t=${k}]`).textContent = clock(p[k][0]);
    const b = $(`[data-bar=${k}]`); b.style.setProperty('--a', `${along(p[k][0])}%`); b.style.setProperty('--b', `${along(p[k][1])}%`);
  }
  $('[data-who]').textContent = both ? words.plan.two : words.plan.one;
  verdict.textContent = fill(words.plan[!late ? (p.slack ? 'early' : 'exact') : both ? 'both' : 'late'], { t, n: Math.abs(p.slack) });
  verdict.classList.toggle('late', late);
  two.textContent = both ? words.plan.alone : words.plan.add; two.setAttribute('aria-pressed', String(both));
  if (scene < 0) lemon.dataset.state = late ? 'o' : 'r';
}
out.addEventListener('input', replan);
two.addEventListener('click', () => { both = !both; replan(); });
$('[data-plan]').addEventListener('submit', (e) => e.preventDefault());

/* ---------- the town ---------- */

HOUSES.forEach((_, i) => { const el = $(`.pin[data-house="${i}"]`), [x, z] = roofOf(i); el.dataset.pin = `${x},0,${z}`; });
const hours = ['h0', 'h1', 'h2', 'h3', 'h4'];
$$('.pin.house').forEach((el, i) => { el.dataset.in = [...(i ? [] : ['hero']), ...hours.filter((_, h) => !TALK[h].length || h === 0 || TALK[h].includes(i))].join(' '); });

const VIEWS: Record<string, View> = {
  hero: { wide: { eye: [-6, 13, 66], look: [6, 13, -30], fov: 0.62, hour: 9.8, shift: [0.34, 0.07] }, tall: { eye: [-6, 18, 84], look: [2, 16, -30], shift: [0, 0.02] } },
  h0: { wide: { eye: [8, 40, 60], look: [16, 4, -28], fov: 0.68, hour: 8.5, shift: [0.36, 0.2] }, tall: { eye: [4, 52, 80], look: [8, 4, -26], fov: 0.86, shift: [0, -0.1] } },
  h1: { wide: { eye: [-14, 27, 6], look: [9, 8, -38], fov: 0.62, hour: 11.3, shift: [0.3, 0.2] }, tall: { eye: [-10, 34, 18], look: [9, 8, -38], fov: 0.8, shift: [0, -0.24] } },
  h2: { wide: { eye: [-40, 24, 12], look: [-17, 6, -29], fov: 0.58, hour: 12.7, shift: [0.3, 0.2] }, tall: { eye: [-38, 30, 24], look: [-17, 6, -29], fov: 0.76, shift: [0, -0.1] } },
  h3: { wide: { eye: [20, 17, 28], look: [0, 5, -11], fov: 0.6, hour: 15.2, shift: [0.3, 0.2] }, tall: { eye: [20, 24, 40], look: [0, 4, -11], fov: 0.76, shift: [0, -0.13] } },
  h4: { wide: { eye: [-14, 26, 68], look: [14, 8, -30], fov: 0.72, hour: 21.8, lit: 0.8, shift: [0.38, 0.12] }, tall: { eye: [-16, 34, 88], look: [10, 8, -30], fov: 0.8, shift: [0, -0.12] } },
  dawn: { wide: { eye: [22, 12, 62], look: [8, 15, -30], fov: 0.74, hour: 31.75, shift: [0.1, -0.14] }, tall: { eye: [10, 18, 84], look: [2, 16, -30], shift: [0, -0.05] } },
};
const { draw } = town(VIEWS);

/* ---------- the board, hour by hour ---------- */

const show = (i: number) => {
  if (i === scene) return;
  scene = i;
  document.documentElement.classList.toggle('at-start', i < 0);
  const day = DAY[Math.max(0, i)], talk = i < 0 ? [0] : TALK[i];
  for (const el of $$('[data-house]')) {
    const h = +el.dataset.house!, s = day[h];
    el.dataset.state = s; el.classList.toggle('talk', talk.includes(h));
    const word = el.closest('.board') && el.querySelector('span'); if (word) word.textContent = words.states[s];
  }
  $$('[data-slip]').forEach((el) => el.classList.toggle('on', +el.dataset.slip! === Math.max(0, i)));
  if (i < 0) replan();
};
$$('[data-view]').forEach((el) => new IntersectionObserver(([e]) => { if (e.isIntersecting && el.dataset.view !== 'dawn') show(el.dataset.view === 'hero' ? -1 : hours.indexOf(el.dataset.view!)); draw(); }, { rootMargin: '-50% 0px -50% 0px' }).observe(el));
show(0); show(-1);

/* ---------- the visitor's own app ---------- */

const phone = $('[data-phone]'), name = $<HTMLInputElement>('[data-name]');
name.addEventListener('input', () => { const n = name.value.trim() || name.defaultValue; $('[data-shown]').textContent = n; $('[data-initial]').textContent = [...n][0].toUpperCase(); });
document.querySelectorAll<HTMLInputElement>('[name=colour]').forEach((r) => r.addEventListener('change', () => phone.style.setProperty('--own', r.value)));
$$('[data-trade]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-trade]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-job]').forEach((j) => { j.hidden = j.dataset.job !== b.dataset.trade; });
}));
