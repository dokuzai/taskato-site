// Reads one spoken instruction with plain rules, in the browser, for the demo on the home page.
// (The product uses a language model; this only has to be right on everyday sentences.)
import type { Lang } from '../i18n/lang.ts';

export type Reading = { task: string; who: string; client: string; place: string; when: string };
type Hour = { h: number; m: number };
/** The kind of property and where it is. «said» is the address with its ending, where the language gives it one. */
type Spot = { kind: string; at: string; said?: string } | null;
type Rules = {
  nick: Record<string, string>;
  days: string[];
  /** The days as they sound inside a sentence, where they change their ending. */
  spoken?: string[];
  today: string; tomorrow: string;
  client: (t: string, isTeam: (word: string) => boolean) => string;
  place: (t: string) => Spot;
  /** Days from now, when it isn't a weekday. */
  day: (f: string) => number | null;
  hour: (f: string, t: string) => Hour | null;
  task: (f: string, r: Reading, p: Spot) => string;
  /** What to take off the front of a sentence kept as it is. */
  lead: RegExp;
};

export const TEAMS: Record<Lang, readonly string[]> = {
  es: ['Carlos Ruiz', 'Guadalupe Martínez', 'Lucía Fernández', 'Andrés Molina'],
  en: ['Charlie Reed', 'Josephine Martin', 'Lucy Foster', 'Andrew Miller'],
  it: ['Carlo Ruggeri', 'Giuseppina Martini', 'Lucia Ferrari', 'Andrea Moretti'],
  tr: ['Cem Aydın', 'Ayşegül Şahin', 'Leyla Arslan', 'Emre Yıldız'],
  ar: ['عمر حداد', 'فاطمة الزرعوني', 'ليلى حسن', 'سامي نصار'],
  ru: ['Кирилл Рябов', 'Екатерина Соколова', 'Алина Фомина', 'Андрей Мельников'],
  el: ['Νίκος Ρήγας', 'Κατερίνα Σταύρου', 'Ελένη Φωτίου', 'Ανδρέας Μελάς'],
  sq: ['Gent Hoxha', 'Valbona Shehu', 'Elira Dushku', 'Dritan Leka'],
};

/** Without accents, nor the vowels and hamzas that Arabic may write or leave out; its own figures become 0-9. */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f\u0640\u064b-\u0655]/g, '').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ςΣ]/g, 'σ').replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/’/g, "'").toLowerCase().replace(/ı/g, 'i');
/** In Turkish the capital of «i» is «İ». */
const cap = (s: string, lang: Lang = 'en') => s.charAt(0).toLocaleUpperCase(lang) + s.slice(1);
const word = (w: string) => new RegExp(`(^|[^a-zα-ωа-я\\u0621-\\u064a])[ولف]?${w}([^a-zα-ωа-я\\u0621-\\u064a]|$)`);
const NAME = "\\p{Lu}[\\p{Ll}'’]+(?:\\p{Lu}\\p{Ll}+)?";
/** «A las cinco», in an office, is the afternoon. */
const office = (h: number) => (h >= 1 && h <= 7 ? h + 12 : h);
const numbers = (names: string) => Object.fromEntries(names.split(' ').map((n, i) => [n, i + 1])) as Record<string, number>;

