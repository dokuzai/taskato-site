// Until 31/12/2026 Spanish was at the root and English under /en/. Those addresses are in Google, in the apps and in the stores:
// each one leads for good to the same page. The few that English now uses itself (/, /faq/, /legal/cookies/, /pro/, /pro/hotel/) cannot.
import { PRO_ROUTES } from '../pro/routes.ts';
import { ROUTES } from './routes.ts';

const pages: { en: string; es: string }[] = [...Object.values(ROUTES), ...Object.values(PRO_ROUTES)];
const taken = new Set(pages.map((p) => p.en));
export const MOVED: Record<string, string> = Object.fromEntries(
  pages.flatMap(({ en, es }) => [[`/en${en}`, en], [es.slice(3), es]]).filter(([from]) => !taken.has(from)),
);
