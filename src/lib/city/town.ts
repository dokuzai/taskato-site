import { CITIES, KIND, hex, shore, type City, type Kit, type Tree } from './cities';
import { own } from './own';
import type { V3 } from './math';
import type { Shape } from './shapes';

// A town in miniature, built the same way on every visit (seeded). The streets and the buildings the story talks
// about are the same in every language; what stands around them is the city of that language (cities.ts).
// Blocks of 10 units on a grid of 13, so the street centres are at (n + 0.5) * 13.
export const PITCH = 13;
const BLOCK = 10, REACH = 7;

type Item = { p: V3; s: V3; c: V3; kind: number; seed: number };
export type Town = Record<Shape, Float32Array>;

/** The city of this page. */
export const CITY: City = own.city ?? CITIES[document.documentElement.lang as keyof typeof CITIES] ?? CITIES.es;

function random(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** The buildings the story talks about: their block, height and the point where a pin stands. */
export const PLACES = {
  oficina: { block: [-1, 0], h: 8.4 },
  goya: { block: [2, -1], h: 9.6 },
  serrano: { block: [-2, -2], h: 7.2 },
  hortaleza: { block: [-3, 0], h: 6.6 },
  direccion: { block: [1, -4], h: 17 },
  encargo: { block: [0, -1], h: 8.2 }, // where the visitor's own task lands
} as const;
export type Place = keyof typeof PLACES;
const heightOf = (p: Place) => CITY.heights?.[p] ?? PLACES[p].h;
export const at = (p: Place): V3 => [PLACES[p].block[0] * PITCH, heightOf(p) + (CITY.crown ? 2 : 1), PLACES[p].block[1] * PITCH];

/** Carlos's way from his last visit, to the flat at number 14 («goya»), along the streets. */
export const ROUTE: [number, number][] = [
  [-2 * PITCH, -1.5 * PITCH], [0.5 * PITCH, -1.5 * PITCH], [0.5 * PITCH, -0.5 * PITCH], [2 * PITCH, -0.5 * PITCH],
];

/** The hands that build: the same sequence of chances on every visit. */
function hands() {
  const rnd = random(1914);
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  const out: Record<Shape, Item[]> = { box: [], gableX: [], gableZ: [], ball: [], cylinder: [], cone: [], pyramid: [], ring: [], arc: [], wheel: [], palm: [], soft: [], puff: [] };
  const add = (shape: Shape, p: V3, s: V3, c: V3, kind: number) => out[shape].push({ p, s, c, kind, seed: rnd() });

  const tree = (x: number, z: number, k = 1, style: Tree = pick(CITY.trees)) => {
    const r = (0.65 + rnd() * 0.45) * k, leaf = pick(CITY.leaves), bark = hex('#A08468');
    if (style === 'palm') {
      const h = (2.1 + rnd() * 1.3) * k;
      add('box', [x, 0.2, z], [0.17, h, 0.17], hex('#B79A78'), KIND.tree); add('palm', [x, 0.2 + h, z], [1.45 * k, 1.3 * k, 1.45 * k], leaf, KIND.tree);
    } else if (style === 'pine') {
      const h = (2.3 + rnd() * 1.1) * k;
      add('box', [x, 0.2, z], [0.18, h, 0.18], hex('#9C7A5F'), KIND.tree); add('ball', [x, 0.35 + h, z], [r * 1.75, r * 0.62, r * 1.75], leaf, KIND.tree);
    } else if (style === 'cypress') {
      add('ball', [x, 0.2 + 1.9 * k, z], [0.42 * k, 2 * k, 0.42 * k], leaf, KIND.tree);
    } else if (style === 'fir') {
      for (const [y, w, h] of [[0.6, 1.7, 1.7], [1.5, 1.3, 1.5], [2.3, 0.9, 1.3]]) add('cone', [x, y * k, z], [w * k, h * k, w * k], leaf, KIND.tree);
    } else {
      add('box', [x, 0.2, z], [0.14, 0.9 * k, 0.14], bark, KIND.tree); add('ball', [x, 0.75 * k + r, z], [r, r * 1.15, r], leaf, KIND.tree);
    }
  };
  return { rnd, pick, out, add, tree };
}
const pack = (items: Item[]) => new Float32Array(items.flatMap((o) => [...o.p, ...o.s, ...o.c, o.kind, o.seed]));
/** A building by itself, which can take the place of another. */
export function buildSet(build: (kit: Kit) => void): Town {
  const { add, tree, rnd, out } = hands();
  build({ add, tree, rnd });
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, pack(v)])) as Town;
}

