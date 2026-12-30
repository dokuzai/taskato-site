// The home page: one working day in a town. Scrolling moves the camera and the clock;
// what is dictated in the first screen travels through the buildings as sound.
import { blend, look, mistAt, onRoute, type City, type Shot } from '../lib/city/engine';
import { at, CITY, type Place } from '../lib/city/town';
import { clamp, smooth, type V3 } from '../lib/city/math';
import { read, type Reading } from '../lib/dictation';
import { fill, lang, say as texts } from './say';
import { calm, header, lift, open, run, steady } from './stage';

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector(s) as T;

const t = texts<Record<'say' | 'check' | 'sent' | 'noWho' | 'noWhen' | 'noPlace' | 'done' | 'knows' | 'mic' | 'micOn' | 'micOff', string>>();

const SHOTS: Shot[] = [
  { eye: [-10, 20, 52], look: [4, 14.5, -16], fov: 0.68, hour: 9 },
  { eye: [-34, 33, 30], look: [-19, 3, -12], fov: 0.6, hour: 9.1 },
  { eye: [2, 50, 36], look: [2, 0, -10], fov: 0.62, hour: 11, route: 1 },
  { eye: [48, 19, 15], look: [26, 7, -13], fov: 0.6, hour: 13.5, glow: 0.35, glowAt: 'goya' },
  { eye: [-62, 21, 32], look: [-32, 5, -3], fov: 0.62, hour: 19.35 },
  { eye: [-16, 46, 58], look: [8, 5, -34], fov: 0.68, hour: 21.6 },
];
const DAWN: Shot = { eye: [30, 21, 58], look: [2, 17, -20], fov: 0.66, hour: 31.7 };

const stage = $('[data-stage]'), canvas = $<HTMLCanvasElement>('[data-city]');
const chapters = [...document.querySelectorAll<HTMLElement>('[data-shot]')];
const story = $('[data-story]'), end = $('[data-end]');
const root = document.documentElement, rtl = root.dir === 'rtl';
const pins = Object.fromEntries([...document.querySelectorAll<HTMLElement>('[data-pin]')].map((p) => [p.dataset.pin!, p]));
const arc = $<SVGPathElement>('[data-arc]');

let city: City | null = null;

/* ---------- where we are in the day ---------- */

type Moment = { shot: number; f: number; end: boolean; seen: boolean };
function moment(): Moment {
  const vh = innerHeight, y = scrollY;
  const e = end.getBoundingClientRect();
  if (e.top < vh) return { shot: 0, f: clamp(1 - e.top / vh), end: true, seen: true };
  let i = chapters.length - 1;
  while (i > 0 && chapters[i].offsetTop > y + 1) i--;
  const c = chapters[i];
  return { shot: i, f: clamp((y - c.offsetTop) / c.offsetHeight), end: false, seen: story.getBoundingClientRect().bottom > 0 };
}

/** On a wide screen the text sits on the left and the subject moves right; on a phone, above and below. */
function framed(s: Shot, i: number): Shot {
  const first = i === 0;
  if (!stacked() && !tall()) return { ...s, shift: first ? [0.1, 0] : [0.3, 0.02] };
  const k = [1.05, 1.85, 1.3, 1.3, 1.7, 1.3][i]; // two people at once need more distance
  if (s === SHOTS[0] && CITY.aim) s = { ...s, look: [CITY.aim, s.look[1], s.look[2]] };
  s = { ...s, eye: s.look.map((l, i) => l + (s.eye[i] - l) * k) as V3, fov: s.fov * 1.12, shift: [0, i === 1 || i === 4 ? -0.12 : i === 5 ? -0.16 : first ? 0.06 : 0.02] };
  return first ? s : between(s, i);
}

const tall = () => innerHeight > innerWidth * 1.05;
/** The words are above the town and the card below it, as in the styles. */
const stacked = () => tall() || innerWidth <= 820;

