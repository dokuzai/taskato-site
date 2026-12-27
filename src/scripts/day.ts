// The home page: one working day in a town. Scrolling moves the camera and the clock;
// what is dictated in the first screen travels through the buildings as sound.
import { City, blend, mistAt, onRoute, type Shot } from '../lib/city/engine';
import { at, type Place } from '../lib/city/town';
import { clamp, smooth, type V3 } from '../lib/city/math';
import { read, type Reading } from '../lib/dictation';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector(s) as T;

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
const root = document.documentElement;
const pins = Object.fromEntries([...document.querySelectorAll<HTMLElement>('[data-pin]')].map((p) => [p.dataset.pin!, p]));
const arc = $<SVGPathElement>('[data-arc]');

let city: City | null = null;
try { city = new City(canvas); } catch { root.classList.add('no-city'); }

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
  const tall = innerHeight > innerWidth * 1.05;
  if (!tall) return { ...s, shift: first ? [0.1, 0] : [0.3, 0.02] };
  const k = [1.05, 1.85, 1.3, 1.3, 1.7, 1.3][i]; // two people at once need more distance
  return { ...s, eye: s.look.map((l, i) => l + (s.eye[i] - l) * k) as V3, fov: s.fov * 1.12, shift: [0, i === 1 || i === 4 ? -0.12 : i === 5 ? -0.16 : first ? 0.06 : 0.02] };
}

/* ---------- the header, over whatever is under it ---------- */

const top = $('.top'), under = [...document.querySelectorAll<HTMLElement>('[data-top]')];
function header() {
  const s = under.find((el) => { const b = el.getBoundingClientRect(); return b.top <= 36 && b.bottom > 36; });
  const name = s?.dataset.top ?? (root.classList.contains('night') ? 'on-sky-night' : '');
  for (const c of ['on-light', 'on-ink', 'on-night', 'on-sky-night', 'away']) top.classList.toggle(c, c === name);
}
addEventListener('scroll', header, { passive: true });

/* ---------- sound ---------- */

let level: () => number = () => 0;
let sway = 0; // how much of the sound the buildings feel
let heardAt = 0;
const bars = [...document.querySelectorAll<HTMLElement>('[data-wave] i')];
const trail = new Float32Array(bars.length);

/* ---------- drawing ---------- */

let sent = 0; // when the order left the office, for the arc and the pin
let mistNow = '';
const warm: number[] = []; // the first frames, drawn before anyone sees them
let last = 0, slow = 0, eased = -1, clock = 0;

function pin(name: string, p: V3 | null) {
  const el = pins[name], xy = p && city!.toScreen(p);
  el.classList.toggle('in', !!xy);
  el.classList.toggle('flip', !!xy && xy.x > innerWidth - 230);
  if (xy) el.style.transform = `translate(${xy.x.toFixed(1)}px,${xy.y.toFixed(1)}px)`;
}

function frame(now: number) {
  const m = moment();
  stage.classList.toggle('off', !m.seen);
  if (!m.seen || !city) return;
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
  pin('oficina', near && ((p > 0.6 && p < 1.45) || (p > 3.6 && p < 4.5)) ? at('oficina') : null);
  pin('goya', near && p > 1.55 && p < 3.5 ? at('goya') : null);
  pin('encargo', near && p < 0.5 && since > 0.9 ? at('encargo') : null);
  if (innerWidth > 820) pins.encargo.classList.add('flip'); // the card is on its right
  pin('carlos', near && p > 0.6 && p < 3.3 && walk < 0.995 ? (walk > 0 ? onRoute(walk) : at('serrano')) : null);
  pin('hortaleza', near && p > 3.6 && p < 4.5 ? at('hortaleza') : null);
  pin('direccion', near && p > 4.55 ? at('direccion') : null);

  let a: Place | null = null, to: Place = 'goya', k = 0;
  if (near && p > 0.6 && p < 1.4) { a = 'oficina'; to = 'serrano'; k = smooth(0.6, 0.95, p); }
  else if (near && p > 3.65 && p < 4.4) { a = 'hortaleza'; to = 'oficina'; k = smooth(3.65, 3.95, p); }
  arc.classList.toggle('wait', a === 'hortaleza');
  if (a && k > 0) {
    const A = at(a), B = at(to), n = 28, pts: string[] = [];
    for (let j = 0; j <= n * k; j++) {
      const q = j / n, xy = city.toScreen([A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q + Math.sin(q * Math.PI) * 9, A[2] + (B[2] - A[2]) * q]);
      if (xy) pts.push(`${xy.x.toFixed(1)} ${xy.y.toFixed(1)}`);
    }
    arc.setAttribute('d', pts.length > 1 ? 'M' + pts.join('L') : '');
  } else if (near && since > 0 && p < 0.5) {
    // The visitor's task flies out of the card and into the town.
    const c = form.getBoundingClientRect(), side = innerWidth > 820, B = city.toScreen(at('encargo'))!;
    const A = side ? { x: c.left, y: c.top + 40 } : { x: c.left + c.width / 2, y: c.top }, up = side ? 110 : 150, pts: string[] = [];
    for (let q = 0; q <= smooth(0, 1, since) + 0.001; q += 0.04) pts.push(`${(A.x + (B.x - A.x) * q).toFixed(1)} ${(A.y + (B.y - A.y) * q - Math.sin(q * Math.PI) * up).toFixed(1)}`);
    arc.setAttribute('d', 'M' + pts.join('L'));
  } else arc.setAttribute('d', '');

  chapters.forEach((c, j) => c.classList.toggle('on', j <= Math.round(p) && near));

  // Give up sharpness before smoothness.
  // Never so far that the windows shimmer, and only while the camera travels, when the change can't be seen.
  // Phones saving battery draw 30 times a second: that is not slow.
  if (dt > 42 && dt < 100) slow++; else if (slow > 0) slow -= 0.5;
  if (slow > 30 && city.scale > 1.25 && Math.abs(want - eased) > 0.02) { city.scale = 1.25; slow = 0; }

  // The town appears once it is running evenly, already at the sharpness it will keep.
  if (!stage.classList.contains('ready')) {
    warm.push(dt);
    if (calm || warm.length > 9) {
      if (!calm && warm.slice(3).sort((a, b) => a - b)[3] > 42) city.scale = Math.min(city.scale, 1.25);
      requestAnimationFrame(() => stage.classList.add('ready'));
    }
  }
}

