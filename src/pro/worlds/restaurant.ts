// The restaurant: a kitchen and a dining room open at the front, tables outside and on the roof. Twelve tables that are
// cleared, set, ready and full twice a day; the fish that arrives in the morning moves everything after it.
import { KIND, type Kit } from '../../lib/city/cities';
import type { Add, Live } from '../../lib/city/engine';
import { clamp, type V3 } from '../../lib/city/math';
import type { View } from '../../scripts/town';
import type { Act, Now, State } from '../day';
import { CHAINS, plan, type Choice, type Plan } from '../plan';
import { c, CORAL, DARK, GOLD, GROUND as Y, INK, LAMP, LEAF, MID, OAK, POT, S, SKYB, STATE, STEEL, terrace, walk, WHITE, WOOD, World, type Leg, type Line, type Scene, type Stop, type Tip, type Walker } from './world';

const X = 4, W = 17.5, F = 4, BACK = -1.4, D = F - BACK, H = 3.3, ROOF = Y + H, B = 3.5, WALL = X + 2 * B;
/** The tables: where they stand, how many sit there, and when the guests of lunch and of dinner come and go. */
type Table = { x: number; y: number; z: number; seats: number; long?: boolean; lunch?: [number, number]; dinner?: [number, number] };
const T: Table[] = [
  { x: 12.6, y: Y, z: 2.7, seats: 2, lunch: [13.1, 14.5], dinner: [20, 21.7] }, { x: 15.4, y: Y, z: 2.7, seats: 2, lunch: [13.4, 14.9], dinner: [20.4, 22.3] },
  { x: 13.6, y: Y, z: 0.3, seats: 2, lunch: [13.25, 14.7], dinner: [20.7, 23] }, { x: 16.4, y: Y, z: 0.2, seats: 2, dinner: [20.2, 22.6] },
  { x: 6.4, y: Y, z: 6.6, seats: 2, lunch: [13.05, 14.4], dinner: [19.9, 21.5] }, { x: 9.6, y: Y, z: 7, seats: 2, lunch: [13.6, 15.2], dinner: [20.6, 23] }, { x: 13, y: Y, z: 7, seats: 2, lunch: [13.5, 15], dinner: [20.1, 23] },
  { x: 6.3, y: ROOF, z: 2, seats: 2, dinner: [20.3, 23] }, { x: 9.5, y: ROOF, z: 1.7, seats: 2, lunch: [13.2, 15.1], dinner: [20, 23] }, { x: 12.7, y: ROOF, z: 2, seats: 2, lunch: [13.7, 15.3], dinner: [20.8, 23] }, { x: 15.9, y: ROOF, z: 1.7, seats: 2, dinner: [20.5, 23] },
  { x: 19.3, y: Y, z: 2.4, seats: 9, long: true, lunch: [13.3, 15.4], dinner: [20.2, 23] },
];
const BIG = 11, BROKEN = 1; // the chair of table 2
const chairs = (t: Table): [number, number][] => (t.long ? [[-1.05, -0.62], [-0.35, -0.62], [0.35, -0.62], [1.05, -0.62], [-1.05, 0.62], [-0.35, 0.62], [0.35, 0.62], [1.05, 0.62], [1.72, 0]] : [[-0.72, 0], [0.72, 0]]);
const STAIR: V3 = [20.7, ROOF, -0.4], FOOT: V3 = [20.7, Y, -0.4], AWAY: V3 = [-3, Y, 5.2], DOOR: V3 = [18, Y, 5];

/** From one place to another: along the front of the room, and up the stairs at the end. */
function way(a: V3 | null, b: V3 | null): Leg[] {
  if (!a) return b ? (b[1] > Y + 1 ? [{ p: AWAY }, { p: [FOOT[0], Y, 5.2] }, { p: FOOT, seen: false }, { p: STAIR }, { p: b }] : [{ p: AWAY }, { p: [b[0], Y, 5.2] }, { p: b }]) : [{ p: AWAY, seen: false }, { p: AWAY }];
  if (!b) return way(null, a).reverse().map((l, i, all) => ({ p: l.p, seen: all[i + 1]?.seen !== false || l.p !== STAIR }));
  if (Math.abs(a[1] - b[1]) > 1) { const up = b[1] > a[1], q = up ? [FOOT, STAIR] : [STAIR, FOOT]; return [{ p: a }, { p: [a[0], a[1], up ? 1.4 : 3] }, { p: q[0], seen: false }, { p: q[1] }, { p: b }]; }
  const aisle = a[1] > Y + 1 ? 3.3 : (a[0] < WALL) !== (b[0] < WALL) ? 4.4 : 1.45;
  return Math.abs(a[0] - b[0]) < 1.3 ? [{ p: a }, { p: b }] : [{ p: a }, { p: [a[0], a[1], aisle] }, { p: [b[0], b[1], aisle] }, { p: b }];
}

