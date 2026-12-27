import test from 'node:test';
import assert from 'node:assert/strict';
import { ARRIVE, clock, DAY, LAST_OUT, plan, TALK } from '../src/pro/plan.ts';
import { PRO_FOUND, PRO_LANGS, PRO_PAGES, PRO_ROUTES, proPageAt, proPath } from '../src/pro/routes.ts';
import { PRO_TEXT } from '../src/pro/text.ts';
import { pageAt, ROUTES } from '../src/i18n/routes.ts';
import { notifyEmail, parseLead } from '../src/lib/lead.ts';

const texts = (o: unknown, at = ''): [string, string][] => (typeof o === 'string' ? [[at, o]] : Object.entries(o as object).flatMap(([k, v]) => texts(v, `${at}.${k}`)));
const marks = (s: string) => [...s.matchAll(/\{\w+\}|<\/?\w+[^>]*>/g)].map((m) => m[0]).sort().join(' ');

test('Taskato Pro says the same in its three languages', () => {
  const base = texts(PRO_TEXT.es);
  for (const l of PRO_LANGS) {
    const t = texts(PRO_TEXT[l]);
    assert.deepEqual(t.map((x) => x[0]), base.map((x) => x[0]));
    t.forEach(([at, s], i) => { assert.ok(s.trim(), at); assert.equal(marks(s), marks(base[i][1]), at); });
  }
});
test('its titles and descriptions fit in a search result', () => {
  for (const l of PRO_LANGS) for (const id of PRO_FOUND) {
    const { title, desc } = PRO_TEXT[l].pages[id];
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
test('every hour gives a state to each of the eight houses', () => {
  assert.equal(DAY.length, TALK.length);
  for (const d of DAY) assert.match(d, /^[gocr]{8}$/);
});
test('a message from Taskato Pro is told apart', () => {
  const form = { name: 'Ana García', email: 'ana@example.com', country: 'ES', privacy: 'on', ts: '1799999990000' };
  const pro = parseLead({ ...form, product: 'pro' }, 1_800_000_000_000), plain = parseLead(form, 1_800_000_000_000);
  assert.ok(pro.ok && pro.lead.pro && plain.ok && !plain.lead.pro);
  assert.match(notifyEmail(pro.lead, 'Taskato Pro').html, /web de Taskato Pro/);
});
