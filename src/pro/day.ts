// A changeover Saturday in a building of twelve apartments, as numbers: who is where at every hour. Nothing here draws.
// Everything is a function of the hour, so the visitor can drag the day back and forth.
import { plan } from './plan.ts';

/* ---------- the building: four floors of five bays; the middle bay has the lift ---------- */

export const HOTEL = { x: 4, y: 0.45, front: 4, bay: 3.5, floor: 2.4, deep: 3.6, bays: 5, floors: 4 } as const;
/** A point of a floor: from the left wall of the bay (u) and from its back wall (w). */
export type Spot = { f: number; b: number; u: number; w: number };
type P = [number, number, number];
export const point = ({ f, b, u, w }: Spot): P => [HOTEL.x + b * HOTEL.bay + u, HOTEL.y + f * HOTEL.floor, HOTEL.front - HOTEL.deep + w];
const BAYS = [0, 1, 3, 4];
export const ROOMS = [1, 2, 3].flatMap((f) => BAYS.map((b, i) => ({ n: f * 100 + i + 1, f, b })));
export const roomOf = (n: number) => ROOMS.findIndex((r) => r.n === n);

/* ---------- the work of the day ---------- */

export type State = 'g' | 'o' | 'c' | 'r';
/** `two`: a second person helps in 204. */
export type Choice = { out: number; two: boolean };
export type Turn = { n: number; out: number; clean: [number, number]; ready: number; in: number };
export const STORY = 204;
export function turns({ out, two }: Choice): Turn[] {
  const p = plan(out, two);
  return [
    { n: 102, out: 9.5, clean: [9.75, 11.25], ready: 11.4, in: 15.05 },
    { n: 303, out: 10.5, clean: [10.75, 13.1], ready: 13.35, in: 17.1 },
    { n: STORY, out, clean: p.clean, ready: p.prep[1], in: Math.max(15.3, p.prep[1] + 0.1) + 0.5 },
    { n: 101, out: 11.5, clean: [11.75, 13.6], ready: 13.85, in: 16.2 },
  ];
}
export function stateOf(n: number, h: number, list: Turn[]): State {
  const t = list.find((x) => x.n === n);
  return !t || h >= t.in ? 'g' : h < t.out ? 'o' : h < t.ready ? 'c' : 'r';
}

/* ---------- people ---------- */

export type Act = 'stand' | 'clean' | 'sleep' | 'serve' | 'sit' | 'fix' | 'wait' | 'gone';
type Stop = { a: number; b: number; at: Spot | null; act: Act };
export type Person = { id: string; staff: boolean; look: number; bag: boolean; dx: number; stops: Stop[] };
export type Now = { p: P; seen: boolean; size: number; walk: number; dir: number; act: Act; /** How far this stop has gone, 0 to 1. */ k: number; ride: boolean; bag: boolean; /** On the way: what they come from, what they go to, and how far they are. */ way?: { from: Act; to: Act; t: number } };

const TRIP = 0.4, OUTING = 0.5;
const spot = (f: number, b: number, u: number, w: number): Spot => ({ f, b, u, w });
const inRoom = (n: number, u = 1.6, w = 2.3): Spot => { const r = ROOMS[roomOf(n)]; return spot(r.f, r.b, u, w); };
/** The breakfast tables; two people sit at each, SEAT to either side of its middle. */
export const SEAT = 0.62, TABLES = [spot(0, 0, 0.98, 1.6), spot(0, 0, 2.5, 2.5), spot(0, 1, 0.9, 2.1)];
const DESK = spot(0, 3, 1.9, 1.2), LOBBY = spot(0, 3, 1.7, 2.75), LAUNDRY = spot(0, 4, 1.9, 1.9), COUNTER = spot(0, 1, 2.2, 1.1), ROOF = spot(4, 3, 1.2, 2.6);

