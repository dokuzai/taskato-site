// The building of the story, open at the front like a doll's house. `shell` is what never moves; `Life` draws the rest
// at a given hour: furniture, people, the lift, the colour and the name of the visitor's business.
import { hex, KIND, type Kit } from '../lib/city/cities';
import type { Add, Live } from '../lib/city/engine';
import type { V3 } from '../lib/city/math';
import { HOTEL as H, lamps, people, point, ROOMS, SEAT, stateOf, TABLES, turns, whereIs, type Choice, type Now, type Person, type State, type Turn } from './day';
import { STAFF } from './look';

const { x: X, y: Y, front: F, bay: B, floor: FH, deep: D } = H, BACK = F - D, W = H.bays * B, TOP = Y + H.floors * FH, MID = X + W / 2;
const S = KIND.stone, c = (h: string) => hex(h);
const WHITE = c('#FFFFFF'), CREAM = c('#FBF3E4'), WOOD = c('#C99B6B'), OAK = c('#E2C29A'), DARK = c('#6B4B36'), INK = c('#24325F'), STEEL = c('#C9D2E0'), LEAF = c('#5FA36A'), POT = c('#D98F66');
const PAINT = ['#F7E3C6', '#CFE3EE', '#DCE8CF', '#F4D6C6', '#E3DAF0', '#FBEBC2', '#CDE6E0', '#F6DDD8', '#D7E1F3', '#EFE3D0', '#D5E9D2', '#F9E0BE'].map(c);

/* ---------- what never moves ---------- */

