export const LANGS = ['en', 'es', 'it', 'tr', 'ar', 'ru', 'el', 'sq'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAME: Record<Lang, string> = { en: 'English', es: 'Español', it: 'Italiano', tr: 'Türkçe', ar: 'العربية', ru: 'Русский', el: 'Ελληνικά', sq: 'Shqip' };
export const LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB', it: 'it_IT', tr: 'tr_TR', ar: 'ar_AE', ru: 'ru_RU', el: 'el_GR', sq: 'sq_AL' };
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');
/** For Intl: the Emirates write figures with 0-9, like the rest of the site. */
export const region = (lang: Lang) => (lang === 'ar' ? 'ar-AE' : lang);
/** Fills «{name}» in a text. Texts stay plain strings, so the browser can receive them as JSON. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => String(v[k] ?? m));