export function people(c: Choice): Person[] {
  const T = turns(c), t = (n: number) => T.find((x) => x.n === n)!, own = t(STORY), out: Person[] = [];
  const staff = (id: string, look: number, stops: [number, number, Spot | null, Act][], dx = 0) => out.push({ id, staff: true, look, bag: false, dx, stops: stops.map(([a, b, at, act]) => ({ a, b, at, act })) });
  staff('giulia', 0, [[0, 9.8, spot(0, 0, 1.15, 3.1), 'serve'], [10.2, own.clean[0] - 0.4, LAUNDRY, 'serve'], [own.clean[0], own.ready, inRoom(STORY), 'clean'], [own.ready + TRIP, 17.2, LAUNDRY, 'serve'], [17.7, 99, null, 'gone']]);
  const fix = Math.max(14, c.two ? own.clean[1] + TRIP : 0);
  staff('marco', 1, [
    [0, 10, COUNTER, 'serve'],
    ...(c.two ? [[10.4, own.clean[0] - TRIP, DESK, 'stand'], [own.clean[0], own.clean[1], inRoom(STORY), 'clean']] : [[10.4, 13.6, DESK, 'stand']]) as [number, number, Spot, Act][],
    [fix, fix + 0.45, inRoom(303, 2.75, 1.5), 'fix'], [fix + 0.45 + TRIP, 19.4, DESK, 'stand'], [19.9, 99, null, 'gone'],
  ], 0.7);
  staff('elena', 2, [[0, 9.9, DESK, 'stand'], [10.75, 13.35, inRoom(303), 'clean'], [13.8, 14.3, spot(0, 2, 0.8, 2.6), 'stand'], [14.8, 15.6, spot(0, 4, 2.9, 2.5), 'stand'], [16.1, 20.2, TABLES[1], 'sit'], [20.7, 99, ROOF, 'stand']]);
  staff('sara', 3, [[0, 9.3, LAUNDRY, 'serve'], [9.75, 11.4, inRoom(102), 'clean'], [11.75, 13.85, inRoom(101), 'clean'], [14.75, 99, null, 'gone']]);

  let look = 0;
  const pair = (id: string, bag: boolean, stops: [number, number, Spot | null, Act][]) => { for (const i of [0, 1]) out.push({ id: `${id}${i}`, staff: false, look: look++, bag: bag && !i, dx: i * 0.62, stops: stops.map(([a, b, at, act]) => ({ a, b, at, act })) }); };
  const ALL = 99;
  for (const x of T) {
    pair(`out${x.n}`, true, [[0, x.out, inRoom(x.n, 1.2, 2.7), 'stand'], [x.out + OUTING, ALL, null, 'gone']]);
    if (x.n === STORY) pair(`in${x.n}`, true, [[0, 14.4, null, 'gone'], [14.9, x.in - 0.5, LOBBY, 'wait'], [x.in, ALL, inRoom(x.n, 1.2, 2.7), 'stand']]);
    else pair(`in${x.n}`, true, [[0, x.in - OUTING, null, 'gone'], [x.in, ALL, inRoom(x.n, 1.2, 2.7), 'stand']]);
  }
  // Those who stay: breakfast, the beach, and back in the evening.
  for (const [n, up, back, first] of [[103, 9.0, 16.75, TABLES[0]], [202, 9.6, 17.6, TABLES[2]], [304, 8.9, 18.1, TABLES[1]], [201, 9.9, 18.6, 0], [104, 12.35, 19.1, 0], [302, 8.45, 19.6, 0], [203, 13.0, 20.1, 0], [301, 15.0, 17.85, 0]] as [number, number, number, Spot | 0][])
    pair(`stay${n}`, false, [[0, up, first || inRoom(n, 1.2, 2.7), first ? 'sit' : 'stand'], [up + OUTING, back - OUTING, null, 'gone'], [back, ALL, inRoom(n, 1.2, 2.7), 'stand']]);
  return out;
}

/* ---------- from one place to another ---------- */

