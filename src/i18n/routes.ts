// Every page of the site and its address in each language. Spanish lives at the root, as it always has.
import { LANGS, type Lang } from './lang.ts';

export const ROUTES = {
  home: { es: '/', en: '/en/', it: '/it/', tr: '/tr/', ar: '/ar/', ru: '/ru/', el: '/el/', sq: '/sq/' },
  product: { es: '/producto/', en: '/en/product/', it: '/it/prodotto/', tr: '/tr/urun/', ar: '/ar/product/', ru: '/ru/produkt/', el: '/el/proion/', sq: '/sq/produkti/' },
  pricing: { es: '/precios/', en: '/en/pricing/', it: '/it/prezzi/', tr: '/tr/fiyatlar/', ar: '/ar/pricing/', ru: '/ru/ceny/', el: '/el/times/', sq: '/sq/cmimet/' },
  faq: { es: '/faq/', en: '/en/faq/', it: '/it/domande/', tr: '/tr/sorular/', ar: '/ar/questions/', ru: '/ru/voprosy/', el: '/el/erotiseis/', sq: '/sq/pyetje/' },
  security: { es: '/seguridad/', en: '/en/security/', it: '/it/sicurezza/', tr: '/tr/guvenlik/', ar: '/ar/security/', ru: '/ru/bezopasnost/', el: '/el/asfaleia/', sq: '/sq/siguria/' },
  contact: { es: '/demo/', en: '/en/contact/', it: '/it/contatti/', tr: '/tr/iletisim/', ar: '/ar/contact/', ru: '/ru/kontakty/', el: '/el/epikoinonia/', sq: '/sq/kontakt/' },
  about: { es: '/sobre-nosotros/', en: '/en/about/', it: '/it/chi-siamo/', tr: '/tr/hakkimizda/', ar: '/ar/about/', ru: '/ru/o-nas/', el: '/el/poioi-eimaste/', sq: '/sq/rreth-nesh/' },
  help: { es: '/ayuda/', en: '/en/help/', it: '/it/aiuto/', tr: '/tr/yardim/', ar: '/ar/help/', ru: '/ru/pomoshch/', el: '/el/voitheia/', sq: '/sq/ndihme/' },
  remove: { es: '/eliminar-cuenta/', en: '/en/delete-account/', it: '/it/elimina-account/', tr: '/tr/hesap-silme/', ar: '/ar/delete-account/', ru: '/ru/udalit-akkaunt/', el: '/el/diagrafi-logariasmou/', sq: '/sq/fshirja-e-llogarise/' },
  notice: { es: '/legal/aviso-legal/', en: '/en/legal/notice/', it: '/it/legale/note-legali/', tr: '/tr/yasal/kunye/', ar: '/ar/legal/notice/', ru: '/ru/dokumenty/vladelets/', el: '/el/nomika/plirofories/', sq: '/sq/ligjore/njoftim/' },
  privacy: { es: '/legal/privacidad/', en: '/en/legal/privacy/', it: '/it/legale/privacy/', tr: '/tr/yasal/gizlilik/', ar: '/ar/legal/privacy/', ru: '/ru/dokumenty/konfidentsialnost/', el: '/el/nomika/aporrito/', sq: '/sq/ligjore/privatesia/' },
  cookies: { es: '/legal/cookies/', en: '/en/legal/cookies/', it: '/it/legale/cookie/', tr: '/tr/yasal/cerezler/', ar: '/ar/legal/cookies/', ru: '/ru/dokumenty/cookies/', el: '/el/nomika/cookies/', sq: '/sq/ligjore/cookies/' },
  terms: { es: '/legal/terminos/', en: '/en/legal/terms/', it: '/it/legale/termini/', tr: '/tr/yasal/kosullar/', ar: '/ar/legal/terms/', ru: '/ru/dokumenty/usloviya/', el: '/el/nomika/oroi/', sq: '/sq/ligjore/kushtet/' },
  app: { es: '/legal/privacidad-app/', en: '/en/legal/app-privacy/', it: '/it/legale/privacy-app/', tr: '/tr/yasal/uygulama-gizliligi/', ar: '/ar/legal/app-privacy/', ru: '/ru/dokumenty/konfidentsialnost-prilozheniya/', el: '/el/nomika/aporrito-efarmogis/', sq: '/sq/ligjore/privatesia-e-aplikacionit/' },
  thanks: { es: '/demo/gracias/', en: '/en/contact/thanks/', it: '/it/contatti/grazie/', tr: '/tr/iletisim/tesekkurler/', ar: '/ar/contact/thanks/', ru: '/ru/kontakty/spasibo/', el: '/el/epikoinonia/efcharisto/', sq: '/sq/kontakt/faleminderit/' },
  error: { es: '/demo/error/', en: '/en/contact/error/', it: '/it/contatti/errore/', tr: '/tr/iletisim/hata/', ar: '/ar/contact/error/', ru: '/ru/kontakty/oshibka/', el: '/el/epikoinonia/sfalma/', sq: '/sq/kontakt/gabim/' },
  notfound: { es: '/404/', en: '/en/404/', it: '/it/404/', tr: '/tr/404/', ar: '/ar/404/', ru: '/ru/404/', el: '/el/404/', sq: '/sq/404/' },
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
  return { id: 'notfound', lang: LANGS.find((l) => path.startsWith(`/${l}/`)) ?? 'es' }; // also the pages of Taskato Pro
}
