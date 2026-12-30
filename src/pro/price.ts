// What a business would pay, by the flats it looks after. Gert approved the figures, the 30-day trial and the two free months of the yearly payment on 28/12/2026; the FAQ repeats them.
export type Plan = { flats: number; people: number; ai: number; euros: number };
export const PLANS: readonly Plan[] = [
  { flats: 1, people: 5, ai: 10, euros: 0 }, // here `ai` is for each person; above, for the whole business
  { flats: 15, people: 10, ai: 500, euros: 49 },
  { flats: 40, people: 30, ai: 1500, euros: 99 },
];
export const MOST = 48;
/** Only flats are counted one by one; every other trade counts its people, on the same plans. */
export const COUNT = { flats: { most: MOST, start: 10 }, people: { most: 36, start: 8 } } as const;
/** The plan for this many flats; null: too many for a listed price. */
export const planFor = (n: number, by: 'flats' | 'people' = 'flats'): Plan | null => PLANS.find((p) => n <= p[by]) ?? null;
