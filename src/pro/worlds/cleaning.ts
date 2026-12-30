// The cleaning company: its work is in other people's buildings. On the left an office block, on the right a surgery over a
// shop and a hairdresser's, and the van that goes between them. Ten places that are in use, dirty, being cleaned and clean.
import { KIND, type Kit } from '../../lib/city/cities';
import type { Add, Live } from '../../lib/city/engine';
import type { V3 } from '../../lib/city/math';
import type { View } from '../../scripts/town';
import type { Now, State } from '../day';
import { CHAINS, plan, type Choice, type Plan } from '../plan';
import { c, CORAL, DARK, GOLD, GROUND as Y, INK, LAMP, LEAF, OAK, POT, S, SKYB, STATE, STEEL, terrace, walk, WHITE, WOOD, World, type Leg, type Line, type Scene, type Stop, type Tip, type Walker } from './world';

const X = 3.4, B = 3.8, H = 2.55, F = 4, BACK = -0.2, D = F - BACK;
/** The places: floor and bay. 0-5 the offices, 6-7 the surgery, 8 the shop, 9 the hairdresser's. */
const P: { f: number; b: number }[] = [{ f: 0, b: 0 }, { f: 0, b: 1 }, { f: 1, b: 0 }, { f: 1, b: 1 }, { f: 2, b: 0 }, { f: 2, b: 1 }, { f: 1, b: 3 }, { f: 1, b: 4 }, { f: 0, b: 3 }, { f: 0, b: 4 }];
const STORY = 6, STAIN = 3;
const L = X + 2 * B, R = X + 3 * B, END = X + 5 * B, VAN: V3 = [X + 2.5 * B, Y, 5.4];
const spot = (i: number, u = 1.7, w = 2.9): V3 => [X + P[i].b * B + u, Y + P[i].f * H + 0.03, BACK + w];
type Job = { i: number; who: number; at: [number, number] };

/** Up and down behind the rooms, in and out by the front. */
function way(a: V3 | null, b: V3 | null): Leg[] {
  const back = (p: V3): V3 => [p[0], p[1], BACK + 0.5], gap = (y: number): V3 => [VAN[0], y, 4.8], ground = (p: V3) => p[1] < Y + 0.5;
  if (!a) return b ? [{ p: [VAN[0], Y, 5] }, { p: gap(Y) }, ...(ground(b) ? [{ p: [b[0], Y, 4.8] as V3 }] : [{ p: [VAN[0], Y, 2] as V3, seen: false }, { p: back(b) }]), { p: b }] : [{ p: VAN, seen: false }, { p: VAN }];
  if (!b) return way(null, a).reverse().map((l, i, all) => ({ p: l.p, seen: all[i + 1]?.seen !== false }));
  if (ground(a) && ground(b)) return [{ p: a }, { p: [a[0], Y, 4.9] }, { p: [b[0], Y, 4.9] }, { p: b }];
  return [{ p: a }, ground(a) ? { p: [a[0], Y, 4.9] as V3 } : { p: back(a), seen: false }, ground(a) ? { p: [VAN[0], Y, 2.4] as V3, seen: false } : ground(b) ? { p: [VAN[0], Y, 2.4] as V3 } : { p: back(b) }, ...(ground(a) ? [{ p: back(b) }] : []), ...(ground(b) ? [{ p: [b[0], Y, 4.9] as V3 }] : []), { p: b }];
}