/** Who has a pin in each part of the day, the one it is about first, and the arc between them. */
const over = (a: V3, b: V3, q: number): V3 => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + Math.sin(q * Math.PI) * 9, a[2] + (b[2] - a[2]) * q];
const PINNED: V3[][] = [[], [at('serrano'), at('oficina')], [at('goya'), ...[0, 0.25, 0.5, 0.75, 1].map(onRoute)], [at('goya')], [at('hortaleza'), at('oficina')], [at('direccion')]];
const ARCS: V3[][] = PINNED.map((p, i) => (i === 1 || i === 4 ? [0.25, 0.5, 0.75].map((q) => over(p[0], p[1], q)) : []));
const PIN = 66; // a pin and the point it stands on, in pixels

/** Moves the picture up or down, and away if there is no other way, until the pins are in the space the words and the card leave. */
function between(s: Shot, i: number, alone = false): Shot {
  const words = chapters[i].querySelector<HTMLElement>('.tell')!, card = chapters[i].querySelector<HTMLElement>('.card')!;
  const top = words.offsetTop + words.offsetHeight + 8, room = card.offsetTop - 6 - top, h = canvas.clientHeight;
  if (room < PIN) return s; // no space at all: the pins stay hidden
  const seen = (p: V3) => look(s, p, canvas.clientWidth / h), y = (p: V3) => (0.5 - seen(p)[1] * 0.5) * h;
  const side = 1 - 60 / canvas.clientWidth, who = alone ? PINNED[i].slice(0, 1) : PINNED[i], across = who.map((p) => seen(p)[0]); // and not cut by the edge of the screen
  const feet = who.map(y), arc = alone ? [] : ARCS[i].map(y), still = h * (0.5 - s.shift![1] * 0.5);
  for (let away = 1; ; away += 0.05) {
    const put = (v: number) => still + (v - still) / away;
    const high = Math.min(...feet.map((v) => put(v) - PIN), ...arc.map(put)), low = Math.max(...feet.map(put));
    if (away < 1.6 && (low - high > room || (Math.max(...across) - Math.min(...across)) / away > side * 2)) continue;
    if (!alone && low - high > room) return between(s, i, true);
    const move = clamp(0, top - high, top + room - low);
    const x = clamp(0, -side - Math.min(...across) / away, side - Math.max(...across) / away);
    return { ...s, fov: 2 * Math.atan(Math.tan(s.fov / 2) * away), shift: [rtl ? -x : x, s.shift![1] - (2 * move) / h] };
  }
}

/* ---------- sound ---------- */

let level: () => number = () => 0;
let sway = 0; // how much of the sound the buildings feel
let heardAt = 0;
const bars = [...document.querySelectorAll<HTMLElement>('[data-wave] i')];
const trail = new Float32Array(bars.length);

/* ---------- drawing ---------- */

let sent = 0; // when the order left the office, for the arc and the pin
let mistNow = '';
const settle = steady(stage), rise = lift(stage);
let last = 0, eased = -1, clock = 0;

const words = [...document.querySelectorAll<HTMLElement>('.chapter .tell, .chapter .card')];
let taken: DOMRect[] = []; // where the words are in this picture

/** False when the pin would have to stand on the words: then it isn't shown. */
function pin(name: string, p: V3 | null): boolean {
  const el = pins[name];
  let xy = p && city!.toScreen(p);
  let flip = false;
  if (xy) {
    const { x, y } = xy, wide = 31 + el.querySelector('span')!.offsetWidth;
    const after = x + wide + 8 - innerWidth, before = wide + 8 - x; // how much of the name would be cut on each side
    flip = rtl ? before <= 0 || before < after : after > 0 && before < after;
    const room = el.classList.contains('in') ? 0 : 6, left = x - (flip ? wide : 24) - room, right = x + (flip ? 24 : wide) + room; // once hidden it needs more room to come back
    if (taken.some((b) => left < b.right && right > b.left && y - 62 - room < b.bottom && y + room > b.top)) xy = null;
  }
  el.classList.toggle('in', !!xy);
  el.classList.toggle('flip', flip);
  if (xy) el.style.transform = `translate(${xy.x.toFixed(1)}px,${xy.y.toFixed(1)}px)`;
  return !!xy;
}

