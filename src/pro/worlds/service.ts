// The repair company: its workshop, and the houses its people are called to, each one open at the front, with the boiler,
// the shower or the oven that has stopped. Seven jobs: it works, it waits, it is being repaired, it is repaired.
import { KIND, type Kit } from '../../lib/city/cities';
import type { Add, Live } from '../../lib/city/engine';
import { clamp, type V3 } from '../../lib/city/math';
import type { View } from '../../scripts/town';
import type { Now, State } from '../day';
import { CHAINS, plan, type Choice, type Plan } from '../plan';
import { c, CORAL, DARK, GOLD, GROUND as Y, INK, LAMP, LEAF, MID, OAK, POT, S, SKYB, STATE, STEEL, terrace, walk, WHITE, WOOD, World, type Leg, type Line, type Scene, type Stop, type Tip, type Walker } from './world';

const X = 2.75, B = 5, H = 2.6, F = 3.4, BACK = -0.8, D = F - BACK, HALF = 1.95; // each house is narrower than its bay: they stand apart
/** The jobs: house and floor. House 0 is the workshop. */
const P = [{ b: 1, f: 0 }, { b: 1, f: 1 }, { b: 2, f: 0 }, { b: 2, f: 1 }, { b: 2, f: 2 }, { b: 3, f: 0 }, { b: 3, f: 1 }];
const KITCHEN = 0, AIR = 1, BOILER = 2, SHOWER = 3, HEAT = 4, OVEN = 5, WASH = 6;
const FLOORS = [2, 2, 3, 2], OUT = ['#DCE4EE', '#F4D6C6', '#FBEBC2', '#CFE3EE'].map(c), IN = [['#EEF2F7', '#E3DAF0'], ['#FBEBC2', '#D7E1F3'], ['#D9DEE8', '#CDE6E0', '#F6DDD8'], ['#F7E3C6', '#DCE8CF']];
const mid = (b: number) => X + (b + 0.5) * B;
const spot = (i: number, u = 0.35, w = 2.2): V3 => [mid(P[i].b) + u, Y + P[i].f * H + 0.03, BACK + w];
type Job = { i: number; who: number; at: [number, number]; from: number };

function way(a: V3 | null, b: V3 | null): Leg[] {
  const low = (p: V3) => p[1] < Y + 0.6, back = (p: V3): V3 => [p[0], p[1], BACK + 0.5], out = (p: V3): V3 => [p[0] + 0.6, Y, 4.6];
  if (!a || !b) { const p = a ?? b; if (!p) return [{ p: AWAY, seen: false }, { p: AWAY }]; const legs: Leg[] = [{ p: [p[0], Y, 6] }, { p: out(p), seen: low(p) }, ...(low(p) ? [] : [{ p: back(p) }]), { p }]; return b ? legs : legs.reverse().map((l, i, all) => ({ p: l.p, seen: all[i + 1]?.seen !== false })); }
  if (Math.abs(a[0] - b[0]) < 2.4 && Math.abs(a[1] - b[1]) < 0.5) return [{ p: a }, { p: b }];
  return [{ p: a }, ...(low(a) ? [{ p: out(a) }] : [{ p: back(a), seen: false }, { p: out(a) }]), { p: out(b), seen: low(b) }, ...(low(b) ? [] : [{ p: back(b) }]), { p: b }];
}
const AWAY: V3 = [-4, Y, 6];

