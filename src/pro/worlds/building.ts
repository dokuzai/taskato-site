// The building site: three floors of bare concrete that get finished before your eyes, the scaffold, the crane and the
// lorry with the windows. Twelve rooms: to start, waiting for something, being worked on, finished.
import { KIND, type Kit } from '../../lib/city/cities';
import type { Add, Live } from '../../lib/city/engine';
import { clamp, type V3 } from '../../lib/city/math';
import type { View } from '../../scripts/town';
import type { Act, Now, State } from '../day';
import { CHAINS, plan, type Choice, type Plan } from '../plan';
import { c, CORAL, DARK, GOLD, GROUND as Y, LAMP, OAK, S, SKYB, STATE, STEEL, terrace, walk, WHITE, WOOD, World, type Leg, type Line, type Scene, type Stop, type Tip, type Walker } from './world';

const X = 4.6, B = 4.1, H = 2.75, F = 3.6, BACK = -0.8, D = F - BACK, W = 4 * B, TOP = Y + 3 * H, SCAF = F + 1.05;
const STORY = 6, PAINT = 7; // the room that waits for its windows; the one the painters come for
const spot = (i: number, u = 2.4, w = 2.7): V3 => [X + (i % 4) * B + u, Y + Math.floor(i / 4) * H + 0.05, BACK + w];
const HUT: V3 = [0.6, Y, 5], GATE: V3 = [-5, Y, 7.4], DROP: V3 = [18.6, Y, 5.9];
/** A finished room has its own colour. */
const COLOUR = ['#F7E3C6', '#CFE3EE', '#DCE8CF', '#F4D6C6', '#E3DAF0', '#FBEBC2', '#CDE6E0', '#D7E1F3', '#F6DDD8', '#EFE3D0', '#D5E9D2', '#F9E0BE'].map(c);
type Job = { i: number; who: number; at: [number, number]; from?: number };

function way(a: V3 | null, b: V3 | null): Leg[] {
  const low = (p: V3) => p[1] < Y + 0.6, back = (p: V3): V3 => [p[0], p[1], BACK + 0.6];
  if (!a) return b ? [{ p: GATE }, ...(low(b) ? [{ p: [b[0], Y, 5.4] as V3 }] : [{ p: [X - 0.8, Y, 5.2] as V3, seen: false }, { p: back(b) }]), { p: b }] : [{ p: GATE, seen: false }, { p: GATE }];
  if (!b) return way(null, a).reverse().map((l, i, all) => ({ p: l.p, seen: all[i + 1]?.seen !== false }));
  if (low(a) && low(b)) return [{ p: a }, { p: [a[0], Y, 5.4] }, { p: [b[0], Y, 5.4] }, { p: b }];
  return low(a) ? [{ p: a }, { p: [a[0], Y, 5.4] }, { p: [X - 0.8, Y, 5.2], seen: false }, { p: back(b) }, { p: b }] : low(b) ? way(b, a).reverse().map((l, i, all) => ({ p: l.p, seen: all[i + 1]?.seen !== false })) : [{ p: a }, { p: back(a), seen: false }, { p: back(b) }, { p: b }];
}

