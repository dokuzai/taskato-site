// Reads one spoken instruction with plain rules, in the browser, for the demo on the home page.
// (The product uses a language model; this only has to be right on everyday sentences.)
import type { Lang } from '../i18n/lang.ts';

export type Reading = { task: string; who: string; client: string; place: string; when: string };
type Hour = { h: number; m: number };
type Rules = {
  nick: Record<string, string>;
  days: string[];
  today: string; tomorrow: string;
  client: (t: string, isTeam: (word: string) => boolean) => string;
  /** The kind of property and where it is. */
  place: (t: string) => { kind: string; at: string } | null;
  /** Days from now, when it isn't a weekday. */
  day: (f: string) => number | null;
  hour: (f: string, t: string) => Hour | null;
  task: (f: string, r: Reading, p: { kind: string; at: string } | null) => string;
  /** What to take off the front of a sentence kept as it is. */
  lead: RegExp;
};

export const TEAMS: Record<Lang, readonly string[]> = {
  es: ['Carlos Ruiz', 'Guadalupe Martínez', 'Lucía Fernández', 'Andrés Molina'],
  en: ['Charlie Reed', 'Josephine Martin', 'Lucy Foster', 'Andrew Miller'],
  it: ['Carlo Ruggeri', 'Giuseppina Martini', 'Lucia Ferrari', 'Andrea Moretti'],
};

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const word = (w: string) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`);
const NAME = "\\p{Lu}[\\p{Ll}'’]+(?:\\p{Lu}\\p{Ll}+)?";
/** «A las cinco», in an office, is the afternoon. */
const office = (h: number) => (h >= 1 && h <= 7 ? h + 12 : h);
const numbers = (names: string) => Object.fromEntries(names.split(' ').map((n, i) => [n, i + 1])) as Record<string, number>;

const ES = numbers('una dos tres cuatro cinco seis siete ocho nueve diez once doce');
const EN = numbers('one two three four five six seven eight nine ten eleven twelve');
const IT = numbers('una due tre quattro cinque sei sette otto nove dieci undici dodici');
const any = (o: Record<string, number>) => Object.keys(o).join('|');

const RULES: Record<Lang, Rules> = {
  es: {
    nick: { lupita: 'Guadalupe Martínez', lupe: 'Guadalupe Martínez' },
    days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], today: 'Hoy', tomorrow: 'Mañana',
    client(t, isTeam) {
      for (const m of t.matchAll(new RegExp(`(?:^|\\s)(?:con|a|al)\\s+((?:(?:la|el|los)\\s+)?(?:(?:familia|señora|señor|sra\\.|sr\\.)\\s+)?${NAME}(?:\\s+${NAME})?)`, 'gu'))) {
        const bare = m[1].replace(/^(la|el|los)\s+/, ''), first = fold(bare.split(' ')[0]);
        if (!isTeam(first) && !/^(calle|avenida|plaza)$/.test(first)) return /^los /.test(m[1]) ? m[1] : bare;
      }
      return '';
    },
    place(t) {
      const p = t.match(/(?<![a-záéíóúñ])(piso|ático|atico|local|casa|chalet|apartamento|estudio|oficina|nave)\s+(?:de|en)\s+(?:la\s+|el\s+)?([^,.;]+?)(?=\s+(?:el|este|esta|hoy|mañana|pasado|antes|a|al|con|por|para|y)\s|[,.;]|$)/i);
      return p && { kind: p[1].toLowerCase().replace('atico', 'ático'), at: p[2].trim() };
    },
    day: (f) => (/\bpasado manana\b/.test(f) ? 2 : /\bmanana\b/.test(f.replace(/(de|por) la manana/g, '')) ? 1 : /\bhoy\b/.test(f) ? 0 : null),
    hour(f) {
      const h = f.match(new RegExp(`\\ba? ?las? (\\d{1,2}|${any(ES)})\\b(?::(\\d{2}))?(?: y (media|cuarto))?(?:[^.,;]{0,3}de la (manana|tarde|noche))?`));
      if (!h) return null;
      const n = ES[h[1]] ?? Number(h[1]);
      return { h: h[4] ? (h[4] !== 'manana' && n < 12 ? n + 12 : n) : office(n), m: h[2] ? Number(h[2]) : h[3] === 'media' ? 30 : h[3] ? 15 : 0 };
    },
    task(f, { client: c }, p) {
      const to = (verb: string) => (c ? `${verb} ${/^(familia|señora)/.test(c) ? 'a la ' : /^señor/.test(c) ? 'al ' : 'a '}${c}` : verb);
      const la = p && /^(casa|oficina|nave)$/.test(p.kind), at = p ? ` de ${cap(p.at)}` : '';
      if (/\b(ensen|visita)/.test(f)) return to(`Enseñar ${p ? `${la ? 'la' : 'el'} ${p.kind}${at}` : 'el inmueble'}`);
      if (/\bllam/.test(f)) return to('Llamar');
      if (/\bfotos?\b/.test(f)) return `Hacer las fotos${p ? ` ${la ? 'de la' : 'del'} ${p.kind}${at}` : ''}`;
      if (/\bnota simple\b/.test(f)) return `Pedir la nota simple${at}`;
      if (/\bcontrato\b/.test(f)) return to('Enviar el contrato');
      return '';
    },
    lead: /^(oye,?\s*)?(que\s+)?(NAME[,:]?\s*)?/i,
  },
  en: {
    nick: { josie: 'Josephine Martin', jo: 'Josephine Martin', andy: 'Andrew Miller' },
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], today: 'Today', tomorrow: 'Tomorrow',
    client(t, isTeam) {
      for (const m of t.matchAll(new RegExp(`(?:^|\\s)(?:to|with|call|ring|phone|meet|Call|Ring|Phone|Meet)\\s+((?:the\\s+)?(?:(?:Mrs|Mr|Ms|Miss|Dr)\\.?\\s+)?${NAME}(?:\\s+${NAME})?(?:\\s+family)?)`, 'gu'))) {
        const first = fold(m[1].replace(/^the\s+/, '').split(' ')[0]);
        if (!isTeam(first) && !/^(today|tomorrow|sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/.test(first)) return m[1];
      }
      return '';
    },
    place(t) {
      const p = t.match(/\b(top-floor flat|penthouse|flat|apartment|house|villa|shop|office|studio|warehouse|cottage)\s+(?:at|on|in)\s+(?:the\s+)?([^,.;]+?)(?=\s+(?:on|to|with|today|tomorrow|this|next|at|by|before|for|and|so)\s|\s+(?:today|tomorrow)$|[,.;]|$)/i);
      return p && { kind: p[1].toLowerCase(), at: p[2].trim() };
    },
    day: (f) => (/\bday after tomorrow\b/.test(f) ? 2 : /\btomorrow\b/.test(f) ? 1 : /\b(today|tonight|this (morning|afternoon|evening))\b/.test(f) ? 0 : null),
    hour(f, t) {
      if (/\b(at|by) (noon|midday)\b/.test(f)) return { h: 12, m: 0 };
      const past = f.match(new RegExp(`\\b(half|quarter) past (\\d{1,2}|${any(EN)})\\b`));
      // «At 14 Mill Lane» is a place: a figure followed by a capital letter isn't an hour.
      const h = past ?? [...t.toLowerCase().matchAll(new RegExp(`\\b(?:at|by) (\\d{1,2}|${any(EN)})\\b(?::(\\d{2}))?(?: (thirty|fifteen))?`, 'g'))].find((m) => !/^ \p{Lu}/u.test(t.slice(m.index + m[0].length)));
      if (!h) return null;
      const said = past ? h[2] : h[1], n = EN[said] ?? Number(said), m = past ? (h[1] === 'half' ? 30 : 15) : h[2] ? Number(h[2]) : h[3] === 'thirty' ? 30 : h[3] ? 15 : 0;
      const rest = f.slice(h.index! + h[0].length);
      const late = /^ ?(pm|p\.m)|in the (afternoon|evening)|tonight/.test(rest), early = /^ ?(am|a\.m)|in the morning/.test(rest);
      return { h: late ? (n < 12 ? n + 12 : n) : early ? n % 12 : office(n), m };
    },
    task(f, { client: c }, p) {
      const at = p ? ` ${/^\d/.test(p.at) ? 'at' : /\b(road|street|lane|avenue|square|hill)$/i.test(p.at) ? 'on' : 'in'} ${cap(p.at)}` : '', to = c && ` to ${c}`;
      if (/\b(show|viewing|visit)/.test(f)) return `Show the ${p ? p.kind + at : 'property'}${to}`;
      if (/\b(call|ring|phone)\b/.test(f)) return `Call${c ? ` ${c}` : ''}`;
      if (/\b(photos?|pictures)\b/.test(f)) return `Take the photos${p ? ` of the ${p.kind}${at}` : ''}`;
      if (/\btitle (register|deeds?)\b/.test(f)) return `Order the title register${p ? ` for ${cap(p.at)}` : ''}`;
      if (/\bcontract\b/.test(f)) return `Send the contract${to}`;
      return '';
    },
    lead: /^((hey|please|can you),?\s*)?((ask|tell|get|have)\s+NAME\s+(to\s+)?|NAME[,:]?\s*((should|must|has to|can you|please)\s+)?)?/i,
  },
  it: {
    nick: { giusy: 'Giuseppina Martini', giusi: 'Giuseppina Martini', pina: 'Giuseppina Martini' },
    days: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'], today: 'Oggi', tomorrow: 'Domani',
    client(t, isTeam) {
      for (const m of t.matchAll(new RegExp(`(?:^|\\s)(?:con|a|ad|al|alla|ai|[Cc]hiam\\p{Ll}*|[Ss]ent\\p{Ll}*)\\s+(?:(?:la|il|lo|i|gli)\\s+)?((?:(?:famiglia|signora|signor|sig\\.ra|sig\\.|dottoressa|dottor)\\s+)?${NAME}(?:\\s+${NAME})?)`, 'gu'))) {
        if (!isTeam(fold(m[1].split(' ')[0]))) return m[1];
      }
      return '';
    },
    place(t) {
      const p = t.match(/(?<![a-zà-ú])(attico|appartamento|casa|negozio|locale|ufficio|villa|villetta|monolocale|bilocale|trilocale|capannone|box)\s+(?:di|in|del|della|a)\s+([^,.;]+?)(?=\s+(?:a|ad|al|alla|ai|alle|con|per|oggi|domani|dopodomani|entro|prima|il|e|lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica)(?:\s|$)|[,.;]|$)/i);
      return p && { kind: p[1].toLowerCase(), at: p[2].trim() };
    },
    day: (f) => (/\bdopodomani\b/.test(f) ? 2 : /\bdomani\b/.test(f) ? 1 : /\b(oggi|stasera|stamattina)\b/.test(f) ? 0 : null),
    hour(f) {
      if (/\ba mezzogiorno\b/.test(f)) return { h: 12, m: 0 };
      const h = f.match(new RegExp(`\\ball(?:e |')(\\d{1,2}|${any(IT)})\\b(?:[:.](\\d{2}))?(?: e (mezza|mezzo|un quarto|trenta|quindici))?(?: (?:di|del) (mattin\\w|pomeriggio|sera))?`));
      if (!h) return null;
      const n = IT[h[1]] ?? Number(h[1]);
      return { h: h[4] ? (!h[4].startsWith('matt') && n < 12 ? n + 12 : n) : office(n), m: h[2] ? Number(h[2]) : /^(mezz|trenta)/.test(h[3] ?? '') ? 30 : h[3] ? 15 : 0 };
    },
    task(f, { client: c }, p) {
      const kind = p?.kind ?? '', art = /^[aeiou]/.test(kind) ? 'l’' : /^(casa|villa|villetta)$/.test(kind) ? 'la ' : 'il ';
      const what = p ? `${kind} di ${p.at}` : '', of = p ? ` ${{ 'l’': 'dell’', 'la ': 'della ', 'il ': 'del ' }[art]}${what}` : '';
      const la = /^(famiglia|signora|sig\.ra|dottoressa)/.test(c), title = /^(signor|sig\.|dottor)/.test(c);
      const to = c && ` ${la ? 'alla ' : title ? 'al ' : 'a '}${c}`;
      if (/\b(mostra|visita|far vedere)/.test(f)) return `Mostrare ${p ? art + what : 'l’immobile'}${to}`;
      if (/\b(chiam|telefon)/.test(f)) return `Chiamare${c && ` ${la ? 'la ' : title ? 'il ' : ''}${c}`}`;
      if (/\bfoto\b/.test(f)) return `Fare le foto${of}`;
      if (/\bvisura\b/.test(f)) return `Chiedere la visura${p ? ` di ${p.at}` : ''}`;
      if (/\bcontratto\b/.test(f)) return `Mandare il contratto${to}`;
      return '';
    },
    lead: /^((senti|ehi),?\s*)?((di'|di’|dì|chiedi)\s+a\s+NAME\s+(di\s+)?|NAME[,:]?\s*((deve|dovrebbe|puoi)\s+)?)?/i,
  },
};

