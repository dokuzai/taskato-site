// Every page of the site and its address in each language. Spanish lives at the root, as it always has.
import { LANGS, type Lang } from './lang.ts';

export const ROUTES = {
  home: { es: '/', en: '/en/', it: '/it/', tr: '/tr/' },
  product: { es: '/producto/', en: '/en/product/', it: '/it/prodotto/', tr: '/tr/urun/' },
  pricing: { es: '/precios/', en: '/en/pricing/', it: '/it/prezzi/', tr: '/tr/fiyatlar/' },
  faq: { es: '/faq/', en: '/en/faq/', it: '/it/domande/', tr: '/tr/sorular/' },
  security: { es: '/seguridad/', en: '/en/security/', it: '/it/sicurezza/', tr: '/tr/guvenlik/' },
  contact: { es: '/demo/', en: '/en/contact/', it: '/it/contatti/', tr: '/tr/iletisim/' },
  about: { es: '/sobre-nosotros/', en: '/en/about/', it: '/it/chi-siamo/', tr: '/tr/hakkimizda/' },
  help: { es: '/ayuda/', en: '/en/help/', it: '/it/aiuto/', tr: '/tr/yardim/' },
  remove: { es: '/eliminar-cuenta/', en: '/en/delete-account/', it: '/it/elimina-account/', tr: '/tr/hesap-silme/' },
  notice: { es: '/legal/aviso-legal/', en: '/en/legal/notice/', it: '/it/legale/note-legali/', tr: '/tr/yasal/kunye/' },
  privacy: { es: '/legal/privacidad/', en: '/en/legal/privacy/', it: '/it/legale/privacy/', tr: '/tr/yasal/gizlilik/' },
  cookies: { es: '/legal/cookies/', en: '/en/legal/cookies/', it: '/it/legale/cookie/', tr: '/tr/yasal/cerezler/' },
  terms: { es: '/legal/terminos/', en: '/en/legal/terms/', it: '/it/legale/termini/', tr: '/tr/yasal/kosullar/' },
  app: { es: '/legal/privacidad-app/', en: '/en/legal/app-privacy/', it: '/it/legale/privacy-app/', tr: '/tr/yasal/uygulama-gizliligi/' },
  thanks: { es: '/demo/gracias/', en: '/en/contact/thanks/', it: '/it/contatti/grazie/', tr: '/tr/iletisim/tesekkurler/' },
  error: { es: '/demo/error/', en: '/en/contact/error/', it: '/it/contatti/errore/', tr: '/tr/iletisim/hata/' },
  notfound: { es: '/404/', en: '/en/404/', it: '/it/404/', tr: '/tr/404/' },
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
