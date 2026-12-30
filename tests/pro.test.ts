import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAINS, clock, plan } from '../src/pro/plan.ts';
import { people, ROOMS, SEAT, stateOf, STORY, TABLES, turns, whereIs, type Choice } from '../src/pro/day.ts';
import { PRO_FOUND, PRO_LANGS, PRO_PAGES, PRO_ROUTES, proPageAt, proPath, tradeOf, TRADES } from '../src/pro/routes.ts';
import { planFor, PLANS } from '../src/pro/price.ts';
import { PHOTO } from '../src/pro/ready.ts';
import { PRO_TEXT } from '../src/pro/text.ts';
import { forTrade } from '../src/pro/trades.ts';
import { pageAt, ROUTES } from '../src/i18n/routes.ts';
import { existsSync } from 'node:fs';
import { notifyEmail, parseLead } from '../src/lib/lead.ts';

const { deadline: ARRIVE, last: LAST_OUT } = CHAINS.rentals;
const texts = (o: unknown, at = ''): [string, string][] => (typeof o === 'string' ? [[at, o]] : Object.entries(o as object).flatMap(([k, v]) => texts(v, `${at}.${k}`)));
const marks = (s: string) => [...s.matchAll(/\{\w+\}|<\/?\w+[^>]*>/g)].map((m) => m[0]).sort().join(' ');