const VIEWS: Record<Scene, View> = {
  hero: { wide: { eye: [1.6, 9.6, 34], look: [12.3, 4.3, 1], fov: 0.5, hour: 10.3, shift: [0.38, 0.08] }, tall: { eye: [7.6, 10, 38], look: [10.4, 5.4, 1], fov: 0.7 } },
  h0: { wide: { eye: [2.6, 5.4, 15.4], look: [6, 1.9, 1.8], fov: 0.46, hour: 8.6, shift: [0.32, 0] }, tall: { eye: [4.6, 5.4, 17], look: [5.3, 1.8, 1.8], fov: 0.54 }, to: { wide: { eye: [5, 5.6, 22], look: [10.4, 3, 1.5] }, tall: { eye: [8, 6, 26], look: [10, 2.8, 1.5], fov: 0.6 } } },
  h1: { wide: { eye: [11.4, 5.6, 15], look: [13.8, 2.6, 1.6], fov: 0.48, hour: 12.2, shift: [0.36, 0] }, tall: { eye: [13, 5.6, 18], look: [14.8, 2.6, 1.6], fov: 0.54 } },
  h2: { wide: { eye: [17, 8, 13], look: [15.6, 6.4, 1.4], fov: 0.46, hour: 13.6, shift: [0.32, 0] }, tall: { eye: [16, 8, 14], look: [15.7, 6.3, 1.6], fov: 0.54 }, to: { wide: { eye: [6, 6.6, 25], look: [10, 3.8, 1.5] }, tall: { eye: [8, 7, 29], look: [10, 3.6, 1.5], fov: 0.64 } } },
  h3: { wide: { eye: [21.4, 6.4, 13.6], look: [20.2, 4.2, 1.6], fov: 0.46, hour: 15.6, shift: [0.32, 0] }, tall: { eye: [20.8, 6, 15], look: [20.2, 4.1, 1.6], fov: 0.54 } },
  h4: { wide: { eye: [4.6, 4.6, 11], look: [5.4, 1.5, 2], fov: 0.46, hour: 18.6, shift: [0.32, 0] }, tall: { eye: [5.4, 4.6, 12], look: [5.4, 1.4, 2.2], fov: 0.52 }, to: { wide: { eye: [4, 6.4, 26], look: [11, 3.6, 1.5] }, tall: { eye: [8, 6.4, 30], look: [10.6, 3.6, 1.5], fov: 0.64 } } },
  h5: { wide: { eye: [4, 7.4, 30], look: [12.8, 4.4, 1], fov: 0.52, hour: 21.9, shift: [0.34, 0] }, tall: { eye: [9, 8, 36], look: [12.6, 5, 1], fov: 0.66 }, to: { wide: { eye: [6, 11.6, 32], look: [11.4, 5.6, 0], shift: [0.42, 0] }, tall: { eye: [9, 12, 36], look: [12, 5.6, 0] } } },
  yours: { wide: { eye: [4.6, 10.6, 25], look: [10.4, 5.4, 1], fov: 0.6, hour: 17.6, shift: [0.44, 0.04] }, tall: { eye: [5.4, 10.6, 32], look: [8.3, 5, 1], fov: 0.68 } },
  dawn: { wide: { eye: [23, 8, 41], look: [12.4, 8, -10], fov: 0.62, hour: 31.7, shift: [0.16, -0.32] }, tall: { eye: [14, 9, 37], look: [10.4, 5.8, 0], fov: 0.72 } },
};

export class Service extends World {
  cells = new Float32Array(12); house: Live['house'] = [X, Y, BACK, B, H, D]; grid: Live['grid'] = [4, 3]; lamp: V3 = [2.5, 1.95, 2.2];
  views = VIEWS; places = P.length; first: [number, number] = [BOILER, BOILER]; hero: [number, number] = [10.33, 17.4];
  board = { p: [mid(0) + 1.1, Y + 2 * H + 1.45, F - 0.4] as V3, w: 6.4, h: 1.05 };
  crewIn = { hero: [0, 1, 2, 3], h0: [1, 2], h1: [0, 1], h2: [1, 2], h3: [1], h4: [2], h5: [2] };
  span = { h0: [8.1, 9.2], h1: [11.9, 13], h2: [13.5, 13.75], h3: [15.35, 15.9], h4: [18.4, 18.8], h5: [20.8, 22], yours: [18.9, 18.9], dawn: [22, 22] } as World['span'];
  private day!: Plan; private jobs: Job[] = []; private crew: Walker[] = [];
  constructor(text: () => { name: string }) { super(text, { out: CHAINS.service.out, two: false }); this.plan(this.choice); }