const ES = numbers('una dos tres cuatro cinco seis siete ocho nueve diez once doce');
const EN = numbers('one two three four five six seven eight nine ten eleven twelve');
const IT = numbers('una due tre quattro cinque sei sette otto nove dieci undici dodici');
const TR = { 'on bir': 11, 'on iki': 12, ...numbers('bir iki uc dort bes alti yedi sekiz dokuz on') };
/** What is shown on a flat, and what is asked of it: «daireyi göster», «dairenin fotoğraflarını çek». */
const TR_KIND: Record<string, [string, string]> = {
  'çatı katı': ['çatı katını', 'çatı katının'], daire: ['daireyi', 'dairenin'], ev: ['evi', 'evin'], dükkân: ['dükkânı', 'dükkânın'], ofis: ['ofisi', 'ofisin'], villa: ['villayı', 'villanın'],
  stüdyo: ['stüdyoyu', 'stüdyonun'], depo: ['depoyu', 'deponun'], konut: ['konutu', 'konutun'], arsa: ['arsayı', 'arsanın'], residence: ['residence’ı', 'residence’ın'],
};
const AR = {
  'حاديه عشره?': 11, 'ثانيه عشره?': 12, واحده: 1, ثانيه: 2, ثالثه: 3, رابعه: 4, خامسه: 5, سادسه: 6, سابعه: 7, ثامنه: 8, تاسعه: 9, عاشره: 10, 'احدي? عشره?': 11, 'اثن\\S+ عشره?': 12,
  ثنتين: 2, اثنين: 2, ثلاثه: 3, اربعه: 4, خمسه: 5, سته: 6, سبعه: 7, ثمانيه: 8, تسعه: 9, عشره: 10,
};
const AR_KIND = 'بنتهاوس|شقة|فيلا|محل|مكتب|استوديو|ستوديو|مستودع|بيت|منزل|أرض|تاون هاوس|دوبلكس';
const AR_DAY = 'غد[اً]*|اليوم|بعد|يوم|الساعة|الليلة|مساء|صباح|الأحد|الاثنين|الإثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت';
const RU = { ...numbers('час два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать'), один: 1 };
/** «В половине шестого»: the hour that is on its way. */
const RU_NEXT = numbers('первого второго третьего четвертого пятого шестого седьмого восьмого девятого десятого одиннадцатого двенадцатого');
/** A kind of property by the start of its name, as it is, shown to someone and photographed. */
const RU_KIND: [string, string, string][] = [
  ['пентхаус', 'пентхаус', 'пентхаус'], ['квартир', 'квартира', 'квартиру'], ['студи', 'студия', 'студию'], ['вилл', 'вилла', 'виллу'], ['офис', 'офис', 'офис'], ['магазин', 'магазин', 'магазин'],
  ['помещени', 'помещение', 'помещение'], ['апартамент', 'апартаменты', 'апартаменты'], ['таунхаус', 'таунхаус', 'таунхаус'], ['склад', 'склад', 'склад'], ['участ', 'участок', 'участок'], ['дом', 'дом', 'дом'],
];
const EL = { ...numbers('μια δυο τρεισ τεσσερισ πεντε εξι επτα οκτω εννεα δεκα εντεκα δωδεκα'), εφτα: 7, οχτω: 8, εννια: 9 };
/** A kind of property as it is said and as what is shown: «το διαμέρισμα», «υπόδειξη του διαμερίσματος». */
const EL_KIND: Record<string, string> = {
  ρετιρέ: 'του ρετιρέ', διαμέρισμα: 'του διαμερίσματος', σπίτι: 'του σπιτιού', κατάστημα: 'του καταστήματος', μαγαζί: 'του μαγαζιού', γραφείο: 'του γραφείου', στούντιο: 'του στούντιο', οικόπεδο: 'του οικοπέδου',
  μονοκατοικία: 'της μονοκατοικίας', βίλα: 'της βίλας', γκαρσονιέρα: 'της γκαρσονιέρας', μεζονέτα: 'της μεζονέτας', αποθήκη: 'της αποθήκης',
};
const SQ = numbers('nje dy tre kater pese gjashte shtate tete nente dhjete njembedhjete dymbedhjete');
/** A kind of property by its start: as it is, and as something shown or photographed. */
const SQ_KIND: [string, string, string][] = [
  ['atik', 'atik', 'atikun'], ['apartament', 'apartament', 'apartamentin'], ['shtëpi', 'shtëpi', 'shtëpinë'], ['dyqan', 'dyqan', 'dyqanin'], ['zyr', 'zyrë', 'zyrën'], ['vil', 'vilë', 'vilën'], ['studio', 'studio', 'studion'],
  ['garsonier', 'garsonierë', 'garsonierën'], ['magazin', 'magazinë', 'magazinën'], ['lokal', 'lokal', 'lokalin'], ['truall', 'truall', 'truallin'], ['penthouse', 'penthouse', 'penthouse-in'],
];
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
  tr: {
    nick: { ayse: 'Ayşegül Şahin' },
    days: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], today: 'Bugün', tomorrow: 'Yarın',
    // Names keep the ending they were said with, which already says what they are in the sentence: «Kemal Bey’i ara».
    client(t, isTeam) {
      const name = '\\p{Lu}\\p{Ll}+';
      for (const m of t.matchAll(new RegExp(`(?<!\\p{L})(${name}(?:\\s+${name}){0,2})(?:['’](?:y?[ae]|y?[ıiuü]|yl[ae]|n[ae]|n[ıiuü])|\\s+ailesi(?:n[ei]|yle))(?!\\p{L})`, 'gu'))) {
        const words = m[0].split(/\s+/);
        while (words.length && isTeam(fold(words[0]).split("'")[0])) words.shift();
        if (words.length && /^\p{Lu}/u.test(words[0])) return words.join(' ');
      }
      return '';
    },
    place(t) {
      const kinds = Object.keys(TR_KIND).join('|').replace('dükkân', 'dükk[âa]n');
      const p = t.match(new RegExp(`((?:\\p{Lu}[\\p{Ll}\\d]*|\\d+)(?:\\s+(?:\\p{Lu}[\\p{Ll}\\d]*|\\d+))*)(?:['’]n?[dt][ae]ki|\\s+(?:numaradaki|üzerindeki))\\s+(${kinds})`, 'u'));
      return p && { kind: p[2].replace('dükkan', 'dükkân'), at: p[1], said: p[0].slice(0, -p[2].length).trim().replace("'", '’') };
    },
    day: (f) => (/\b(obur|ertesi) gun\b/.test(f) ? 2 : /\byarin\b/.test(f) ? 1 : /\b(bugun|bu (sabah|aksam|gece|ogleden sonra))\b/.test(f) ? 0 : null),
    hour(f) {
      if (/\bogle(n|nde|yin)\b/.test(f)) return { h: 12, m: 0 };
      // A bare number is an address more often than an hour: it takes «saat», a part of the day, minutes or «buçuk».
      const h = [...f.matchAll(new RegExp(`(?:\\b(sabah|ogleden sonra|aksam|gece) )?(\\bsaat )?\\b(\\d{1,2}|${any(TR)})(?:[:.](\\d{2}))?( bucuk)?(?:'?[dt][ae])?(?![a-z\\d])`, 'g'))].find((m) => m[1] || m[2] || m[4] || m[5]);
      if (!h) return null;
      const n = (TR as Record<string, number>)[h[3]] ?? Number(h[3]);
      return { h: h[1] ? (h[1] !== 'sabah' && n < 12 ? n + 12 : n) : office(n), m: h[4] ? Number(h[4]) : h[5] ? 30 : 0 };
    },
    task(f, { client: c }, p) {
      const [it, its] = p ? TR_KIND[p.kind] : ['', ''], who = c && `${c.replace("'", '’')} `, there = p ? `${p.said} ` : '';
      if (/\b(goster|gezdir)|\byer gosterme/.test(f)) return `${p ? there + it : 'Portföyü'} ${who}göster`;
      if (/\bara(sin|yin|r misin|yip)?\b|\btelefon et/.test(f)) return c ? `${who}ara` : 'Ara';
      if (/\bfoto/.test(f)) return p ? `${there}${its} fotoğraflarını çek` : 'Fotoğrafları çek';
      if (/\btapu kayd/.test(f)) return p ? `${there}${its} tapu kaydını iste` : 'Tapu kaydını iste';
      if (/\bsozlesme/.test(f)) return `Sözleşmeyi ${who}gönder`;
      return '';
    },
    lead: /^((hey|lutfen),?\s*)?(NAME('?y?[ae] (soyle|de),?)?[,:]?\s*)?/i,
  },
  ar: {
    nick: { فطوم: 'فاطمة الزرعوني', فطومه: 'فاطمة الزرعوني' },
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], today: 'اليوم', tomorrow: 'غدًا',
    // Arabic has no capitals: a client is whoever follows a title, or whoever is phoned.
    client(t, isTeam) {
      const more = `(\\p{L}+(?:\\s+(?!(?:${AR_DAY})(?!\\p{L}))ال\\p{L}+)?)`;
      const m = t.match(new RegExp(`(?<!\\p{L})(?:[وبل]?ال|لل)(سيدة|سيد|أستاذة|أستاذ|دكتورة|دكتور)\\s+${more}`, 'u'));
      if (m) return `ال${m[1]} ${m[2]}`;
      const f = t.match(new RegExp(`(?<!\\p{L})[وبل]?(عائلة|آل)\\s+${more}`, 'u'));
      if (f) return `${f[1]} ${f[2]}`;
      const c = t.match(new RegExp(`(?:تصلي?|اتصال)\\s+ب(?!ال|عد)${more}`, 'u'));
      return c && !isTeam(fold(c[1])) ? c[1] : '';
    },
    place(t) {
      const p = t.match(new RegExp(`(?<!\\p{L})(?:[وبل]?ال|لل)?(${AR_KIND})\\s+(?:في\\s+|ب(?=\\p{L}))([^،,.؛]+?)(?=\\s+(?:على|مع|إلى|الى|لل\\p{L}+|لعائلة|قبل|${AR_DAY})(?!\\p{L})|[،,.؛]|$)`, 'u'));
      return p && { kind: p[1], at: p[2].trim() };
    },
    day: (f) => (/بعد (غد|بكر[هة])/.test(f) ? 2 : word('(?:غدا|بكره|باكر)').test(f) ? 1 : word('(?:اليوم|الليله|هذا المساء)').test(f) ? 0 : null),
    hour(f) {
      if (/(عند|وقت) الظهر/.test(f)) return { h: 12, m: 0 };
      const h = f.match(new RegExp(`(?:الساعه (?:ال)?(\\d{1,2}|${any(AR)})|(?<!\\d)(\\d{1,2})(?=:\\d\\d))(?::(\\d{2}))?(?: (و ?(?:ال)?نصف|و ?(?:ال)?ربع|الا (?:ال)?ربعا?))?(?: (?:في )?(صباحا|الصباح|مساء|المساء|عصرا|ظهرا|بعد الظهر|ليلا))?(?![\\u0621-\\u064a\\d])`));
      if (!h) return null;
      const said = h[1] ?? h[2], n = Number(said) || Object.entries(AR).find(([k]) => new RegExp(`^(?:${k})$`).test(said))![1];
      const hour = h[5] ? (!/صباح/.test(h[5]) && n < 12 ? n + 12 : n) : office(n), less = /^الا/.test(h[4] ?? '');
      return { h: less ? hour - 1 : hour, m: h[3] ? Number(h[3]) : /نصف/.test(h[4] ?? '') ? 30 : less ? 45 : h[4] ? 15 : 0 };
    },
    task(f, { client: c }, p) {
      const at = p ? `ال${p.kind} في ${p.at}` : '';
      if (/تصل|اتصال|كلمي? /.test(f)) return `الاتصال${c && ` ب${c}`}`;
      if (/صور|يصور|تصوير/.test(f)) return at ? `تصوير ${at}` : 'التقاط الصور';
      if (/سند (ال)?ملكيه/.test(f)) return `طلب سند الملكية${p ? `، ${p.at}` : ''}`;
      if (word('(?:[يتا]عرضي?|عرض|معاينه|[يت]?عاين|زياره)').test(f)) return `عرض ${at || 'العقار'}${c && ` على ${c}`}`;
      if (/(^| )(ال)?عقد( |$)/.test(f)) return `إرسال العقد${c && ` إلى ${c}`}`;
      return '';
    },
    lead: /^(يا\s+)?(NAME[،,:]?\s*)?/i,
  },
  ru: {
    nick: {
      'кирилл(?:а|у|ом)': 'Кирилл Рябов', 'екатерин(?:ы|е|у|ои)': 'Екатерина Соколова', 'кат(?:я|и|е|ю|еи)': 'Екатерина Соколова', 'катюш(?:а|и|е|у|еи)': 'Екатерина Соколова',
      'алин(?:ы|е|у|ои)': 'Алина Фомина', 'андре(?:я|ю|ем)': 'Андрей Мельников',
    },
    days: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'], today: 'Сегодня', tomorrow: 'Завтра',
    spoken: ['воскресенье', 'понедельник', 'вторник', 'сред[ау]', 'четверг', 'пятниц[ау]', 'суббот[ау]'],
    // Names keep the ending they were said with: «позвони господину Лебедеву», «семье Беловых».
    client(t, isTeam) {
      const name = `${NAME}(?:\\s+${NAME})*`;
      const m = t.match(new RegExp(`(?<!\\p{L})(?:со?\\s+)?(?:семь(?:е|ёй|ей|ю|я)|господин(?:у|ом|а)?|госпож(?:е|ой|у|а)|клиент(?:у|ом|а|ке|кой|ку)?)\\s+${name}`, 'u'));
      if (m) return m[0];
      const place = this.place(t), rest = place ? t.replace(place.at, ' ') : t;
      for (const c of rest.matchAll(new RegExp(`(?<=\\p{L}\\S*\\s+)(?:со?\\s+)?(${name})`, 'gu'))) if (!isTeam(fold(c[1].split(' ')[0])) && /[уюеймя]$/.test(c[1])) return c[0];
      return '';
    },
    place(t) {
      const road = '(?:улице|проспекте|площади|переулке|набережной|бульваре|шоссе|валу)', name = '\\p{Lu}\\p{Ll}+(?:-\\p{Lu}\\p{Ll}+)?';
      const p = t.match(new RegExp(`(?<!\\p{L})(${RU_KIND.map((k) => k[0]).join('|')})\\p{Ll}*\\s+((?:на|во?)\\s+(?:${road}\\s+)?(?:${name}(?:\\s+${name})?(?=(?:\\s+${road})?,?\\s*(?:дом\\s+)?\\d)|${name})(?:\\s+${road})?(?:,?\\s*(?:дом\\s+)?\\d+)?)`, 'u'));
      return p && { kind: RU_KIND.find((k) => k[0] === p[1])![1], at: p[2] };
    },
    day: (f) => (/послезавтра/.test(f) ? 2 : word('завтра').test(f) ? 1 : word('сегодня').test(f) ? 0 : null),
    hour(f) {
      if (word('(?:в|к) полдень').test(f)) return { h: 12, m: 0 };
      const half = f.match(new RegExp(`(?:половине |пол)(${any(RU_NEXT)})(?: (утра|вечера))?`)), less = f.match(new RegExp(`без (?:четверти|пятнадцати) (${any(RU)})(?![а-я])(?: (утра|вечера))?`));
      const h = half ?? less ?? f.match(new RegExp(`(?<![а-я])(?:в|к) (\\d{1,2}|${any(RU)})(?![а-я\\d])(?::(\\d{2}))?(?: час(?:а|ов)?)?(?: (тридцать|пятнадцать))?(?: (утра|дня|вечера|ночи))?`));
      if (!h) return null;
      const n = (half ? RU_NEXT[h[1]] : (RU as Record<string, number>)[h[1]]) ?? Number(h[1]), part = half || less ? h[2] : h[4];
      const hour = part ? (!/утра|ночи/.test(part) && n < 12 ? n + 12 : n) : office(n);
      return half || less ? { h: hour - 1, m: half ? 30 : 45 } : { h: hour, m: h[2] ? Number(h[2]) : h[3] === 'тридцать' ? 30 : h[3] ? 15 : 0 };
    },
    task(f, { client: c }, p) {
      const it = p ? `${RU_KIND.find((k) => k[1] === p.kind)![2]} ${p.at}` : '', to = c && ` ${c}`;
      if (/покаж|показ|просмотр/.test(f)) return `Показать${to} ${it || 'объект'}`;
      if (/позвон|звонок|набер/.test(f)) return `Позвонить${to}`;
      if (/фото|снимк|сними/.test(f)) return it ? `Сфотографировать ${it}` : 'Сделать фото';
      if (/выписк|егрн/.test(f)) return `Заказать выписку из ЕГРН${p ? `: ${it}` : ''}`;
      if (/договор/.test(f)) return `Отправить договор${to}`;
      return '';
    },
    lead: /^((эи|слушаи|пожалуиста),?\s*)?(((попроси|скажи|пусть)\s+)?NAME,?\s*(чтобы\s+)?)?/i,
  },
  el: {
    nick: {
      νικο: 'Νίκος Ρήγας', κατερινασ: 'Κατερίνα Σταύρου', 'καιτησ?': 'Κατερίνα Σταύρου', ελενησ: 'Ελένη Φωτίου', ανδρεα: 'Ανδρέας Μελάς', 'αντρεασ?': 'Ανδρέας Μελάς',
    },
    days: ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'], today: 'Σήμερα', tomorrow: 'Αύριο',
    // The client keeps its article, «τον κύριο Λεβέντη»: with a «σ» in front it is also «to him».
    client(t, isTeam) {
      const m = t.match(new RegExp(`(?<!\\p{L})σ?(το[νυ]|τη[νς]?)\\s+((?:οικογένεια|κυρία|κύριο|κ\\.|πελάτη|πελάτισσα)\\s+${NAME}(?:\\s+${NAME})?)`, 'u'));
      if (m) return `${m[1]} ${m[2]}`;
      const place = this.place(t), rest = place ? t.replace(place.said!, ' ') : t;
      for (const c of rest.matchAll(new RegExp(`(?<!\\p{L})σ?(τον|την?)\\s+(${NAME}(?:\\s+${NAME})?)(?!\\s+\\d)`, 'gu')))
        if (!isTeam(fold(c[2].split(' ')[0])) && !this.days.includes(c[2].split(' ')[0])) return `${c[1]} ${c[2]}`;
      return '';
    },
    place(t) {
      const p = t.match(new RegExp(`(?<!\\p{L})(${Object.keys(EL_KIND).join('|')})\\s+((?:στ(?:ην?|ον?)|της|του)\\s+(?:οδό\\s+)?(${NAME}(?:\\s+${NAME})?(?:\\s+\\d+)?))`, 'u'));
      return p && { kind: p[1], at: p[3], said: p[2] };
    },
    day: (f) => (/μεθαυριο/.test(f) ? 2 : word('αυριο').test(f) ? 1 : word('(?:σημερα|αποψε)').test(f) ? 0 : null),
    hour(f) {
      const h = f.match(new RegExp(`(?<![α-ω])(?:στισ|στη|κατα τισ) (\\d{1,2}|${any(EL)})(?![α-ω\\d])(?:[:.](\\d{2}))?(?: (και μιση|και τεταρτο|παρα τεταρτο))?(?: (?:το )?(πρωι|μεσημερι|απογευμα|βραδυ|π\\.?μ|μ\\.?μ))?`));
      if (!h) return /(?<![α-ω])το μεσημερι/.test(f) ? { h: 12, m: 0 } : null;
      const n = (EL as Record<string, number>)[h[1]] ?? Number(h[1]), hour = h[4] ? (!/^(πρωι|π)/.test(h[4]) && n < 11 ? n + 12 : n) : office(n), less = h[3]?.startsWith('παρα');
      return { h: less ? hour - 1 : hour, m: h[2] ? Number(h[2]) : less ? 45 : h[3] ? (/μιση/.test(h[3]) ? 30 : 15) : 0 };
    },
    task(f, { client: c }, p) {
      const it = p ? `${EL_KIND[p.kind]} ${p.said}` : '', to = c && ` σ${c}`;
      if (/δειξ|δειχν|επισκεψ/.test(f)) return `Υπόδειξη ${it || 'του ακινήτου'}${to}`;
      if (/τηλεφων|(?<![α-ω])(?:παρ[ει]|καλεσ[ει]) τ(?:ον|ην?) /.test(f)) return `Τηλέφωνο${to}`;
      if (/φωτογραφ/.test(f)) return it ? `Φωτογράφιση ${it}` : 'Φωτογράφιση';
      if (/κτηματολογικ/.test(f)) return `Κτηματολογικό φύλλο${p ? ` για ${p.at}` : ''}`;
      if (/συμβολαι[οα](?![α-ω])/.test(f)) return `Αποστολή συμβολαίου${to}`;
      return '';
    },
    lead: /^((πεσ|ζητα)\s+(στ(ον?|ην?)|τ(ου|ησ))\s+NAME\s+να\s+|NAME[,:]?\s*)?/i,
  },
  sq: {
    nick: {
      'gent(?:i|it|in)': 'Gent Hoxha', 'valbon(?:es|en)': 'Valbona Shehu', 'bon(?:a|es|en)': 'Valbona Shehu', 'elir(?:es|en)': 'Elira Dushku', 'dritan(?:i|it|in)': 'Dritan Leka',
    },
    days: ['e diel', 'e hënë', 'e martë', 'e mërkurë', 'e enjte', 'e premte', 'e shtunë'], today: 'Sot', tomorrow: 'Nesër',
    spoken: ['diel(?:en)?', 'henen?', 'marten?', 'merkuren?', 'enjten?', 'premten?', 'shtunen?'],
    // Names keep the ending they were said with: «telefonoji zotit Marku», «familjes Prifti».
    client(t, isTeam) {
      const m = t.match(new RegExp(`(?<!\\p{L})(?:familjes|zotit|zonjës|zotin|zonjën|familjen|klientit|klientes|z\\.|znj\\.)\\s+${NAME}(?:\\s+${NAME})?`, 'u'));
      if (m) return m[0];
      const c = t.match(new RegExp(`(?:[Tt]elefonoj[ië]|[Tt]elefono|[Tt]regoj[ië]|[Dd]ërgoj[ië])\\s+(${NAME}(?:\\s+${NAME})?)`, 'u'));
      return c && !isTeam(fold(c[1].split(' ')[0])) ? c[1] : '';
    },
    place(t) {
      const p = t.match(new RegExp(`(?<!\\p{L})(${SQ_KIND.map((k) => k[0]).join('|')})[\\p{Ll}-]*\\s+((në|tek?)\\s+(${NAME}(?:\\s+(?:(?:e|i|të|së)\\s+)?${NAME})*(?:\\s+\\d+)?))`, 'u'));
      // «Në Rrugën e Ullinjve» is where; on the card the street has its plain name, «Rruga e Ullinjve».
      return p && { kind: SQ_KIND.find((k) => k[0] === p[1])![1], at: p[4].replace(/^Rrugën /, 'Rruga ').replace(/^(Shesh|Bulevard)in e /, '$1i i ').replace(/^(Shesh|Bulevard)in /, '$1i '), said: p[2] };
    },
    day: (f) => (/\bpasneser\b/.test(f) ? 2 : /\bneser\b/.test(f) ? 1 : /\b(sot|sonte)\b/.test(f) ? 0 : null),
    hour(f) {
      if (/\bne mesdite\b/.test(f)) return { h: 12, m: 0 };
      // «Në një apartament» isn't one o'clock: a number in words needs «orën» before it.
      const h = f.match(new RegExp(`\\b(?:(?:ne )?ore?[ns]? (?:e )?(\\d{1,2}|${any(SQ)})|ne (\\d{1,2}))(?![a-z\\d])(?:[:.](\\d{2}))?(?: (e gjysme|e (?:nje )?cerek|pa (?:nje )?cerek))?(?: (?:te|ne|e) (mengjes|paradit|pasdit|mbremj|dark)[a-z]*)?`));
      if (!h) return null;
      const said = h[1] ?? h[2], n = SQ[said] ?? Number(said), hour = h[5] ? (!/mengjes|paradit/.test(h[5]) && n < 12 ? n + 12 : n) : office(n), less = h[4]?.startsWith('pa ');
      return { h: less ? hour - 1 : hour, m: h[3] ? Number(h[3]) : less ? 45 : h[4] ? (/gjysme/.test(h[4]) ? 30 : 15) : 0 };
    },
    task(f, { client: c }, p) {
      const it = p ? `${SQ_KIND.find((k) => k[1] === p.kind)![2]} ${p.said}` : '';
      if (/\b(trego|vizit)/.test(f)) return `${c ? `Tregoji ${c}` : 'Trego'} ${it || 'pronën'}`;
      if (/\b(telefono|merr ne telefon|thirr)/.test(f)) return c ? `Telefonoji ${c}` : 'Telefono';
      if (/\bfoto/.test(f)) return it ? `Fotografo ${it}` : 'Bëj fotot';
      if (/\bcertifikat/.test(f)) return `Kërko certifikatën e pronësisë${p ? ` për ${p.at}` : ''}`;
      if (/\bkontrat/.test(f)) return c ? `Dërgoji ${c} kontratën` : 'Dërgo kontratën';
      return '';
    },
    lead: /^((thuaji|kerkoji)\s+NAME\s+(qe\s+)?te\s+|NAME[,:]?\s*)?/i,
  },
};