const VIEWS: Record<Scene, View> = {
  hero: { wide: { eye: [2, 11, 37], look: [12.6, 5.8, 1], fov: 0.5, hour: 10.3, shift: [0.38, 0.06] }, tall: { eye: [8, 11, 41], look: [11.8, 6.8, 1], fov: 0.7 } },
  h0: { wide: { eye: [1.4, 3.8, 15], look: [3.6, 1.9, 3], fov: 0.48, hour: 8.6, shift: [0.32, 0] }, tall: { eye: [2, 4.2, 18], look: [3.5, 1.8, 3], fov: 0.54 }, to: { wide: { eye: [2, 6, 24], look: [9, 4, 1.5] }, tall: { eye: [5, 6, 28], look: [8.6, 3.2, 1.5], fov: 0.6 } } },
  h1: { wide: { eye: [12.6, 6.6, 15], look: [15.4, 4.2, 1.6], fov: 0.5, hour: 11.4, shift: [0.36, 0] }, tall: { eye: [14, 6.6, 18.4], look: [15.4, 4.3, 1.6], fov: 0.58 } },
  h2: { wide: { eye: [8.4, 8.4, 14], look: [7, 7, 3.4], fov: 0.46, hour: 12.6, shift: [0.32, 0] }, tall: { eye: [8, 8.2, 15], look: [6.9, 6.9, 3.4], fov: 0.54 }, to: { wide: { eye: [2, 7, 23], look: [5.4, 4.4, 2.6] }, tall: { eye: [4, 7, 26], look: [5.2, 4.2, 2.6], fov: 0.62 } } },
  h3: { wide: { eye: [18.6, 5.6, 13.6], look: [18.6, 4.2, 1.8], fov: 0.46, hour: 15.3, shift: [0.32, 0] }, tall: { eye: [18.8, 5.6, 15.6], look: [19.2, 4.2, 1.8], fov: 0.54 } },
  h4: { wide: { eye: [0.6, 3.6, 13], look: [2.2, 1.3, 4.6], fov: 0.46, hour: 17.8, shift: [0.32, 0] }, tall: { eye: [1.8, 3.6, 14], look: [2.2, 1.3, 4.8], fov: 0.5 }, to: { wide: { eye: [1, 7, 27], look: [7.4, 4.6, 1.5] }, tall: { eye: [5, 7, 32], look: [9, 4.4, 1.5], fov: 0.64 } } },
  h5: { wide: { eye: [3, 8, 32], look: [12.4, 6, 1], fov: 0.52, hour: 21.9, shift: [0.34, 0] }, tall: { eye: [8, 9, 38], look: [11.6, 6.6, 1], fov: 0.68 }, to: { wide: { eye: [6, 13.6, 34], look: [12.4, 7.4, 0], shift: [0.42, 0] }, tall: { eye: [9, 14, 38], look: [10.8, 7.4, 0] } } },
  yours: { wide: { eye: [5, 12.4, 27], look: [12.6, 7, 1], fov: 0.64, hour: 17.4, shift: [0.44, 0.04] }, tall: { eye: [9.6, 12, 34], look: [12.6, 6.6, 1], fov: 0.7 } },
  dawn: { wide: { eye: [24, 9, 43], look: [12, 9, -10], fov: 0.62, hour: 31.7, shift: [0.16, -0.3] }, tall: { eye: [16, 9, 40], look: [11.2, 6.6, 0], fov: 0.74 } },
};

export class Site extends World {
  cells = new Float32Array(12); house: Live['house'] = [X, Y, BACK, B, H, D]; grid: Live['grid'] = [4, 3]; lamp: V3 = [2.05, 2.05, 2.4];
  views = VIEWS; places = 12; first: [number, number] = [STORY, 5]; hero: [number, number] = [10.33, 17];
  board = { p: [X + W / 2 + 1.4, TOP + 0.8, F - 0.35] as V3, w: 8.8, h: 1.38 };
  crewIn = { hero: [0, 1, 2, 3], h0: [1, 2], h1: [0, 1], h2: [1, 2], h3: [1], h4: [2], h5: [2] };
  span = { h0: [8.1, 9.2], h1: [11.05, 12.1], h2: [12.5, 12.8], h3: [15.05, 15.7], h4: [17.6, 18], h5: [20.8, 22], yours: [17, 17], dawn: [22, 22] } as World['span'];
  private day!: Plan; private jobs: Job[] = []; private crew: Walker[] = [];
  constructor(text: () => { name: string }) { super(text, { out: CHAINS.building.out, two: false }); this.plan(this.choice); }