const VIEWS: Record<Scene, View> = {
  hero: { wide: { eye: [2, 9.6, 34], look: [12.9, 4.6, 1], fov: 0.49, hour: 10.3, shift: [0.38, 0] }, tall: { eye: [6.6, 10, 38], look: [10.2, 6, 1], fov: 0.72 } },
  h0: { wide: { eye: [14, 4.2, 16], look: [17.4, 1.7, 1.6], fov: 0.46, hour: 8.6, shift: [0.32, 0] }, tall: { eye: [15.6, 4.4, 18], look: [17, 1.6, 1.6], fov: 0.54 }, to: { wide: { eye: [9, 5.4, 22], look: [14.6, 2.7, 1.5] }, tall: { eye: [12, 6, 26], look: [14.8, 2.4, 1.5] } } },
  h1: { wide: { eye: [13.6, 6, 14], look: [16.8, 4.1, 1.6], fov: 0.46, hour: 11.6, shift: [0.36, 0] }, tall: { eye: [15.6, 6, 17], look: [17, 4.1, 1.6], fov: 0.56 } },
  h2: { wide: { eye: [9.6, 5.6, 12], look: [9.2, 4.2, 1.6], fov: 0.46, hour: 16.2, shift: [0.32, 0] }, tall: { eye: [9.6, 5.4, 13], look: [9.2, 4.1, 1.8], fov: 0.54 }, to: { wide: { eye: [8, 5.4, 21], look: [10.8, 3, 2] }, tall: { eye: [10.4, 5.6, 23], look: [10.9, 2.8, 2], fov: 0.6 } } },
  h3: { wide: { eye: [8.6, 7.6, 15], look: [7.4, 5.4, 1.6], fov: 0.46, hour: 18.2, shift: [0.32, 0] }, tall: { eye: [8, 7.6, 18], look: [7.1, 5.6, 1.6], fov: 0.68 } },
  h4: { wide: { eye: [11.8, 3.2, 12.4], look: [13, 1.2, 4.4], fov: 0.44, hour: 18.9, shift: [0.32, 0] }, tall: { eye: [12.6, 3.4, 13.4], look: [13, 1.2, 4.6], fov: 0.5 }, to: { wide: { eye: [7, 6, 26], look: [12.4, 3.4, 1.6] }, tall: { eye: [9.6, 6, 30], look: [12.6, 3.4, 1.6], fov: 0.62 } } },
  h5: { wide: { eye: [4, 7, 29], look: [13, 4.8, 1], fov: 0.5, hour: 21.9, shift: [0.34, 0] }, tall: { eye: [9, 8, 35], look: [12.8, 5, 1], fov: 0.66 }, to: { wide: { eye: [7, 11, 31], look: [11.6, 5.8, 0], shift: [0.42, 0] }, tall: { eye: [10, 12, 36], look: [12.2, 5.8, 0] } } },
  yours: { wide: { eye: [5, 11.4, 25], look: [11, 6, 1], fov: 0.6, hour: 17.6, shift: [0.44, 0.04] }, tall: { eye: [6, 11, 32], look: [8.6, 5.4, 1], fov: 0.68 } },
  dawn: { wide: { eye: [23, 8, 40], look: [12.4, 8, -10], fov: 0.6, hour: 31.7, shift: [0.16, -0.32] }, tall: { eye: [16, 9, 36], look: [11.6, 5.8, 0], fov: 0.74 } },
};

export class Cleaning extends World {
  cells = new Float32Array(15); house: Live['house'] = [X, Y, BACK, B, H, D]; grid: Live['grid'] = [5, 3]; lamp: V3 = [1.9, 1.95, 2.3];
  views = VIEWS; places = P.length; first: [number, number] = [STORY, STORY]; hero: [number, number] = [10.33, 16.2];
  board = { p: [X + B, Y + 3 * H + 0.72, F - 0.5] as V3, w: 8.6, h: 1.35 };
  crewIn = { hero: [0, 1, 2, 3], h0: [1, 3], h1: [0, 1], h2: [1, 2], h3: [0, 1, 3], h4: [2], h5: [2] };
  span = { h0: [8.15, 9.1], h1: [11.75, 12.5], h2: [16.1, 16.4], h3: [18, 18.6], h4: [18.75, 19.1], h5: [20.6, 22], yours: [17.5, 17.5], dawn: [22, 22] } as World['span'];
  private day!: Plan; private jobs: Job[] = []; private crew: Walker[] = [];
  constructor(text: () => { name: string }) { super(text, { out: CHAINS.cleaning.out, two: false }); this.plan(this.choice); }

