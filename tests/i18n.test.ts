import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { es } from '../src/i18n/es.ts';
import { ar } from '../src/i18n/ar.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';
import { tr } from '../src/i18n/tr.ts';
import { ru } from '../src/i18n/ru.ts';
import { el } from '../src/i18n/el.ts';
import { sq } from '../src/i18n/sq.ts';
import { FALLBACK, HIDDEN, PAGE_IDS, pageAt, ROUTES } from '../src/i18n/routes.ts';
import { LANGS } from '../src/i18n/lang.ts';
import { MOVED } from '../src/i18n/moved.ts';
import { PRO_ROUTES } from '../src/pro/routes.ts';

/** Every text with its path, and what must match between languages: placeholders and links. */
const texts = (o: unknown, at = ''): [string, string][] => (typeof o === 'string' ? [[at, o]] : Object.entries(o as object).flatMap(([k, v]) => texts(v, `${at}.${k}`)));
const marks = (s: string) => [...s.matchAll(/\{\w+\}|<\/?\w+[^>]*>/g)].map((m) => m[0]).sort().join(' ');
const DICT = { es, en, it, tr, ar, ru, el, sq };

test('English, Italian, Turkish, Arabic, Russian, Greek and Albanian have every text, with the same gaps and links', () => {
  const base = texts(es);
  for (const other of [en, it, tr, ar, ru, el, sq]) {
    const t = texts(other);
    assert.deepEqual(t.map((x) => x[0]), base.map((x) => x[0]));
    t.forEach(([at, s], i) => { assert.ok(s.trim(), at); assert.equal(marks(s), marks(base[i][1]), at); });
  }
});
test('each page has one address per language', () => {
  const all = PAGE_IDS.flatMap((id) => LANGS.map((l) => ROUTES[id][l]));
  assert.equal(new Set(all).size, all.length);
  for (const p of all) assert.match(p, /^\/([a-z0-9-]+\/)*$/);
  assert.deepEqual(pageAt('/it/prezzi/'), { id: 'pricing', lang: 'it' });
});
test('titles and descriptions fit in a search result', () => {
  for (const lang of LANGS) for (const id of PAGE_IDS.filter((p) => !HIDDEN.includes(p))) {
    const { title, desc } = DICT[lang].pages[id], full = id === 'home' ? title : `${title} · Taskato`;
    assert.ok(full.length <= 62, `${lang} ${id}: ${full.length} ${full}`);
    assert.ok(desc.length >= 70 && desc.length <= 165, `${lang} ${id}: ${desc.length}`);
  }
});
test('Google reads one site with one name, at its root', () => {
  const base = readFileSync(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');
  assert.match(base, /'@type': 'WebSite', '@id': `\$\{at\('home', FALLBACK\)\}#site`[^\n]*url: at\('home', FALLBACK\)/);
  assert.equal(ROUTES.home[FALLBACK], '/');
});
test('the addresses from when Spanish was at the root lead to the same page', () => {
  const live = new Set([ROUTES, PRO_ROUTES].flatMap((all) => Object.values(all).flatMap((r) => Object.values(r) as string[])));
  for (const [from, to] of Object.entries(MOVED)) { assert.ok(!live.has(from), from); assert.ok(live.has(to), to); }
  assert.equal(MOVED['/en/'], '/');
  assert.equal(MOVED['/en/pricing/'], '/pricing/');
  assert.equal(MOVED['/legal/privacidad/'], '/es/legal/privacidad/');
  assert.equal(MOVED['/pro/obras/'], '/es/pro/obras/');
});
