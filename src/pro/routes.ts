// The pages of Taskato Pro, the app for other businesses, inside this same site. They speak the languages of the app.
export const PRO_LANGS = ['en', 'es', 'it'] as const;
export type ProLang = (typeof PRO_LANGS)[number];
/** The businesses the site can show, in the order they are offered. Each has a page of its own; holiday flats are the first one seen. */
export const TRADES = ['rentals', 'hotel', 'restaurant', 'cleaning', 'building', 'service'] as const;
export type Trade = (typeof TRADES)[number];
export const PRO_ROUTES = {
  home: { en: '/pro/', es: '/es/pro/', it: '/it/pro/' },
  hotel: { en: '/pro/hotel/', es: '/es/pro/hotel/', it: '/it/pro/hotel/' },
  restaurant: { en: '/pro/restaurant/', es: '/es/pro/restaurante/', it: '/it/pro/ristorante/' },
  cleaning: { en: '/pro/cleaning/', es: '/es/pro/limpieza/', it: '/it/pro/pulizie/' },
  building: { en: '/pro/building/', es: '/es/pro/obras/', it: '/it/pro/cantieri/' },
  service: { en: '/pro/technical-service/', es: '/es/pro/asistencia-tecnica/', it: '/it/pro/assistenza-tecnica/' },
  contact: { en: '/pro/contact/', es: '/es/pro/contacto/', it: '/it/pro/contatti/' },
  thanks: { en: '/pro/thanks/', es: '/es/pro/gracias/', it: '/it/pro/grazie/' },
} satisfies Record<string, Record<ProLang, string>>;
export type ProPage = keyof typeof PRO_ROUTES;
export const PRO_PAGES = Object.keys(PRO_ROUTES) as ProPage[];
/** The ones that search engines may show. */
export const PRO_FOUND: ProPage[] = ['home', 'hotel', 'restaurant', 'cleaning', 'building', 'service', 'contact'];
/** The page of a trade, and the trade of a page: none for the contact pages. */
export const pageOf = (t: Trade): ProPage => (t === 'rentals' ? 'home' : t);
/** The name of the picture its page opens with (public/img/inicio). */
export const stillOf = (t: Trade, lang: ProLang) => (t === 'rentals' ? `pro-${lang}` : `pro-${t}-${lang}`);
export const tradeOf = (id: ProPage): Trade | undefined => TRADES.find((t) => pageOf(t) === id);
export const PRO_FALLBACK: ProLang = 'en';
export const proLang = (lang: string): ProLang => PRO_LANGS.find((l) => l === lang) ?? PRO_FALLBACK;
/** The address for a visitor in any language of the site. */
export const proPath = (id: ProPage, lang: string) => PRO_ROUTES[id][proLang(lang)];
export function proPageAt(path: string): { id: ProPage; lang: ProLang } | undefined {
  for (const id of PRO_PAGES) for (const lang of PRO_LANGS) if (PRO_ROUTES[id][lang] === path) return { id, lang };
}
