// What every business has in common: one day that is a function of the hour, four people, places in one of four states,
// the visitor's colour and name. Each business builds its own world on it: hotel.ts, restaurant.ts, cleaning.ts, building.ts, service.ts.
import { hex, KIND, type Kit } from '../../lib/city/cities';
import type { Add, Live } from '../../lib/city/engine';
import type { V3 } from '../../lib/city/math';
import type { View } from '../../scripts/town';
import type { Act, Now, State } from '../day';
import { STAFF } from '../look';
import type { Choice } from '../plan';

export const S = KIND.stone, c = (h: string) => hex(h);
export const WHITE = c('#FFFFFF'), CREAM = c('#FBF3E4'), WOOD = c('#C99B6B'), OAK = c('#E2C29A'), DARK = c('#6B4B36'), INK = c('#24325F'), STEEL = c('#C9D2E0'), LEAF = c('#5FA36A'), POT = c('#D98F66'), GOLD = c('#F2B84B'), SKYB = c('#5DB5D6'), CORAL = c('#F2A07C'), BLACK = c('#2B2F45');
export const STATE: Record<State, V3> = { g: c('#33457F'), o: c('#F5A623'), c: c('#0A7BFF'), r: c('#22B35E') };
export const LAMP = c('#FFD9A0');
export const SKIN = ['#F2C9A5', '#D9A074', '#F6D5B8', '#A9714B', '#E8B88F'].map(c), HAIR = ['#5A3A28', '#2B2230', '#C98F4B', '#8A4B2C', '#D8D3CC', '#3A2A22'].map(c);
export const SHIRT = ['#F9CF62', '#FFFFFF', '#F2A07C', '#8CCBDD', '#A5D6B4', '#F6BFC6', '#EFE3D0', '#9DBDE6'].map(c), TROUSER = ['#3F4F78', '#C9B38C', '#6E7FA6', '#8B6F5A'].map(c);

/** The ground all of them stand on: the terrace over the beach. */
export const GROUND = 0.45, MID = 12.75;
export type Tip = { state: State; at: number; who: number | 'both' };
/** A line that carries a message: from where, to where, and how much it bends. */
export type Line = [from: V3, to: V3, bow: number];
export type Scene = 'hero' | 'h0' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'yours' | 'dawn';

export abstract class World implements Live {
  hour = 10; own: V3 = c('#0062DB'); /** The chapter on the screen. */ scene: Scene = 'hero'; protected choice: Choice;
  abstract cells: Float32Array; abstract house: Live['house']; abstract grid: Live['grid']; abstract lamp: V3;
  /** Where the camera stands in each chapter. */
  abstract views: Record<Scene, View>;
  /** The hours that go by while a chapter is on the screen. */
  abstract span: Record<Exclude<Scene, 'hero'>, [number, number]>;
  /** The first screen: the hour it opens at, and where the day stops by itself. */
  hero: [number, number] = [10.33, 16.4];
  /** Who has their name on in each chapter. */
  abstract crewIn: Partial<Record<Scene, number[]>>;
  /** How many places it has, and the one that speaks first: on a wide screen and on a phone. */
  abstract places: number; abstract first: [number, number];
  constructor(public text: () => { name: string }, choice: Choice) { this.choice = choice; }

  abstract shell(kit: Kit): void;
  abstract draw(add: Add, time: number): void;
  abstract plan(choice: Choice): void;
  abstract where(id: string): Now;
  abstract state(place: number): State;
  abstract tip(place: number): Tip;
  /** The corners of a place, for finding it on the screen: bottom left, bottom right, top right, top left. */
  abstract corners(place: number): V3[];
  /** Where Elena's words go, and what comes out of her notebook. */
  abstract said(): Line; abstract noted(): Line[];
  /** The lamps and the other lit things: how much each one shines. */
  protected on(at: number) { return Math.min(1, Math.max(0, (this.hour - at) / 0.12)); }