export function buildTown(): Town {
  const { rnd, pick, out, add, tree } = hands();

  const house = (x: number, z: number, w: number, d: number, h: number, flat = rnd() < CITY.flat) => {
    add('box', [x, 0.2, z], [w, h, d], pick(CITY.walls), KIND.wall);
    if (flat) {
      add('box', [x, 0.2 + h, z], [w + 0.16, 0.3, d + 0.16], pick(CITY.flats), KIND.roof);
      if (rnd() < 0.7) add('box', [x + (rnd() - 0.5) * w * 0.4, 0.5 + h, z + (rnd() - 0.5) * d * 0.4], [0.9, 0.7, 0.8], pick(CITY.flats), KIND.roof);
      if (CITY.wind && h < 5.2 && rnd() < CITY.wind) { // the old way to cool a house: a tower open to the wind
        const a = x + w * 0.24, b = z - d * 0.22, c = pick(CITY.walls);
        add('box', [a, 0.5 + h, b], [1.25, 1, 1.25], c, KIND.roof); add('box', [a, 1.5 + h, b], [1.25, 1.9, 1.25], c, KIND.arches); add('box', [a, 3.4 + h, b], [1.5, 0.22, 1.5], pick(CITY.flats), KIND.stone);
      }
      if (rnd() < 0.3) add('ball', [x + (rnd() - 0.5) * w * 0.5, 0.75 + h, z + (rnd() - 0.5) * d * 0.5], [0.4, 0.4, 0.4], pick(CITY.leaves), KIND.roof);
    } else {
      const along = w > d;
      add(along ? 'gableX' : 'gableZ', [x, 0.2 + h, z], [w + 0.3, 0.9 + rnd() * 0.7, d + 0.3], pick(CITY.roofs), KIND.roof);
      if (rnd() < CITY.chimneys) add('box', [x + w * 0.22, 0.2 + h, z + d * 0.18], [0.42, 1.5, 0.42], pick(CITY.flats), KIND.roof);
    }
  };

  const packed = () => {
    for (const o of [...out.box, ...out.gableX, ...out.gableZ]) if (o.kind !== KIND.tree && o.kind !== KIND.carX && o.kind !== KIND.carZ) roofs.push([o.p[0], o.p[2], o.s[0] / 2, o.s[2] / 2, o.p[1] + o.s[1]]);
    return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, pack(v)])) as Town;
  };
  if (CITY.build) { CITY.build({ add, tree, rnd }); return packed(); }

  const special = new Map((Object.keys(PLACES) as Place[]).map((p) => [PLACES[p].block.join(), heightOf(p)]));
  const parks = new Set(['0,0', '1,-2', '-2,1', '3,1', '-4,-1', '4,-3', '-1,-3', '-5,2', '5,0', '2,2']);

  for (let i = -REACH; i <= REACH; i++) for (let j = -REACH - 2; j <= 3; j++) {
    const cx = i * PITCH, cz = j * PITCH, key = `${i},${j}`;
    const park = parks.has(key);
    // Nothing is built in the water or where a monument stands; a block they cut keeps the houses that fit.
    const free = (x: number, z: number, w: number, d: number) =>
      [-1, 1].every((a) => [-1, 1].every((b) => shore(CITY.water, x + (a * w) / 2, z + (b * d) / 2) > (CITY.water === 1 ? 8.6 : 3)))
      && CITY.clear.every(([a, b, r]) => Math.hypot(Math.max(0, Math.abs(x - a) - w / 2), Math.max(0, Math.abs(z - b) - d / 2)) >= r);
    const whole = free(cx, cz, BLOCK, BLOCK);
    if (!whole && (park || (i + j) % 7 === 0)) continue;
    if (whole) add('box', [cx, 0, cz], [BLOCK, 0.2, BLOCK], park ? hex('#BBDDB0') : hex('#F3F1EC'), KIND.slab);
    if (park) {
      add('box', [cx, 0.2, cz], [BLOCK, 0.03, 1.1], hex('#F2E6CC'), KIND.slab);
      add('box', [cx, 0.2, cz], [1.1, 0.03, BLOCK], hex('#F2E6CC'), KIND.slab);
      for (let k = 0; k < 13; k++) {
        const x = (rnd() - 0.5) * 8.6, z = (rnd() - 0.5) * 8.6;
        if (Math.abs(x) > 1.1 && Math.abs(z) > 1.1) tree(cx + x, cz + z, 1.15);
      }
      continue;
    }
    const h0 = special.get(key);
    if (h0) {
      // A free-standing building with a little garden, so its pin is easy to find.
      add('box', [cx, 0.2, cz], [5.2, h0, 5.2], CITY.told, KIND.wall);
      add('box', [cx, 0.2 + h0, cz], [5.5, 0.35, 5.5], hex('#FFFFFF'), KIND.roof);
      if (CITY.crown && key !== '2,-1') add('pyramid', [cx, 0.55 + h0, cz], [5.3, 1.5, 5.3], CITY.crown, KIND.roof);
      if (key === '2,-1') add('box', [cx, 0.5 + h0, cz], [3.4, 1.5, 3.4], CITY.told, KIND.wall); // the penthouse
      for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4], [-4, 0], [4, 0]]) tree(cx + x, cz + z);
      continue;
    }
    // Lots: two or three to a side.
    const nx = rnd() < 0.5 ? 2 : 3, nz = rnd() < 0.55 ? 2 : 3;
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      if (whole && nx * nz > 6 && a === 1 && b === 1) { tree(cx, cz, 1.2); continue; } // the courtyard
      const lw = BLOCK / nx, ld = BLOCK / nz;
      const x = cx - BLOCK / 2 + lw * (a + 0.5), z = cz - BLOCK / 2 + ld * (b + 0.5);
      if (!whole && !free(x, z, lw, ld)) continue;
      if (rnd() < 0.05) { tree(x - 0.7, z); tree(x + 0.8, z + 0.5); continue; }
      house(x, z, lw * 0.93, ld * 0.93, CITY.height(rnd, i, j));
    }
    if (whole && rnd() < 0.8) for (const s of [-1, 1]) if (rnd() < 0.7) tree(cx + s * 3.2, cz + 5.35, 0.7);
  }

  CITY.monuments({ add, tree, rnd });

  for (let n = 0; n < 46; n++) {
    const onX = n % 2 === 0, lane = (Math.floor(rnd() * 10) - 6 + 0.5) * PITCH, side = rnd() < 0.5 ? -0.65 : 0.65;
    const start = (rnd() - 0.5) * 180;
    const p: V3 = onX ? [start, 0.1, Math.min(lane, 2.5 * PITCH) + side] : [lane + side, 0.1, start];
    const [paint, long, high] = pick(CITY.cars);
    add('box', p, onX ? [long, high, 0.72] : [0.72, high, long], paint, onX ? KIND.carX : KIND.carZ);
  }

  return packed();
}

/** What is built: centre, half sizes and top. Filled by `buildTown`. */
const roofs: [number, number, number, number, number][] = [];
/** The same point, just above whatever is built there: each city has its own heights. */
export function onRoof([x, , z]: V3): V3 {
  return [x, Math.max(1, ...roofs.filter((r) => Math.abs(x - r[0]) <= r[2] && Math.abs(z - r[1]) <= r[3]).map((r) => r[4] + 0.7)), z];
}