export function shell({ add, tree }: Kit) {
  const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: V3, kind: number = S) => add('box', [x, y, z], [w, h, d], col, kind);
  // The terrace it stands on, the pool and the steps down to the sand.
  box(MID - 1, 0, 1.6, W + 13, Y - 0.02, 14, c('#EFE4D0')); box(MID - 1, 0, 8.8, W + 13.4, Y - 0.16, 0.7, c('#E0D2B8'));
  box(MID + 4.4, Y - 0.02, 6.6, 7.6, 0.1, 2.5, WHITE); box(MID + 4.4, Y + 0.02, 6.6, 7, 0.08, 1.95, c('#3FC0DC'));
  for (const [i, x] of [-1.2, 0.2].entries()) { add('soft', [MID + x, Y, 6.9], [0.6, 0.3, 1.5], WHITE, S); add('soft', [MID + x, Y + 0.24, 6.3], [0.6, 0.36, 0.4], WHITE, S); if (!i) box(MID - 0.5, Y, 6.4, 0.07, 1.7, 0.07, WOOD); }
  // Slabs and walls: the front is missing, that is the point.
  for (let f = 0; f <= H.floors; f++) box(MID, Y + f * FH - 0.16, (BACK + F) / 2 - 0.65, W + 0.36, 0.16, D + 1.5, WHITE, KIND.plain + S);
  box(MID, Y, BACK - 1.45, W + 0.3, H.floors * FH - 0.05, 0.2, CREAM, KIND.wall); // a little inside the slabs and the side walls: two faces on one plane flicker
  for (const s of [0, 1]) box(X + (s ? W + 0.09 : -0.09), Y, (BACK + F) / 2 - 0.7, 0.18, H.floors * FH, D + 1.4, WHITE);
  for (let f = 0; f < H.floors; f++) {
    const y = Y + f * FH, h = FH - 0.16;
    for (let b = 1; b < H.bays; b++) if (f || b !== 1) box(X + b * B, y, BACK + D / 2, 0.12, h, D, WHITE);
    for (let b = 0; b < H.bays; b++) {
      const r = ROOMS.findIndex((q) => q.f === f && q.b === b), x = X + b * B;
      box(x + B / 2, y, BACK - 0.06, B, h, 0.12, r >= 0 ? PAINT[r] : b === 2 ? c('#EDE7DA') : f ? CREAM : b < 2 ? c('#F6D9B5') : b === 3 ? c('#C9DDE8') : c('#DDEBDD'));
      box(x + B / 2, y, BACK + D / 2, B - 0.12, 0.03, D, f === 0 ? c('#E9DCC6') : b === 2 ? c('#E5DAC8') : c('#DDB68A')); // the floor
      if (r >= 0) { // the bathroom at the back on the right
        box(x + 2.55, y, BACK + 0.95, 0.07, h, 1.9, WHITE); box(x + 3, y + 0.03, BACK + 0.02, 0.9, h - 0.03, 0.05, c('#8CC6D2')); box(x + 3, y + 0.03, BACK + 0.95, 0.88, 0.02, 1.9, c('#BFDDE2'));
      }
      if (b !== 2) box(x + (r >= 0 ? 2.12 : 2.75), y + 0.03, BACK + 0.02, 0.68, 1.6, 0.05, c('#A9764F')); // the door
      if (r >= 0) { box(x + B / 2, y, F + 0.02, B - 0.5, 0.05, 0.05, STEEL); }
    }
  }
  // Ground floor: breakfast on the left.
  const g = (b: number, u: number, w: number, y = 0): V3 => { const p = point({ f: 0, b, u, w }); return [p[0], p[1] + y, p[2]]; };
  for (const { b, u, w } of TABLES) {
    add('cylinder', g(b, u, w, 0.55), [0.85, 0.06, 0.85], WHITE, S); add('cylinder', g(b, u, w), [0.1, 0.55, 0.1], WOOD, S);
    for (const s of [-1, 1]) { add('soft', g(b, u + s * SEAT, w - 0.05, 0.12), [0.36, 0.1, 0.32], WOOD, S); add('soft', g(b, u + s * SEAT, w - 0.25, 0.14), [0.36, 0.6, 0.07], WOOD, S); box(...g(b, u + s * SEAT, w - 0.05), 0.2, 0.14, 0.2, DARK); }
    add('soft', g(b, u - 0.12, w + 0.05, 0.61), [0.2, 0.05, 0.2], c('#F2B84B'), S); add('cylinder', g(b, u + 0.14, w - 0.1, 0.61), [0.09, 0.11, 0.09], c('#5DB5D6'), S);
  }
  box(...g(1, 2.2, 0.55), 1.9, 0.75, 0.55, OAK); box(...g(1, 2.2, 0.55, 0.75), 2, 0.06, 0.65, WHITE);
  add('soft', g(1, 1.55, 0.5, 0.81), [0.42, 0.42, 0.34], STEEL, S); add('soft', g(1, 2.15, 0.6, 0.81), [0.5, 0.12, 0.26], c('#D99A57'), S); add('cylinder', g(1, 2.8, 0.55, 0.81), [0.3, 0.1, 0.3], c('#F2A07C'), S);
  for (const y of [1.35, 1.75]) { box(...g(1, 1.4, 0.15, y), 1.7, 0.05, 0.25, WOOD); for (let i = 0; i < 6; i++) add('cylinder', g(1, 0.75 + i * 0.26, 0.17, y + 0.05), [0.12, 0.14 + (i % 3) * 0.04, 0.12], [WHITE, c('#8CCBDD'), c('#F9CF62')][i % 3], S); }
  // The desk, with the keys behind it.
  box(...g(3, 1.6, 1.75), 2, 0.8, 0.5, c('#3D6E8C')); box(...g(3, 1.6, 1.75, 0.8), 2.15, 0.07, 0.62, OAK); add('soft', g(3, 0.95, 1.75, 0.87), [0.34, 0.26, 0.06], INK, S);
  add('puff', g(3, 2.35, 1.8, 0.95), [0.09, 0.09, 0.09], c('#F2B84B'), S);
  box(...g(3, 1.4, 0.05, 0.95), 1.5, 0.85, 0.08, WOOD); for (let i = 0; i < 12; i++) box(...g(3, 0.86 + (i % 4) * 0.36, 0.12, 1.55 - Math.floor(i / 4) * 0.26), 0.08, 0.15, 0.05, c('#FFD467'));
  // The laundry.
  for (const u of [0.55, 1.35]) { add('soft', g(4, u, 0.55), [0.74, 0.9, 0.7], WHITE, S); add('ball', g(4, u, 0.88, 0.45), [0.23, 0.23, 0.05], c('#5C7FA8'), S); add('ball', g(4, u, 0.9, 0.45), [0.16, 0.16, 0.05], c('#A9CBE6'), S); }
  for (const y of [1.15, 1.6]) { box(...g(4, 1.1, 0.3, y), 1.9, 0.05, 0.5, WOOD); for (let i = 0; i < 4; i++) add('soft', g(4, 0.42 + i * 0.46, 0.3, y + 0.05), [0.38, 0.22 + (i % 2) * 0.1, 0.4], [WHITE, c('#CFE3EE'), WHITE, c('#F9DDC4')][i], S); }
  // The landings, with the shaft of the lift.
  for (let f = 0; f < H.floors; f++) {
    const q = (u: number, w: number, y = 0): V3 => { const p = point({ f, b: 2, u, w }); return [p[0], p[1] + y, p[2]]; };
    box(...q(2.62, 0.3), 1.3, FH - 0.16, 0.06, c('#9FB4CC')); for (const u of [1.98, 3.26]) box(...q(u, 1.5), 0.06, FH - 0.16, 0.06, STEEL);
    box(...q(2.62, 1.5, FH - 0.3), 1.3, 0.12, 0.06, STEEL);
    add('cylinder', q(0.6, 0.6), [0.42, 0.4, 0.42], POT, S); add('ball', q(0.6, 0.6, 0.85), [0.36, 0.55, 0.36], LEAF, S);
    if (f) { add('soft', q(1.05, 2.5), [1.1, 0.34, 0.5], c('#7FA8C9'), S); add('soft', q(1.05, 2.25, 0.2), [1.1, 0.45, 0.16], c('#7FA8C9'), S); }
  }
  // The roof: a parapet, a pergola with lights, and somewhere to sit at the end of the day.
  box(MID, TOP - 0.02, BACK - 1.45, W + 0.36, 0.45, 0.16, WHITE); for (const s of [-1, 1]) box(MID + s * (W / 2 + 0.09), TOP, (BACK + F) / 2 - 0.7, 0.18, 0.45, D + 1.4, WHITE);
  const px = X + 3.4 * B; for (const u of [0, 4.6]) for (const w of [0.4, 3]) box(px + u, TOP, BACK + w, 0.1, 1.9, 0.1, WHITE);
  for (let i = 0; i < 9; i++) box(px + i * 0.575, TOP + 1.9, BACK + 1.7, 0.08, 0.1, 3, WHITE);
  for (let i = 0; i < 12; i++) add('puff', [px + 0.2 + i * 0.385, TOP + 1.72 - Math.sin(((i % 6) / 5) * Math.PI) * 0.16, BACK + 3.05], [0.055, 0.055, 0.055], c('#FFD9A0'), KIND.lamp);
  add('soft', [px + 3.1, TOP, BACK + 1.2], [2, 0.36, 0.7], WHITE, S); add('soft', [px + 3.1, TOP + 0.2, BACK + 0.85], [2, 0.5, 0.2], WHITE, S); add('cylinder', [px + 2.9, TOP, BACK + 2.2], [0.7, 0.32, 0.7], WOOD, S);
  for (const [x, z] of [[X + 0.5, BACK + 3], [X + 1.1, BACK + 0.4], [X + W - 0.4, BACK + 3.1]]) { add('cylinder', [x, TOP, z], [0.46, 0.42, 0.46], POT, S); add('ball', [x, TOP + 0.85, z], [0.42, 0.55, 0.42], LEAF, S); }
  for (const [x, z, k] of [[X - 5.6, 3.2, 1.9], [X + W + 2.4, 4.9, 1.9], [X + W + 4.2, 1.4, 2.2]]) tree(x, z, k, 'palm');
  for (const [x, z] of [[X - 1, 4.9], [X - 1.8, 2.6], [X + W + 1.2, 3.2], [X + W + 1.6, 6.6]]) { add('ball', [x, Y + 0.3, z], [0.8, 0.6, 0.6], c('#E77FB0'), S); add('ball', [x + 0.6, Y + 0.2, z + 0.2], [0.6, 0.45, 0.5], c('#7FB27A'), S); }
}

