// Every page that can be found in a search engine, each with its other languages.
import { LANGS } from '../i18n/lang';
import { FALLBACK, HIDDEN, PAGE_IDS, ROUTES } from '../i18n/routes';
import { SITE, u } from '../lib/site';
import { PRO_FALLBACK, PRO_FOUND, PRO_LANGS, PRO_ROUTES } from '../pro/routes';
export const GET = () => {
  const at = (p: string) => SITE.origin.replace(/\/$/, '') + u(p);
  const urls = PAGE_IDS.filter((id) => !HIDDEN.includes(id)).flatMap((id) => {
    const links = [...LANGS.map((l) => [l, l] as const), ['x-default', FALLBACK] as const].map(([name, l]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${at(ROUTES[id][l])}"/>`).join('\n');
    return LANGS.map((l) => `  <url>\n    <loc>${at(ROUTES[id][l])}</loc>\n${links}\n  </url>`);
  });
  for (const id of PRO_FOUND) {
    const links = [...PRO_LANGS.map((l) => [l, l] as const), ['x-default', PRO_FALLBACK] as const].map(([name, l]) => `    <xhtml:link rel="alternate" hreflang="${name}" href="${at(PRO_ROUTES[id][l])}"/>`).join('\n');
    urls.push(...PRO_LANGS.map((l) => `  <url>\n    <loc>${at(PRO_ROUTES[id][l])}</loc>\n${links}\n  </url>`));
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
