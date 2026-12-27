import { SITE, u } from '../lib/site';
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: ${u('/api/')}\n\nSitemap: ${SITE.origin.replace(/\/$/, '')}${u('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