  plan(choice: Choice) {
    this.choice = choice;
    const p = this.day = plan(choice.out, choice.two, CHAINS.building), late = Math.max(15, p.prep[1] + 0.05);
    this.jobs = [ // `from`: since when it only waits for its turn
      { i: 0, who: -1, at: [0, 0] }, { i: 1, who: -1, at: [0, 0] }, { i: 3, who: -1, at: [0, 0] }, { i: 2, who: 3, at: [8, 10.4] }, { i: 4, who: 0, at: [8, 10.8] }, { i: 5, who: 3, at: [10.8, 14.6] },
      { i: STORY, who: 0, at: [p.clean[0], p.prep[1]] }, { i: PAINT, who: 4, at: [late + 0.1, late + 2.4], from: 7 }, { i: 8, who: 3, at: [15, 17.3], from: 13 }, { i: 9, who: 0, at: [Math.max(15.6, p.prep[1] + 0.5), 18], from: 12 }, { i: 10, who: 9, at: [99, 99], from: 16 }, { i: 11, who: 9, at: [99, 99] },
    ];
    const own = (w: number): Stop[] => this.jobs.filter((j) => j.who === w).map((j) => [j.at[0], j.at[1], spot(j.i), 'fix' as Act]);
    const plank: V3 = [X + 2.9, Y + 2 * H - 0.02, SCAF], home: Stop = [18.4, 99, null, 'gone'];
    const fix = Math.max(14, choice.two ? p.clean[1] + 0.35 : 0);
    this.crew = [
      { id: 'giulia', staff: true, look: 0, bag: true, stops: [...own(0), home] },
      { id: 'marco', staff: true, look: 1, bag: true, stops: [[0, 9.8, [HUT[0] + 2.5, Y, 5.7], 'serve'], [10.2, p.out - 0.35, [15.6, Y, 5.6], 'stand'], [p.out - 0.05, p.clean[0] + (choice.two ? -0.12 : 0.3), [DROP[0] - 1.6, Y, 5.6], 'serve'], ...(choice.two ? [[p.clean[0], p.clean[1], spot(STORY, 3.3, 2.5), 'fix']] as Stop[] : []), ...([[p.clean[0] + 0.7, 13.7, [HUT[0] + 2.4, Y, 5.6], 'serve']] as Stop[]).filter(() => !choice.two), [fix, fix + 0.4, plank, 'fix'], [Math.max(15, fix + 0.7), 16.4, spot(PAINT, 3.3, 3.3), 'stand'], [16.9, 18, [HUT[0] + 2.8, Y, 5.6], 'serve'], home] },
      { id: 'elena', staff: true, look: 2, stops: [[0, 9.4, [HUT[0] + 1.4, Y, 5.2], 'stand'], [9.9, 11.8, spot(1, 1.6, 3), 'stand'], [12.2, 13.2, [X + 0.95, Y + 2 * H - 0.02, SCAF], 'stand'], [13.7, 16.7, spot(3, 1.6, 3), 'stand'], [17.1, 18.6, [HUT[0] + 1.5, Y, 5.3], 'sit'], [19.2, 99, [X + 1.7, TOP + 0.03, 2.7], 'stand']] },
      { id: 'sara', staff: true, look: 3, bag: true, stops: [...own(3), home] },
      ...[0, 1].map((k): Walker => ({ id: `p${k}`, staff: false, look: 4 + k, stops: [[0, 14.4, null, 'gone'], [late, late + 2.4, spot(PAINT, 1.2 + k * 1.2, 1.4 + k * 0.5), 'fix'], [late + 3, 99, null, 'gone']] })),
    ];
  }
  where(id: string): Now { return walk(this.crew.find((q) => q.id === id)!, this.hour, way, 0.35); }
  private done(i: number) { const { at } = this.jobs.find((j) => j.i === i)!; return at[1] <= 0 ? 1 : clamp((this.hour - at[0]) / (at[1] - at[0])); }
  state(i: number): State { const j = this.jobs.find((q) => q.i === i)!, h = this.hour; return h >= j.at[1] ? 'r' : h >= j.at[0] ? 'c' : i === STORY || h >= (j.from ?? 99) ? 'o' : 'g'; }
  tip(i: number): Tip { const state = this.state(i), j = this.jobs.find((q) => q.i === i)!; return { state, at: state === 'c' ? j.at[1] : j.at[0] > 24 ? 8 : j.at[0], who: i === STORY && this.choice.two ? 'both' : j.who < 0 || j.who > 3 ? 1 : j.who }; }
  corners(i: number): V3[] { const x = X + (i % 4) * B, y = Y + Math.floor(i / 4) * H; return [[x, y, F], [x + B, y, F], [x + B, y + H, F], [x, y + H, F]]; }
  said(): Line { const E = this.where('elena').p, M = this.where('marco').p; return [[E[0], E[1] + 1.5, E[2]], [M[0], M[1] + 1.7, M[2]], 1.2]; }
  noted(): Line[] { return [0, 4].map((i) => { const p = spot(i, 1.2, 3.6); return [[HUT[0] + 1.8, Y + 0.8, 5.6], [p[0], p[1] + 0.4, p[2]], 0.2]; }); }