/* ---------- what lives in it ---------- */

const SKIN = ['#F2C9A5', '#D9A074', '#F6D5B8', '#A9714B', '#E8B88F'].map(c), HAIR = ['#5A3A28', '#2B2230', '#C98F4B', '#8A4B2C', '#D8D3CC', '#3A2A22'].map(c);
const SHIRT = ['#F9CF62', '#FFFFFF', '#F2A07C', '#8CCBDD', '#A5D6B4', '#F6BFC6', '#EFE3D0', '#9DBDE6'].map(c), TROUSER = ['#3F4F78', '#C9B38C', '#6E7FA6', '#8B6F5A'].map(c);
const STATE: Record<State, V3> = { g: c('#33457F'), o: c('#F5A623'), c: c('#0A7BFF'), r: c('#22B35E') };
const LAMP = c('#FFD9A0');
export type Trade = 0 | 1 | 2 | 3 | 4 | 5;

export class Life implements Live {
  cells = new Float32Array(H.floors * H.bays);
  house: Live['house'] = [X, Y, BACK, B, FH, D];
  hour = 10; own: V3 = c('#0062DB'); trade: Trade = 0; drip = false;
  /** How far each floor has got from the last trade to this one: it is drawn a moment smaller and then lands. */
  private since = -9; private clock = 0;
  private choice: Choice = { out: 12, two: false };
  list: Turn[] = turns(this.choice);
  crew: Person[] = people(this.choice);
  constructor(public text: () => { name: string }) {}

  plan(choice: Choice) { this.choice = choice; this.list = turns(choice); this.crew = people(choice); }
  as(trade: Trade) { if (trade !== this.trade) { if ((trade > 1 || this.trade > 1)) this.since = this.clock; this.trade = trade; } }
  where(id: string): Now { return whereIs(this.crew.find((q) => q.id === id)!, this.hour); }
  state(room: number): State { return stateOf(ROOMS[room].n, this.hour, this.list); }