  /** The name, on its board. */
  abstract board: { p: V3; w: number; h: number };
  labels(g: CanvasRenderingContext2D) {
    const { name } = this.text(), font = getComputedStyle(document.body).fontFamily;
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 150; g.font = `600 ${size}px ${font}`; size = Math.min(size, (size * 960) / g.measureText(name).width); g.font = `600 ${size}px ${font}`;
    g.fillText(name, 512, 84);
  }
  get signs(): Live['signs'] { const { p, w, h } = this.board; return [{ p: [p[0], p[1] + h * 0.015, p[2] + 0.095], w: w * 0.95, h: h * 0.97, uv: [0, 0, 1024, 163], lit: 1 }]; }
  protected putBoard(add: Add, legs = 0.7) {
    const { p, w, h } = this.board;
    add('box', p, [w, h, 0.16], this.own, KIND.sign);
    if (legs) for (const s of [-0.4, 0.4]) add('box', [p[0] + s * w, p[1] - legs, p[2] - 0.05], [0.12, legs + 0.05, 0.12], STEEL, S);
  }

  /** One of the little people: legs, body, two arms and a head. `hat`: a cook's, or a helmet. */
  protected figure(put: Add, [x, y, z]: V3, look: number, staff: boolean, walk: number, t: number, act: Act, shirt: V3, hat?: 'cook' | 'helmet') {
    const step = walk ? Math.sin(t * 5) : 0, bob = walk ? Math.abs(step) * 0.04 : Math.sin(t) * 0.012, low = act === 'sit' ? 0.12 : 0, busy = act === 'clean' || act === 'fix' || act === 'serve', arm = busy ? 0.16 + Math.sin(t * 2.4) * 0.07 : 0.02;
    const skin = SKIN[(look * 2 + (staff ? 0 : 1)) % SKIN.length], hair = HAIR[(look * 5 + (staff ? 1 : 0)) % HAIR.length], legs = staff ? INK : TROUSER[look % TROUSER.length];
    for (const s of [-1, 1]) put('soft', [x + s * 0.1, y + Math.max(0, s * step) * 0.06, z + s * step * 0.12 + (low ? 0.12 : 0)], [0.15, 0.5 - low, low ? 0.36 : 0.18], legs, S);
    const b = y + 0.42 - low + bob;
    put('soft', [x, b, z], [0.42, 0.56, 0.3], shirt, S);
    if (staff && hat !== 'helmet') put('soft', [x, b - 0.03, z + 0.05], [0.3, 0.42, 0.25], WHITE, S);
    if (hat === 'helmet') for (const s of [-1, 1]) put('box', [x + s * 0.11, b + 0.05, z + 0.01], [0.06, 0.46, 0.31], c('#FFE27A'), S);
    for (const s of [-1, 1]) { put('soft', [x + s * 0.25, b + 0.1 + (busy ? 0.08 : 0), z + arm + s * (busy ? Math.sin(t * 2.4) * 0.06 : -step * 0.08)], [0.12, 0.42 - (busy ? 0.12 : 0), busy ? 0.3 : 0.14], shirt, S); put('puff', [x + s * 0.25, b + (busy ? 0.2 : 0.08), z + arm + (busy ? 0.17 : -s * step * 0.08)], [0.06, 0.06, 0.06], skin, S); }
    put('ball', [x, b + 0.76, z], [0.19, 0.21, 0.19], skin, S); put('ball', [x, b + 0.83, z - 0.045], [0.205, 0.19, 0.195], hair, S);
    if (look % 2 === (staff ? 0 : 1)) put('ball', [x, b + 0.7, z - 0.14], [0.17, 0.24, 0.11], hair, S);
    if (hat === 'cook') { put('cylinder', [x, b + 0.9, z - 0.02], [0.32, 0.12, 0.32], WHITE, S); put('puff', [x, b + 1.08, z - 0.02], [0.2, 0.12, 0.2], WHITE, S); }
    if (hat === 'helmet') { put('ball', [x, b + 0.87, z - 0.01], [0.23, 0.18, 0.23], GOLD, S); put('cylinder', [x, b + 0.86, z + 0.04], [0.5, 0.03, 0.52], GOLD, S); }
  }
  protected shirt(look: number, staff: boolean) { return staff ? c(STAFF[look]) : SHIRT[(look * 3) % SHIRT.length]; }
  /** Somebody where the day has them. */
  protected person(add: Add, who: Walker, n: Now, time: number, hat?: 'cook' | 'helmet') {
    if (!n.seen || n.size < 0.03) return;
    const [x, y, z] = n.p, k = n.size, t = time * (n.walk ? 2.2 : 1.3) + who.look * 1.9, sway = n.act === 'clean' && !n.walk ? Math.sin(time * 0.7 + who.look) * 0.4 : 0;
    const put: Add = (shape, p, s, col, kind) => add(shape, [x + p[0] * k, y + p[1] * k, z + p[2] * k], [s[0] * k, s[1] * k, s[2] * k], col, kind);
    this.figure(put, [sway, 0, 0], who.look, who.staff, n.walk, t, n.act, this.shirt(who.look, who.staff), hat);
    if (n.act === 'clean' && !n.walk) { put('box', [sway + 0.42, 0.04, 0.32], [0.045, 1.1, 0.045], WOOD, S); put('soft', [sway + 0.42, 0, 0.34], [0.52, 0.09, 0.22], WHITE, S); }
    if (who.bag && (n.walk || n.act === 'fix')) { put('soft', [sway - 0.42, 0.1, 0.1], [0.42, 0.28, 0.24], this.own, S); put('box', [sway - 0.42, 0.38, 0.1], [0.2, 0.09, 0.05], DARK, S); }
  }
  /** Elena's notebook, open. */
  protected notebook(add: Add, [x, y, z]: V3) {
    for (const s of [-1, 1]) add('box', [x + s * 0.125, y, z], [0.24, 0.02, 0.32], WHITE, S); add('box', [x, y - 0.008, z], [0.52, 0.015, 0.35], INK, S);
    for (let q = 0; q < 4; q++) add('box', [x + 0.125, y + 0.02, z - 0.1 + q * 0.065], [0.17, 0.004, 0.014], c('#5C7FD6'), S);
  }
  /** The van of the business, seen from the side; it goes to the right with `dir` 1. */
  protected van(add: Add, x: number, z: number, dir: number, col = this.own, k = 1) {
    const b = (u: number, y: number, w: number, h: number, d: number, col: V3, soft = false) => add(soft ? 'soft' : 'box', [x + u * dir * k, GROUND + y * k, z], [w * k, h * k, d * k], col, S);
    b(-0.45, 0.3, 2.5, 1.5, 1.35, col, true); b(1.15, 0.3, 1.3, 0.95, 1.33, col, true); b(0.95, 0.95, 0.95, 0.78, 1.25, col, true);
    b(1.15, 1.08, 0.62, 0.5, 1.3, c('#BFE0F2')); b(-0.45, 0.72, 2.1, 0.5, 1.37, WHITE); b(1.78, 0.5, 0.06, 0.18, 1.1, c('#FFF2C4'));
    for (const u of [-1, 1.1]) for (const s of [-1, 1]) { add('ball', [x + u * dir * k, GROUND + 0.32 * k, z + s * 0.6 * k], [0.33 * k, 0.33 * k, 0.12 * k], BLACK, S); add('ball', [x + u * dir * k, GROUND + 0.32 * k, z + s * 0.68 * k], [0.15 * k, 0.15 * k, 0.07 * k], STEEL, S); }
  }
  /** Little clouds that go up and vanish. */
  protected steam(add: Add, [x, y, z]: V3, time: number, n = 3, k = 1, col = WHITE) {
    for (let i = 0; i < n; i++) { const q = (time * 0.35 + i / n) % 1, r = Math.sin(q * Math.PI) * 0.13 * k; if (r > 0.01) add('puff', [x + Math.sin(q * 5 + i * 2) * 0.09 * k, y + q * 0.8 * k, z], [r, r, r], col, S); }
  }
  /** What has just been done well shines for a moment. */
  protected shine(add: Add, x: number, y: number, z: number, w: number, h: number, time: number) {
    for (let i = 0; i < 4; i++) { const q = (time * 0.5 + i * 0.27) % 1, r = Math.sin(q * Math.PI) * 0.09; if (r > 0.012) { const p: V3 = [x + w * ((i * 0.37 + 0.18) % 1), y + h * ((i * 0.53 + 0.3) % 1), z]; add('box', [p[0], p[1] - r, p[2]], [r * 0.35, r * 2, r * 0.35], WHITE, KIND.sign); add('box', [p[0], p[1] - r * 0.18, p[2]], [r * 2, r * 0.35, r * 0.35], WHITE, KIND.sign); } }
  }
  protected tap(add: Add, [x, y, z]: V3, time: number, fall = 0.62) { const q = (time * 0.9) % 1; add('puff', [x, y - q * q * fall, z], [0.035, 0.05, 0.035], c('#2FA8E0'), S); add('cylinder', [x, y - fall - 0.02, z + 0.05], [0.55, 0.015, 0.4], c('#7CCBEA'), S); }
}