type Leg = { k: number; p: P; seen: boolean; ride?: boolean }; // `seen`: whether the way from here on can be seen
const LIFT = { b: 2, u: 2.62, w: 0.95 };
const door = (s: Spot): P => point({ ...s, u: 2.12, w: 0.25 });
const lift = (f: number): P => point({ f, ...LIFT });
const AWAY: P = [HOTEL.x - 11, HOTEL.y, HOTEL.front + 1.5], STEP: P = [HOTEL.x + 2 * HOTEL.bay + 1.2, HOTEL.y, HOTEL.front + 1.5], HALL: P = point({ f: 0, b: 2, u: 1.2, w: 2 });
const upstairs = (s: Spot) => s.f > 0;
function trip(a: Spot | null, b: Spot | null): Leg[] {
  if (!a && !b) return [{ k: 0, p: AWAY, seen: false }, { k: 1, p: AWAY, seen: false }];
  if (!a) return trip(b, null).map((l, i, all) => ({ ...l, k: 1 - l.k, seen: i ? all[i - 1].seen : false, ride: i ? all[i - 1].ride : false })).reverse();
  if (!b) return upstairs(a)
    ? [{ k: 0, p: point(a), seen: true }, { k: 0.2, p: door(a), seen: false }, { k: 0.27, p: lift(a.f), seen: true, ride: true }, { k: 0.48, p: lift(0), seen: true }, { k: 0.6, p: STEP, seen: true }, { k: 1, p: AWAY, seen: false }]
    : [{ k: 0, p: point(a), seen: true }, { k: 0.2, p: door(a), seen: false }, { k: 0.4, p: HALL, seen: true }, { k: 0.55, p: STEP, seen: true }, { k: 1, p: AWAY, seen: false }];
  const legs: Leg[] = [{ k: 0, p: point(a), seen: true }, { k: 0.25, p: door(a), seen: false }];
  if (a.f !== b.f) legs.push({ k: 0.35, p: lift(a.f), seen: true, ride: true }, { k: 0.65, p: lift(b.f), seen: false });
  return [...legs, { k: 0.75, p: door(b), seen: true }, { k: 1, p: point(b), seen: true }];
}

export function whereIs(who: Person, h: number): Now {
  const { stops } = who, i = Math.max(0, stops.findLastIndex((s) => h >= s.a)), s = stops[i], next = stops[i + 1];
  const still: Now = { p: s.at ? point(s.at) : AWAY, seen: !!s.at, size: 1, walk: 0, dir: 0, act: s.act, k: Math.min(1, Math.max(0, (h - s.a) / (s.b - s.a))), ride: false, bag: who.bag && s.act === 'wait' };
  if (!next) return still;
  const lasts = !s.at || !next.at ? OUTING : TRIP, from = Math.min(next.a - 0.05, Math.max(s.b, next.a - lasts));
  if (h < from) return still;
  const k = (h - from) / (next.a - from), legs = trip(s.at, next.at), j = Math.max(0, Math.min(legs.length - 2, legs.findLastIndex((l) => k >= l.k))), a = legs[j], b = legs[j + 1], q = Math.min(1, (k - a.k) / (b.k - a.k || 1));
  const p = a.p.map((v, d) => v + (b.p[d] - v) * q) as P, far = Math.max(0, Math.min(1, (p[0] - AWAY[0]) / 2.5));
  return { p, seen: a.seen, size: far, walk: a.ride ? 0 : 1, dir: Math.sign(b.p[0] - a.p[0]), act: 'stand', k: 0, ride: !!a.ride, bag: who.bag, way: { from: s.act, to: next.act, t: k } };
}

/* ---------- the lamps ---------- */

/** How lit each cell of the building is, floor by floor and bay by bay. */
export function lamps(h: number, list: Turn[], into: Float32Array) {
  const on = (at: number) => Math.min(1, Math.max(0, (h - at) / 0.12));
  for (let f = 0; f < HOTEL.floors; f++) for (let b = 0; b < HOTEL.bays; b++) {
    const r = ROOMS.findIndex((x) => x.f === f && x.b === b);
    into[f * HOTEL.bays + b] = r < 0 ? on(18.4 + f * 0.1) * (f && b === 2 ? 0.7 : 1) : stateOf(ROOMS[r].n, h, list) === 'g' ? on(18.7 + ((r * 7) % 12) * 0.13) : 0;
  }
  return into;
}