export function read(text: string, lang: Lang, now = new Date()): Reading {
  const t = text.trim().replace(/\s+/g, ' '), f = fold(t), r = RULES[lang];
  const out: Reading = { task: '', who: '', client: '', place: '', when: '' };

  // Who: the first member of the team named in the sentence, nicknames included.
  const names = [...TEAMS[lang].map((n) => [fold(n.split(' ')[0]), n] as const), ...Object.entries(r.nick)];
  const said = names.map(([k, n]) => [f.search(word(k)), n, k] as const).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0])[0];
  out.who = said?.[1] ?? '';
  out.client = r.client(t, (w) => names.some(([k]) => new RegExp(`^${k}$`).test(w)));
  const p = r.place(t);
  const comma = lang === 'ar' ? '،' : ',';
  if (p) out.place = `${cap(p.at, lang)}${comma} ${p.kind}`;

  // When: a day, an hour, or both.
  let days = r.day(f);
  if (days === null) { const i = (r.spoken ?? r.days).findIndex((x) => word(fold(x)).test(f)); if (i >= 0) days = (i - now.getDay() + 7) % 7 || 7; }
  const h = r.hour(f, t), timed = h && h.h < 24 && h.m < 60;
  if (days === null && timed) days = 0;
  if (days !== null) {
    const d = new Date(now); d.setDate(now.getDate() + days);
    const day = days === 0 ? r.today : days === 1 ? r.tomorrow : lang === 'tr' ? `${d.getDate()} ${r.days[d.getDay()]}` : cap(`${r.days[d.getDay()]} ${d.getDate()}`);
    out.when = timed ? `${day}${comma} ${h.h}:${String(h.m).padStart(2, '0')}` : day;
  }

  // What: the verb decides the title; without one we know, the sentence itself.
  const lead = new RegExp(r.lead.source.replaceAll('NAME', said ? said[2].normalize('NFC') : '(?!)'), 'i');
  out.task = r.task(f, out, p) || cap(t.slice((fold(t).length === t.length ? f : t).match(lead)![0].length).split(/[.;]/)[0].slice(0, 70), lang);
  return out;
}