  draw(add: Add, time: number) {
    this.clock = time;
    lamps(this.hour, this.list, this.cells);
    const plain = this.trade < 2;
    if (!plain) for (let i = 0; i < 20; i++) this.cells[i] = Math.max(this.cells[i], this.hour > 18.4 ? 1 : 0);
    ROOMS.forEach((r, i) => {
      const x = X + r.b * B, y = Y + r.f * FH + 0.03, st = this.state(i), late = time - this.since - (r.f - 1) * 0.12 - r.b * 0.05;
      const k = late < 0 ? 0 : late > 0.7 ? 1 : 1 - Math.pow(1 - late / 0.7, 3) * Math.cos(late * 9); // it lands with a little bounce
      const put: Add = (shape, p, s, col, kind) => add(shape, [x + p[0], y + p[1] * k, BACK + p[2]], [s[0], s[1] * k, s[2]], col, kind);
      if (plain) this.flat(put, i, r.n, st, time); else this.other(put, i, time);
      add('box', [x + B / 2, Y + r.f * FH - 0.17, F + 0.12], [B - 0.16, 0.19, 0.06], plain ? STATE[st] : this.own, KIND.sign);
      add('cone', [x + 1.5, y + FH - 0.72, BACK + 1.9], [0.46, 0.26, 0.46], WHITE, S); add('box', [x + 1.5, y + FH - 0.46, BACK + 1.9], [0.025, 0.28, 0.025], DARK, S);
      add('puff', [x + 1.5, y + FH - 0.72, BACK + 1.9], [0.1, 0.09, 0.1], LAMP, this.cells[r.f * H.bays + r.b] > 0.5 ? KIND.lamp : S);
    });
    for (const b of [0, 1, 3, 4]) for (const u of b < 2 ? [0.95, 2.4] : [1.7]) { add('cone', [X + b * B + u, Y + 1.72, BACK + 2.1], [0.5, 0.26, 0.5], this.own, S); add('box', [X + b * B + u, Y + 1.98, BACK + 2.1], [0.025, 0.28, 0.025], DARK, S); }
    // The visitor's colour: the band over the ground floor, the board on the roof, the parasols.
    add('box', [MID, Y + FH - 0.17, F + 0.13], [W + 0.4, 0.2, 0.08], this.own, KIND.sign);
    add('box', [MID - 2.6, TOP + 0.62, F - 0.25], [9.9, 1.55, 0.16], this.own, KIND.sign);
    for (const s of [-4, 4]) add('box', [MID - 2.6 + s, TOP - 0.02, F - 0.3], [0.12, 0.7, 0.12], STEEL, S);
    for (const [x, z, y] of [[MID - 0.5, 6.4, Y], [X + 2.2, BACK + 1.6, TOP], [X + 5.6, BACK + 1.2, TOP]]) { add('box', [x, y, z], [0.07, 1.8, 0.07], WOOD, S); add('cone', [x, y + 1.55, z], [2.1, 0.5, 2.1], this.own, S); add('cone', [x, y + 1.9, z], [0.7, 0.18, 0.7], WHITE, S); }

    if (this.hour > 16 && this.hour < 20.3) { // the notebook, open on the breakfast table, and the phone over it
      const [nx, ny, nz] = NOTEBOOK; for (const s of [-1, 1]) add('box', [nx + s * 0.125, ny, nz], [0.24, 0.02, 0.32], WHITE, S); add('box', [nx, ny - 0.008, nz], [0.52, 0.015, 0.35], INK, S);
      for (let q = 0; q < 4; q++) add('box', [nx + 0.125, ny + 0.02, nz - 0.1 + q * 0.065], [0.17, 0.004, 0.014], c('#5C7FD6'), S);
    }
    let cabin: number | null = null;
    const seen = this.crew.map((who) => ({ who, n: whereIs(who, this.hour) })).filter(({ n }) => n.seen && n.size > 0.02);
    for (const { who, n } of seen) {
      if (!plain && n.p[1] > Y + 1 && n.p[1] < TOP - 0.5) continue; // the other trades have their own people
      if (n.ride) { cabin ??= n.p[1]; if (Math.abs(n.p[1] - cabin) > 0.2) continue; }
      this.person(add, who, n, time);
    }
    const x = X + 2 * B + 2.62, y = this.cabin = cabin ?? this.cabin;
    add('box', [x, y - 0.035, BACK + 0.95], [1.15, 0.08, 1], STEEL, S); add('box', [x, y + 1.85, BACK + 0.95], [1.15, 0.08, 1], STEEL, S); add('box', [x, y, BACK + 0.42], [1.15, 1.9, 0.05], this.own, S);
    if (this.drip) { const [dx, dy, dz] = TAP, q = (time * 0.9) % 1; add('puff', [dx, dy - q * q * 0.62, dz], [0.035, 0.05, 0.035], c('#2FA8E0'), S); add('cylinder', [dx - 0.02, dy - 0.79, dz + 0.1], [0.55, 0.015, 0.4], c('#7CCBEA'), S); }
  }
  private cabin: number = Y;