  plan(choice: Choice) {
    this.choice = choice;
    const p = this.day = plan(choice.out, choice.two, CHAINS.cleaning);
    this.jobs = [
      { i: 8, who: 1, at: [8.1, 9.2] }, { i: 9, who: 3, at: [8.1, 10.4] }, { i: 2, who: 1, at: [9.6, 11.2] }, { i: 7, who: 3, at: [12.5, 14.4] }, { i: STORY, who: 0, at: [p.clean[0], p.prep[1]] },
      { i: 4, who: 0, at: [18.2, 19.7] }, { i: 5, who: 1, at: [18.2, 19.5] }, { i: 3, who: 3, at: [18.1, 19.6] }, { i: 1, who: 1, at: [19.8, 21] }, { i: 0, who: 3, at: [19.9, 21.1] }, { i: 2, who: 0, at: [20, 21.2] }, { i: STORY, who: 2, at: [20, 21] }, { i: 8, who: 2, at: [21.2, 21.9] },
    ];
    const own = (w: number): Stop[] => this.jobs.filter((j) => j.who === w).map((j) => [j.at[0], j.at[1], spot(j.i), 'clean']);
    const day = (list: Stop[]): Stop[] => { // between one job and the next they wait by the van
      const out: Stop[] = [[0, Math.max(0.1, list[0][0] - 0.35), null, 'gone']];
      list.sort((a, b) => a[0] - b[0]).forEach((s, i) => { const before = list[i - 1]; if (before && s[0] - before[1] > 1.1) out.push([before[1] + 0.35, s[0] - 0.35, [VAN[0] - 1.3 + (i % 3) * 0.6, Y, 4.5], 'stand']); out.push(s); });
      return [...out, [list.at(-1)![1] + 0.4, 99, null, 'gone']];
    };
    const help: Stop[] = choice.two ? [[p.clean[0], p.clean[1], spot(STORY, 2.75, 2.2), 'clean']] : [];
    this.crew = [
      { id: 'giulia', staff: true, look: 0, stops: day([[9.4, 11.3, [VAN[0] + 1.5, Y, 4.5], 'serve'], ...own(0)]) },
      { id: 'marco', staff: true, look: 1, stops: day([...own(1), ...help, [15.9, 16.6, [VAN[0] + 0.3, Y, 4.3], 'serve'], [16.95, 17.5, spot(STAIN, 1.3, 3.3), 'clean']]) },
      { id: 'elena', staff: true, look: 2, stops: [[0, 9.9, [VAN[0] - 0.9, Y, 4.4], 'stand'], [10.4, 11.5, spot(4, 3.1, 3), 'stand'], [15.8, 16.8, spot(STAIN, 2.6, 3.1), 'stand'], [18.4, 19.5, [VAN[0] - 0.75, Y, 4.7], 'sit'], ...own(2), [22.3, 99, [VAN[0] - 0.75, Y, 4.7], 'stand']] },
      { id: 'sara', staff: true, look: 3, stops: day(own(3)) },
    ];
  }
  where(id: string): Now { return walk(this.crew.find((q) => q.id === id)!, this.hour, way, 0.32); }
  private job(i: number) { return this.jobs.filter((j) => j.i === i && this.hour < j.at[1]).sort((a, b) => a.at[0] - b.at[0])[0]; }
  /** When its people are in: until when, and from when again. */
  private open(i: number): [number, number][] { return i < 6 ? (i === 2 ? [[11.6, 18.05]] : [[8.9, i === 3 ? 15.7 : 18]]) : i < 8 ? [[8.6, i === STORY ? this.day.out : 12.3], [Math.max(15, this.day.prep[1] + 0.05), 19]] : i === 8 ? [[9.5, 20]] : [[10.7, 19.5]]; }
  state(i: number): State {
    const h = this.hour, j = this.job(i);
    if (j && h >= j.at[0]) return 'c';
    if (this.open(i).some(([a, b]) => h >= a && h < b)) return 'g';
    const last = Math.max(-1, ...this.jobs.filter((q) => q.i === i && h >= q.at[1]).map((q) => q.at[1])), used = Math.max(-1, ...this.open(i).filter(([a]) => h >= a).map(([, b]) => b));
    return last > used || (last < 0 && used < 0 && i < 6 && i !== 2) || (i === 7 && h < 8.6) || (i === STORY && h < 8.6) ? 'r' : 'o';
  }
  tip(i: number): Tip { const state = this.state(i), j = this.job(i), next = this.open(i).find(([a]) => a > this.hour); return { state, at: state === 'c' ? j!.at[1] : state === 'o' ? j?.at[0] ?? 20 : next?.[0] ?? (i < 6 ? 9 : i < 8 ? 8.5 : 9.5), who: i === STORY && this.choice.two && j?.who === 0 ? 'both' : j?.who ?? 0 }; }
  corners(i: number): V3[] { const x = X + P[i].b * B, y = Y + P[i].f * H; return [[x, y, F], [x + B, y, F], [x + B, y + H, F], [x, y + H, F]]; }
  said(): Line { const E = this.where('elena').p, M = this.where('marco').p; return [[E[0], E[1] + 1.5, E[2]], [M[0], M[1] + 1.7, M[2]], -1.4]; }
  noted(): Line[] { return [1, 8].map((i) => { const p = spot(i, i === 1 ? 3 : 1, 3.4); return [[VAN[0] - 0.5, Y + 0.7, 5.1], [p[0], p[1] + 0.3, p[2]], 0.2]; }); }

