// Central site data. Edit here, not in every page.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // '' or '/taskato-site'

/** Internal URL helper: u('/pricing/') -> '/taskato-site/pricing/' */
export const u = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
/** Image helper */
export const img = (n: string) => `${BASE}/img/${n}`;

/** The product itself: sign in, ask for access, the Android app. */
const APP = 'https://app.taskato.eu';
export const LINKS = { login: `${APP}/login`, access: `${APP}/alta`, android: `${APP}/taskato.apk`, mcp: `${APP}/api/mcp` };

export const SITE = {
  name: 'Taskato',
  /** Who runs Taskato and decides what happens with people’s data (the controller). A person, not a company. */
  owner: 'Gert Meleqi',
  email: 'hi@taskato.eu',
  origin: import.meta.env.SITE ?? 'http://localhost:4321',
  year: new Date().getFullYear(), // build year; the site is rebuilt on every deploy
};

/** GA4 Measurement ID (G-XXXXXXX). Empty = no Google Analytics and no cookie banner (visits are counted without cookies, see Visits.astro). Set PUBLIC_GA_ID in Vercel. */
export const GA_ID: string = import.meta.env.PUBLIC_GA_ID ?? '';

/**
 * The invitation to add the site to the visitor's favorites on Google. Google only offers there the sites it already lists:
 * on 30/12/2026 taskato.eu gave «no results». Turn it on once https://www.google.com/preferences/favorites?q=taskato.eu finds it.
 * FAVORITE_ALL=1 npm run build shows it on your own machine.
 */
export const FAVORITE: boolean = false || (typeof process !== 'undefined' && process.env.FAVORITE_ALL === '1');
/** Favorites work for a whole domain, never for a folder such as /pro/. */
export const FAVORITE_URL = 'https://www.google.com/preferences/favorites?q=taskato.eu';