  /** A holiday apartment or a hotel room, as its guests or the cleaner have left it. */
  private flat(put: Add, i: number, n: number, st: State, time: number) {
    const t = this.list.find((q) => q.n === n), h = this.hour, done = t && st === 'c' ? Math.max(0, (h - t.clean[0]) / (t.clean[1] - t.clean[0])) : st === 'r' || (t && h >= t.in) ? 1 : -1;
    const throwC = i % 3 === 1 ? c('#F2B84B') : this.own;
    // The bed, along the back wall.
    put('soft', [1.02, 0.02, 0.8], [1.86, 0.3, 1.16], WOOD, S); put('soft', [0.12, 0, 0.8], [0.14, 0.95, 1.2], DARK, S);
    put('soft', [1.04, 0.26, 0.8], [1.76, 0.24, 1.08], c('#F3EEE2'), S);
    const pillow = (k = 0) => { for (const z of [0.55, 1.06]) put('soft', [0.4 + k * (z > 0.8 ? 0.25 : 0.05), 0.46, z], [0.36, 0.2, 0.42], WHITE, S); };
    if (done < 0) { // slept in
      pillow(1); put('soft', [1.2, 0.4, 0.9], [1.2, 0.2, 1.1], c('#EAF1FB'), S); put('soft', [1.5, 0.48, 0.72], [0.62, 0.2, 0.8], WHITE, S); put('soft', [1.05, 0.1, 1.44], [0.5, 0.36, 0.16], c('#EAF1FB'), S);
    } else if (done < 0.3) put('soft', [2.0, 0, 1.75], [0.6, 0.42, 0.5], WHITE, S); // the sheets, on the floor
    else {
      const w = Math.min(1, (done - 0.3) / 0.15); pillow();
      put('soft', [0.62 + 0.62 * w, 0.42, 0.8], [1.24 * w + 0.05, 0.15, 1.18], WHITE, S);
      if (done > 0.5) put('soft', [1.6, 0.45, 0.8], [0.44, 0.15, 1.2], throwC, S);
      if (done > 0.85) { put('soft', [1.05, 0.55, 0.8], [0.34, 0.1, 0.3], WHITE, S); put('puff', [1.05, 0.68, 0.8], [0.06, 0.05, 0.06], c('#EE9CC0'), S); }
    }
    put('box', [1.02, 1.12, 0.05], [0.9, 0.55, 0.05], WHITE, S); put('box', [1.02, 1.17, 0.08], [0.78, 0.45, 0.03], [c('#7CC4D8'), c('#F2B07C'), c('#8FBF9A')][i % 3], S); put('puff', [1.02 + ((i % 3) - 1) * 0.2, 1.4, 0.1], [0.09, 0.09, 0.02], c('#FFE9B0'), S);
    // A rug, a table by the light and a plant.
    put('box', [1.35, 0, 2.3], [1.9, 0.02, 1.2], [c('#EFD9C2'), c('#BFD5E6'), c('#D6E3C6')][i % 3], S);
    put('soft', [0.45, 0, 2.6], [0.62, 0.36, 0.64], c('#7FA8C9'), S); put('soft', [0.2, 0.1, 2.6], [0.2, 0.75, 0.64], c('#7FA8C9'), S);
    if (n !== 303) { put('cylinder', [3, 0, 2.75], [0.3, 0.32, 0.3], POT, S); put('ball', [3, 0.66, 2.75], [0.3, 0.42, 0.3], LEAF, S); } // in 303 it would hide the tap
    // The bathroom.
    put('soft', [2.98, 0, 0.42], [0.2, 0.62, 0.2], WHITE, S); put('soft', [2.98, 0.6, 0.45], [0.56, 0.16, 0.42], WHITE, S); put('box', [2.98, 0.76, 0.28], [0.05, 0.2, 0.05], STEEL, S); put('box', [2.98, 0.92, 0.36], [0.05, 0.04, 0.18], STEEL, S);
    put('box', [2.98, 1.12, 0.07], [0.5, 0.62, 0.03], c('#E8F4FA'), S); put('box', [3.36, 0.7, 1.1], [0.05, 0.5, 0.34], done >= 0.6 || done < 0 ? WHITE : throwC, S);
    if (st === 'c' && done > 0 && done < 1) this.cart(put, 2.15, 2.95, time);
    if (st === 'g' || st === 'o') { put('soft', [2.15, 0, 1.55], [0.44, 0.6, 0.26], [c('#F2B84B'), c('#5DB5D6'), c('#E98F6B')][i % 3], S); put('box', [2.15, 0.6, 1.55], [0.2, 0.12, 0.05], DARK, S); }
  }
  private cart(put: Add, u: number, w: number, _t: number) {
    put('box', [u, 0.12, w], [0.8, 0.06, 0.42], STEEL, S); put('box', [u, 0.55, w], [0.8, 0.05, 0.42], STEEL, S); for (const s of [-0.38, 0.38]) put('box', [u + s, 0.08, w], [0.04, 0.8, 0.42], STEEL, S);
    put('soft', [u - 0.17, 0.6, w], [0.34, 0.26, 0.34], WHITE, S); put('soft', [u + 0.18, 0.6, w], [0.28, 0.18, 0.32], this.own, S); put('soft', [u, 0.18, w], [0.6, 0.3, 0.34], c('#F9CF62'), S);
  }

