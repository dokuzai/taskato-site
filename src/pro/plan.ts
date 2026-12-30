// A chain of three jobs before an hour that does not move: guests leave, the house is cleaned and made ready, the next
// guests arrive. Every business has its own (see CHAINS). Hours as numbers: 11.25 is 11:15.
import type { Trade } from './routes.ts';
export type Chain = { /** The hours on the drawn day. */ open: number; close: number; /** The hour that does not move. */ deadline: number; /** The first job ends: as the page opens, and at the latest. */ out: number; last: number; /** From there to the second job. */ gap: number; /** The second job, by one person and by two. */ work: [number, number]; /** The third. */ prep: number };
const STAY: Chain = { open: 10, close: 17, deadline: 15, out: 12, last: 13.5, gap: 0.25, work: [2.5, 1.25], prep: 0.5 };
export const CHAINS: Record<Trade, Chain> = {
  rentals: STAY, hotel: STAY,
  restaurant: { open: 9, close: 14.5, deadline: 13, out: 11, last: 12, gap: 0.25, work: [1.5, 0.75], prep: 0.5 }, // the fish arrives, the kitchen, the tables, the doors open
  cleaning: { ...STAY, work: [2.5, 1.25] }, // the surgery empties, the cleaning, keys and alarm, the patients are back
  building: { open: 8, close: 17, deadline: 15, out: 11, last: 12.75, gap: 0.25, work: [3.25, 1.75], prep: 0.75 }, // the windows are delivered, fitted and sealed, the painters come
  service: { ...STAY, gap: 0.5, work: [2.25, 1] }, // the job before ends, the repair, the test, the guests of the hostel arrive
};
/** What the visitor decides: when the first job ends, and whether a second person helps. */
export type Choice = { out: number; two: boolean };
export type Plan = { out: number; clean: [number, number]; prep: [number, number]; /** Minutes left before the deadline; negative when somebody would wait. */ slack: number };
export function plan(out: number, two = false, k: Chain = STAY): Plan {
  const start = out + k.gap, cleaned = start + k.work[two ? 1 : 0], ready = cleaned + k.prep;
  return { out, clean: [start, cleaned], prep: [cleaned, ready], slack: Math.round((k.deadline - ready) * 60) };
}
export const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
/** Where an hour falls along the drawn day, in percent. */
export const along = (h: number, k: Chain = STAY) => ((h - k.open) / (k.close - k.open)) * 100;
