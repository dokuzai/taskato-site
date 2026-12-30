// Contact form: field definitions, validation and the emails sent through Resend.
// Pure functions (no I/O) so they can be tested without network access.

import { TRADES } from '../pro/routes.ts';
import { dirOf, fill, LANG_NAME, LANGS, region, type Lang } from '../i18n/lang.ts';

/** ISO codes: the form shows each country in the visitor's language. «XX» is any other. */
export const COUNTRIES = [
  'ES', 'IT', 'MX', 'CO', 'AR', 'CL', 'PE', 'EC', 'UY', 'PY', 'BO', 'VE', 'GT', 'CR', 'PA', 'DO', 'PR', 'SV', 'HN', 'NI', 'BR',
  'TR', 'CY', 'GB', 'IE', 'US', 'CA', 'AU', 'PT', 'FR', 'DE', 'AT', 'CH', 'BE', 'NL', 'MT', 'SM', 'AD', 'AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB', 'MA', 'RU', 'BY', 'KZ', 'AM', 'AZ', 'GE', 'KG', 'MD', 'RS', 'TJ', 'UZ', 'GR', 'AL', 'XK', 'MK', 'ME', 'XX',
] as const;
/** Where most visitors in each language are: these go first in the list. */
const NEAR: Record<Lang, string[]> = { es: ['ES', 'MX', 'CO', 'AR', 'CL', 'PE'], en: ['GB', 'IE', 'US'], it: ['IT', 'CH', 'SM'], tr: ['TR', 'CY', 'DE'], ar: ['AE', 'SA', 'QA', 'KW', 'BH', 'OM'], ru: ['RU', 'KZ', 'BY', 'AE', 'CY', 'GE'], el: ['GR', 'CY', 'DE'], sq: ['AL', 'XK', 'MK', 'ME', 'IT'] };
const OTHER: Record<Lang, string> = { es: 'Otro', en: 'Other', it: 'Altro', tr: 'Diğer', ar: 'بلد آخر', ru: 'Другая', el: 'Άλλη', sq: 'Tjetër' };
export const countryName = (code: string, lang: Lang) => (code === 'XX' ? OTHER[lang] : new Intl.DisplayNames(region(lang), { type: 'region' }).of(code)!);
export const countries = (lang: Lang): [string, string][] => {
  const rest = COUNTRIES.filter((c) => c !== 'XX' && !NEAR[lang].includes(c)).map((c) => [c, countryName(c, lang)] as [string, string]).sort((a, b) => a[1].localeCompare(b[1], lang));
  return [...NEAR[lang].map((c) => [c, countryName(c, lang)] as [string, string]), ...rest, ['XX', OTHER[lang]]];
};

type Choice = Record<string, Record<Lang, string>>;
const same = (s: string) => ({ es: s, en: s, it: s, tr: s, ar: s, ru: s, el: s, sq: s });
export const TEAM_SIZES: Choice = { 1: { es: 'Solo yo', en: 'Just me', it: 'Solo io', tr: 'Yalnızca ben', ar: 'أنا فقط', ru: 'Только я', el: 'Μόνο εγώ', sq: 'Vetëm unë' }, '2–10': same('2–10'), '11–30': same('11–30'), '31–100': same('31–100'), '100+': { es: 'Más de 100', en: 'More than 100', it: 'Più di 100', tr: '100’den fazla', ar: 'أكثر من 100', ru: 'Больше 100', el: 'Πάνω από 100', sq: 'Më shumë se 100' } };
export const LEVELS: Choice = { l1: { es: '1 (agentes)', en: '1 (agents)', it: '1 (agenti)', tr: '1 (danışmanlar)', ar: '1 (وسطاء)', ru: '1 (агенты)', el: '1 (συνεργάτες)', sq: '1 (agjentë)' }, l2: { es: '2 (manager y agentes)', en: '2 (manager and agents)', it: '2 (responsabile e agenti)', tr: '2 (yönetici ve danışmanlar)', ar: '2 (مدير ووسطاء)', ru: '2 (руководитель и агенты)', el: '2 (υπεύθυνος και συνεργάτες)', sq: '2 (drejtues dhe agjentë)' }, l3: same('3'), l4: { es: '4 o más', en: '4 or more', it: '4 o più', tr: '4 ya da daha fazla', ar: '4 أو أكثر', ru: '4 и больше', el: '4 ή περισσότερα', sq: '4 ose më shumë' } };
export const CHANNELS: Choice = { Telegram: same('Telegram'), WhatsApp: same('WhatsApp'), any: { es: 'Indiferente', en: 'No preference', it: 'Indifferente', tr: 'Fark etmez', ar: 'لا فرق', ru: 'Без разницы', el: 'Δεν έχω προτίμηση', sq: 'S’ka rëndësi' } };