function frame(now: number, first: boolean) {
  if (first) last = now;
  const m = moment();
  stage.classList.toggle('off', !m.seen);
  if (!m.seen || !city) return;
  rise();
  const dt = Math.min(100, now - last); last = now;
  if (!calm) clock += dt / 1000;

  // Sound moves one step every 40 ms, whatever the frame rate.
  for (heardAt = Math.max(heardAt, now - 200); heardAt < now; heardAt += 40) {
    const v = level();
    city.hear(calm ? 0 : v * sway);
    trail.copyWithin(1, 0); trail[0] = v;
  }
  city.phase = clamp(1 - (heardAt - now) / 40);
  const mid = (bars.length - 1) / 2;
  bars.forEach((b, i) => { b.style.transform = `scaleY(${(0.06 + trail[Math.round(Math.abs(i - mid))] * 0.94).toFixed(3)})`; });

  const want = m.end ? 100 + m.f : m.shot + (m.shot < SHOTS.length - 1 ? smooth(0.3, 1, m.f) : 0);
  if (eased < 0 || calm || Math.abs(want - eased) > 3) eased = want; else eased += (want - eased) * (1 - Math.exp(-dt / 110));
  const i = Math.min(Math.floor(eased), SHOTS.length - 1), t = eased - i;
  const f = m.end ? blend(framed(DAWN, 0), framed(DAWN, 0), 0) : blend(framed(SHOTS[i], i), framed(SHOTS[Math.min(i + 1, SHOTS.length - 1)], Math.min(i + 1, SHOTS.length - 1)), t);

  if (!calm) { // the camera breathes a little
    f.eye[0] += Math.sin(clock * 0.13) * 1.1; f.eye[1] += Math.sin(clock * 0.17) * 0.5;
  }
  if (m.end) f.eye[2] -= m.f * 5;
  const walk = m.end ? 0 : m.shot === 2 ? smooth(0.02, 0.5, m.f) : m.shot > 2 ? 1 : 0;
  f.route = eased > 1.5 && eased < 2.7 ? walk : 0;

  const since = sent ? (now - sent) / 1000 : -1;
  if (since > 0 && eased < 0.6) { f.glow = smooth(1, 1.3, since) * 0.55; f.glowPos = at('encargo'); }

  city.draw(f, clock);
  const mist = mistAt(f.hour);
  if (mist.color !== mistNow) root.style.setProperty('--mist', mistNow = mist.color);
  stage.classList.toggle('open', eased < 0.4 || eased >= 100);
  root.classList.toggle('night', mist.dark && !m.end);
  header();

  // Pins and the arc from the office to whoever gets the task.
  const p = eased, near = !m.end;
  taken = near && p > 0.5 ? words.map((w) => w.getBoundingClientRect()).filter((b) => b.bottom > 0 && b.top < innerHeight) : [];
  const office = pin('oficina', near && ((p > 0.6 && p < 1.45) || (p > 3.6 && p < 4.5)) ? at('oficina') : null);
  pin('goya', near && p > 1.55 && p < 3.5 ? at('goya') : null);
  pin('encargo', near && p < 0.5 && since > 0.9 ? at('encargo') : null);
  if (innerWidth > 820) pins.encargo.classList.toggle('flip', !rtl); // away from the card
  const carlos = pin('carlos', near && p > 0.6 && p < 3.3 && walk < 0.995 ? (walk > 0 ? onRoute(walk) : at('serrano')) : null);
  const waiting = pin('hortaleza', near && p > 3.6 && p < 4.5 ? at('hortaleza') : null);
  pin('direccion', near && p > 4.55 ? at('direccion') : null);

  let a: Place | null = null, to: Place = 'goya', k = 0;
  if (office && carlos && p < 1.4) { a = 'oficina'; to = 'serrano'; k = smooth(0.6, 0.95, p); }
  else if (office && waiting && p > 3.65 && p < 4.4) { a = 'hortaleza'; to = 'oficina'; k = smooth(3.65, 3.95, p); }
  arc.classList.toggle('wait', a === 'hortaleza');
  if (a && k > 0) {
    const A = at(a), B = at(to), n = 28, pts: string[] = [];
    for (let j = 0; j <= n * k; j++) {
      const q = j / n, xy = city.toScreen(over(A, B, q));
      if (xy) pts.push(`${xy.x.toFixed(1)} ${xy.y.toFixed(1)}`);
    }
    arc.setAttribute('d', pts.length > 1 ? 'M' + pts.join('L') : '');
  } else if (near && since > 0 && p < 0.5) {
    // The visitor's task flies out of the card and into the town.
    const c = form.getBoundingClientRect(), side = innerWidth > 820, B = city.toScreen(at('encargo'))!;
    const A = side ? { x: rtl ? c.right : c.left, y: c.top + 40 } : { x: c.left + c.width / 2, y: c.top }, up = side ? 110 : 150, pts: string[] = [];
    for (let q = 0; q <= smooth(0, 1, since) + 0.001; q += 0.04) pts.push(`${(A.x + (B.x - A.x) * q).toFixed(1)} ${(A.y + (B.y - A.y) * q - Math.sin(q * Math.PI) * up).toFixed(1)}`);
    arc.setAttribute('d', 'M' + pts.join('L'));
  } else arc.setAttribute('d', '');

  chapters.forEach((c, j) => c.classList.toggle('on', j <= Math.round(p) && near));

  settle(city, dt, Math.abs(want - eased) > 0.02);
}

