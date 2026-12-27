// Finds the written answer closest to what someone types. Plain word matching in the browser: no model, nothing sent.
export type Entry = { q: string; a: string; k?: string };
const EMPTY = new Set('de la el los las un una unos unas y o a en con por para que se es me mi mis tu tus su sus lo del al como cual cuanto puedo tengo hay si no'.split(' '));
const words = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9ñ]+/).filter((w) => w.length > 1 && !EMPTY.has(w));
const near = (a: string, b: string) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b.slice(0, 5)) && b.startsWith(a.slice(0, 5))));

/** The best entry for a question, or -1 when none is a fair answer. */
export function find(question: string, list: Entry[]): number {
  const asked = words(question);
  if (!asked.length) return -1;
  let best = -1, top = 0;
  list.forEach((e, i) => {
    const q = words(`${e.q} ${e.k ?? ''}`), a = words(e.a);
    const score = asked.reduce((s, w) => s + (q.some((x) => near(x, w)) ? 3 : a.some((x) => near(x, w)) ? 1 : 0), 0);
    if (score > top) { top = score; best = i; }
  });
  return top >= Math.min(3, asked.length * 1) ? best : -1;
}
