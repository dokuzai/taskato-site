// Finds the written answer closest to what someone types. Plain word matching in the browser: no model, nothing sent.
import type { Lang } from '../i18n/lang.ts';
export type Entry = { q: string; a: string; k?: string };
const EMPTY: Record<Lang, Set<string>> = {
  es: new Set('de la el los las un una unos unas y o a en con por para que se es me mi mis tu tus su sus lo del al como cual cuanto puedo tengo hay si no'.split(' ')),
  en: new Set('the an and or to in on of with for by at is are am be do does did it its my me you your we our this that how what when who which can could would will have has there if not no'.split(' ')),
  tr: new Set('bir ve veya ya ile icin gibi mi mu ne neler neden nasil nedir hangi kim kac var yok ben sen siz biz bu su o da de ki daha en cok benim beni bana sizin olan olur musun miyim misiniz edebilir nerede'.split(' ')),
  it: new Set('di il lo la gli le un uno una ed in con per che si mi mio mia miei mie tu tuo tua suo sua del dello della dei degli delle al allo alla ai agli alle da dal nel come quale quali quanto quanta posso ho ha hai se non no sono sei'.split(' ')),
};
const near = (a: string, b: string) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b.slice(0, 5)) && b.startsWith(a.slice(0, 5))));

/** The best entry for a question, or -1 when none is a fair answer. */
export function find(question: string, list: Entry[], lang: Lang): number {
  const words = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').split(/[^a-z0-9ñ]+/).filter((w) => w.length > 1 && !EMPTY[lang].has(w));
  const asked = words(question);
  if (!asked.length) return -1;
  let best = -1, top = 0;
  list.forEach((e, i) => {
    const q = words(`${e.q} ${e.k ?? ''}`), a = words(e.a);
    const score = asked.reduce((s, w) => s + (q.some((x) => near(x, w)) ? 3 : a.some((x) => near(x, w)) ? 1 : 0), 0);
    if (score > top) { top = score; best = i; }
  });
  return top >= Math.min(3, asked.length) ? best : -1;
}
