import { BASE, LINKS, SITE, u } from '../lib/site';
import { ar } from './ar';
import { el } from './el';
import { en } from './en';
import { es, type Dict } from './es';
import { it } from './it';
import { ru } from './ru';
import { sq } from './sq';
import { tr } from './tr';
import type { Lang } from './lang';
import { pageAt, ROUTES, type PageId } from './routes';

export const DICT: Record<Lang, Dict> = { es, en, it, tr, ar, ru, el, sq };

/** What a page or component needs to speak: its texts, its language and the way to the other pages. */
export function here(url: URL) {
  const path = url.pathname.replace(/\.html$/, '/').slice(BASE.length) || '/';
  const { id, lang } = pageAt(path.endsWith('/') ? path : `${path}/`), t = DICT[lang];
  const to = (p: PageId) => u(ROUTES[p][lang]);
  const mail = (subject = t.mail.subject, body = '') => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;
  /** Texts mark their links as <a key>…</a>: a page name, one of LINKS, or something given here. */
  const rich = (s: string, extra: Record<string, string> = {}) =>
    s.replace(/<a (\w+)>/g, (_, k: string) => `<a href="${(extra[k] ?? (k in ROUTES ? to(k as PageId) : (LINKS as Record<string, string>)[k])).replace(/&/g, '&amp;')}">`);
  return { id, lang, t, to, mail, rich };
}