test('Taskato Pro says the same in its three languages', () => {
  for (const trade of TRADES) for (const l of PRO_LANGS) {
    const base = texts(forTrade(PRO_TEXT.es, 'es', trade)), t = texts(forTrade(PRO_TEXT[l], l, trade));
    assert.deepEqual(t.map((x) => x[0]), base.map((x) => x[0]));
    t.forEach(([at, s], i) => { assert.ok(s.trim(), at); assert.equal(marks(s), marks(base[i][1]), at); });
  }
});
test('its titles and descriptions fit in a search result', () => {
  for (const l of PRO_LANGS) for (const id of PRO_FOUND) {
    const trade = tradeOf(id), { title, desc } = trade ? forTrade(PRO_TEXT[l], l, trade).pages.home : PRO_TEXT[l].pages.contact;
    assert.ok(title.length <= 62, `${l} ${id}: ${title.length}`);
    assert.ok(desc.length >= 70 && desc.length <= 165, `${l} ${id}: ${desc.length}`);
  }
});
test('its addresses are its own, and keep the language of the visitor', () => {
  const taken = new Set(Object.values(ROUTES).flatMap((r) => Object.values(r)));
  for (const id of PRO_PAGES) for (const l of PRO_LANGS) {
    assert.ok(!taken.has(PRO_ROUTES[id][l]));
    assert.deepEqual(proPageAt(PRO_ROUTES[id][l]), { id, lang: l });
    assert.equal(pageAt(PRO_ROUTES[id][l]).lang, l);
  }
  assert.equal(proPath('home', 'tr'), '/en/pro/');
});
test('a late check-out moves the whole chain', () => {
  const p = plan(11);
  assert.deepEqual([clock(p.clean[0]), clock(p.prep[0]), clock(p.prep[1]), p.slack], ['11:15', '13:45', '14:15', 45]);
  assert.equal(plan(11.75).slack, 0);
  assert.equal(plan(12.5).slack, -45);
  assert.ok(plan(12.5, true).slack > 0);
  assert.ok(plan(LAST_OUT, true).prep[1] > ARRIVE);
});
const CHOICES: Choice[] = [10, 11, 12, 13, LAST_OUT].flatMap((out) => [{ out, two: false }, { out, two: true }]);
test('each flat goes from leaving to cleaning to ready to guests, and by night all have guests', () => {
  for (const c of CHOICES) {
    const list = turns(c);
    for (const r of ROOMS) {
      let seen = '';
      for (let h = 8; h <= 22; h += 0.05) { const s = stateOf(r.n, h, list); if (!seen.endsWith(s)) seen += s; }
      assert.equal(seen, list.some((t) => t.n === r.n) ? 'ocrg' : 'g', `${r.n}`);
    }
  }
});
test('nobody is in two places, and guests never walk in on a cleaning', () => {
  for (const c of CHOICES) {
    for (const p of people(c)) for (let i = 1; i < p.stops.length; i++) assert.ok(p.stops[i].a >= p.stops[i - 1].b, `${p.id} ${c.out} ${c.two}`);
    for (const t of turns(c)) assert.ok(t.in > t.ready && t.clean[0] > t.out);
  }
});
test('the lift carries one floor at a time on the Saturday as it is told', () => {
  for (const two of [false, true]) {
    const all = people({ out: 12, two });
    for (let h = 8; h < 22; h += 0.02) {
      const riding = all.map((p) => whereIs(p, h)).filter((n) => n.ride && n.seen).map((n) => n.p[1]);
      assert.ok(Math.max(...riding) - Math.min(...riding) < 0.2 || !riding.length, `${clock(h)}`);
    }
  }
});
test('204 is cleaned by the person the plan says, at the hour it says', () => {
  const c = { out: 12, two: false }, t = turns(c).find((x) => x.n === STORY)!, giulia = people(c).find((p) => p.id === 'giulia')!;
  assert.equal(whereIs(giulia, t.clean[0] + 0.1).act, 'clean');
});
test('a message from Taskato Pro is told apart', () => {
  const form = { name: 'Ana García', email: 'ana@example.com', country: 'ES', privacy: 'on', ts: '1799999990000' };
  const pro = parseLead({ ...form, product: 'pro' }, 1_800_000_000_000), plain = parseLead(form, 1_800_000_000_000);
  assert.ok(pro.ok && pro.lead.pro && plain.ok && !plain.lead.pro);
  assert.match(notifyEmail(pro.lead, 'Taskato Pro').html, /web de Taskato Pro/);
});
test('its styles stay on its own pages', () => {
  const css = readFileSync(new URL('../src/pro/pro.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
  for (const [, sel] of css.matchAll(/([^{};]+)\{/g)) if (!sel.trim().startsWith('@')) for (const one of sel.split(/,(?![^([]*[)\]])/)) assert.match(one, /\.pro\b(?!-)/, sel.trim());
});
test('no page lets the browser darken it: the town would stay light under dark words', () => {
  for (const f of ['../src/layouts/Base.astro', '../src/pro/Layout.astro']) assert.match(readFileSync(new URL(f, import.meta.url), 'utf8'), /<meta name="color-scheme" content="only light" \/>/);
  assert.match(readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8'), /html\{color-scheme:only light/);
});
test('at breakfast nobody sits inside somebody else', () => {
  const seats = TABLES.flatMap((t) => [-1, 1].map((s) => ({ b: t.b, x: t.b * 3.5 + t.u + s * SEAT, w: t.w })));
  seats.forEach((a, i) => seats.slice(i + 1).forEach((b) => assert.ok(Math.abs(a.x - b.x) > 0.62 || Math.abs(a.w - b.w) > 0.5, `${a.x} ${b.x}`)));
});
test('the page of the notebook ends in tasks, with one thing left for Elena to choose', () => {
  for (const trade of TRADES) for (const l of PRO_LANGS) {
    const p = forTrade(PRO_TEXT[l], l, trade), { lines } = p.hours.find((h) => h.page)!.page!;
    assert.equal(lines.filter((x) => x[3] === 'ask').length, 1);
    for (const [hand] of lines) assert.ok(hand.length <= 28, `it runs out of the page on a phone: ${hand}`);
    assert.ok(p.hours.at(-1)!.card.rows.some((r) => r[1] === String(lines.length)), 'the evening counts the tasks of the page');
  }
});
test('each language has its own screens of the app', () => {
  for (const l of PRO_LANGS) PRO_TEXT[l].screens.items.forEach((_, i) => assert.ok(existsSync(new URL(`../public/img/pro/app-${l}-${i + 1}.webp`, import.meta.url))));
});
test('what is not tried yet stays off the page', () => {
  assert.equal(PHOTO, false);
});
test('the question on the price says the same as the plans', () => {
  for (const l of PRO_LANGS) {
    const said = PRO_TEXT[l].faq.items.map(([, a]) => a).find((a) => /49/.test(a))!;
    for (const n of PLANS.flatMap((x) => [x.euros, x.people, x.flats]).filter((n) => n > 1)) assert.match(said, new RegExp(`\\b${n}\\b`));
  }
});
test('the plan follows the flats', () => {
  assert.deepEqual([1, 2, 15, 16, 40].map((n) => planFor(n)?.euros), [0, 49, 49, 99, 99]);
  assert.equal(planFor(41), null);
});

test('for the other trades the price counts people, and says the same as the plans', () => {
  assert.deepEqual([5, 6, 10, 11, 30].map((n) => planFor(n, 'people')?.euros), [0, 49, 49, 99, 99]);
  assert.equal(planFor(31, 'people'), null);
  for (const trade of TRADES) if (trade !== 'rentals') for (const l of PRO_LANGS) {
    const said = forTrade(PRO_TEXT[l], l, trade).faq.items.map(([, a]) => a).find((a) => /49/.test(a))!;
    for (const n of PLANS.flatMap((x) => [x.euros, x.people]).filter((n) => n > 1)) assert.match(said, new RegExp(`\\b${n}\\b`));
  }
});
test('no other trade is promised what only holiday flats have', () => {
  for (const trade of TRADES) if (trade !== 'rentals') for (const l of PRO_LANGS) assert.doesNotMatch(JSON.stringify(forTrade(PRO_TEXT[l], l, trade)), /Airbnb/, `${trade} ${l}`);
});
test('every trade opens with somebody about to wait, and a second person saves the day', () => {
  for (const trade of TRADES) {
    const k = CHAINS[trade];
    assert.ok(plan(k.out, false, k).slack < 0 && plan(k.out, true, k).slack >= 0, trade);
    assert.ok(plan(k.last, true, k).prep[1] <= k.close && k.open <= k.out - 1, trade);
  }
});
test('the trade of whoever writes reaches us, and only if it is one of ours', () => {
  const form = { name: 'Ana García', email: 'ana@example.com', country: 'ES', privacy: 'on', ts: '1799999990000', product: 'pro' }, at = 1_800_000_000_000;
  const asked = (trade: string) => { const r = parseLead({ ...form, trade }, at); assert.ok(r.ok); return r.lead; };
  assert.match(notifyEmail(asked('restaurant'), 'Taskato Pro').text, /Oficio: Restaurante/);
  assert.equal(asked('<b>').trade, '');
  assert.doesNotMatch(notifyEmail(asked(''), 'Taskato Pro').text, /Oficio/);
});