/** What the form says next to a field that needs fixing. The page and the server use the same words. */
export const ERRORS: Record<Lang, { name: string; email: string; country: string; privacy: string; value: string }> = {
  es: { name: 'Indica tu nombre.', email: 'Indica un correo electrónico válido.', country: 'Elige tu país.', privacy: 'Debes aceptar la política de privacidad para que podamos responderte.', value: 'Valor no válido.' },
  en: { name: 'Tell us your name.', email: 'Enter a valid email address.', country: 'Choose your country.', privacy: 'You need to accept the privacy policy so that we can reply to you.', value: 'Invalid value.' },
  it: { name: 'Scrivi il tuo nome.', email: 'Scrivi un indirizzo email valido.', country: 'Scegli il tuo paese.', privacy: 'Devi accettare l’informativa sulla privacy perché possiamo risponderti.', value: 'Valore non valido.' },
  tr: { name: 'Adınızı yazın.', email: 'Geçerli bir e-posta adresi yazın.', country: 'Ülkenizi seçin.', privacy: 'Size yanıt verebilmemiz için gizlilik politikasını kabul etmeniz gerekir.', value: 'Geçersiz değer.' },
  ar: { name: 'اكتب اسمك.', email: 'اكتب بريدًا إلكترونيًا صحيحًا.', country: 'اختر بلدك.', privacy: 'عليك قبول سياسة الخصوصية حتى نتمكن من الردّ عليك.', value: 'قيمة غير صحيحة.' },
  ru: { name: 'Напишите ваше имя.', email: 'Укажите правильный адрес почты.', country: 'Выберите страну.', privacy: 'Чтобы мы могли ответить, нужно принять политику конфиденциальности.', value: 'Неверное значение.' },
  el: { name: 'Γράψτε το όνομά σας.', email: 'Γράψτε μια έγκυρη διεύθυνση email.', country: 'Επιλέξτε τη χώρα σας.', privacy: 'Για να σας απαντήσουμε, πρέπει να αποδεχτείτε την πολιτική απορρήτου.', value: 'Μη έγκυρη τιμή.' },
  sq: { name: 'Shkruani emrin tuaj.', email: 'Shkruani një adresë email të vlefshme.', country: 'Zgjidhni shtetin.', privacy: 'Që t’ju përgjigjemi, duhet të pranoni politikën e privatësisë.', value: 'Vlerë e pavlefshme.' },
};

export type Lead = {
  /** Written from the pages of Taskato Pro. */
  pro: boolean;
  /** The trade they were looking at there. */
  trade: string;
  lang: Lang; name: string; email: string; company: string; country: string; teamSize: string; levels: string;
  crm: string; channel: string; message: string; waitlist: boolean;
};

export type LeadResult = { ok: true; lead: Lead } | { ok: false; errors: Record<string, string>; spam?: boolean };

/** Minimum seconds between page render and submit: faster than this is almost certainly a bot. */
export const MIN_FILL_SECONDS = 3;

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const clean = (v: unknown, max: number) =>
  String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
const oneOf = <T extends readonly string[]>(list: T, v: string) => (list as readonly string[]).includes(v);

