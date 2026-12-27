import { here } from '../i18n';
import { BASE, u } from '../lib/site';
import { proPageAt, proPath, type ProPage } from './routes';
import { PRO_TEXT } from './text';

/** What a page of Taskato Pro needs to speak. `site` is the same for the rest of the site: its texts, legal pages and mail. */
export function proHere(url: URL) {
  const path = url.pathname.replace(/\.html$/, '/').slice(BASE.length), { id, lang } = proPageAt(path.endsWith('/') ? path : `${path}/`)!;
  return { id, lang, p: PRO_TEXT[lang], to: (page: ProPage) => u(proPath(page, lang)), site: here(url) };
}