/** The terrace, the flowers and the palms around whatever stands on it. */
export function terrace({ add, tree }: Kit, palms = true, flowers = true) {
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3) => add('box', [x, y, z], [w, h, d], col, S);
  box(MID - 1, 0, 1.6, 30.5, GROUND - 0.02, 14, c('#EFE4D0')); box(MID - 1, 0, 8.8, 30.9, GROUND - 0.16, 0.7, c('#E0D2B8'));
  if (palms) for (const [x, z, k] of [[-1.6, 3.2, 1.9], [23.9, 4.9, 1.9], [25.7, 1.4, 2.2]]) tree(x, z, k, 'palm');
  if (flowers) for (const [x, z] of [[2.6, 5.4], [22.9, 2.4]]) { add('ball', [x, GROUND + 0.3, z], [0.8, 0.6, 0.6], c('#E77FB0'), S); add('ball', [x + 0.6, GROUND + 0.2, z + 0.2], [0.6, 0.45, 0.5], c('#7FB27A'), S); }
}

/* ---------- people on their way, where there are no rooms to go through ---------- */

export type Stop = [from: number, to: number, at: V3 | null, act: Act];
export type Walker = { id: string; staff: boolean; look: number; bag?: boolean; stops: Stop[] };
export type Leg = { p: V3; seen?: boolean };
/** Where somebody is. `way` gives the points between two stops; `seen: false` hides the way from that point on. */
export function walk(who: Walker, h: number, way: (a: V3 | null, b: V3 | null, who: Walker) => Leg[], lasts = 0.4): Now {
  const { stops } = who, i = Math.max(0, stops.findLastIndex((s) => h >= s[0])), [a, b, at, act] = stops[i], next = stops[i + 1];
  const still: Now = { p: at ?? [0, -9, 0], seen: !!at, size: 1, walk: 0, dir: 0, act, k: Math.min(1, Math.max(0, (h - a) / (b - a))), ride: false, bag: false };
  if (!next) return still;
  const from = Math.min(next[0] - 0.05, Math.max(b, next[0] - lasts));
  if (h < from) return still;
  const legs = way(at, next[2], who), long = legs.slice(1).map((l, j) => Math.hypot(...l.p.map((v, d) => v - legs[j].p[d])) + 0.01), all = long.reduce((x, y) => x + y, 0), k = (h - from) / (next[0] - from);
  let s = k * all, j = 0; while (j < long.length - 1 && s > long[j]) s -= long[j++];
  const A = legs[j], B = legs[j + 1], q = Math.min(1, s / long[j]), p = A.p.map((v, d) => v + (B.p[d] - v) * q) as V3;
  return { p, seen: A.seen !== false, size: Math.min(1, at ? 1 : k / 0.14, next[2] ? 1 : (1 - k) / 0.14), walk: 1, dir: Math.sign(B.p[0] - A.p[0]), act: 'stand', k: 0, ride: false, bag: false };
}
