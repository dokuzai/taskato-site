// Every page of the site and its address in each language. Spanish lives at the root, as it always has.
import { LANGS, type Lang } from './lang.ts';

export const ROUTES = {
  home: { es: '/', en: '/en/', it: '/it/', tr: '/tr/', ar: '/ar/' },
  product: { es: '/producto/', en: '/en/product/', it: '/it/prodotto/', tr: '/tr/urun/', ar: '/ar/product/' },
  pricing: { es: '/precios/', en: '/en/pricing/', it: '/it/prezzi/', tr: '/tr/fiyatlar/', ar: '/ar/pricing/' },
  faq: { es: '/faq/', en: '/en/faq/', it: '/it/domande/', tr: '/tr/sorular/', ar: '/ar/questions/' },
  security: { es: '/seguridad/', en: '/en/security/', it: '/it/sicurezza/', tr: '/tr/guvenlik/', ar: '/ar/security/' },
  contact: { es: '/demo/', en: '/en/contact/', it: '/it/contatti/', tr: '/tr/iletisim/', ar: '/ar/contact/' },
  about: { es: '/sobre-nosotros/', en: '/en/about/', it: '/it/chi-siamo/', tr: '/tr/hakkimizda/', ar: '/ar/about/' },
  help: { es: '/ayuda/', en: '/en/help/', it: '/it/aiuto/', tr: '/tr/yardim/', ar: '/ar/help/' },
  remove: { es: '/eliminar-cuenta/', en: '/en/delete-account/', it: '/it/elimina-account/', tr: '/tr/hesap-silme/', ar: '/ar/delete-account/' },
  notice: { es: '/legal/aviso-legal/', en: '/en/legal/notice/', it: '/it/legale/note-legali/', tr: '/tr/yasal/kunye/', ar: '/ar/legal/notice/' },
  privacy: { es: '/legal/privacidad/', en: '/en/legal/privacy/', it: '/it/legale/privacy/', tr: '/tr/yasal/gizlilik/', ar: '/ar/legal/privacy/' },
  cookies: { es: '/legal/cookies/', en: '/en/legal/cookies/', it: '/it/legale/cookie/', tr: '/tr/yasal/cerezler/', ar: '/ar/legal/cookies/' },
  terms: { es: '/legal/terminos/', en: '/en/legal/terms/', it: '/it/legale/termini/', tr: '/tr/yasal/kosullar/', ar: '/ar/legal/terms/' },
  app: { es: '/legal/privacidad-app/', en: '/en/legal/app-privacy/', it: '/it/legale/privacy-app/', tr: '/tr/yasal/uygulama-gizliligi/', ar: '/ar/legal/app-privacy/' },
  thanks: { es: '/demo/gracias/', en: '/en/contact/thanks/', it: '/it/contatti/grazie/', tr: '/tr/iletisim/tesekkurler/', ar: '/ar/contact/thanks/' },
  error: { es: '/demo/error/', en: '/en/contact/error/', it: '/it/contatti/errore/', tr: '/tr/iletisim/hata/', ar: '/ar/contact/error/' },
  notfound: { es: '/404/', en: '/en/404/', it: '/it/404/', tr: '/tr/404/', ar: '/ar/404/' },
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