  shell({ add, tree, rnd }: Kit) {
    const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, h, d], col, kind);
    terrace({ add, tree, rnd }, false, false);
    const CON = c('#C9C5BC'), CON2 = c('#B5B0A5'), BRICK = c('#D58D6A'), zc = (BACK + F) / 2, FR = c('#8E9BB0');
    box(12, Y - 0.01, 6.2, 27, 0.02, 4.6, c('#DCC6A0')); // earth where the lorries go
    // The bones: slabs, pillars, the back walls in blocks.
    for (let f = 0; f <= 3; f++) box(X + W / 2, Y + f * H - (f ? 0.2 : 0.04), zc, W + 0.4, f ? 0.2 : 0.07, D + 0.3, f % 2 ? CON : CON2);
    for (let f = 0; f < 3; f++) for (let b = 0; b <= 4; b++) { box(X + b * B, Y + f * H + 0.03, F - 0.2, 0.26, H - 0.23, 0.26, CON); if (b === 0 || b === 4) box(X + b * B, Y + f * H + 0.03, zc - 0.1, 0.16, H - 0.23, D - 0.3, CON); else box(X + b * B, Y + f * H + 0.03, zc - 0.3, 0.12, H - 0.23, D - 0.9, c('#DAD4C8')); }
    for (let f = 0; f < 3; f++) for (let b = 0; b < 4; b++) {
      const x = X + b * B, y = Y + f * H + 0.03, h = H - 0.23; // a hole for the window in the middle of the wall
      box(x + 0.62, y, BACK, 1.1, h, 0.18, BRICK); box(x + B - 0.62, y, BACK, 1.1, h, 0.18, BRICK); box(x + B / 2, y, BACK, 1.8, 0.62, 0.18, BRICK); box(x + B / 2, y + 2.08, BACK, 1.8, h - 2.08, 0.18, BRICK);
      for (let r = 0; r < 6; r++) for (const u of [0.62, B - 0.62]) box(x + u, y + 0.2 + r * 0.36, BACK + 0.095, 1.06, 0.022, 0.012, c('#EBC5AE'));
    }
    for (let i = 0; i < 9; i++) for (const z of [BACK + 0.4, F - 0.2]) box(X + 0.3 + i * (W - 0.6) / 8, TOP, z, 0.05, 0.62, 0.05, c('#B86A4A')); // the steel for the next floor
    // The scaffold on the left, with its nets.
    for (let i = 0; i < 4; i++) for (const z of [SCAF - 0.42, SCAF + 0.42]) add('cylinder', [X - 0.2 + i * 1.42, Y, z], [0.075, 3 * H + 1, 0.075], FR, S);
    for (let f = 1; f <= 3; f++) { const y = Y + f * H; for (const e of [0.5, 0.95]) box(X + 1.93, y + e - 0.06, SCAF + 0.42, 4.3, 0.045, 0.045, GOLD); for (const z of [SCAF - 0.42, SCAF + 0.42]) box(X + 1.93, y - 0.12, z, 4.3, 0.05, 0.05, FR); if (f !== 2) box(X + 1.93, y - 0.07, SCAF, 4.4, 0.06, 0.74, WOOD); }
    box(X + 0.85, Y + 2 * H - 0.07, SCAF, 2.24, 0.06, 0.74, WOOD); box(X + 3.72, Y + 2 * H - 0.07, SCAF, 0.8, 0.06, 0.74, WOOD); // at the second floor one board is missing
    for (let k = 0; k < 11; k++) box(X - 0.5, Y + 0.3 + k * 0.72, SCAF, 0.05, 0.05, 0.42, STEEL); for (const s of [-0.2, 0.2]) box(X - 0.5, Y, SCAF + s, 0.05, 3 * H, 0.05, STEEL);
    // The crane's tower.
    const cx = 2, cz = -3.2; for (const a of [-0.4, 0.4]) for (const b of [-0.4, 0.4]) box(cx + a, 0, cz + b, 0.11, 13.4, 0.11, GOLD); for (let k = 0; k < 17; k++) { box(cx, 0.5 + k * 0.78, cz + 0.4, 0.8, 0.06, 0.06, GOLD); box(cx + 0.4, 0.5 + k * 0.78, cz, 0.06, 0.06, 0.8, GOLD); } box(cx, 0, cz, 2.4, 0.9, 2.4, CON);
    // On the ground: the hut, the fence, sand, blocks, the mixer.
    box(HUT[0] - 0.4, Y, 3.4, 2.7, 1.9, 1.7, WHITE); box(HUT[0] - 0.9, Y + 0.7, 4.27, 1, 0.75, 0.04, c('#9CC6E6')); box(HUT[0] + 0.45, Y, 4.27, 0.65, 1.5, 0.05, FR);
    for (const [x, k] of [[8.4, 1], [9.9, 0.7]]) add('cone', [x, Y, 7.4], [2 * k, 0.95 * k, 1.8 * k], c('#E6CE9A'), S);
    for (let i = 0; i < 3; i++) for (let r = 0; r < 3 - i % 2; r++) box(12.2 + i * 0.95, Y + r * 0.3, 7.5, 0.85, 0.28, 0.8, r % 2 ? BRICK : c('#DE9C7B'));
    for (let i = 0; i < 9; i++) { const x = -3 + i * 3.4; for (const s of [-1.5, 1.5]) box(x + s, Y, 8.15, 0.07, 1, 0.07, FR); }
  }

  draw(add: Add, time: number) {
    const h = this.hour, own = this.own, p = this.day, put = (x: number, y: number, z: number, w: number, hh: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, hh, d], col, kind);
    this.putBoard(add, 0.8);
    put(HUT[0] - 0.4, Y + 1.9, 3.4, 2.9, 0.14, 1.9, own); for (let i = 0; i < 9; i++) put(-3 + i * 3.4, Y + 0.28, 8.15, 2.9, 0.62, 0.05, i % 2 ? WHITE : own);
    for (let i = 0; i < 12; i++) this.room(add, i, time);
    // The plank that is missing on the scaffold, and back in its place.
    const M = this.crew[1].stops.find((s) => s[2]?.[1] === Y + 2 * H - 0.02)!, fixed = h > M[1] - 0.1;
    if (fixed) put(X + 2.65, Y + 2 * H - 0.07, SCAF, 1.36, 0.062, 0.74, OAK); else { put(HUT[0] + 3.4, Y + 0.3, 6.3, 1.4, 0.06, 0.6, OAK); for (const s of [-0.5, 0.5]) put(HUT[0] + 3.4 + s, Y, 6.3, 0.06, 0.3, 0.5, DARK); if (Math.sin(time * 4) > -0.2) for (const s of [-0.66, 0.66]) put(X + 2.65 + s, Y + 2 * H - 0.02, SCAF + 0.3, 0.09, 0.42, 0.09, CORAL, KIND.sign); }
    // The crane turns with the hours and brings up the windows.
    const lift = clamp((h - p.out - 0.08) / (p.clean[0] - p.out)), turn = h < 8 || h > 18.2 ? 0.35 : lift > 0 && h < p.clean[0] + 0.3 ? 0.36 - 0.06 * lift : 0.4 + Math.sin(h * 2.1) * 0.22, cx = 2, cz = -3.2, top = 13.4;
    const jib = (r: number, y: number): V3 => [cx + Math.cos(turn) * r, y, cz + Math.sin(turn) * r];
    put(cx, top, cz, 1.1, 0.9, 1.1, own); add('pyramid', [cx, top + 0.9, cz], [0.9, 2, 0.9], GOLD, S);
    for (let k = -6; k < 34; k++) { const q = jib(k * 0.55, top + 0.95); put(q[0], q[1], q[2], 0.62, 0.09, 0.3, GOLD); if (k > 0 && k % 2) { const u = jib(k * 0.55, top + 1.5); put(u[0], u[1], u[2], 1.16, 0.07, 0.07, GOLD); put(q[0], q[1], q[2], 0.06, 0.6, 0.06, GOLD); } }
    const w = jib(-3.2, top + 0.2); put(w[0], w[1], w[2], 1.1, 0.8, 0.8, c('#B5B0A5'));
    const r = h > p.out && h < p.clean[0] + 0.3 ? 14.6 : 9 + Math.sin(h * 1.7) * 3.5, hook = jib(r, 0), load = lift > 0 && lift < 1, hy = load ? Y + 1.8 + lift * 3.4 : 9.6 + Math.sin(h * 3) * 1.2;
    put(hook[0], hy, hook[2], 0.035, top + 0.95 - hy, 0.035, DARK); put(hook[0], hy - 0.2, hook[2], 0.22, 0.22, 0.22, CORAL);
    if (load) this.windows(add, [hook[0], hy - 1.6, hook[2]], 3); else if (h > 8 && h < 17.8) { put(hook[0], hy - 0.75, hook[2], 1.1, 0.5, 0.8, BR); put(hook[0], hy - 0.25, hook[2], 0.04, 0.1, 0.04, DARK); }
    // The lorry: it comes with the windows, and goes.
    const q = (h - p.out + 0.5) / 0.42, g = (h - p.out - 0.5) / 0.5, lx = q < 0 ? null : q < 1 ? 32 - (32 - DROP[0]) * (1 - (1 - q) ** 2) : g < 0 ? DROP[0] : g < 1 ? DROP[0] + 15 * g * g : null;
    if (lx !== null) { this.lorry(add, lx, 6.9); if (lift <= 0) this.windows(add, [lx + 0.6, Y + 0.95, 6.9], 3); }
    // The mixer never stops while there is work.
    const mix = h > 8 && h < 17.6 ? time * 3 : 0; put(6.1, Y, 6.6, 0.9, 0.35, 0.6, own); add('ball', [6.1, Y + 0.85, 6.6], [0.5, 0.55, 0.5], GOLD, S); for (let i = 0; i < 3; i++) { const a = mix + i * 2.09; add('puff', [6.1 + Math.sin(a) * 0.44, Y + 0.85, 6.6 + Math.cos(a) * 0.44], [0.09, 0.3, 0.09], c('#D99A2B'), S); }
    // Elena's table, and the lamps of the site at night.
    put(HUT[0] + 1.75, Y + 0.5, 5.7, 1.3, 0.06, 0.6, OAK); for (const s of [-0.5, 0.5]) put(HUT[0] + 1.75 + s, Y, 5.7, 0.05, 0.5, 0.5, DARK); put(HUT[0] + 2.1, Y + 0.56, 5.7, 0.5, 0.015, 0.4, c('#BFD9F2')); if (h > 17 && h < 18.7) this.notebook(add, [HUT[0] + 1.6, Y + 0.58, 5.75]);
    const night = h > 18.2; for (let i = 0; i < 9; i++) add('puff', [X - 0.2 + i * 2.1, TOP + 0.66, F - 0.2], [0.07, 0.07, 0.07], LAMP, night ? KIND.lamp : S); for (let i = 0; i < 5; i++) { const u = jib(4 + i * 3.2, top + 0.85); add('puff', u, [0.12, 0.12, 0.12], night ? c('#FF8A66') : WHITE, night ? KIND.lamp : S); }
    for (const who of this.crew) this.person(add, who, this.where(who.id), time, 'helmet');
  }
  private windows(add: Add, [x, y, z]: V3, n: number) { for (let i = 0; i < n; i++) { add('box', [x, y, z - 0.25 + i * 0.22], [1.7, 1.4, 0.08], WHITE, S); add('box', [x, y + 0.1, z - 0.2 + i * 0.22], [1.5, 1.2, 0.05], c('#A9D4EE'), S); } }
  private lorry(add: Add, x: number, z: number) {
    const b = (u: number, y: number, w: number, h: number, d: number, col: V3, soft = false) => add(soft ? 'soft' : 'box', [x + u, Y + y, z], [w, h, d], col, S), blue = c('#4F86B8');
    b(0.6, 0.62, 3.9, 0.2, 1.6, c('#8E9BB0')); b(-2.1, 0.45, 1.3, 1.6, 1.6, blue, true); b(-2.55, 1.15, 0.5, 0.6, 1.5, c('#BFE0F2')); b(0.6, 0.82, 3.9, 0.12, 1.6, WOOD); b(2.5, 0.82, 0.08, 0.5, 1.6, blue);
    for (const u of [-2.1, 0.9, 2]) for (const s of [-1, 1]) { add('ball', [x + u, Y + 0.38, z + s * 0.72], [0.39, 0.39, 0.14], c('#2B2F45'), S); add('ball', [x + u, Y + 0.38, z + s * 0.82], [0.17, 0.17, 0.07], STEEL, S); }
  }
  /** A room, from bare blocks to painted walls and a lamp. */
  private room(add: Add, i: number, time: number) {
    const st = this.state(i), k = this.done(i), x = X + (i % 4) * B, y = Y + Math.floor(i / 4) * H, b = (u: number, dy: number, w: number, sw: number, sh: number, sd: number, col: V3, kind: number = S) => add('box', [x + u, y + 0.04 + dy, BACK + w], [sw, sh, sd], col, kind);
    this.cells[i] = st === 'r' ? this.on(18.3 + (i % 5) * 0.1) : 0;
    add('box', [x + B / 2, y - 0.19 + (i < 4 ? 0.1 : 0), F + 0.18], [B - 0.16, 0.19, 0.06], STATE[st], KIND.sign);
    const glazed = i === STORY ? clamp((this.hour - this.day.clean[0]) / (this.day.clean[1] - this.day.clean[0])) : i < 8 ? 1 : 0; // the windows
    for (let q = 0; q < 2; q++) if (glazed > (q + 0.6) / 2) { b(B / 2 - 0.45 + q * 0.9, 0.62, 0.02, 0.9, 1.46, 0.1, WHITE); b(B / 2 - 0.45 + q * 0.9, 0.7, 0.07, 0.74, 1.3, 0.04, c('#A9D4EE')); }
    const wall = i === STORY || i === PAINT || i === 8 ? k : i === 9 ? 0 : st === 'r' ? 1 : k * 0.6, floor = i === PAINT || i === 5 || i === 2 || i === 9 ? (i === PAINT ? 1 : k) : st === 'r' ? 1 : i === 4 ? k : 0;
    if (i === STORY) { if (this.hour >= this.day.clean[1]) for (const s of [-1, 1]) b(B / 2 + s * 0.97, 0.55, 0.12, 0.1, 1.6, 0.05, c('#FFF7E8')); }
    else if (wall > 0.02) for (const [u, w] of [[0.62, 1.12], [B - 0.62, 1.12]]) b(u, 0, 0.11, w, (H - 0.24) * Math.min(1, wall * 1.05), 0.03, COLOUR[i]);
    if (wall > 0.5 && i !== STORY) { b(B / 2, 0, 0.11, 1.8, 0.6, 0.03, COLOUR[i]); b(B / 2, 2.1, 0.11, 1.8, 0.4, 0.03, COLOUR[i]); }
    for (let q = 0; q < 12; q++) if (q / 12 < floor) b(0.55 + (q % 4) * 1, 0, 0.75 + Math.floor(q / 4) * 1.15, 0.97, 0.035, 1.12, i % 3 === 1 ? c('#E9E4DA') : q % 2 ? c('#D9AE7E') : c('#E0BA8D'));
    if (st === 'r' && i !== STORY) { // lived in, almost: a door, a radiator, a lamp
      b(0.62, 0.03, 0.15, 0.72, 1.75, 0.05, WHITE); add('cone', [x + 2.05, y + 2.08, BACK + 2.4], [0.5, 0.26, 0.5], WHITE, S); b(2.05, 2.28, 2.4, 0.025, 0.26, 0.025, DARK); add('puff', [x + 2.05, y + 2.08, BACK + 2.4], [0.1, 0.09, 0.1], LAMP, this.cells[i] > 0.5 ? KIND.lamp : S);
      if (this.hour > 14 || i < 4) { b(B / 2, 0.16, 0.2, 1.2, 0.42, 0.1, WHITE); }
    } else if (st === 'c' || i === STORY) {
      for (const s of [-0.24, 0.24]) b(3.2 + s, 0, 0.75, 0.06, 1.8, 0.06, GOLD); for (let q = 1; q < 6; q++) b(3.2, q * 0.3, 0.75, 0.5, 0.05, 0.06, GOLD);
      add('cylinder', [x + 0.8, y + 0.05, BACK + 2.9], [0.32, 0.34, 0.32], WHITE, S); add('cylinder', [x + 0.8, y + 0.39, BACK + 2.9], [0.27, 0.02, 0.27], i === PAINT ? COLOUR[i] : this.own, S); add('cylinder', [x + 1.2, y + 0.05, BACK + 3.1], [0.26, 0.28, 0.26], this.own, S);
      if (st === 'c' && i !== PAINT) for (let q = 0; q < 3; q++) b(3.4, q * 0.12, 2.9, 0.7, 0.1, 0.5, i % 3 === 1 ? c('#E9E4DA') : OAK);
    } else if (st === 'o') for (let q = 0; q < 4; q++) b(1.1 + (q % 2) * 0.02, q * 0.13, 1.6, 0.9, 0.11, 0.55, q % 2 ? c('#E9E4DA') : OAK);
    else { add('cone', [x + 1.1, y + 0.04, BACK + 1.6], [1.3, 0.5, 1], c('#CDB98F'), S); for (let q = 0; q < 3; q++) add('soft', [x + 2.9 + (q % 2) * 0.12, y + 0.04 + q * 0.2, BACK + 1.7], [0.75, 0.24, 0.5], q % 2 ? c('#D8D2C4') : SKYB, S); }
    void time;
  }
}
const BR = c('#D58D6A');