  shell({ add, tree, rnd }: Kit) {
    const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, h, d], col, kind);
    terrace({ add, tree, rnd });
    const zc = (BACK + F) / 2, GLASS = c('#4F6C95'), FRAME = c('#DCE4EE'), BRICK = c('#E8B79A'), SAND = c('#F6E3C8');
    // The offices: slabs, glass behind, a flat roof with its machines.
    for (let f = 0; f <= 3; f++) box(X + B, Y + f * H - (f ? 0.16 : 0.06), zc, 2 * B + 0.36, f ? 0.16 : 0.08, D + 0.1, FRAME);
    for (const x of [X - 0.09, L + 0.09]) box(x, Y, zc, 0.18, 3 * H - 0.16, D, FRAME);
    for (let f = 0; f < 3; f++) for (let b = 0; b < 2; b++) {
      const x = X + b * B, y = Y + f * H;
      box(x + B / 2, y + 0.03, BACK, B - 0.05, H - 0.2, 0.06, c(['#DDE8F3', '#E7E2F2', '#E2EDE2'][f]));
      for (let i = 0; i < 2; i++) { box(x + 1.05 + i * 1.75, y + 0.75, BACK + 0.05, 1.35, 1.25, 0.05, GLASS); box(x + 1.05 + i * 1.75, y + 0.8, BACK + 0.08, 1.24, 1.14, 0.03, c('#9CC6E6')); }
      box(x + B / 2, y + 0.03, zc, B - 0.1, 0.025, D - 0.05, c(['#CFD6E2', '#B9C6DA', '#D4CDBF'][f]));
    }
    for (let f = 0; f < 3; f++) box(L - B, Y + f * H + 0.03, BACK + 1.2, 0.08, H - 0.2, 2.4, c('#F4F7FB'));
    const top = Y + 3 * H; for (const s of [-1, 1]) box(X + B + s * (B + 0.1), top, zc, 0.14, 0.35, D, FRAME); box(X + B, top, BACK + 0.05, 2 * B + 0.3, 0.35, 0.14, FRAME);
    for (const x of [X + 1.4, X + 5.6]) { box(x, top, 0.9, 1.4, 0.75, 1, STEEL); add('cylinder', [x, top + 0.75, 0.9], [0.8, 0.08, 0.8], c('#8E9BB0'), S); }
    // The house across the passage: shops below, the surgery above, tiles on top.
    for (let f = 0; f <= 2; f++) box((R + END) / 2, Y + f * H - (f ? 0.16 : 0.06), zc, 2 * B + 0.36, f ? 0.16 : 0.08, D + 0.1, f ? SAND : FRAME);
    for (const x of [R - 0.09, END + 0.09]) box(x, Y, zc, 0.18, 2 * H - 0.16, D, BRICK); box((R + END) / 2, Y, BACK - 0.08, 2 * B + 0.2, 2 * H - 0.02, 0.14, BRICK);
    for (let f = 0; f < 2; f++) { box(X + 4 * B, Y + f * H + 0.03, zc, 0.12, H - 0.2, D - 0.05, WHITE); for (let b = 3; b < 5; b++) { box(X + (b + 0.5) * B, Y + f * H + 0.03, BACK + 0.03, B - 0.14, H - 0.2, 0.05, c(f ? '#D5EBE6' : b === 3 ? '#F9E0BE' : '#F6D3DA')); box(X + (b + 0.5) * B, Y + f * H + 0.03, zc, B - 0.14, 0.025, D - 0.05, f ? c('#E4EEF0') : b === 3 ? c('#DDB68A') : c('#EDE4E8')); } }
    add('gableX', [(R + END) / 2, Y + 2 * H + 0.01, zc - 0.1], [2 * B + 0.9, 1.7, D + 0.7], c('#D99570'), S); box(END - 1.4, Y + 2 * H + 0.5, 0.6, 0.55, 1.5, 0.55, SAND);
    // What is in the surgery: the waiting room and the room where people are seen.
    const g = (i: number, u: number, w: number, y = 0): V3 => { const p = spot(i, u, w); return [p[0], p[1] + y, p[2]]; };
    for (const u of [0.55, 1.2, 1.85]) { add('soft', g(6, u, 0.6, 0.12), [0.5, 0.2, 0.5], c('#5FA8A0'), S); add('soft', g(6, u, 0.38, 0.2), [0.5, 0.6, 0.12], c('#5FA8A0'), S); }
    box(...g(6, 3, 0.8), 0.9, 0.85, 0.5, WHITE); box(...g(6, 3, 0.8, 0.85), 1, 0.06, 0.6, OAK); add('soft', g(6, 2.9, 0.8, 0.91), [0.32, 0.26, 0.05], INK, S);
    add('soft', g(7, 1.1, 0.8, 0.28), [1.9, 0.24, 0.7], WHITE, S); box(...g(7, 1.1, 0.8), 1.5, 0.3, 0.5, STEEL); add('soft', g(7, 0.4, 0.8, 0.5), [0.4, 0.12, 0.5], SKYB, S); add('cylinder', g(7, 2.35, 0.5), [0.06, 1.6, 0.06], STEEL, S); add('ball', g(7, 2.15, 0.6, 1.6), [0.26, 0.1, 0.26], GOLD, S); box(...g(7, 3.1, 0.35), 0.8, 1.7, 0.4, c('#EAF4F4')); box(...g(7, 3.1, 0.57, 1.1), 0.3, 0.09, 0.03, c('#4FA58E')); box(...g(7, 3.1, 0.57, 1), 0.09, 0.29, 0.03, c('#4FA58E'));
    // The shop: shelves, a counter, clothes on a rail. The hairdresser's: mirrors and chairs.
    for (const y of [0.55, 1.1, 1.65]) { box(...g(8, 1, 0.25, y), 1.7, 0.05, 0.36, WOOD); for (let i = 0; i < 5; i++) add('soft', g(8, 0.35 + i * 0.32, 0.27, y + 0.05), [0.24, 0.14 + (i % 3) * 0.07, 0.26], [CORAL, WHITE, SKYB, GOLD, LEAF][(i + y * 2) % 5 | 0], S); }
    box(...g(8, 3, 1.2), 1.1, 0.8, 0.55, c('#A9764F')); box(...g(8, 3, 1.2, 0.8), 1.2, 0.06, 0.65, WHITE); box(...g(8, 2.45, 0.3), 0.05, 1.5, 0.05, STEEL); box(...g(8, 3.5, 0.3), 0.05, 1.5, 0.05, STEEL); box(...g(8, 2.98, 0.3, 1.46), 1.1, 0.05, 0.05, STEEL); for (let i = 0; i < 6; i++) add('soft', g(8, 2.58 + i * 0.16, 0.3, 0.85), [0.12, 0.6, 0.36], [CORAL, INK, GOLD, WHITE, SKYB, LEAF][i], S);
    for (const u of [0.75, 1.95, 3.1]) { box(...g(9, u, 0.12, 0.75), 0.75, 1.15, 0.05, WHITE); box(...g(9, u, 0.16, 0.81), 0.63, 1.03, 0.04, c('#CBE6F4')); box(...g(9, u, 0.3, 0.6), 0.85, 0.05, 0.4, OAK); add('cylinder', g(9, u, 1.15), [0.4, 0.3, 0.4], STEEL, S); add('soft', g(9, u, 1.15, 0.28), [0.5, 0.14, 0.48], c('#C25B78'), S); add('soft', g(9, u, 1.36, 0.34), [0.5, 0.5, 0.1], c('#C25B78'), S); }
    // The passage: a tree, a bench, a lamp; steps in front of the shops.
    tree(VAN[0], 0.8, 1.15, 'round'); box(VAN[0], 0, 1.4, 2.6, Y + 0.02, 2.2, c('#B9CFA0')); add('soft', [VAN[0], Y, 3], [1.7, 0.36, 0.45], WOOD, S);
    for (const x of [1.6, 23.6]) { add('cylinder', [x, Y, 5.8], [0.7, 0.5, 0.7], POT, S); add('ball', [x, Y + 1.05, 5.8], [0.6, 0.7, 0.6], LEAF, S); }
    box(VAN[0], Y - 0.01, 6.6, 26, 0.02, 2.4, c('#C6CBD6')); for (let i = 0; i < 9; i++) box(1.4 + i * 2.9, Y + 0.008, 6.6, 1.2, 0.012, 0.09, WHITE);
  }

  draw(add: Add, time: number) {
    const h = this.hour, own = this.own;
    this.cells.fill(-1); P.forEach((q, i) => { const st = this.state(i); this.cells[q.f * 5 + q.b] = Math.max(h > 18.3 && (st !== 'o' || i > 7) ? this.on(18.3 + (i % 4) * 0.08) : 0, st === 'c' && h > 17.5 ? 1 : 0); });
    this.putBoard(add, 0.72);
    for (let i = 0; i < 8; i++) add('box', [R + 0.48 + i * 0.95, Y + H - 0.42, F + 0.42], [0.95, 0.12, 0.95], i % 2 ? WHITE : i < 4 ? CORAL : c('#C25B78'), S);
    P.forEach((q, i) => {
      const x = X + q.b * B, y = Y + q.f * H, st = this.state(i), at = (u: number, w: number, dy = 0): V3 => [x + u, y + 0.055 + dy, BACK + w];
      add('box', [x + B / 2, y - 0.17 + (q.f ? 0 : 0.08), F + 0.08], [B - 0.16, 0.19, 0.06], STATE[st], KIND.sign);
      for (const u of [1.15, 2.7]) { add('box', at(u, 2, H - 0.32), [0.9, 0.05, 0.2], st === 'c' || this.cells[q.f * 5 + q.b] > 0.5 ? LAMP : WHITE, this.cells[q.f * 5 + q.b] > 0.5 ? KIND.lamp : S); }
      if (i < 6) this.office(add, i, at, st);
      const j = this.job(i), done = st === 'c' ? (h - j!.at[0]) / (j!.at[1] - j!.at[0]) : st === 'o' ? 0 : 1;
      if (st !== 'g') for (let k = 0; k < 9; k++) { // what the day has left on the floor goes away bit by bit
        if (k / 9 < done) continue; const u = 0.45 + ((k * 0.79) % 2.9), w = 1.9 + ((k * 0.47 + i * 0.2) % 1.7);
        if (k % 3 === 0) add('puff', at(u, w, 0.03), [0.09, 0.08, 0.09], WHITE, S); else if (k % 3 === 1) add('soft', at(u, w), [0.2, 0.012, 0.3], c('#A98C6B'), S); else add('soft', at(u, w), [0.16, 0.05, 0.13], [GOLD, SKYB, CORAL][k % 2 + (i % 2)], S);
      }
      if (st === 'c') { add('cylinder', at(0.62, 3.3), [0.36, 0.34, 0.36], own, S); add('cylinder', at(0.62, 3.3, 0.34), [0.3, 0.015, 0.3], c('#BFE6F5'), S); for (const s of [-1, 1]) add('box', at(3.1, 3.3 + s * 0.08), [0.32, 0.5, 0.03], GOLD, S); add('box', at(1.9, 2.7, 0.002), [2.2 * done + 0.2, 0.01, 1.7], c('#BBD9EC'), S); }
      if (st === 'r' && (this.job(i) === undefined || i < 9)) this.shine(add, x + 0.4, y + 0.5, BACK + 2.4, B - 0.9, H - 1.1, time + i);
      if (st === 'g') this.people(add, i, at, time);
    });
    // The stain on the carpet, until the machine has been.
    if (h > 14.5 && h < 17.3) { const [x, y, z] = spot(STAIN, 1.35, 3), k = h > 17 ? (17.3 - h) / 0.3 : 1; add('cylinder', [x, y + 0.03, z], [1.05 * k, 0.012, 0.7 * k], c('#6B3A2A'), S); add('cylinder', [x + 0.5 * k, y + 0.032, z + 0.2], [0.45 * k, 0.012, 0.35 * k], c('#6B3A2A'), S); if (h < 16.7) { add('soft', [x - 0.3, y + 0.04, z - 0.1], [0.17, 0.12, 0.26], WHITE, S); } }
    // The van, with what is needed on the ground beside it.
    const go = h < 8 ? -(8 - h) * 26 : h > 13.2 && h < 15.6 ? (h < 13.8 ? (h - 13.2) * 40 : h < 15 ? 40 : (15.6 - h) * -40) : h > 17.4 ? Math.min(1, (h - 17.4) / 0.4) * 4 : 0; // in the evening it leaves room for Elena's table
    if (Math.abs(go) < 34) this.van(add, VAN[0] + go, 6.7, 1);
    if (Math.abs(go) < 0.5 || h > 17.4) { const [x] = VAN; add('soft', [x + 1.2, Y, 5.5], [0.55, 0.75, 0.6], own, S); add('box', [x + 1.35, Y + 0.7, 5.35], [0.05, 0.5, 0.4], DARK, S); add('cylinder', [x + 0.5, Y, 5.5], [0.34, 0.32, 0.34], GOLD, S); for (const s of [0, 1, 2]) add('cylinder', [x - 0.1 - s * 0.24, Y, 5.6], [0.17, 0.36, 0.17], [SKYB, WHITE, CORAL][s], S); }
    if (h > 17.8 && h < 19.9) { add('cylinder', [VAN[0] - 0.55, Y, 5.1], [0.7, 0.56, 0.7], WHITE, S); this.notebook(add, [VAN[0] - 0.5, Y + 0.58, 5.12]); }
    for (const w of this.crew) this.person(add, w, this.where(w.id), time);
  }
  private office(add: Add, i: number, at: (u: number, w: number, dy?: number) => V3, st: State) {
    const seats = i === STAIN ? [] : [1, 2.7];
    for (const u of seats) {
      add('box', at(u, 1, 0.56), [1.35, 0.06, 0.66], OAK, S); for (const s of [-0.6, 0.6]) add('box', at(u + s, 1), [0.05, 0.56, 0.55], STEEL, S);
      add('soft', at(u, 0.88, 0.72), [0.66, 0.42, 0.05], INK, S); add('box', at(u, 0.88, 0.6), [0.08, 0.14, 0.08], STEEL, S); if (st === 'g') add('box', at(u, 0.915, 0.77), [0.58, 0.32, 0.02], c('#8FD0F0'), KIND.sign);
      add('cylinder', at(u, 1.65), [0.34, 0.3, 0.34], STEEL, S); add('soft', at(u, 1.65, 0.28), [0.42, 0.1, 0.4], c('#6B7FA8'), S); add('soft', at(u, 1.84, 0.36), [0.4, 0.42, 0.07], c('#6B7FA8'), S);
    }
    if (i === STAIN) { add('soft', at(1.9, 1.3, 0.54), [2.4, 0.1, 0.9], WHITE, S); for (const s of [-0.8, 0.8]) add('box', at(1.9 + s, 1.3), [0.14, 0.54, 0.5], STEEL, S); for (const u of [1.1, 1.9, 2.7]) { add('soft', at(u, 0.55, 0.28), [0.42, 0.1, 0.4], CORAL, S); add('soft', at(u, 0.36, 0.34), [0.42, 0.45, 0.07], CORAL, S); } add('box', at(1.9, 2.9, -0.02), [3, 0.03, 1.6], c('#A9B8D6'), S); }
    add('cylinder', at(3.45, 0.5), [0.36, 0.36, 0.36], POT, S); add('ball', at(3.45, 0.5, 0.75), [0.3, 0.45, 0.3], LEAF, S);
  }
  private people(add: Add, i: number, at: (u: number, w: number, dy?: number) => V3, time: number) {
    const who: [number, number, boolean][] = i < 6 ? (i === STAIN ? [[1.1, 0.75, true], [1.9, 0.75, true], [2.7, 0.75, true]] : [[1, 1.72, true], [2.7, 1.72, true]]) : i === STORY ? [[0.55, 0.75, true], [1.2, 0.75, true], [3, 1.35, false]] : i === 7 ? [[1.2, 1.55, false], [2, 1.8, false]] : i === 8 ? [[3, 1.75, false], [1.4, 1.9, false], [2, 2.7, false]] : [[0.75, 1.3, true], [1.95, 1.3, true], [1.45, 1.75, false]];
    who.forEach(([u, w, sit], k) => { const p = at(u, w, sit ? 0.14 : 0); this.figure(add, p, i * 2 + k, false, 0, time * 1.2 + i + k * 2, sit ? 'sit' : 'stand', this.shirt(i + k * 2 + 1, false)); });
  }
}