  /** The same rooms, put to the work of another trade. */
  private other(put: Add, i: number, time: number) {
    const sway = Math.sin(time * 1.6 + i * 1.7), own = this.own;
    const chair = (u: number, w: number, s: number, col: V3) => { put('soft', [u, 0.3, w], [0.36, 0.1, 0.36], col, S); put('soft', [u + s * 0.17, 0.32, w], [0.07, 0.5, 0.36], col, S); put('box', [u, 0, w], [0.18, 0.3, 0.18], DARK, S); };
    const worker = (u: number, w: number, look: number, y = 0) => this.figure(put, [u, y, w], look, true, 0, time + i, 'clean', own);
    if (this.trade === 2) { // a restaurant
      for (const [u, w] of i % 2 ? [[0.95, 1.9], [2.5, 2.5]] : [[1.7, 2.2]]) {
        const long = i % 2 ? 0.85 : 1.9; put('soft', [u, 0.5, w], [long, 0.1, 0.8], WHITE, S); put('box', [u, 0, w], [0.14, 0.5, 0.14], DARK, S);
        for (let q = -1; q <= 1; q += 2) { put('cylinder', [u + q * long * 0.28, 0.6, w], [0.26, 0.02, 0.26], c('#CFE3EE'), S); put('cylinder', [u + q * long * 0.28, 0.62, w - 0.22], [0.07, 0.16, 0.07], c('#F2A07C'), S); chair(u + q * (long / 2 + 0.3), w, q, own); }
        put('ball', [u, 0.72, w], [0.08, 0.13, 0.08], c('#EE9CC0'), S);
      }
      put('box', [1.2, 1.1, 0.18], [1.9, 0.05, 0.28], WOOD, S); for (let q = 0; q < 7; q++) put('cylinder', [0.45 + q * 0.25, 1.15, 0.18], [0.11, 0.3, 0.11], [c('#3F7D5A'), c('#8A3F4B'), c('#E8C36A')][q % 3], S);
      if (i % 3 !== 1) worker(i % 2 ? 1.75 : 0.5, i % 2 ? 1.4 : 1.3, i);
    } else if (this.trade === 3) { // offices to be cleaned
      for (const u of [0.95, 2.45]) { put('box', [u, 0.55, 1.1], [1.15, 0.06, 0.62], OAK, S); for (const s of [-0.5, 0.5]) put('box', [u + s, 0, 1.1], [0.05, 0.55, 0.55], STEEL, S); put('soft', [u, 0.72, 0.98], [0.6, 0.38, 0.05], INK, S); put('box', [u, 0.6, 0.98], [0.08, 0.14, 0.08], STEEL, S); chair(u, 1.75, 0, own); }
      put('box', [0.5, 1.2, 0.1], [0.5, 0.65, 0.06], c('#BFD5E6'), S); put('soft', [3, 0, 2.7], [0.42, 0.55, 0.42], c('#9FB4CC'), S);
      if (i % 2) { worker(1.7 + sway * 0.35, 2.55, i); put('box', [2.05 + sway * 0.35, 0.03, 2.75], [0.04, 1, 0.04], WOOD, S); put('soft', [2.05 + sway * 0.35, 0, 2.75], [0.5, 0.08, 0.2], WHITE, S); }
    } else if (this.trade === 4) { // building work
      const tiles = 4 + (i * 5) % 9; for (let q = 0; q < 15; q++) put('box', [0.4 + (q % 5) * 0.62, 0, 1.1 + Math.floor(q / 5) * 0.62], [0.58, q < tiles ? 0.05 : 0.012, 0.58], q < tiles ? c('#E9E4DA') : c('#B9AE9C'), S);
      put('box', [0.8, 0, 0.09], [1.3, 1.5, 0.03], own, S); for (const s of [-0.22, 0.22]) put('box', [2.3 + s, 0, 0.7], [0.06, 1.7, 0.06], c('#F2B84B'), S); for (let q = 1; q < 6; q++) put('box', [2.3, q * 0.27, 0.7], [0.44, 0.05, 0.06], c('#F2B84B'), S);
      put('cylinder', [3.05, 0, 1.4], [0.32, 0.34, 0.32], WHITE, S); put('cylinder', [3.05, 0.34, 1.4], [0.27, 0.02, 0.27], own, S); for (let q = 0; q < 3; q++) put('box', [3, q * 0.12, 2.7], [0.55, 0.1, 0.5], c('#E9E4DA'), S);
      if (i % 3 !== 2) worker(i % 2 ? 1.5 : 0.9, i % 2 ? 2.2 : 0.62, i);
    } else { // boilers and pipes
      put('soft', [0.75, 0.75, 0.3], [0.7, 1.05, 0.42], WHITE, S); put('puff', [0.75, 1.05, 0.52], [0.1, 0.1, 0.03], own, S); for (const [q, col] of [[0.55, '#D98F66'], [0.75, '#D98F66'], [0.95, '#7FA8C9']] as const) put('cylinder', [q, 0, 0.28], [0.07, 0.8, 0.07], c(col), S);
      put('cylinder', [1.95, 0, 0.7], [0.72, 1.4, 0.72], c('#DCE4EE'), S); put('ball', [1.95, 1.4, 0.7], [0.36, 0.16, 0.36], c('#DCE4EE'), S); put('box', [2, 1.75, 0.2], [2.9, 0.09, 0.09], c('#D98F66'), S);
      put('soft', [2.85, 0, 2.3], [0.62, 0.32, 0.32], own, S); put('box', [2.85, 0.32, 2.3], [0.3, 0.08, 0.05], DARK, S);
      if (i % 2 === 0) worker(1.15, 1.25, i);
    }
  }