export function read(text: string, lang: Lang, now = new Date()): Reading {
  const t = text.trim().replace(/\s+/g, ' '), f = fold(t), r = RULES[lang];
  const out: Reading = { task: '', who: '', client: '', place: '', when: '' };

  // Who: the first member of the team named in the sentence, nicknames included.
  const names = [...TEAMS[lang].map((n) => [fold(n.split(' ')[0]), n] as const), ...Object.entries(r.nick)];
  const said = names.map(([k, n]) => [f.search(word(k)), n, k] as const).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0])[0];
  out.who = said?.[1] ?? '';
  out.client = r.client(t, (w) => names.some(([k]) => k === w));
  const p = r.place(t);
  if (p) out.place = `${cap(p.at)}, ${p.kind}`;

  // When: a day, an hour, or both.
  let days = r.day(f);
  if (days === null) { const i = r.days.findIndex((x) => word(fold(x)).test(f)); if (i >= 0) days = (i - now.getDay() + 7) % 7 || 7; }
  const h = r.hour(f, t), timed = h && h.h < 24 && h.m < 60;
  if (days === null && timed) days = 0;
  if (days !== null) {
    const d = new Date(now); d.setDate(now.getDate() + days);
    const day = days === 0 ? r.today : days === 1 ? r.tomorrow : cap(`${r.days[d.getDay()]} ${d.getDate()}`);
    out.when = timed ? `${day}, ${h.h}:${String(h.m).padStart(2, '0')}` : day;
  }

  // What: the verb decides the title; without one we know, the sentence itself.
  const lead = new RegExp(r.lead.source.replaceAll('NAME', said ? said[2].normalize('NFC') : '(?!)'), 'i');
  out.task = r.task(f, out, p) || cap(t.slice((fold(t).length === t.length ? f : t).match(lead)![0].length).split(/[.;]/)[0].slice(0, 70));
  return out;
}
