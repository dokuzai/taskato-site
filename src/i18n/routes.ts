// Every page of the site and its address in each language. English lives at the root since 31/12/2026 (Spanish before that: see moved.ts); each other language has its folder.
import { LANGS, type Lang } from './lang.ts';

export const ROUTES = {
  home: { en: '/', es: '/es/', it: '/it/', tr: '/tr/', ar: '/ar/', ru: '/ru/', el: '/el/', sq: '/sq/' },
  product: { en: '/product/', es: '/es/producto/', it: '/it/prodotto/', tr: '/tr/urun/', ar: '/ar/product/', ru: '/ru/produkt/', el: '/el/proion/', sq: '/sq/produkti/' },
  pricing: { en: '/pricing/', es: '/es/precios/', it: '/it/prezzi/', tr: '/tr/fiyatlar/', ar: '/ar/pricing/', ru: '/ru/ceny/', el: '/el/times/', sq: '/sq/cmimet/' },
  faq: { en: '/faq/', es: '/es/faq/', it: '/it/domande/', tr: '/tr/sorular/', ar: '/ar/questions/', ru: '/ru/voprosy/', el: '/el/erotiseis/', sq: '/sq/pyetje/' },
  security: { en: '/security/', es: '/es/seguridad/', it: '/it/sicurezza/', tr: '/tr/guvenlik/', ar: '/ar/security/', ru: '/ru/bezopasnost/', el: '/el/asfaleia/', sq: '/sq/siguria/' },
  contact: { en: '/contact/', es: '/es/demo/', it: '/it/contatti/', tr: '/tr/iletisim/', ar: '/ar/contact/', ru: '/ru/kontakty/', el: '/el/epikoinonia/', sq: '/sq/kontakt/' },
  about: { en: '/about/', es: '/es/sobre-nosotros/', it: '/it/chi-siamo/', tr: '/tr/hakkimizda/', ar: '/ar/about/', ru: '/ru/o-nas/', el: '/el/poioi-eimaste/', sq: '/sq/rreth-nesh/' },
  help: { en: '/help/', es: '/es/ayuda/', it: '/it/aiuto/', tr: '/tr/yardim/', ar: '/ar/help/', ru: '/ru/pomoshch/', el: '/el/voitheia/', sq: '/sq/ndihme/' },
  remove: { en: '/delete-account/', es: '/es/eliminar-cuenta/', it: '/it/elimina-account/', tr: '/tr/hesap-silme/', ar: '/ar/delete-account/', ru: '/ru/udalit-akkaunt/', el: '/el/diagrafi-logariasmou/', sq: '/sq/fshirja-e-llogarise/' },
  notice: { en: '/legal/notice/', es: '/es/legal/aviso-legal/', it: '/it/legale/note-legali/', tr: '/tr/yasal/kunye/', ar: '/ar/legal/notice/', ru: '/ru/dokumenty/vladelets/', el: '/el/nomika/plirofories/', sq: '/sq/ligjore/njoftim/' },
  privacy: { en: '/legal/privacy/', es: '/es/legal/privacidad/', it: '/it/legale/privacy/', tr: '/tr/yasal/gizlilik/', ar: '/ar/legal/privacy/', ru: '/ru/dokumenty/konfidentsialnost/', el: '/el/nomika/aporrito/', sq: '/sq/ligjore/privatesia/' },
  cookies: { en: '/legal/cookies/', es: '/es/legal/cookies/', it: '/it/legale/cookie/', tr: '/tr/yasal/cerezler/', ar: '/ar/legal/cookies/', ru: '/ru/dokumenty/cookies/', el: '/el/nomika/cookies/', sq: '/sq/ligjore/cookies/' },
  terms: { en: '/legal/terms/', es: '/es/legal/terminos/', it: '/it/legale/termini/', tr: '/tr/yasal/kosullar/', ar: '/ar/legal/terms/', ru: '/ru/dokumenty/usloviya/', el: '/el/nomika/oroi/', sq: '/sq/ligjore/kushtet/' },
  app: { en: '/legal/app-privacy/', es: '/es/legal/privacidad-app/', it: '/it/legale/privacy-app/', tr: '/tr/yasal/uygulama-gizliligi/', ar: '/ar/legal/app-privacy/', ru: '/ru/dokumenty/konfidentsialnost-prilozheniya/', el: '/el/nomika/aporrito-efarmogis/', sq: '/sq/ligjore/privatesia-e-aplikacionit/' },
  thanks: { en: '/contact/thanks/', es: '/es/demo/gracias/', it: '/it/contatti/grazie/', tr: '/tr/iletisim/tesekkurler/', ar: '/ar/contact/thanks/', ru: '/ru/kontakty/spasibo/', el: '/el/epikoinonia/efcharisto/', sq: '/sq/kontakt/faleminderit/' },
  error: { en: '/contact/error/', es: '/es/demo/error/', it: '/it/contatti/errore/', tr: '/tr/iletisim/hata/', ar: '/ar/contact/error/', ru: '/ru/kontakty/oshibka/', el: '/el/epikoinonia/sfalma/', sq: '/sq/kontakt/gabim/' },
  notfound: { en: '/404/', es: '/es/404/', it: '/it/404/', tr: '/tr/404/', ar: '/ar/404/', ru: '/ru/404/', el: '/el/404/', sq: '/sq/404/' },
} satisfies Record<string, Record<Lang, string>>;
export type PageId = keyof typeof ROUTES;
export const PAGE_IDS = Object.keys(ROUTES) as PageId[];

/** Drafts that a lawyer still has to finish stay out of search engines, like the pages that only answer an action. */
export const LEGAL: PageId[] = ['notice', 'privacy', 'cookies', 'terms', 'app'];
export const HIDDEN: PageId[] = [...LEGAL, 'thanks', 'error', 'notfound'];
/** The language of the root, and the one for visitors in any other language. */
export const FALLBACK: Lang = 'en';

/** Which page and language a path (without the base) is. */
export function pageAt(path: string): { id: PageId; lang: Lang } {
  for (const id of PAGE_IDS) for (const lang of LANGS) if (ROUTES[id][lang] === path) return { id, lang };
  return { id: 'notfound', lang: LANGS.find((l) => path.startsWith(`/${l}/`)) ?? FALLBACK }; // also the pages of Taskato Pro
}
