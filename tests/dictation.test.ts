import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, TEAMS } from '../src/lib/dictation.ts';
import { es } from '../src/i18n/es.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';

const monday = new Date(2027, 0, 4, 9, 0);
const is = (lang: 'es' | 'en' | 'it', text: string, want: Partial<ReturnType<typeof read>>) => {
  const r = read(text, lang, monday);
  assert.deepEqual(Object.fromEntries(Object.keys(want).map((k) => [k, r[k as keyof typeof r]])), want, text);
};

test('the examples on the home page', () => {
  const [visit, call, photos] = es.home.say.examples.map((e) => e[1]);
  is('es', visit, { who: 'Carlos Ruiz', task: 'Enseñar el ático de Goya 14 a la familia Ortega', place: 'Goya 14, ático', when: 'Mañana, 11:00' });
  is('es', call, { who: 'Guadalupe Martínez', task: 'Llamar al señor Pérez', when: 'Hoy, 17:00', place: '' });
  is('es', photos, { who: 'Lucía Fernández', task: 'Hacer las fotos del local de Hortaleza', when: 'Viernes 8' });
});
test('the examples in English', () => {
  const [visit, call, photos] = en.home.say.examples.map((e) => e[1]);
  is('en', visit, { who: 'Charlie Reed', task: 'Show the penthouse at 14 Mill Lane to the Taylor family', place: '14 Mill Lane, penthouse', when: 'Tomorrow, 11:00' });
  is('en', call, { who: 'Josephine Martin', task: 'Call Mr Perry', when: 'Today, 17:00', place: '' });
  is('en', photos, { who: 'Lucy Foster', task: 'Take the photos of the shop on Station Road', place: 'Station Road, shop', when: 'Friday 8' });
});
test('the examples in Italian', () => {
  const [visit, call, photos] = it.home.say.examples.map((e) => e[1]);
  is('it', visit, { who: 'Carlo Ruggeri', task: 'Mostrare l’attico di via Dante 14 alla famiglia Conti', place: 'Via Dante 14, attico', when: 'Domani, 11:00' });
  is('it', call, { who: 'Giuseppina Martini', task: 'Chiamare il signor Pavesi', when: 'Oggi, 17:00', place: '' });
  is('it', photos, { who: 'Lucia Ferrari', task: 'Fare le foto del negozio di via Garibaldi', place: 'Via Garibaldi, negozio', when: 'Venerdì 8' });
});
test('hours said in different ways', () => {
  is('es', 'Lupita, llama al señor Pérez hoy a las 5 y media', { when: 'Hoy, 17:30' });
  is('en', 'Andy, call Mr Perry at half past nine', { who: 'Andrew Miller', when: 'Today, 9:30' });
  is('en', 'Lucy, visit the flat at 14 Mill Lane tomorrow', { when: 'Tomorrow', place: '14 Mill Lane, flat' });
  is('en', 'Charlie, show the house in Oxford on Friday at 10 am to Anna Bell', { when: 'Friday 8, 10:00', task: 'Show the house in Oxford to Anna Bell' });
  is('it', 'Andrea, telefona alla signora Riva dopodomani alle 9 e un quarto', { who: 'Andrea Moretti', task: 'Chiamare la signora Riva', when: 'Mercoledì 6, 9:15' });
  is('it', 'Di\' a Carlo di mostrare la casa di Monza a Paolo Neri alle 16:30', { task: 'Mostrare la casa di Monza a Paolo Neri', when: 'Oggi, 16:30' });
});
test('missing data stays empty', () => {
  is('es', 'Hay que hacer las fotos del local de Hortaleza el viernes', { who: '', task: 'Hacer las fotos del local de Hortaleza', when: 'Viernes 8' });
  is('en', 'Someone has to take the photos of the shop', { who: '', when: '', place: '' });
});
test('free text is kept as the title', () => {
  is('es', 'Lucía, lleva las llaves a la notaría', { task: 'Lleva las llaves a la notaría' });
  is('es', 'Que Andrés compre café', { task: 'Compre café' });
  is('en', 'Ask Lucy to take the keys to the solicitor', { task: 'Take the keys to the solicitor' });
  is('it', 'Lucia, porta le chiavi dal notaio', { task: 'Porta le chiavi dal notaio' });
});
test('every language has a team of four', () => { for (const t of Object.values(TEAMS)) assert.equal(t.length, 4); });