/** Without the live town the chapters still arrive one by one. */
const plain = () => { city = null; const on = () => chapters.forEach((c) => c.classList.toggle('on', c.getBoundingClientRect().top < innerHeight * 0.6)); on(); addEventListener('scroll', on, { passive: true }); micBtn.style.visibility = 'hidden'; mic?.stop(); };
header();
void open(stage, canvas).then((c) => { if ((city = c)) run(canvas, frame, plain); else plain(); });

/* ---------- the dictation ---------- */

const form = $<HTMLFormElement>('[data-say]'), text = $<HTMLTextAreaElement>('[data-text]', form), go = $<HTMLButtonElement>('[data-go]', form);
const heard = $('[data-heard]', form), ask = $('[data-ask]', form), status = $('[data-sent]', form);
let step: 'say' | 'check' | 'sent' = 'say', order: Reading | null = null, timers: number[] = [];
const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
const stop = () => { timers.forEach(clearTimeout); timers = []; if (!mic) level = () => 0; form.classList.remove('talking'); };

function to(next: typeof step) {
  step = next;
  form.dataset.step = next;
  heard.hidden = next === 'say';
  go.textContent = t[next];
  if (next === 'say') { status.textContent = ''; ask.hidden = true; go.disabled = false; }
}

function understand() {
  form.classList.remove('talking');
  order = read(text.value, lang);
  const f = order as unknown as Record<string, string>;
  const empty: Record<string, string> = { who: t.noWho, when: t.noWhen, place: t.noPlace };
  form.querySelectorAll<HTMLElement>('[data-f]').forEach((el) => { const k = el.dataset.f!; el.textContent = f[k] || empty[k] || ''; el.classList.toggle('none', !f[k]); });
  to('check');
  ask.hidden = !!order.who; go.disabled = !order.who;
}