  plan(choice: Choice) {
    this.choice = choice;
    const p = this.day = plan(choice.out, choice.two, CHAINS.service);
    this.jobs = [ // `from`: when they call
      { i: KITCHEN, who: 0, at: [9.6, p.out], from: 8.5 }, { i: BOILER, who: 0, at: [p.clean[0], p.prep[1]], from: 9 }, { i: SHOWER, who: 3, at: [10.9, 12.6], from: 9.4 }, { i: OVEN, who: 3, at: [8.4, 10.3], from: 7 },
      { i: WASH, who: 1, at: [Math.max(15.4, p.clean[1] + 0.6), 17], from: 12.4 }, { i: HEAT, who: 2, at: [13.1, 14.3], from: 11 }, { i: AIR, who: 3, at: [16.4, 18], from: 14.6 },
    ];
    const own = (w: number): Stop[] => this.jobs.filter((j) => j.who === w).map((j) => [j.at[0], j.at[1], spot(j.i), 'fix']);
    const shelf: V3 = [mid(0) - 0.6, Y, BACK + 1.5], desk: V3 = [mid(0) + 0.7, Y, BACK + 2.5];
    this.crew = [
      { id: 'giulia', staff: true, look: 0, bag: true, stops: [[0, 9.1, [mid(0) + 1.4, Y, 4.5], 'serve'], ...own(0), [Math.max(16.3, p.prep[1] + 0.6), 18.1, shelf, 'serve'], [18.6, 99, null, 'gone']] },
      { id: 'marco', staff: true, look: 1, bag: true, stops: [[0, p.clean[0] - 0.45, shelf, 'serve'], ...(choice.two ? [[p.clean[0], p.clean[1], spot(BOILER, 1.05, 2.5), 'fix'], [p.clean[1] + 0.5, 13.95, shelf, 'serve']] as Stop[] : [[p.clean[0], 14.2, [shelf[0] + 0.3, Y, shelf[2]], 'serve']] as Stop[]).filter((s) => s[0] < s[1]), ...own(1), [17.5, 18.6, shelf, 'serve'], [19, 99, null, 'gone']] },
      { id: 'elena', staff: true, look: 2, stops: [[0, 12.4, desk, 'stand'], ...own(2), [14.8, 17.6, desk, 'stand'], [18, 19.6, desk, 'sit'], [20.2, 99, [mid(0) + 1.1, Y, 4.6], 'stand']] },
      { id: 'sara', staff: true, look: 3, bag: true, stops: [...own(3), [18.5, 99, null, 'gone']] },
    ];
  }
  where(id: string): Now { return walk(this.crew.find((q) => q.id === id)!, this.hour, way, 0.4); }
  private job(i: number) { return this.jobs.find((j) => j.i === i)!; }
  state(i: number): State { const j = this.job(i), h = this.hour; return h >= j.at[1] ? 'r' : h >= j.at[0] ? 'c' : h >= j.from ? 'o' : 'g'; }
  tip(i: number): Tip { const state = this.state(i), j = this.job(i); return { state, at: state === 'c' ? j.at[1] : j.at[0], who: i === BOILER && this.choice.two ? 'both' : j.who }; }
  corners(i: number): V3[] { const x = mid(P[i].b), y = Y + P[i].f * H; return [[x - HALF, y, F], [x + HALF, y, F], [x + HALF, y + H, F], [x - HALF, y + H, F]]; }
  said(): Line { const E = this.where('elena').p, M = this.where('marco').p; return [[E[0], E[1] + 1.5, E[2]], [M[0], M[1] + 1.7, M[2]], 0.4]; }
  noted(): Line[] { return [KITCHEN, AIR].map((i) => { const p = spot(i, -1.2, 3.4); return [[mid(0) + 0.8, Y + 0.8, BACK + 3], [p[0], p[1] + 0.6, p[2]], 0.2]; }); }

