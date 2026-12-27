import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read } from '../src/lib/dictation.ts';

const monday = new Date(2027, 0, 4, 9, 0);

test('the sentence on the home page', () => {
  const r = read('Que Carlos enseñe mañana a las once el ático de Goya 14 a la familia Ortega', monday);
  assert.equal(r.who, 'Carlos Ruiz');
  assert.equal(r.task, 'Enseñar el ático de Goya 14 a la familia Ortega');
  assert.equal(r.place, 'Goya 14, ático');
  assert.equal(r.when, 'Mañana, 11:00');
});
test('nicknames, clients and hours in figures', () => {
  const r = read('Lupita, llama al señor Pérez hoy a las 5 y media para confirmar la oferta', monday);
  assert.equal(r.who, 'Guadalupe Martínez');
  assert.equal(r.task, 'Llamar al señor Pérez');
  assert.equal(r.when, 'Hoy, 17:30');
});
test('a weekday means the next one, and missing data stays empty', () => {
  const r = read('Hay que hacer las fotos del local de Hortaleza el viernes', monday);
  assert.equal(r.who, '');
  assert.equal(r.task, 'Hacer las fotos del local de Hortaleza');
  assert.equal(r.when, 'Viernes 8');
});
test('free text is kept as the title', () => {
  assert.equal(read('Lucía, lleva las llaves a la notaría', monday).task, 'Lleva las llaves a la notaría');
});
