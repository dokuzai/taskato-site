import test from 'node:test';
import assert from 'node:assert/strict';
import { find } from '../src/lib/ask.ts';
import { FAQ } from '../src/lib/faq.ts';

const answer = (q: string) => FAQ[find(q, FAQ)]?.q ?? null;

test('every written question finds itself', () => { for (const f of FAQ) assert.equal(answer(f.q), f.q); });
test('other words for the same question', () => {
  assert.equal(answer('cuánto cuesta'), '¿De verdad es gratis para siempre?');
  assert.equal(answer('whatsapp'), '¿Y WhatsApp?');
  assert.equal(answer('¿Se guarda el audio?'), '¿Qué pasa con las notas de voz?');
  assert.equal(answer('está en italiano?'), '¿En qué idiomas está?');
  assert.equal(answer('uso Inmovilla'), '¿Sustituye a mi CRM?');
});
test('no answer is better than a wrong one', () => { assert.equal(answer('receta de paella'), null); assert.equal(answer(''), null); assert.equal(answer('¿?'), null); });