let running = 0;
function loop(now: number) { frame(now); running = requestAnimationFrame(loop); }
function start() { cancelAnimationFrame(running); if (!document.hidden) { last = performance.now(); running = requestAnimationFrame(loop); } }
if (city) {
  if (calm) {
    // No motion of its own: the town is drawn again only when the page moves.
    let due = 0;
    const once = () => { due ||= requestAnimationFrame((n) => { due = 0; frame(n); }); };
    addEventListener('scroll', once, { passive: true }); addEventListener('resize', once); document.addEventListener('taskato:draw', once); once();
  } else { start(); document.addEventListener('visibilitychange', start); }
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(running); city = null; root.classList.add('no-city'); });
} else {
  addEventListener('scroll', () => chapters.forEach((c) => c.classList.toggle('on', c.getBoundingClientRect().top < innerHeight * 0.6)), { passive: true });
}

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
  go.textContent = { say: 'Crear la tarea', check: 'Confirmar y enviar', sent: 'Encargar otra cosa' }[next];
  if (next === 'say') { status.textContent = ''; ask.hidden = true; go.disabled = false; }
}

function understand() {
  form.classList.remove('talking');
  order = read(text.value);
  const f = order as unknown as Record<string, string>;
  const empty: Record<string, string> = { who: 'Falta elegir', when: 'Sin fecha', place: 'Sin dirección' };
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
  sent = calm ? 1 : performance.now();
  go.disabled = true;
  if (innerWidth <= 820) form.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
  later(calm ? 0 : 1100, () => { status.textContent = `${who} ya tiene la tarea. Es una prueba: aquí no se envía nada.`; go.disabled = false; document.dispatchEvent(new Event('taskato:draw')); });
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
if (!city || calm || !navigator.mediaDevices?.getUserMedia) micBtn.hidden = true;
micBtn.addEventListener('click', async () => {
  if (mic) return mic.stop();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new AudioContext(), meter = ac.createAnalyser(), data = new Float32Array(meter.fftSize = 512);
    ac.createMediaStreamSource(stream).connect(meter);
    stop(); sway = 1;
    level = () => { meter.getFloatTimeDomainData(data); let s = 0; for (const v of data) s += v * v; return clamp(Math.sqrt(s / data.length) * 7); };
    mic = { stop() { stream.getTracks().forEach((t) => t.stop()); void ac.close(); mic = null; level = () => 0; micBtn.setAttribute('aria-pressed', 'false'); micBtn.textContent = 'Mueve la ciudad con tu voz'; } };
    micBtn.setAttribute('aria-pressed', 'true'); micBtn.textContent = 'Habla: la ciudad te oye. No se graba. Parar';
  } catch { micBtn.textContent = 'El micrófono no está disponible en este navegador'; micBtn.disabled = true; }
});

// The page opens with the example already said: it is understood once, while the town and the sentence stay still.
form.dataset.full = text.value;
if (scrollY < 80 && !calm) later(900, () => { if (document.activeElement !== text && step === 'say') say(text.value, true); });
