// Central site data. Edit here, not in every page.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // '' or '/taskato-site'

/** Internal URL helper: u('/precios/') -> '/taskato-site/precios/' */
export const u = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
/** Image helper */
export const img = (n: string) => `${BASE}/img/${n}`;

/** The product itself: sign in, ask for access, the Android app. */
const APP = 'https://taskato-app.vercel.app';
export const LINKS = { login: `${APP}/login`, access: `${APP}/alta`, android: `${APP}/taskato.apk`, mcp: `${APP}/api/mcp` };

export const SITE = {
  name: 'Taskato',
  company: 'DOKUZ AI FZCO',
  email: 'gert@dokuz.ai',
  origin: import.meta.env.SITE ?? 'http://localhost:4321',
  year: new Date().getFullYear(), // build year; the site is rebuilt on every deploy
};

/** GA4 Measurement ID (G-XXXXXXX). Empty = no analytics and no cookie banner. Set PUBLIC_GA_ID in Vercel. */
export const GA_ID: string = import.meta.env.PUBLIC_GA_ID ?? '';