  shell({ add, tree, rnd }: Kit) {
    const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, h, d], col, kind), zc = (BACK + F) / 2;
    terrace({ add, tree, rnd }, false);
    FLOORS.forEach((n, b) => {
      const x = mid(b), w = 2 * HALF;
      for (let f = 0; f <= n; f++) box(x, Y + f * H - (f ? 0.16 : 0.06), zc, w + 0.4, f ? 0.16 : 0.08, D + 0.1, WHITE);
      for (const s of [-1, 1]) box(x + s * (HALF + 0.09), Y, zc, 0.18, n * H - 0.16, D, OUT[b]); box(x, Y, BACK - 0.08, w + 0.2, n * H - 0.02, 0.14, OUT[b]);
      for (let f = 0; f < n; f++) { box(x, Y + f * H + 0.03, BACK + 0.03, w - 0.04, H - 0.2, 0.05, c(IN[b][f])); box(x, Y + f * H + 0.03, zc, w - 0.04, 0.025, D - 0.05, b === 0 ? c('#C2CAD8') : f ? c('#DDB68A') : c('#E9DCC6')); }
      const top = Y + n * H;
      if (b === 1 || b === 3) { add(b === 1 ? 'gableZ' : 'gableX', [x, top + 0.01, zc], [w + 0.8, b === 1 ? 1.75 : 1.4, D + 0.6], c(b === 1 ? '#D99570' : '#E0A07C'), S); box(x + (b === 1 ? 1.05 : -1.1), top + 0.3, 0.2, 0.5, 1.6, 0.5, OUT[b]); }
      else { for (const s of [-1, 1]) box(x + s * (HALF + 0.12), top, zc, 0.14, 0.36, D, WHITE); box(x, top, BACK, w + 0.36, 0.36, 0.14, WHITE); if (b === 2) box(x + 1.2, top, 0.4, 0.5, 1, 0.5, OUT[b]); }
      if (b) { tree(x - B / 2, 0.6, 0.9, 'round'); add('ball', [x - B / 2 + 0.1, Y + 0.3, 2.6], [0.42, 0.42, 0.5], [c('#E77FB0'), LEAF, c('#EE9CC0')][b - 1], S); }
    });
    // The workshop: shelves of parts, a bench, the board with the day upstairs.
    const at = (b: number, f: number, u: number, w: number, y = 0): V3 => [mid(b) + u, Y + f * H + 0.055 + y, BACK + w];
    for (const y of [0.4, 0.95, 1.5]) { box(...at(0, 0, -0.75, 0.35, y), 2, 0.05, 0.5, WOOD); for (let i = 0; i < 6; i++) add(i % 3 === 1 ? 'cylinder' : 'soft', at(0, 0, -1.55 + i * 0.32, 0.36, y + 0.05), [0.27, 0.2 + ((i * 7 + y * 10) % 3) * 0.08, 0.36], [GOLD, STEEL, CORAL, SKYB, WHITE, c('#8E9BB0')][(i + Math.round(y * 2)) % 6], S); }
    for (const s of [-1.72, 0.22]) box(...at(0, 0, s, 0.35), 0.06, 1.95, 0.5, WOOD);
    box(...at(0, 0, 1.1, 0.4, 0.75), 1.2, 0.08, 0.7, OAK); for (const s of [-0.5, 0.5]) box(...at(0, 0, 1.1 + s, 0.4), 0.08, 0.75, 0.6, DARK); box(...at(0, 0, 1.1, 0.08, 1.05), 1.1, 0.75, 0.05, c('#8FA3C4')); for (let i = 0; i < 5; i++) box(...at(0, 0, 0.68 + i * 0.21, 0.13, 1.18 + (i % 2) * 0.1), 0.05, 0.42, 0.04, [CORAL, GOLD, WHITE][i % 3]);
    add('cylinder', at(0, 0, 0.75, 3.05), [0.85, 0.6, 0.85], OAK, S);
    for (const u of [-0.9, 0.9]) { box(...at(0, 1, u, 1, 0.56), 1.3, 0.06, 0.66, OAK); for (const s of [-0.55, 0.55]) box(...at(0, 1, u + s, 1), 0.05, 0.56, 0.55, STEEL); add('soft', at(0, 1, u, 0.88, 0.72), [0.66, 0.42, 0.05], INK, S); add('soft', at(0, 1, u, 1.65, 0.28), [0.42, 0.1, 0.4], SKYB, S); add('soft', at(0, 1, u, 1.84, 0.36), [0.4, 0.42, 0.07], SKYB, S); }
    // The kitchen and the bedroom of the first house.
    box(...at(1, 0, 0.55, 0.45), 2.5, 0.8, 0.65, c('#7E9C86')); box(...at(1, 0, 0.55, 0.45, 0.8), 2.6, 0.06, 0.72, WHITE); box(...at(1, 0, 1.2, 0.45, 0.87), 0.6, 0.02, 0.45, STEEL); box(...at(1, 0, 1.2, 0.2, 0.87), 0.05, 0.3, 0.05, STEEL); add('cylinder', at(1, 0, 0.95, 2.4, 0.5), [0.9, 0.06, 0.9], WHITE, S); add('cylinder', at(1, 0, 0.95, 2.4), [0.1, 0.5, 0.1], WOOD, S);
    const bed = (b: number, f: number, col: V3) => { add('soft', at(b, f, -0.7, 0.85), [2, 0.32, 1.2], WOOD, S); add('soft', at(b, f, -0.7, 0.85, 0.26), [1.9, 0.24, 1.1], WHITE, S); add('soft', at(b, f, -0.4, 0.85, 0.36), [1.3, 0.2, 1.18], col, S); add('soft', at(b, f, -1.4, 0.85, 0.48), [0.36, 0.18, 0.7], WHITE, S); };
    bed(1, 1, SKYB); bed(2, 2, CORAL); add('soft', at(2, 2, 1.35, 1), [0.7, 0.4, 0.7], GOLD, S); add('soft', at(2, 2, 1.35, 0.7, 0.2), [0.7, 0.6, 0.18], GOLD, S);
    // The hostel's shower; the bakery; the home over it.
    box(...at(2, 1, 0, 0.9), 1.6, 0.06, 1.6, WHITE); box(...at(2, 1, 0, 0.09), 1.6, 2.1, 0.05, c('#8CC6D2')); for (const s of [-0.82, 0.82]) box(...at(2, 1, s, 0.9), 0.05, 2, 1.6, c('#D5EEF5')); add('soft', at(2, 1, 1.45, 0.45, 0.6), [0.6, 0.18, 0.45], WHITE, S); add('soft', at(2, 1, 1.45, 0.4), [0.22, 0.62, 0.22], WHITE, S); box(...at(2, 1, 1.45, 0.1, 1.15), 0.55, 0.65, 0.04, c('#E8F4FA'));
    box(...at(3, 0, 0.7, 2.9), 2.2, 0.75, 0.55, c('#A9764F')); box(...at(3, 0, 0.7, 2.9, 0.75), 2.3, 0.06, 0.65, WHITE); for (const y of [1, 1.45]) { box(...at(3, 0, 1.1, 0.25, y), 1.5, 0.05, 0.4, WOOD); for (let i = 0; i < 5; i++) add('puff', at(3, 0, 0.5 + i * 0.3, 0.28, y + 0.13), [0.14, 0.09, 0.12], i % 2 ? c('#D99A57') : c('#E8B878'), S); }
    add('soft', at(3, 1, -0.9, 0.7), [1.5, 0.4, 0.7], c('#7FA8C9'), S); add('soft', at(3, 1, -0.9, 0.42, 0.2), [1.5, 0.6, 0.2], c('#7FA8C9'), S); box(...at(3, 1, -0.9, 0.06, 1.15), 0.9, 0.6, 0.05, WHITE); box(...at(3, 1, -0.9, 0.09, 1.2), 0.78, 0.5, 0.04, CORAL);
    // The street in front of them.
    box(MID, Y - 0.01, 6.5, 26, 0.02, 2.6, c('#C6CBD6')); for (let i = 0; i < 9; i++) box(1.6 + i * 2.9, Y + 0.008, 6.5, 1.2, 0.012, 0.09, WHITE);
    for (const x of [mid(1) - 2.4, mid(3) + 2.7]) { add('cylinder', [x, Y, 4.6], [0.1, 2.9, 0.1], INK, S); add('puff', [x, Y + 3, 4.6], [0.2, 0.2, 0.2], LAMP, KIND.lamp); }
    for (const x of [0.4, 24.6]) { add('cylinder', [x, Y, 5], [0.7, 0.5, 0.7], POT, S); add('ball', [x, Y + 1.05, 5], [0.6, 0.7, 0.6], LEAF, S); }
  }

  draw(add: Add, time: number) {
    const h = this.hour, own = this.own, at = (i: number, u: number, w: number, y = 0): V3 => [mid(P[i].b) + u, Y + P[i].f * H + 0.055 + y, BACK + w];
    this.cells.fill(-1); FLOORS.forEach((n, b) => { for (let f = 0; f < n; f++) this.cells[f * 4 + b] = this.on(18.3 + ((b * 3 + f * 5) % 7) * 0.1); });
    this.putBoard(add, 1.45);
    for (let i = 0; i < 6; i++) add('box', [mid(3) - 1.65 + i * 0.66, Y + H - 0.46, F + 0.42], [0.66, 0.12, 0.95], i % 2 ? WHITE : CORAL, S);
    add('box', [mid(0), Y + H - 0.17, F + 0.12], [2 * HALF + 0.4, 0.2, 0.08], own, KIND.sign);
    FLOORS.forEach((n, b) => { for (let f = 0; f < n; f++) { const x = mid(b), y = Y + f * H; add('cone', [x, y + H - 0.66, BACK + 2.2], [0.48, 0.26, 0.48], b ? WHITE : own, S); add('box', [x, y + H - 0.42, BACK + 2.2], [0.025, 0.28, 0.025], DARK, S); add('puff', [x, y + H - 0.66, BACK + 2.2], [0.1, 0.09, 0.1], LAMP, this.cells[f * 4 + b] > 0.5 ? KIND.lamp : S); } });
    P.forEach((q, i) => {
      const st = this.state(i), bad = st === 'o' || st === 'c', y = Y + q.f * H;
      add('box', [mid(q.b), y - 0.17 + (q.f ? 0 : 0.08), F + 0.08], [2 * HALF - 0.1, 0.19, 0.06], STATE[st], KIND.sign);
      const dot = (u: number, w: number, dy: number) => add('puff', at(i, u, w, dy), [0.075, 0.075, 0.04], bad ? (Math.sin(time * 5) > -0.3 ? c('#FF9A3D') : c('#8A5A2A')) : c('#3FD07F'), KIND.lamp), open = st === 'c';
      if (i === KITCHEN || i === BOILER) {
        const u = i === BOILER ? -0.2 : -1.25, k = i === BOILER ? 1.3 : 1; add('soft', at(i, u, 0.32, 0.75), [0.78 * k, 1.1, 0.44], WHITE, S); if (open) { add('box', at(i, u, 0.56, 0.85), [0.6 * k, 0.8, 0.03], c('#5B6478'), S); add('box', at(i, u - 0.1, 0.59, 1), [0.07, 0.5, 0.04], c('#D98F66'), S); add('box', at(i, u + 0.12, 0.59, 0.95), [0.2, 0.2, 0.04], GOLD, S); add('box', at(i, u + 0.75 * k, 0.62), [0.6 * k, 0.85, 0.05], WHITE, S); } else { add('box', at(i, u, 0.555, 0.95), [0.36, 0.2, 0.02], c('#33457F'), S); if (!bad) add('puff', at(i, u, 0.57, 1.3), [0.1, 0.13, 0.03], c('#FFA54A'), KIND.lamp); } dot(u + 0.25 * k, 0.6, 1.62);
        for (const [e, col] of [[-0.2, '#D98F66'], [0, '#D98F66'], [0.2, '#7FA8C9']] as const) add('cylinder', at(i, u + e, 0.28), [0.07, 0.8, 0.07], c(col), S);
        if (i === BOILER) { add('cylinder', at(i, 1.25, 0.65), [0.85, 1.6, 0.85], c('#DCE4EE'), S); add('ball', at(i, 1.25, 0.65, 1.6), [0.42, 0.18, 0.42], c('#DCE4EE'), S); add('cylinder', at(i, -1.35, 0.55), [0.6, 1.2, 0.6], CORAL, S); add('ball', at(i, -1.35, 0.55, 1.2), [0.3, 0.14, 0.3], CORAL, S); add('box', at(i, 0, 0.2, 1.98), [3.3, 0.09, 0.09], c('#D98F66'), S); add('box', at(i, 0, 0.2, 1.8), [3.3, 0.07, 0.07], c('#7FA8C9'), S); if (st === 'o') this.tap(add, at(i, -0.6, 0.8, 0.7), time); }
      } else if (i === SHOWER) { add('box', at(i, 0, 0.2, 1.95), [0.06, 0.06, 0.5], STEEL, S); add('cylinder', at(i, 0, 0.5, 1.86), [0.42, 0.06, 0.42], STEEL, S); dot(0.55, 0.16, 1.2); if (!bad) for (let k = 0; k < 9; k++) { const f = (time * 1.4 + k * 0.23) % 1; add('box', at(i, -0.14 + (k % 3) * 0.14, 0.38 + ((k / 3) | 0) * 0.12, 1.8 - f * 1.7), [0.018, 0.16, 0.018], c('#7CCBEA'), S); } else if (st === 'o') this.tap(add, at(i, 0, 0.5, 1.85), time, 1.75);
      } else if (i === HEAT) { for (let k = 0; k < 7; k++) add('soft', at(i, 0.5 + k * 0.17, 0.2, 0.2), [0.14, 0.75, 0.16], WHITE, S); dot(1.8, 0.24, 0.85); if (!bad) this.steam(add, at(i, 1, 0.35, 1), time, 3, 0.8, c('#FFD9A8'));
      } else if (i === AIR) { add('soft', at(i, 0.4, 0.25, 1.6), [1.3, 0.42, 0.36], WHITE, S); add('box', at(i, 0.4, 0.44, 1.66), [1.1, 0.06, 0.03], c('#8E9BB0'), S); dot(0.88, 0.45, 1.88); if (!bad) for (let k = 0; k < 4; k++) { const f = (time * 0.5 + k / 4) % 1, r = Math.sin(f * Math.PI) * 0.07; add('puff', at(i, 0 + k * 0.27, 0.5 + f * 0.9, 1.55 - f * 0.55), [r * 1.6, r * 0.5, r], c('#BFE6F5'), S); }
      } else if (i === OVEN) { add('box', at(i, -1, 0.6), [1.45, 1.75, 0.95], c('#B8674A'), S); add('cylinder', at(i, -1, 0.6, 1.75), [0.5, 0.65, 0.5], c('#B8674A'), S); add('box', at(i, -1, 1.09, 0.7), [0.95, 0.55, 0.03], INK, S); if (!bad) { add('box', at(i, -1, 1.11, 0.75), [0.85, 0.42, 0.02], c('#FF9A3D'), KIND.lamp); for (let k = 0; k < 4; k++) add('puff', at(i, -0.1 + k * 0.5, 2.9, 0.9), [0.17, 0.1, 0.14], c('#D99A57'), S); } dot(-0.45, 1.1, 1.45);
      } else { add('soft', at(i, 1, 0.55), [0.9, 1.05, 0.8], WHITE, S); add('ball', at(i, 1, 0.95, 0.5), [0.29, 0.29, 0.06], c('#5C7FA8'), S); const a = bad ? 0 : time * 3; add('ball', at(i, 1 + Math.sin(a) * 0.07, 0.99, 0.5 + Math.cos(a) * 0.07), [0.17, 0.17, 0.04], CORAL, S); dot(1.3, 0.97, 0.9); if (st === 'o') { add('cylinder', at(i, 0.9, 1.8), [1.5, 0.014, 1], c('#7CCBEA'), S); } }
      // Those who live there wait by it; then they go back to their things.
      const seen = i !== HEAT && i !== SHOWER && (i !== AIR || h > 14), u = bad ? (i === BOILER ? 1.2 : -0.5) : 0.9;
      if (seen && !(i === BOILER && !bad)) this.figure(add, at(i, u, 2.6), i * 3 + 1, false, 0, time * 1.2 + i, 'stand', this.shirt(i * 2 + 1, false));
    });
    // The guests of the hostel, once there is hot water.
    if (h > Math.max(15, this.day.prep[1])) for (const [i, u, w] of [[HEAT, -0.4, 2.3], [HEAT, 0.4, 2.7], [BOILER, 1, 2.9]] as const) this.figure(add, at(i, u, w), i * 3 + (u > 0 ? 1 : 4), false, 0, time * 1.1 + u, 'stand', this.shirt(i + (u > 0 ? 2 : 5), false));
    // Smoke from the chimneys where there is a fire again.
    if (!['o', 'c'].includes(this.state(KITCHEN)) || h < 8.5) this.steam(add, [mid(1) + 1.05, Y + 2 * H + 2, 0.2], time, 4, 1.7);
    if (this.state(BOILER) === 'r') this.steam(add, [mid(2) + 1.2, Y + 3 * H + 1.1, 0.4], time + 1, 4, 1.7); if (this.state(OVEN) === 'r') this.steam(add, [mid(3) - 1.1, Y + 2 * H + 2, 0.2], time + 2, 4, 1.7);
    // The vans follow the two who go out.
    for (const [id, z, home] of [['giulia', 5.9, mid(0) + 2.9], ['sara', 7.1, mid(0) - 4]] as const) { const w = this.crew.find((q) => q.id === id)!, stop = w.stops.findLastIndex((s) => h >= s[0]), s = w.stops[Math.max(0, stop)], next = w.stops[stop + 1], park = (v: V3 | null) => (v ? mid(clamp(Math.floor((v[0] - X) / B), 0, 3)) + 2.9 : home), k = next ? clamp((h - next[0] + 0.4) / 0.32) : 0, e = k * k * (3 - 2 * k), x = park(s[2]) + (park(next?.[2] ?? s[2]) - park(s[2])) * e; this.van(add, x, z, next?.[2] && s[2] && next[2][0] < s[2][0] - 2 && k > 0 ? -1 : 1, z > 6.5 ? WHITE : own); }
    if (h > 17.8 && h < 19.9) this.notebook(add, [mid(0) + 0.75, Y + 0.68, BACK + 3.05]);
    for (const w of this.crew) this.person(add, w, this.where(w.id), time);
  }
}
