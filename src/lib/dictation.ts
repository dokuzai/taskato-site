// Reads one spoken instruction with plain rules, in the browser, for the demo on the home page.
// (The product uses a language model; this only has to be right on everyday sentences.)

export type Reading = { task: string; who: string; client: string; place: string; when: string; date: Date | null };

export const TEAM = ['Carlos Ruiz', 'Guadalupe Martínez', 'Lucía Fernández', 'Andrés Molina'] as const;
const NICKNAMES: Record<string, string> = { lupita: 'Guadalupe Martínez', lupe: 'Guadalupe Martínez' };
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const HOURS: Record<string, number> = { una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12 };

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const word = (w: string) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`);

export function read(text: string, now = new Date()): Reading {
  const t = text.trim().replace(/\s+/g, ' '), f = fold(t);
  const out: Reading = { task: '', who: '', client: '', place: '', when: '', date: null };

  // Who: the first member of the team named in the sentence, nicknames included.
  const names = [...TEAM.map((n) => [fold(n.split(' ')[0]), n] as const), ...Object.entries(NICKNAMES)];
  const said = names.map(([k, n]) => [f.search(word(k)), n] as const).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0]);
  out.who = said[0]?.[1] ?? '';

  // Client: «a la familia Ortega», «con Roberto Sanz», «al señor Pérez».
  const NAME = '[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+';
  for (const m of t.matchAll(new RegExp(`(?:^|\\s)(?:con|a|al)\\s+((?:(?:la|el|los)\\s+)?(?:(?:familia|señora|señor|sra\\.|sr\\.)\\s+)?${NAME}(?:\\s+${NAME})?)`, 'g'))) {
    const bare = m[1].replace(/^(la|el|los)\s+/, '');
    const first = fold(bare.split(' ')[0]);
    if (names.some(([k]) => k === first) || /^(calle|avenida|plaza)$/.test(first)) continue;
    out.client = /^los /.test(m[1]) ? m[1] : bare;
    break;
  }

  // Property: «el ático de Goya 14», «el piso de la calle Mayor».
  const p = t.match(/(?<![a-záéíóúñ])(piso|ático|atico|local|casa|chalet|apartamento|estudio|oficina|nave)\s+(?:de|en)\s+(?:la\s+|el\s+)?([^,.;]+?)(?=\s+(?:el|este|esta|hoy|mañana|pasado|antes|a|al|con|por|para|y)\s|[,.;]|$)/i);
  if (p) out.place = `${cap(p[2].trim())}, ${p[1].toLowerCase().replace('atico', 'ático')}`;

  // When: a day, an hour, or both.
  let d: Date | null = null;
  const plus = (n: number) => { const x = new Date(now); x.setDate(now.getDate() + n); return x; };
  if (/\bpasado manana\b/.test(f)) d = plus(2);
  else if (/\bmanana\b/.test(f.replace(/(de|por) la manana/g, ''))) d = plus(1);
  else if (/\bhoy\b/.test(f)) d = plus(0);
  else { const i = DAYS.findIndex((x) => word(fold(x)).test(f)); if (i >= 0) d = plus((i - now.getDay() + 7) % 7 || 7); }
  const h = f.match(/\ba? ?las? (\d{1,2}|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)\b(?::(\d{2}))?(?: y (media|cuarto))?(?:[^.,;]{0,3}de la (manana|tarde|noche))?/);
  let timed = false;
  if (h) {
    let hh = HOURS[h[1]] ?? Number(h[1]);
    const mm = h[2] ? Number(h[2]) : h[3] === 'media' ? 30 : h[3] === 'cuarto' ? 15 : 0;
    if ((h[4] === 'tarde' || h[4] === 'noche') && hh < 12) hh += 12;
    else if (!h[4] && hh >= 1 && hh <= 7) hh += 12; // «a las cinco», in an office, is the afternoon
    if (hh < 24 && mm < 60) { d ??= plus(0); d.setHours(hh, mm, 0, 0); timed = true; }
  }
  if (d) {
    const days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 864e5);
    const day = days === 0 ? 'Hoy' : days === 1 ? 'Mañana' : cap(`${DAYS[d.getDay()]} ${d.getDate()}`);
    out.when = timed ? `${day}, ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}` : day;
    out.date = d;
  }

  // What: the verb decides the title.
  const to = (verb: string, c = out.client) => (c ? `${verb} ${/^(familia|señora)/.test(c) ? 'a la ' : /^señor/.test(c) ? 'al ' : 'a '}${c}` : verb);
  const where = out.place ? ` de ${out.place.split(',')[0]}` : '';
  if (/\b(ensen|visita)/.test(f)) out.task = to(`Enseñar ${p ? `${/^(casa|oficina|nave)$/i.test(p[1]) ? 'la' : 'el'} ${p[1].toLowerCase()}${where}` : 'el inmueble'}`);
  else if (/\bllam/.test(f)) out.task = to('Llamar');
  else if (/\bfotos?\b/.test(f)) out.task = `Hacer las fotos${p ? ` ${/^(casa|oficina|nave)$/i.test(p[1]) ? 'de la' : 'del'} ${p[1].toLowerCase()}${where}` : ''}`;
  else if (/\bnota simple\b/.test(f)) out.task = `Pedir la nota simple${where}`;
  else if (/\bcontrato\b/.test(f)) out.task = to('Enviar el contrato');
  else {
    const clean = t.replace(/^(oye,?\s*)?(que\s+)?/i, '').replace(new RegExp(`^${out.who.split(' ')[0] || '-'}[,:]?\\s*`, 'i'), '');
    out.task = cap(clean.split(/[.;]/)[0].slice(0, 70));
  }
  return out;
}
