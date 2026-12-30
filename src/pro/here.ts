import { here } from '../i18n';
import { BASE, u } from '../lib/site';
import { proPageAt, proPath, tradeOf, type ProPage } from './routes';
import { PRO_TEXT } from './text';
import { forTrade } from './trades';

/** What a page of Taskato Pro needs to speak. `site` is the same for the rest of the site: its texts, legal pages and mail. */
export function proHere(url: URL) {
  const path = url.pathname.replace(/\.html$/, '/').slice(BASE.length), { id, lang } = proPageAt(path.endsWith('/') ? path : `${path}/`)!;
  const trade = tradeOf(id) ?? 'rentals';
  return { id, lang, trade, isHome: !!tradeOf(id), p: forTrade(PRO_TEXT[lang], lang, trade), to: (page: ProPage) => u(proPath(page, lang)), site: here(url) };
}