const VIEWS: Record<Scene, View> = {
  hero: { wide: { eye: [3, 11, 28], look: [12.8, 3.3, 1.5], fov: 0.49, hour: 10.3, shift: [0.38, 0.06] }, tall: { eye: [9, 11, 33], look: [12, 4.6, 2], fov: 0.68 } },
  h0: { wide: { eye: [6, 4.6, 14], look: [7.6, 1.7, 0.6], fov: 0.46, hour: 8.6, shift: [0.32, 0] }, tall: { eye: [7, 4.4, 14], look: [7.6, 1.6, 0.6], fov: 0.54 }, to: { wide: { eye: [5, 6, 19], look: [9.6, 2.4, 1] }, tall: { eye: [8, 6, 21], look: [9.4, 2, 1] } } },
  h1: { wide: { eye: [4, 6.4, 20], look: [9, 1.5, 2.6], fov: 0.46, hour: 11.4, shift: [0.36, 0] }, tall: { eye: [6.6, 6.4, 20], look: [8.2, 1.6, 2.6], fov: 0.6 } },
  h2: { wide: { eye: [15.4, 3.8, 11.6], look: [16, 1.3, 2.4], fov: 0.42, hour: 12.3, shift: [0.32, 0] }, tall: { eye: [16.8, 4, 13], look: [16.4, 1.2, 2.6], fov: 0.62 }, to: { wide: { eye: [9, 6.6, 20], look: [12, 1.7, 1.6] }, tall: { eye: [13.6, 7.4, 31], look: [13.6, 1.6, 1.6], fov: 0.62 } } },
  h3: { wide: { eye: [21, 4.4, 14.6], look: [18.6, 1.3, 2.6], fov: 0.46, hour: 13.4, shift: [0.32, 0] }, tall: { eye: [20, 4.6, 17], look: [19, 1.2, 2.6], fov: 0.6 } },
  h4: { wide: { eye: [10.6, 3.8, 9.8], look: [12.5, 1.2, 2.4], fov: 0.46, hour: 17.6, shift: [0.32, 0] }, tall: { eye: [12, 4, 10.6], look: [12.7, 1.1, 2.6], fov: 0.5 }, to: { wide: { eye: [7, 7, 22], look: [12.6, 2.3, 1.6] }, tall: { eye: [10, 7, 26], look: [12.6, 2, 1.6], fov: 0.62 } } },
  h5: { wide: { eye: [4, 6.4, 25], look: [13, 3.2, 1.4], fov: 0.48, hour: 21.6, shift: [0.32, 0] }, tall: { eye: [9, 7, 30], look: [12.6, 3, 1.4], fov: 0.6 }, to: { wide: { eye: [9, 10.4, 25], look: [12.2, 4, 0.6], shift: [0.4, 0] }, tall: { eye: [11, 11, 29], look: [12.2, 4, 0.8] } } },
  yours: { wide: { eye: [7, 9.4, 21.4], look: [12.4, 4.2, 1], fov: 0.6, hour: 17.6, shift: [0.44, 0.04] }, tall: { eye: [9, 9.6, 27], look: [11.5, 3.8, 1], fov: 0.66 } },
  dawn: { wide: { eye: [22, 7, 34], look: [12.6, 7, -10], fov: 0.6, hour: 31.7, shift: [0.16, -0.36] }, tall: { eye: [15, 8, 32], look: [12.4, 4.2, 0], fov: 0.7 } },
};

