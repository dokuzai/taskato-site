// A changeover: the guests leave, the house is cleaned and made ready, the next guests arrive. Hours as numbers: 11.25 is 11:15.
export const ARRIVE = 15, OPEN = 10, CLOSE = 17, LAST_OUT = 13.5;
export type Plan = { out: number; clean: [number, number]; prep: [number, number]; /** Minutes left before the guests; negative when they would wait. */ slack: number };
export function plan(out: number, two = false): Plan {
  const start = out + 0.25, cleaned = start + (two ? 1.25 : 2.5), ready = cleaned + 0.5;
  return { out, clean: [start, cleaned], prep: [cleaned, ready], slack: Math.round((ARRIVE - ready) * 60) };
}
export const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
/** Where an hour falls along the drawn day, in percent. */
export const along = (h: number) => ((h - OPEN) / (CLOSE - OPEN)) * 100;

/** The eight houses hour by hour: g guests in, o leaving, c being cleaned, r ready. One letter per house, as in HOUSES (bay.ts). */
export const DAY = ['ogogoggo', 'cgcgoggc', 'rgcgcggr', 'ggrgrggr', 'gggggggg'];
/** Which houses each hour talks about. */
export const TALK = [[0, 2, 4, 7], [4], [2], [0], []];