/** The sentence is heard word by word, and the town hears it too. */
function say(sentence: string, opening = false) {
  stop(); to('say');
  if (calm) { text.value = sentence; understand(); document.dispatchEvent(new Event('taskato:draw')); return; }
  form.classList.add('talking');
  if (!mic) sway = opening ? 0 : 0.5;
  const words = sentence.split(' '), pace = Math.min(210, 3600 / words.length), begin = performance.now(), total = words.length * pace;
  if (!opening) text.value = '';
  if (!mic) level = () => {
    const t = performance.now() - begin;
    if (t > total) return 0;
    const inWord = (t % pace) / pace;
    return clamp(Math.sin(inWord * Math.PI) * (0.55 + 0.45 * Math.sin(t * 0.0113 + Math.sin(t * 0.0041) * 3)) + 0.08);
  };
  if (!opening) words.forEach((w, i) => later(i * pace + 120, () => { text.value += (i ? ' ' : '') + w; }));
  later(total + 420, understand);
}

function send() {
  if (!order?.who) return;
  const who = order.who.split(' ')[0];
  to('sent');
  $('[data-landed]').textContent = order.place || order.task;
  // The next morning, on the last screen, it is still there.
  const kept: Record<string, string> = { task: order.task, place: order.place, who: fill(t.knows, { who }) };
  end.querySelectorAll<HTMLElement>('[data-kept]').forEach((el) => { el.textContent = kept[el.dataset.kept!]; });
  sent = calm ? 1 : performance.now();
  go.disabled = true;
  if (innerWidth <= 820) form.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
  later(calm ? 0 : 1100, () => { status.textContent = fill(t.done, { who }); go.disabled = false; document.dispatchEvent(new Event('taskato:draw')); });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (step === 'check') return send();
  if (step === 'sent') { sent = 0; stop(); to('say'); text.value = ''; text.focus(); return; }
  if (!text.value.trim()) { text.focus(); return; }
  say(text.value.trim());
});
text.addEventListener('focus', () => { if (form.classList.contains('talking')) { const all = form.dataset.full; stop(); if (all) text.value = all; } });
text.addEventListener('input', () => { if (step !== 'say') { sent = 0; to('say'); } });
form.querySelectorAll<HTMLButtonElement>('[data-ex]').forEach((b) => b.addEventListener('click', () => { sent = 0; form.dataset.full = b.dataset.ex; say(b.dataset.ex!); }));
form.querySelectorAll<HTMLButtonElement>('[data-who]').forEach((b) => b.addEventListener('click', () => {
  if (!order) return;
  order.who = b.dataset.who!;
  const dd = $('[data-f=who]', form); dd.textContent = order.who; dd.classList.remove('none');
  ask.hidden = true; go.disabled = false; go.focus();
}));

/* ---------- the visitor's own voice: only its loudness, never kept or sent ---------- */

let mic: { stop: () => void } | null = null;
const micBtn = $<HTMLButtonElement>('[data-mic]');
if (calm || !navigator.mediaDevices?.getUserMedia) micBtn.hidden = true;
micBtn.addEventListener('click', async () => {
  if (mic) return mic.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new AudioContext(), meter = ac.createAnalyser(), data = new Float32Array(meter.fftSize = 512);
    ac.createMediaStreamSource(stream).connect(meter);
    stop(); sway = 1;
    level = () => { meter.getFloatTimeDomainData(data); let s = 0; for (const v of data) s += v * v; return clamp(Math.sqrt(s / data.length) * 7); };
    mic = { stop() { stream.getTracks().forEach((t) => t.stop()); void ac.close(); mic = null; level = () => 0; micBtn.setAttribute('aria-pressed', 'false'); micBtn.textContent = t.mic; } };
    micBtn.setAttribute('aria-pressed', 'true'); micBtn.textContent = t.micOn;
  } catch { micBtn.textContent = t.micOff; micBtn.disabled = true; }
});

// The page opens with the example already said: it is understood once, while the town and the sentence stay still.
form.dataset.full = text.value;
if (scrollY < 80 && !calm) later(900, () => { if (document.activeElement !== text && step === 'say') say(text.value, true); });