export class Restaurant extends World {
  cells = new Float32Array(5); house: Live['house'] = [X, Y, BACK, B, H, D]; grid: Live['grid'] = [5, 1]; lamp: V3 = [1.75, 2.35, 3];
  views = VIEWS; places = T.length; first: [number, number] = [BIG, 0]; hero: [number, number] = [12.95, 14.4];
  board = { p: [MID - 1.4, ROOF + 2.15, BACK + 0.2] as V3, w: 9.4, h: 1.5 };
  crewIn = { hero: [0, 1, 2, 3], h0: [0, 1], h1: [0, 1], h2: [1, 2], h3: [1], h4: [2], h5: [2] };
  span = { h0: [8.1, 9.3], h1: [10.85, 11.7], h2: [12.15, 12.35], h3: [13.12, 13.5], h4: [17.2, 17.8], h5: [20.6, 22], yours: [20.6, 20.6], dawn: [22, 22] } as World['span'];
  private day!: Plan; private crew: Walker[] = []; private diners: { who: Walker; t: number; at: [number, number]; big: boolean }[] = [];
  constructor(text: () => { name: string }) { super(text, { out: CHAINS.restaurant.out, two: false }); this.plan(this.choice); }

  plan(choice: Choice) {
    this.choice = choice;
    const p = this.day = plan(choice.out, choice.two, CHAINS.restaurant), wait = Math.max(0, p.prep[1] + 0.08 - 13.05);
    const at = (i: number, dx = 0, dz = 0.95): V3 => [T[i].x + dx, T[i].y, T[i].z + dz], set = (list: number[]): Stop[] => list.map((i, k) => { const d = (p.prep[1] - p.prep[0]) / list.length; return [p.prep[0] + k * d + 0.03, p.prep[0] + (k + 1) * d - 0.02, at(i), 'serve']; });
    const stove: V3 = [5.9, Y, 0.35], island: V3 = [8.6, Y, 1.45], bar: V3 = [18.2, Y, -0.3], desk: V3 = [10.4, Y, 4.6];
    const fix = p.prep[0] > 12.75 || p.prep[0] < 12.25 ? 12.45 : p.prep[1] + 0.05;
    const serve = (who: number, from: number, to: number, list: number[]): Stop[] => { const out: Stop[] = []; for (let h = from, k = who; h < to; h += 0.32, k++) out.push([h, h + 0.17, k % 2 ? [8.9, Y, 2.9] : at(list[(k >> 1) % list.length]), 'serve']); return out; };
    this.crew = [
      { id: 'giulia', staff: true, look: 0, stops: [[0, p.out - 0.1, island, 'serve'], [p.out + 0.12, p.clean[1] - 0.02, stove, 'serve'], [p.clean[1] + 0.12, 15.3, stove, 'serve'], [15.9, 17.9, null, 'gone'], [18.4, 99, stove, 'serve']] },
      { id: 'marco', staff: true, look: 1, stops: [[0, 9.6, [7.1, Y, 0.35], 'fix'], [10, p.out - 0.3, desk, 'stand'], [p.out - 0.05, p.out + 0.16, [4.6, Y, 5.6], 'serve'],
        ...(choice.two ? [[p.clean[0] + 0.12, p.clean[1] - 0.03, [7.2, Y, 0.35], 'serve']] as Stop[] : []),
        ...([[fix, fix + 0.16, at(BROKEN, 0.9, 0.5), 'fix'], ...set([0, 2, 3, BIG, 6])] as Stop[]).filter((s) => s[0] > p.clean[choice.two ? 1 : 0] - 0.05 || !choice.two).sort((a, b) => a[0] - b[0]),
        ...([[13.62 + wait, 14, [18.6, Y, 4.6], 'stand']] as Stop[]).filter((s) => s[0] < s[1]), ...serve(1, 14.1, 15.3, [0, 1, 2, BIG]), [15.8, 17.8, null, 'gone'], [18.6, 19.6, at(BIG, 0, 1.3), 'serve'], ...serve(1, 20, 23, [0, BIG, 1, 3])] },
      { id: 'elena', staff: true, look: 2, stops: [[0, 11.6, bar, 'stand'], [12, 12.62, at(BROKEN, 1.55, 0.55), 'stand'], [13, 15.4, DOOR, 'stand'], [16.3, 18.5, [T[0].x - 0.72, Y, T[0].z], 'sit'], [19.2, 20.6, DOOR, 'stand'], [21, 99, [18.4, ROOF, 2.7], 'stand']] },
      { id: 'sara', staff: true, look: 3, stops: [[0, p.prep[0] - 0.25, [9.7, Y, 0.5], 'serve'], ...set([4, 5, 10, 8, 7, 9]), ...serve(0, Math.max(13.4, p.prep[1] + 0.3), 15.3, [5, 9, 4, 8]), [15.8, 17.6, null, 'gone'], [18.2, 19.6, at(8), 'serve'], ...serve(0, 20.1, 23, [8, 5, 10, 7, 9])] },
    ];
    this.diners = T.flatMap((t, i) => chairs(t).map((q, j) => {
      const stops: Stop[] = [], sit: V3 = [t.x + q[0], t.y, t.z + q[1]]; let was = 0;
      for (const m of [t.lunch, t.dinner]) if (m) { const late = m === t.lunch ? wait : 0; stops.push([was, m[0] + late - 0.42, null, 'gone'], [m[0] + late + j * 0.012, m[1] + late, sit, 'sit']); was = m[1] + late + 0.4; }
      stops.push([was, 99, null, 'gone']);
      return { who: { id: `t${i}${j}`, staff: false, look: i * 3 + j, stops }, t: i, at: q, big: !!t.long };
    }));
  }
  where(id: string): Now { return walk(this.crew.find((q) => q.id === id)!, this.hour, way, 0.3); }
  private times(i: number) { const p = this.day, w = Math.max(0, p.prep[1] + 0.08 - 13.05), t = T[i], k = i / T.length, d = p.prep[1] - p.prep[0]; return { set: p.prep[0] + k * d * 0.7, ready: p.prep[0] + (0.3 + k * 0.7) * d, lunch: t.lunch?.map((h) => h + w), again: 18.6 + k * 0.9, dinner: t.dinner }; }
  state(i: number): State {
    const h = this.hour, t = this.times(i);
    if (h < t.set) return 'o'; if (h < t.ready) return 'c';
    if (t.lunch && h >= t.lunch[0] && h < t.lunch[1]) return 'g';
    if (h < (t.lunch?.[1] ?? 15.4)) return 'r'; if (h < t.again) return 'o'; if (h < t.again + 0.3) return 'c';
    return t.dinner && h >= t.dinner[0] ? (h < t.dinner[1] ? 'g' : 'o') : 'r';
  }
  tip(i: number): Tip { const h = this.hour, t = this.times(i), state = this.state(i), noon = h < (t.lunch?.[1] ?? 15.4); return { state, at: state === 'o' ? (noon ? t.set : t.again) : state === 'c' ? (noon ? t.ready : t.again + 0.3) : noon && t.lunch ? t.lunch[0] : t.dinner![0], who: noon ? (i === 4 || i === 5 || (i > 6 && i < BIG) ? 3 : 1) : i > 6 && i < BIG ? 3 : 1 }; }
  corners(i: number): V3[] { const t = T[i], w = t.long ? 1.9 : 1.15; return [[t.x - w, t.y, t.z + 0.4], [t.x + w, t.y, t.z + 0.4], [t.x + w, t.y + 1.3, t.z + 0.4], [t.x - w, t.y + 1.3, t.z + 0.4]]; }
  said(): Line { const E = this.where('elena').p, M = this.where('marco').p; return [[E[0], E[1] + 1.5, E[2]], [M[0], M[1] + 1.7, M[2]], 0.6]; }
  noted(): Line[] { return [[BIG, 1.2], [0, -4.6]].map(([i, dx]) => [[T[0].x - 0.3, Y + 0.7, T[0].z + 0.1], i === BIG ? [T[BIG].x - 1, Y + 0.8, T[BIG].z] : [T[0].x + dx, Y + 1.1, 1.3], 0.2]); }