/** Validate the submitted form. `now` is injectable for tests. */
export function parseLead(form: Record<string, unknown>, now = Date.now()): LeadResult {
  // Honeypot: a field hidden from people. Any value means a bot.
  if (clean(form.website, 200)) return { ok: false, errors: {}, spam: true };
  const started = Number(clean(form.ts, 20) || NaN);
  if (!Number.isFinite(started) || started <= 0 || now - started < MIN_FILL_SECONDS * 1000) return { ok: false, errors: {}, spam: true };

  const lang = LANGS.find((l) => l === form.lang) ?? 'es', say = ERRORS[lang];
  const lead: Lead = {
    lang,
    pro: form.product === 'pro',
    trade: form.product === 'pro' ? [...TRADES, 'other'].find((t) => t === form.trade) ?? '' : '',
    name: clean(form.name, 100).replace(/\s+/g, ' '),
    email: clean(form.email, 254).toLowerCase(),
    company: clean(form.company, 150),
    country: clean(form.country, 60),
    teamSize: clean(form.teamSize, 30),
    levels: clean(form.levels, 30),
    crm: clean(form.crm, 100),
    channel: clean(form.channel, 30),
    message: clean(form.message, 2000),
    waitlist: form.waitlist === 'on' || form.waitlist === true || form.waitlist === 'true',
  };
  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = say.name;
  if (!EMAIL_RE.test(lead.email)) errors.email = say.email;
  if (!oneOf(COUNTRIES, lead.country)) errors.country = say.country;
  if (lead.teamSize && !Object.hasOwn(TEAM_SIZES, lead.teamSize)) errors.teamSize = say.value;
  if (lead.levels && !Object.hasOwn(LEVELS, lead.levels)) errors.levels = say.value;
  if (lead.channel && !Object.hasOwn(CHANNELS, lead.channel)) errors.channel = say.value;
  if (!(form.privacy === 'on' || form.privacy === true || form.privacy === 'true'))
    errors.privacy = say.privacy;
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const ROWS: [keyof Lead, string][] = [
  ['name', 'Nombre'], ['email', 'Correo'], ['company', 'Empresa / red'], ['country', 'País'],
  ['teamSize', 'Tamaño del equipo'], ['levels', 'Niveles de jerarquía'], ['crm', 'CRM'],
  ['channel', 'Canal preferido'], ['lang', 'Idioma'], ['waitlist', 'Novedades por correo'], ['message', 'Mensaje'],
];
/** The team reads every message in Spanish, whatever language it was written in. */
const val = (l: Lead, k: keyof Lead) => {
  if (k === 'waitlist') return l.waitlist ? 'Sí (consentimiento dado)' : 'No';
  if (k === 'lang') return LANG_NAME[l.lang];
  if (k === 'country') return countryName(l.country, 'es');
  const v = String(l[k] || '—');
  return ({ teamSize: TEAM_SIZES, levels: LEVELS, channel: CHANNELS } as Partial<Record<keyof Lead, Choice>>)[k]?.[v]?.es ?? v;
};

const TRADE: Record<string, string> = { rentals: 'Apartamentos turísticos', hotel: 'Hotel', restaurant: 'Restaurante', cleaning: 'Limpieza', building: 'Reformas', service: 'Asistencia técnica', other: 'Otro' };
/** Internal notification to the team. */
export function notifyEmail(l: Lead, product: string) {
  const subject = `Nuevo mensaje: ${l.name}${l.company ? ` (${l.company})` : ''} · ${countryName(l.country, 'es')}`.slice(0, 180);
  const rows = [...(l.trade ? [['Oficio', TRADE[l.trade]]] : []), ...ROWS.map(([k, t]) => [t, val(l, k)])];
  const text = rows.map(([t, v]) => `${t}: ${v}`).join('\n');
  const html = `<h2 style="font-family:sans-serif">Nuevo mensaje desde la web de ${esc(product)}</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows.map(
    ([t, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b6878;vertical-align:top">${t}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
  ).join('')}</table>
<p style="font-family:sans-serif;font-size:13px;color:#5b6878">Responde a este correo para contestar directamente a ${esc(l.email)}.</p>`;
  return { subject, text, html };
}

const CONFIRM: Record<Lang, { subject: string; hello: string; thanks: string; news: string; noNews: string; add: string; bye: string; team: string }> = {
  es: {
    subject: 'Hemos recibido tu mensaje a {product}', hello: 'Hola, {name}:', thanks: 'Gracias por tu interés en {product}. Hemos recibido tu mensaje y te responderemos personalmente, normalmente en uno o dos días laborables.',
    news: 'También te enviaremos novedades por correo, como nos has pedido. Puedes darte de baja en cualquier momento respondiendo a este correo.', noNews: 'No te enviaremos novedades: solo la respuesta a tu mensaje.',
    add: 'Si necesitas añadir algo, responde a este mensaje o escribe a {contact}.', bye: 'Un saludo,', team: 'El equipo de {product}',
  },
  en: {
    subject: 'We’ve received your message to {product}', hello: 'Hello {name},', thanks: 'Thank you for your interest in {product}. We’ve received your message and will reply personally, usually in one or two working days.',
    news: 'We’ll also send you news by email, as you asked. You can unsubscribe at any time by replying to this email.', noNews: 'We won’t send you any news: only the reply to your message.',
    add: 'If you need to add anything, reply to this message or write to {contact}.', bye: 'Best wishes,', team: 'The {product} team',
  },
  it: {
    subject: 'Abbiamo ricevuto il tuo messaggio a {product}', hello: 'Ciao {name},', thanks: 'grazie per il tuo interesse per {product}. Abbiamo ricevuto il tuo messaggio e ti risponderemo di persona, di solito entro uno o due giorni lavorativi.',
    news: 'Ti manderemo anche le novità per email, come ci hai chiesto. Puoi cancellarti in qualsiasi momento rispondendo a questa email.', noNews: 'Non ti manderemo novità: solo la risposta al tuo messaggio.',
    add: 'Se vuoi aggiungere qualcosa, rispondi a questo messaggio o scrivi a {contact}.', bye: 'A presto,', team: 'Il team di {product}',
  },
  tr: {
    subject: '{product} mesajınızı aldı', hello: 'Merhaba {name},', thanks: '{product} ile ilgilendiğiniz için teşekkürler. Mesajınızı aldık; genellikle bir iki iş günü içinde size bir insan yanıt verir.',
    news: 'İstediğiniz gibi, haberleri de e-postayla göndereceğiz. Bu e-postayı yanıtlayarak istediğiniz zaman çıkabilirsiniz.', noNews: 'Size haber bülteni göndermeyeceğiz: yalnızca mesajınızın yanıtını.',
    add: 'Eklemek istediğiniz bir şey varsa bu mesajı yanıtlayın ya da {contact} adresine yazın.', bye: 'Sevgiler,', team: '{product} ekibi',
  },
  ar: {
    subject: 'استلمنا رسالتك إلى {product}', hello: 'مرحبًا {name}،', thanks: 'شكرًا لاهتمامك بـ {product}. استلمنا رسالتك وسيجيبك إنسان، عادةً خلال يوم أو يومي عمل.',
    news: 'وسنرسل إليك الأخبار بالبريد كما طلبت. يمكنك الإلغاء في أي وقت بالردّ على هذه الرسالة.', noNews: 'لن نرسل إليك أخبارًا، بل الردّ على رسالتك فقط.',
    add: 'إن أردت إضافة شيء، فردّ على هذه الرسالة أو اكتب إلى {contact}.', bye: 'مع أطيب التحيات،', team: 'فريق {product}',
  },
  ru: {
    subject: 'Мы получили ваше сообщение для {product}', hello: 'Здравствуйте, {name}!', thanks: 'Спасибо за интерес к {product}. Мы получили ваше сообщение, и вам ответит человек, обычно в течение одного-двух рабочих дней.',
    news: 'Как вы просили, мы будем присылать и новости. Отписаться можно в любой момент, ответив на это письмо.', noNews: 'Новости мы присылать не будем, только ответ на ваше сообщение.',
    add: 'Если хотите что-то добавить, ответьте на это письмо или напишите на {contact}.', bye: 'Всего доброго,', team: 'команда {product}',
  },
  el: {
    subject: 'Λάβαμε το μήνυμά σας για το {product}', hello: 'Γεια σας, {name},', thanks: 'σας ευχαριστούμε για το ενδιαφέρον σας για το {product}. Λάβαμε το μήνυμά σας και θα σας απαντήσει άνθρωπος, συνήθως σε μία ή δύο εργάσιμες ημέρες.',
    news: 'Θα σας στέλνουμε και νέα με email, όπως ζητήσατε. Μπορείτε να διαγραφείτε όποτε θέλετε απαντώντας σε αυτό το email.', noNews: 'Δεν θα σας στείλουμε νέα, μόνο την απάντηση στο μήνυμά σας.',
    add: 'Αν θέλετε να προσθέσετε κάτι, απαντήστε σε αυτό το μήνυμα ή γράψτε στο {contact}.', bye: 'Με εκτίμηση,', team: 'Η ομάδα του {product}',
  },
  sq: {
    subject: 'E morëm mesazhin tuaj për {product}', hello: 'Përshëndetje, {name},', thanks: 'faleminderit për interesin tuaj për {product}. E morëm mesazhin dhe do t’ju përgjigjet një njeri, zakonisht brenda një ose dy ditëve pune.',
    news: 'Do t’ju dërgojmë edhe lajme me email, siç kërkuat. Mund të çregjistroheni kur të doni duke iu përgjigjur këtij email-i.', noNews: 'Nuk do t’ju dërgojmë lajme, vetëm përgjigjen e mesazhit tuaj.',
    add: 'Nëse doni të shtoni diçka, përgjigjuni këtij mesazhi ose shkruani te {contact}.', bye: 'Me respekt,', team: 'Ekipi i {product}',
  },
};

/** Automatic confirmation to the person who wrote (transactional: answers their own request), in the language of the page they used. */
export function confirmEmail(l: Lead, product: string, contact: string) {
  const c = CONFIRM[l.lang], say = (s: string) => fill(s, { product, contact, name: l.name.split(' ')[0] });
  const subject = say(c.subject);
  const lines = [c.hello, '', c.thanks, l.waitlist ? c.news : c.noNews, '', c.add, '', c.bye, c.team].map(say);
  const text = lines.join('\n');
  const html = `<div dir="${dirOf(l.lang)}" style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#1c2430">${lines
    .map((x) => (x ? `<p style="margin:0 0 4px">${esc(x)}</p>` : '<br>'))
    .join('')}</div>`;
  return { subject, text, html };
}