  /** Where someone stands around their spot, from what they do there: `k` is how much of it is done. */
  private around(who: Person, act: Now['act'], k: number): { u: number; w: number; low?: boolean; walk?: number } {
    if (act === 'clean') { // from the bed to the bathroom, around its wall, to the floor
      if (who.dx) return { u: -0.55, w: 0.75 }; // the one who comes to help folds, out of the other's way
      const stops = [[0.35, -0.75], [-0.5, -0.7], [0, 0.3], [-0.35, 0.2], [0.3, 0.2], [1.38, 0.2], [1.38, -0.8], [1.38, 0.2], [0, 0.3]], q = k * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(q)), f = Math.min(1, Math.max(0, (q - i - 0.7) / 0.3));
      return { u: stops[i][0] + (stops[i + 1][0] - stops[i][0]) * f, w: stops[i][1] + (stops[i + 1][1] - stops[i][1]) * f, walk: f > 0 && f < 1 ? 1 : 0 };
    }
    if (act === 'sit') return { u: who.dx ? SEAT : -SEAT, w: 0, low: true };
    if (who.staff) return { u: act === 'fix' ? who.dx : 0, w: 0 };
    if (act !== 'stand') return { u: who.dx, w: 0 };
    const way = (who.look >> 1) % 3; // at home, each does their own thing
    return who.dx ? { u: [-0.72, 1.05, 0.55][way], w: [-0.05, -0.2, 0.35][way], low: way === 0 } : { u: way * 0.2, w: way === 2 ? -0.35 : 0.05 };
  }
  private person(add: Add, who: Person, n: Now, time: number) {
    const [x, y, z] = n.p, k = n.size, phase = time * 1.3 + who.look * 1.9 + who.dx;
    let { u, w, low, walk = n.walk } = this.around(who, n.act, n.k);
    if (n.way) { // side by side on the way; they leave one place and reach the other without a jump
      const { from, to, t } = n.way, a = Math.min(1, t / 0.18), b = Math.min(1, (1 - t) / 0.18), A = this.around(who, from, 1), B = this.around(who, to, 0), side = -who.dx * 0.8;
      u = side + (from === 'gone' ? 0 : (A.u - side) * (1 - a)) + (to === 'gone' ? 0 : (B.u - side) * (1 - b));
      w = (from === 'gone' ? 0 : A.w * (1 - a)) + (to === 'gone' ? 0 : B.w * (1 - b)); low = false;
    }
    const put: Add = (shape, p, s, col, kind) => add(shape, [x + p[0] * k, y + p[1] * k, z + p[2] * k], [s[0] * k, s[1] * k, s[2] * k], col, kind);
    this.figure(put, [u, low ? 0.02 : 0, w], who.look, who.staff, walk, walk ? time * 2.2 + who.dx : phase, low ? 'sit' : n.act, who.staff ? c(STAFF[who.look]) : SHIRT[(who.look * 3) % SHIRT.length]);
    if (n.bag) { put('soft', [u - 0.42, 0.04, w + 0.1], [0.38, 0.58, 0.24], [c('#F2B84B'), c('#5DB5D6'), c('#E98F6B')][who.look % 3], S); put('box', [u - 0.42, 0.62, w + 0.1], [0.18, 0.2, 0.04], DARK, S); }
  }
  /** One of the little people: legs, body, two arms and a head. */
  private figure(put: Add, [x, y, z]: V3, look: number, staff: boolean, walk: number, t: number, act: string, shirt: V3) {
    const step = walk ? Math.sin(t * 5) : 0, bob = walk ? Math.abs(step) * 0.04 : Math.sin(t) * 0.012, low = act === 'sit' ? 0.12 : 0, busy = act === 'clean' || act === 'fix' || act === 'serve', arm = busy ? 0.16 + Math.sin(t * 2.4) * 0.07 : 0.02;
    const skin = SKIN[(look * 2 + (staff ? 0 : 1)) % SKIN.length], hair = HAIR[(look * 5 + (staff ? 1 : 0)) % HAIR.length], legs = staff ? INK : TROUSER[look % TROUSER.length];
    for (const s of [-1, 1]) put('soft', [x + s * 0.1, y + Math.max(0, s * step) * 0.06, z + s * step * 0.12 + (low ? 0.12 : 0)], [0.15, 0.5 - low, low ? 0.36 : 0.18], legs, S);
    const b = y + 0.42 - low + bob;
    put('soft', [x, b, z], [0.42, 0.56, 0.3], shirt, S);
    if (staff) put('soft', [x, b - 0.03, z + 0.05], [0.3, 0.42, 0.25], WHITE, S);
    for (const s of [-1, 1]) { put('soft', [x + s * 0.25, b + 0.1 + (busy ? 0.08 : 0), z + arm + s * (busy ? Math.sin(t * 2.4) * 0.06 : -step * 0.08)], [0.12, 0.42 - (busy ? 0.12 : 0), busy ? 0.3 : 0.14], shirt, S); put('puff', [x + s * 0.25, b + (busy ? 0.2 : 0.08), z + arm + (busy ? 0.17 : -s * step * 0.08)], [0.06, 0.06, 0.06], skin, S); }
    put('ball', [x, b + 0.76, z], [0.19, 0.21, 0.19], skin, S); put('ball', [x, b + 0.83, z - 0.045], [0.205, 0.19, 0.195], hair, S);
    if (look % 2 === (staff ? 0 : 1)) put('ball', [x, b + 0.7, z - 0.14], [0.17, 0.24, 0.11], hair, S);
  }

  /** The name on the roof and the numbers of the rooms, as pictures of text. */
  labels(g: CanvasRenderingContext2D) {
    const { name } = this.text(), font = getComputedStyle(document.body).fontFamily;
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 150; g.font = `600 ${size}px ${font}`; size = Math.min(size, (size * 960) / g.measureText(name).width); g.font = `600 ${size}px ${font}`;
    g.fillText(name, 512, 84);
    g.font = `600 54px ${font}`;
    ROOMS.forEach((r, i) => g.fillText(String(r.n), 64 + (i % 6) * 128, 208 + Math.floor(i / 6) * 64));
  }
  get signs() {
    const out: { p: V3; w: number; h: number; uv: [number, number, number, number]; lit: number }[] = [{ p: [MID - 2.6, TOP + 0.64, F - 0.155], w: 9.4, h: 1.5, uv: [0, 0, 1024, 163], lit: 1 }];
    ROOMS.forEach((r, i) => out.push({ p: [X + r.b * B + 2.12, Y + r.f * FH + 1.12, BACK + 0.05], w: 0.6, h: 0.3, uv: [(i % 6) * 128, 176 + Math.floor(i / 6) * 64, 128, 64], lit: 0 }));
    return out;
  }

  /** The corners of a room, for finding it on the screen. */
  static corners(i: number): V3[] { const { f, b } = ROOMS[i], x = X + b * B, y = Y + f * FH; return [[x, y, F], [x + B, y, F], [x + B, y + FH, F], [x, y + FH, F]]; }
}
/** Where Elena writes, at the breakfast table where nobody is left. */
export const NOTEBOOK: V3 = (([x, y, z]) => [x - 0.24, y + 0.63, z + 0.16] as V3)(point(TABLES[1]));
const r303 = ROOMS.find((r) => r.n === 303)!;
/** The tap that drips. */
export const TAP: V3 = [X + r303.b * B + 2.98, Y + r303.f * FH + 0.93, BACK + 0.46];
