import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import { MOVED } from './src/i18n/moved.ts';

// Hosted on Vercel: static pages + one serverless route (/api/lead/) that sends the form through Resend.
// SITE_ORIGIN = public origin used in canonical URLs, Open Graph and the sitemap.
// The official address is taskato.eu; SITE_ORIGIN overrides it. Outside Vercel (local builds) it is localhost.
const origin = process.env.SITE_ORIGIN || (process.env.VERCEL ? 'https://taskato.eu' : 'http://localhost:4321');

export default defineConfig({
  site: origin,
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Pages of the previous site, so old links still arrive somewhere useful.
  redirects: {
    ...MOVED,
    '/como-funciona/': '/es/',
    '/integraciones/': '/es/producto/',
    '/soluciones/': '/es/producto/',
    '/soluciones/agencias/': '/es/producto/',
    '/soluciones/redes-y-franquicias/': '/es/producto/',
    '/soluciones/agentes-independientes/': '/es/producto/',
  },
  adapter: vercel(),
});
