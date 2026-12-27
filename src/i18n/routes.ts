// Every page of the site and its address in each language. Spanish lives at the root, as it always has.
import { LANGS, type Lang } from './lang.ts';

export const ROUTES = {
  home: { es: '/', en: '/en/', it: '/it/' },
  product: { es: '/producto/', en: '/en/product/', it: '/it/prodotto/' },
  pricing: { es: '/precios/', en: '/en/pricing/', it: '/it/prezzi/' },
  faq: { es: '/faq/', en: '/en/faq/', it: '/it/domande/' },
  security: { es: '/seguridad/', en: '/en/security/', it: '/it/sicurezza/' },
  contact: { es: '/demo/', en: '/en/contact/', it: '/it/contatti/' },
  about: { es: '/sobre-nosotros/', en: '/en/about/', it: '/it/chi-siamo/' },
  help: { es: '/ayuda/', en: '/en/help/', it: '/it/aiuto/' },
  remove: { es: '/eliminar-cuenta/', en: '/en/delete-account/', it: '/it/elimina-account/' },
  notice: { es: '/legal/aviso-legal/', en: '/en/legal/notice/', it: '/it/legale/note-legali/' },
  privacy: { es: '/legal/privacidad/', en: '/en/legal/privacy/', it: '/it/legale/privacy/' },
  cookies: { es: '/legal/cookies/', en: '/en/legal/cookies/', it: '/it/legale/cookie/' },
  terms: { es: '/legal/terminos/', en: '/en/legal/terms/', it: '/it/legale/termini/' },
  app: { es: '/legal/privacidad-app/', en: '/en/legal/app-privacy/', it: '/it/legale/privacy-app/' },
  thanks: { es: '/demo/gracias/', en: '/en/contact/thanks/', it: '/it/contatti/grazie/' },
  error: { es: '/demo/error/', en: '/en/contact/error/', it: '/it/contatti/errore/' },
  notfound: { es: '/404/', en: '/en/404/', it: '/it/404/' },
} satisfies Record<string, Record<Lang, string>>;
export type PageId = keyof typeof ROUTES;
export const PAGE_IDS = Object.keys(ROUTES) as PageId[];

/** Drafts that a lawyer still has to finish stay out of search engines, like the pages that only answer an action. */
export const LEGAL: PageId[] = ['notice', 'privacy', 'cookies', 'terms', 'app'];
export const HIDDEN: PageId[] = [...LEGAL, 'thanks', 'error', 'notfound'];
/** For visitors in any other language. */
export const FALLBACK: Lang = 'en';

/** Which page and language a path (without the base) is. */
export function pageAt(path: string): { id: PageId; lang: Lang } {
  for (const id of PAGE_IDS) for (const lang of LANGS) if (ROUTES[id][lang] === path) return { id, lang };
  return { id: 'notfound', lang: 'es' };
}
