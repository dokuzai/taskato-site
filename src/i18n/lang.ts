export const LANGS = ['es', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAME: Record<Lang, string> = { es: 'Español', en: 'English', it: 'Italiano' };
export const LOCALE: Record<Lang, string> = { es: 'es_ES', en: 'en_GB', it: 'it_IT' };
/** Fills «{name}» in a text. Texts stay plain strings, so the browser can receive them as JSON. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => String(v[k] ?? m));