  shell({ add, tree, rnd }: Kit) {
    const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, h, d], col, kind);
    terrace({ add, tree, rnd });
    // The box of the house: tiles in the kitchen, wood in the room, a roof to dine on.
    const CLAY = c('#F0C9A4'), TILE = c('#CFE6E6');
    box(X + B, Y, (BACK + F) / 2, 2 * B, 0.04, D, c('#E6EEF0')); box(WALL + 1.5 * B, Y, (BACK + F) / 2, 3 * B, 0.04, D, c('#D8A878'));
    for (let i = 0; i < 6; i++) box(WALL + 1.5 * B, Y + 0.035, BACK + 0.5 + i * 0.9, 3 * B, 0.012, 0.03, c('#BF8C5D'));
    for (let i = 0; i < 7; i++) box(X + 0.5 + i, Y + 0.035, (BACK + F) / 2, 0.03, 0.012, D, c('#CBD8DC'));
    box(MID, Y, BACK - 0.1, W + 0.3, H - 0.02, 0.2, CLAY); box(X + B, Y + 0.02, BACK + 0.02, 2 * B - 0.1, H - 0.2, 0.06, TILE); box(WALL + 1.5 * B, Y + 0.02, BACK + 0.02, 3 * B - 0.1, 1.05, 0.08, c('#7E9C86'));
    for (const s of [0, 1]) box(X + (s ? W + 0.09 : -0.09), Y, (BACK + F) / 2 - 0.05, 0.18, H, D + 0.1, CLAY);
    box(MID, ROOF - 0.18, (BACK + F) / 2 - 0.05, W + 0.44, 0.18, D + 0.35, WHITE);
    // Between the kitchen and the room: a wall with the pass in it.
    box(WALL, Y, BACK + 0.9, 0.14, H - 0.18, 1.8, CLAY); box(WALL, Y, BACK + 2.6, 0.16, 1.05, 1.6, CLAY); box(WALL, Y + 1.05, BACK + 2.6, 0.5, 0.07, 1.6, OAK); box(WALL, Y + 2.3, BACK + 2.6, 0.14, H - 2.48, 1.6, CLAY);
    for (let i = 0; i < 3; i++) { add('cylinder', [WALL, Y + 1.12, BACK + 2.1 + i * 0.5], [0.3, 0.03, 0.3], WHITE, S); add('puff', [WALL, Y + 1.17, BACK + 2.1 + i * 0.5], [0.1, 0.05, 0.1], [CORAL, LEAF, GOLD][i], S); }
    // The kitchen: stoves along the wall under the hood, shelves, the cold room, the island in the middle.
    box(X + 2.3, Y, BACK + 0.55, 3.6, 0.85, 0.85, STEEL); box(X + 2.3, Y + 0.85, BACK + 0.55, 3.7, 0.05, 0.92, c('#8E9BB0'));
    for (let i = 0; i < 2; i++) { box(X + 1.35 + i * 1.7, Y + 0.18, BACK + 0.99, 1.2, 0.48, 0.03, INK); box(X + 1.35 + i * 1.7, Y + 0.7, BACK + 1.02, 1, 0.04, 0.05, WHITE); }
    box(X + 2.3, Y + 2.1, BACK + 0.6, 3.4, 0.35, 0.95, STEEL); box(X + 2.3, Y + 2.45, BACK + 0.4, 1.2, 0.68, 0.6, STEEL);
    box(X + 5.4, Y, BACK + 0.5, 1.25, 2.1, 0.8, c('#EAF0F5')); box(X + 5.4, Y + 0.05, BACK + 0.92, 0.04, 2, 0.03, c('#A9B6C8')); for (const s of [-1, 1]) box(X + 5.4 + s * 0.14, Y + 0.9, BACK + 0.94, 0.05, 0.5, 0.05, STEEL);
    box(X + 4.6, Y, 2.35, 2.6, 0.8, 0.85, WHITE); box(X + 4.6, Y + 0.8, 2.35, 2.75, 0.06, 1, OAK);
    for (const y of [1.5, 1.95]) { box(X + 6.45, Y + y, BACK + 0.25, 0.8, 0.05, 0.4, WOOD); for (let i = 0; i < 3; i++) add('cylinder', [X + 6.2 + i * 0.25, Y + y + 0.05, BACK + 0.25], [0.17, 0.2 + (i % 2) * 0.07, 0.17], [CORAL, GOLD, LEAF][i], S); }
    // The bar, with its bottles, and the stairs up to the roof.
    box(17.7, Y, -0.75, 2.5, 1, 0.5, c('#3F6B5B')); box(17.7, Y + 1, -0.75, 2.65, 0.07, 0.66, OAK); add('soft', [18.5, Y + 1.07, -0.75], [0.36, 0.26, 0.06], INK, S);
    for (const y of [1.5, 2.05]) { box(17.4, Y + y, BACK + 0.2, 2.6, 0.05, 0.28, WOOD); for (let i = 0; i < 9; i++) add('cylinder', [16.25 + i * 0.29, Y + y + 0.05, BACK + 0.2], [0.11, 0.26 + (i % 3) * 0.05, 0.11], [c('#3F7D5A'), c('#8A3F4B'), c('#E8C36A'), c('#5C7FA8')][i % 4], S); }
    for (let i = 0; i < 8; i++) box(20.7, Y, BACK + 2.5 - i * 0.3, 1.3, 0.4 * (i + 1), 0.3, c('#E9DCC6'));
    for (const [i, col] of ['#7CC4D8', '#F2B07C', '#8FBF9A'].entries()) { box(12 + i * 1.35, Y + 1.5, BACK + 0.06, 0.95, 0.75, 0.05, WHITE); box(12 + i * 1.35, Y + 1.57, BACK + 0.09, 0.8, 0.61, 0.04, c(col)); }
    // What stands on the tables' side of things: tables; the chairs are drawn with the day.
    for (const t of T) {
      if (t.long) { add('soft', [t.x, t.y + 0.52, t.z], [3, 0.1, 0.8], WHITE, S); for (const s of [-1.1, 1.1]) box(t.x + s, t.y, t.z, 0.12, 0.52, 0.5, WOOD); }
      else { add('cylinder', [t.x, t.y + 0.54, t.z], [0.95, 0.06, 0.95], WHITE, S); add('cylinder', [t.x, t.y, t.z], [0.1, 0.54, 0.1], DARK, S); }
    }
    // The roof: a parapet, pots, a pergola with its lights.
    for (const s of [-1, 1]) box(MID + s * (W / 2 + 0.12), ROOF, (BACK + F) / 2 - 0.05, 0.14, 0.42, D + 0.3, WHITE); box(MID, ROOF, BACK - 0.12, W + 0.36, 0.42, 0.14, WHITE);
    for (let i = 0; i <= 10; i++) box(X + (i * W) / 10, ROOF, F + 0.05, 0.05, 0.55, 0.05, STEEL); box(MID, ROOF + 0.55, F + 0.05, W + 0.1, 0.05, 0.06, STEEL);
    for (const x of [X + 0.6, MID, X + W - 0.6]) for (const z of [BACK + 0.9, F - 0.35]) box(x, ROOF, z, 0.09, 1.95, 0.09, WHITE);
    for (const z of [BACK + 0.9, F - 0.35]) box(MID, ROOF + 1.92, z, W - 1, 0.07, 0.07, WHITE);
    for (let i = 0; i < 26; i++) for (const z of [F - 0.35]) add('puff', [X + 0.8 + i * 0.635, ROOF + 1.84 - Math.sin(((i % 13) / 12) * Math.PI) * 0.24, z], [0.06, 0.06, 0.06], LAMP, KIND.lamp);
    for (const [x, z] of [[X + 0.5, F - 1], [X + 0.6, BACK + 0.5], [X + W - 0.5, F - 0.7], [MID, BACK + 0.5]]) { add('cylinder', [x, ROOF, z], [0.46, 0.42, 0.46], POT, S); add('ball', [x, ROOF + 0.85, z], [0.42, 0.55, 0.42], LEAF, S); }
    // Outside: the menu, olive trees in pots, the low hedge towards the sea.
    box(20.9, Y, 5, 0.7, 1.15, 0.08, DARK); box(20.9, Y + 0.3, 5.05, 0.56, 0.75, 0.04, c('#2F4A44')); for (let i = 0; i < 4; i++) box(20.9, Y + 0.45 + i * 0.14, 5.075, 0.36, 0.03, 0.02, WHITE);
    for (const x of [4.2, 22.4]) { add('cylinder', [x, Y, 7.9], [0.7, 0.5, 0.7], POT, S); add('ball', [x, Y + 1.1, 7.9], [0.62, 0.72, 0.62], c('#8FAE84'), S); }
  }

  draw(add: Add, time: number) {
    const h = this.hour, p = this.day, own = this.own, cooking = (h > p.clean[0] + 0.05 && h < 15.2) || h > 18.6, open = this.on(18.3);
    this.cells.fill(Math.max(open, 0)); if (cooking || h < 11) this.cells[0] = this.cells[1] = Math.max(open, 0.3);
    // The awning, the band and the board carry the visitor's colour.
    for (let i = 0; i < 10; i++) add('box', [X + 0.875 + i * 1.75, ROOF - 0.42, F + 0.5], [1.75, 0.16, 1.1], i % 2 ? WHITE : own, S);
    for (let i = 0; i < 10; i++) add('box', [X + 0.875 + i * 1.75, ROOF - 0.72, F + 1.02], [1.75, 0.32, 0.06], i % 2 ? WHITE : own, S);
    this.putBoard(add, 1.8);
    // The parasols open for the guests, at lunch and at dinner.
    const up = clamp((h - 12.6) / 0.15) * clamp((16.4 - h) / 0.15) + clamp((h - 18.6) / 0.15);
    for (const i of [4, 5, 6]) { const t = T[i], w = 0.34 + up * 2.16; add('box', [t.x, t.y, t.z - 0.5], [0.07, 2.1, 0.07], WOOD, S); add('cone', [t.x, t.y + 1 + up * 0.95, t.z - 0.5], [w, 1.4 - up * 0.9, w], own, S); add('cone', [t.x, t.y + 2.2 + up * 0.12, t.z - 0.5], [0.2 + up * 0.5, 0.2, 0.2 + up * 0.5], WHITE, S); }
    for (const [x, z] of [[5.9, 2.2], [8.6, 2.2], [12.6, 2.4], [15.4, 2.4], [18.5, 2.3], [20, 2.3]]) { add('cone', [x, Y + 2.05, z], [0.55, 0.3, 0.55], own, S); add('box', [x, Y + 2.3, z], [0.025, 0.85, 0.025], DARK, S); add('puff', [x, Y + 2.05, z], [0.11, 0.1, 0.11], LAMP, open > 0.5 ? KIND.lamp : S); }

    // The kitchen at work.
    const pots: [number, number, number][] = [[5.2, 0.42, 0], [6, 0.36, 1], [6.8, 0.46, 2], [7.4, 0.3, 3]];
    for (const [x, w, i] of pots) { add('cylinder', [x, Y + 0.9, BACK + 0.55], [w, 0.24 + (i % 2) * 0.1, w], i % 2 ? CORAL : c('#8E9BB0'), S); if (cooking) { this.steam(add, [x, Y + 1.25, BACK + 0.6], time + i, 3); add('puff', [x, Y + 0.9, BACK + 0.92], [w * 0.4, 0.05, 0.05], c('#FFB24A'), KIND.lamp); } }
    const fish = h >= p.out + 0.1 && h < p.clean[1];
    for (let i = 0; i < 3; i++) if (fish) { add('box', [7.75 + i * 0.85, Y + 0.86, 2.35], [0.7, 0.16, 0.6], c('#DDEFF7'), S); if (h < p.clean[0] + ((i + 1) / 3) * (p.clean[1] - p.clean[0])) for (const q of [-0.13, 0.13]) { add('puff', [7.75 + i * 0.85, Y + 1.06, 2.35 + q], [0.26, 0.07, 0.09], c('#7FA3C4'), S); add('box', [8.02 + i * 0.85, Y + 1.0, 2.35 + q], [0.08, 0.1, 0.12], c('#7FA3C4'), S); } }
    if (!fish) { add('box', [8.2, Y + 0.86, 2.35], [0.8, 0.05, 0.5], WOOD, S); for (let i = 0; i < 3; i++) add('puff', [9.1 + i * 0.24, Y + 0.95, 2.3], [0.13, 0.12, 0.13], [c('#E4604E'), LEAF, GOLD][i], S); }
    // The one who brings the fish: the van comes, unloads and goes.
    const q = (h - (p.out - 0.4)) / 0.34, g = (h - (p.out + 0.35)) / 0.45, vx = q < 0 ? null : q < 1 ? -14 + 15.6 * (1 - Math.pow(1 - q, 2)) : g < 0 ? 1.6 : g < 1 ? 1.6 - 16 * g * g : null;
    if (vx !== null) { this.van(add, vx, 6.6, g > 0 ? -1 : 1, c('#7FB8D6')); if (q >= 1 && g < 0) for (let i = 0; i < 2; i++) add('box', [3.9, Y + i * 0.3, 5.9], [0.8, 0.26, 0.6], i ? c('#DDEFF7') : c('#C4E0EC'), S); }

    // The tables, as the day has left them: bare, being set, ready, full.
    T.forEach((t, i) => {
      const st = this.state(i), full = st === 'g', laid = st === 'r' || full, mess = st === 'o' && h > 14, broken = i === BROKEN && h < this.mended;
      if (t.long) add('box', [t.x, t.y + 0.05, t.z + 1.02], [3.3, 0.05, 0.12], STATE[st], KIND.sign); else add('cylinder', [t.x, t.y + 0.045, t.z], [2.15, 0.025, 2.15], STATE[st], KIND.sign);
      if (!t.long) add('cylinder', [t.x, t.y + 0.05, t.z], [1.93, 0.03, 1.93], t.y > Y + 1 ? c('#F1EDE4') : i > 3 ? c('#EFE4D0') : c('#D8A878'), S);
      chairs(t).forEach(([u, w], j) => {
        const bad = broken && j === 1, x = t.x + u * (t.long ? 1 : 1.02) + (bad ? 0.28 : 0), z = t.z + w * 1.05, side = t.long && u < 1.5 ? 0 : Math.sign(u);
        add('soft', [x, t.y + (bad ? 0.1 : 0.28), z], [0.4, 0.09, 0.4], bad ? GOLD : own, S);
        if (side) add('soft', [x + side * 0.19, t.y + (bad ? 0.16 : 0.3), z], [0.08, bad ? 0.42 : 0.55, 0.38], bad ? GOLD : own, S); else add('soft', [x, t.y + 0.3, z + Math.sign(w) * 0.19], [0.38, 0.5, 0.08], own, S);
        for (const [a, b] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) if (!bad || a < 0) add('box', [x + a, t.y, z + b], [0.05, bad ? 0.12 : 0.3, 0.05], DARK, S);
        if (bad) add('box', [x + 0.42, t.y + 0.01, z + 0.35], [0.4, 0.05, 0.05], DARK, S);
        const px = t.x + u * (t.long ? (u > 1.5 ? 0.76 : 1) : 0.42), pz = t.z + w * 0.42, top = t.y + (t.long ? 0.62 : 0.6);
        if (laid || mess || (st === 'c' && j % 2 === 0)) {
          add('cylinder', [px, top, pz], [0.27, 0.02, 0.27], mess ? c('#E8DCC8') : c('#CFE3EE'), S);
          if (full) add('puff', [px, top + 0.04, pz], [0.09, 0.05, 0.09], [CORAL, LEAF, GOLD][(i + j) % 3], S);
          add('cylinder', [px + 0.05, top, pz - 0.17 * (w > 0 ? 1 : -1)], [0.065, 0.13, 0.065], full ? c('#D98A8F') : SKYB, S);
        }
        if (mess && j === 0) add('soft', [t.x + 0.1, top, t.z + 0.12], [0.24, 0.08, 0.2], WHITE, S);
      });
      if (laid) { add('cylinder', [t.x, t.y + 0.6, t.z], [0.08, 0.13, 0.08], WHITE, S); add('puff', [t.x, t.y + 0.79, t.z], [0.075, 0.075, 0.075], c('#EE9CC0'), S); if (h > 19) add('puff', [t.x + 0.16, t.y + 0.68, t.z + 0.05], [0.05, 0.07, 0.05], LAMP, KIND.lamp); }
    });
    if (h > 16.2 && h < 18.7) this.notebook(add, [T[0].x - 0.12, Y + 0.61, T[0].z + 0.16]);
    for (const w of this.crew) { const n = this.where(w.id); this.person(add, w, n, time, w.look === 0 ? 'cook' : undefined); if (w.look % 2 && n.walk && this.serving) { add('cylinder', [n.p[0], n.p[1] + 0.86, n.p[2] + 0.36], [0.42, 0.03, 0.42], STEEL, S); add('puff', [n.p[0], n.p[1] + 0.94, n.p[2] + 0.36], [0.11, 0.07, 0.11], CORAL, S); } }
    for (const d of this.diners) { const n = walk(d.who, h, way, 0.42); if (n.seen) this.person(add, d.who, n.act === 'sit' ? { ...n, p: [n.p[0], n.p[1] + 0.14, n.p[2]] } : { ...n, p: [n.p[0] + d.at[0] * 0.5, n.p[1], n.p[2] + d.at[1] * 0.7] }, time); }
  }
  private get serving() { return (this.hour > 13.2 && this.hour < 15.6) || this.hour > 19.8; }
  private get mended() { return this.crew[1].stops.find((s) => (s[3] as Act) === 'fix' && s[0] > 11)?.[1] ?? 12.6; }
}
