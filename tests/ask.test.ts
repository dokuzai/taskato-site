import test from 'node:test';
import assert from 'node:assert/strict';
import { find } from '../src/lib/ask.ts';
import { faq } from '../src/lib/faq.ts';
import { es } from '../src/i18n/es.ts';
import { ar } from '../src/i18n/ar.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';
import { tr } from '../src/i18n/tr.ts';
import { ru } from '../src/i18n/ru.ts';
import { el } from '../src/i18n/el.ts';
import { sq } from '../src/i18n/sq.ts';

const LISTS = { es: faq(es), en: faq(en), it: faq(it), tr: faq(tr), ar: faq(ar), ru: faq(ru), el: faq(el), sq: faq(sq) };
const answer = (lang: keyof typeof LISTS, q: string) => LISTS[lang][find(q, LISTS[lang], lang)]?.id ?? null;

test('every written question finds itself', () => { for (const lang of ['es', 'en', 'it', 'tr', 'ar', 'ru', 'el', 'sq'] as const) for (const f of LISTS[lang]) assert.equal(answer(lang, f.q), f.id, f.q); });
test('other words for the same question', () => {
  const cases = {
    es: { 'cuánto cuesta': 'free', whatsapp: 'whatsapp', '¿Se guarda el audio?': 'voice', 'está en italiano?': 'langs', 'uso Inmovilla': 'crm' },
    en: { 'how much is it?': 'free', whatsapp: 'whatsapp', 'do you keep the audio?': 'voice', 'is it in Italian?': 'langs', 'I use Hubspot': 'crm' },
    it: { 'quanto costa': 'free', whatsapp: 'whatsapp', 'si salva l’audio?': 'voice', 'c’è in inglese?': 'langs', 'uso Getrix': 'crm' },
    tr: { 'fiyatı ne kadar?': 'free', whatsapp: 'whatsapp', 'ses kaydı saklanıyor mu?': 'voice', 'Türkçe var mı?': 'langs', 'Fizbot kullanıyorum': 'crm', 'ÜCRETSİZ Mİ?': 'free' },
    ar: { 'كم يكلّف؟': 'free', 'واتساب': 'whatsapp', 'هل تحفظون التسجيل؟': 'voice', 'هل هو بالعربية؟': 'langs', 'أستخدم Bitrix': 'crm', 'كم السعر': 'free' },
    ru: { 'сколько стоит?': 'free', ватсап: 'whatsapp', 'вы храните аудио?': 'voice', 'есть на русском?': 'langs', 'у нас Битрикс24': 'crm', 'какая цена': 'free' },
    el: { 'πόσο κοστίζει;': 'free', whatsapp: 'whatsapp', 'κρατάτε τον ήχο;': 'voice', 'υπάρχει στα ελληνικά;': 'langs', 'έχουμε Hubspot': 'crm', 'ΤΙΜΗ': 'free' },
    sq: { 'sa kushton?': 'free', whatsapp: 'whatsapp', 'e ruani audion?': 'voice', 'është në shqip?': 'langs', 'përdor Hubspot': 'crm', 'çmimi': 'free' },
  };
  for (const lang of ['es', 'en', 'it', 'tr', 'ar', 'ru', 'el', 'sq'] as const) for (const [q, id] of Object.entries(cases[lang])) assert.equal(answer(lang, q), id, q);
});
test('no answer is better than a wrong one', () => {
  for (const q of ['receta de paella', '', '¿?']) assert.equal(answer('es', q), null);
  assert.equal(answer('en', 'paella recipe'), null); assert.equal(answer('it', 'ricetta della carbonara'), null); assert.equal(answer('tr', 'mercimek çorbası tarifi'), null); assert.equal(answer('ar', 'طريقة عمل الكبسة'), null); assert.equal(answer('ru', 'рецепт борща'), null); assert.equal(answer('el', 'συνταγή για μουσακά'), null); assert.equal(answer('sq', 'recetë për byrek'), null);
});
