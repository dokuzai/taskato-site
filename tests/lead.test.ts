// Unit tests for the demo / waitlist form logic. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countries, COUNTRIES, parseLead, notifyEmail, confirmEmail, esc, MIN_FILL_SECONDS } from '../src/lib/lead.ts';

const NOW = 1_800_000_000_000;
const valid = {
  lang: 'es', name: '  Ana   García ', email: 'Ana@Example.COM', company: 'Red Sol', country: 'MX',
  teamSize: '11–30', levels: 'l3', crm: 'EasyBroker', channel: 'WhatsApp', message: 'Hola',
  privacy: 'on', waitlist: 'on', website: '', ts: String(NOW - 10_000),
};

test('accepts a valid submission and normalises it', () => {
  const r = parseLead(valid, NOW);
  assert.ok(r.ok);
  assert.equal(r.lead.name, 'Ana García');
  assert.equal(r.lead.email, 'ana@example.com');
  assert.equal(r.lead.waitlist, true);
});

test('waitlist is opt-in: unchecked box means false', () => {
  const r = parseLead({ ...valid, waitlist: undefined }, NOW);
  assert.ok(r.ok && r.lead.waitlist === false);
});

test('requires name, valid email, known country and privacy consent', () => {
  const r = parseLead({ ...valid, name: 'A', email: 'nope', country: 'Atlantis', privacy: undefined }, NOW);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors).sort(), ['country', 'email', 'name', 'privacy']);
});

test('rejects values outside the select lists', () => {
  const r = parseLead({ ...valid, teamSize: '9999', channel: 'Fax' }, NOW);
  assert.ok(!r.ok && r.errors.teamSize && r.errors.channel);
});

test('answers in the language of the page; the team always reads Spanish', () => {
  const r = parseLead({ ...valid, lang: 'it', name: '' }, NOW);
  assert.ok(!r.ok && r.errors.name === 'Scrivi il tuo nome.');
  const ok = parseLead({ ...valid, lang: 'en', teamSize: '100+' }, NOW);
  assert.ok(ok.ok);
  assert.match(confirmEmail(ok.lead, 'Taskato', 'x@y.z').text, /^Hello Ana,/);
  assert.match(notifyEmail(ok.lead, 'Taskato').text, /País: México\nTamaño del equipo: Más de 100[\s\S]*Idioma: English/);
  assert.equal((parseLead({ ...valid, lang: 'xx' }, NOW) as { lead: { lang: string } }).lead.lang, 'en');
});

test('every language offers the same countries, its own first', () => {
  for (const [lang, first] of [['es', 'España'], ['en', 'United Kingdom'], ['it', 'Italia']] as const) {
    const list = countries(lang);
    assert.equal(list[0][1], first);
    assert.deepEqual(list.map((c) => c[0]).sort(), [...COUNTRIES].sort());
  }
});

test('flags bots: honeypot filled', () => {
  const r = parseLead({ ...valid, website: 'http://spam' }, NOW);
  assert.ok(!r.ok && r.spam);
});

test('flags bots: submitted faster than the minimum fill time, or without a timestamp', () => {
  assert.ok(!parseLead({ ...valid, ts: String(NOW - (MIN_FILL_SECONDS * 1000 - 1)) }, NOW).ok);
  const r = parseLead({ ...valid, ts: '' }, NOW);
  assert.ok(!r.ok && r.spam);
});

test('truncates long input and strips control characters', () => {
  const r = parseLead({ ...valid, message: 'x'.repeat(5000), company: 'Red\u0000Sol' }, NOW);
  assert.ok(r.ok);
  assert.equal(r.lead.message.length, 2000);
  assert.equal(r.lead.company, 'RedSol');
});

test('emails escape HTML from user input', () => {
  const r = parseLead({ ...valid, name: 'Eve <script>alert(1)</script>', message: '<img src=x onerror=1>' }, NOW);
  assert.ok(r.ok);
  const n = notifyEmail(r.lead, 'Taskato');
  assert.ok(!n.html.includes('<script>') && !n.html.includes('<img'));
  assert.ok(n.html.includes('&lt;script&gt;'));
  const c = confirmEmail(r.lead, 'Taskato', 'x@y.z');
  assert.ok(!c.html.includes('<script>'));
});

test('confirmation reflects the waitlist choice', () => {
  const yes = parseLead(valid, NOW), no = parseLead({ ...valid, waitlist: undefined }, NOW);
  assert.ok(yes.ok && no.ok);
  assert.match(confirmEmail(yes.lead, 'P', 'c').text, /También te enviaremos novedades/);
  assert.match(confirmEmail(no.lead, 'P', 'c').text, /No te enviaremos novedades/);
});

test('esc covers the five HTML characters', () => {
  assert.equal(esc(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
});
