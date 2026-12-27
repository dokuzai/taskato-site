// The pages of Taskato Pro, the app for other businesses, inside this same site. They speak the languages of the app.
export const PRO_LANGS = ['es', 'en', 'it'] as const;
export type ProLang = (typeof PRO_LANGS)[number];
export const PRO_ROUTES = {
  home: { es: '/pro/', en: '/en/pro/', it: '/it/pro/' },
  contact: { es: '/pro/contacto/', en: '/en/pro/contact/', it: '/it/pro/contatti/' },
  thanks: { es: '/pro/gracias/', en: '/en/pro/thanks/', it: '/it/pro/grazie/' },
} satisfies Record<string, Record<ProLang, string>>;
export type ProPage = keyof typeof PRO_ROUTES;
export const PRO_PAGES = Object.keys(PRO_ROUTES) as ProPage[];
/** The ones that search engines may show. */
export const PRO_FOUND: ProPage[] = ['home', 'contact'];
export const PRO_FALLBACK: ProLang = 'en';
export const proLang = (lang: string): ProLang => PRO_LANGS.find((l) => l === lang) ?? PRO_FALLBACK;
/** The address for a visitor in any language of the site. */
export const proPath = (id: ProPage, lang: string) => PRO_ROUTES[id][proLang(lang)];
export function proPageAt(path: string): { id: ProPage; lang: ProLang } | undefined {
  for (const id of PRO_PAGES) for (const lang of PRO_LANGS) if (PRO_ROUTES[id][lang] === path) return { id, lang };
}
