import type { V3 } from './math';

// The town: a scale model of a Spanish neighbourhood, built the same way on every visit (seeded).
// Blocks of 10 units on a grid of 13, so the street centres are at (n + 0.5) * 13.
export const PITCH = 13;
const BLOCK = 10, REACH = 7;

/** What each instance is; the shader reads it to decide windows, movement and light. */
export const KIND = { plain: 0, wall: 1, roof: 2, tree: 3, carX: 4, carZ: 5, slab: 6 } as const;

type Item = { p: V3; s: V3; c: V3; kind: number; seed: number };
export type Shape = 'box' | 'gableX' | 'gableZ' | 'ball';
export type Town = Record<Shape, Float32Array>;

const hex = (h: string): V3 => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)) as V3;
const WALLS = ['#FFFFFF', '#FFFFFF', '#FBF8F2', '#F7E7CB', '#F9D8BE', '#D5E5F5', '#DCEBDD', '#F5D79B', '#EFE9F7'].map(hex);
const TILES = ['#E8B898', '#DFA988', '#EDC6A8'].map(hex);
const FLAT = ['#F1EFEA', '#E6E9EE', '#F4EFE4'].map(hex);
const LEAVES = ['#7FB98A', '#94C795', '#6CAA80'].map(hex);
const CARS = ['#FFFFFF', '#3B82F6', '#F2B84B', '#E8ECF2', '#5B6B86'].map(hex);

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
export const at = (p: Place): V3 => [PLACES[p].block[0] * PITCH, PLACES[p].h + 1, PLACES[p].block[1] * PITCH];

/** Carlos's way from his last visit, in Serrano, to Goya 14, along the streets. */
export const ROUTE: [number, number][] = [
  [-2 * PITCH, -1.5 * PITCH], [0.5 * PITCH, -1.5 * PITCH], [0.5 * PITCH, -0.5 * PITCH], [2 * PITCH, -0.5 * PITCH],
];

export function buildTown(): Town {
  const rnd = random(1914);
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  const out: Record<Shape, Item[]> = { box: [], gableX: [], gableZ: [], ball: [] };
  const add = (shape: Shape, p: V3, s: V3, c: V3, kind: number) => out[shape].push({ p, s, c, kind, seed: rnd() });

  const tree = (x: number, z: number, k = 1) => {
    const r = (0.65 + rnd() * 0.45) * k;
    add('box', [x, 0.2, z], [0.14, 0.9 * k, 0.14], hex('#A08468'), KIND.tree);
    add('ball', [x, 0.75 * k + r, z], [r, r * 1.15, r], pick(LEAVES), KIND.tree);
  };

  const house = (x: number, z: number, w: number, d: number, h: number, flat = rnd() < 0.42) => {
    add('box', [x, 0.2, z], [w, h, d], pick(WALLS), KIND.wall);
    if (flat) {
      add('box', [x, 0.2 + h, z], [w + 0.16, 0.3, d + 0.16], pick(FLAT), KIND.roof);
      if (rnd() < 0.7) add('box', [x + (rnd() - 0.5) * w * 0.4, 0.5 + h, z + (rnd() - 0.5) * d * 0.4], [0.9, 0.7, 0.8], pick(FLAT), KIND.roof);
      if (rnd() < 0.3) add('ball', [x + (rnd() - 0.5) * w * 0.5, 0.75 + h, z + (rnd() - 0.5) * d * 0.5], [0.4, 0.4, 0.4], pick(LEAVES), KIND.roof);
    } else {
      const along = w > d;
      add(along ? 'gableX' : 'gableZ', [x, 0.2 + h, z], [w + 0.3, 0.9 + rnd() * 0.7, d + 0.3], pick(TILES), KIND.roof);
      if (rnd() < 0.5) add('box', [x + w * 0.22, 0.2 + h, z + d * 0.18], [0.42, 1.5, 0.42], pick(FLAT), KIND.roof);
    }
  };

  const special = new Map(Object.values(PLACES).map((p) => [p.block.join(), p.h]));
  const parks = new Set(['0,0', '1,-2', '-2,1', '3,1', '-4,-1', '4,-3', '-1,-3', '-5,2', '5,0', '2,2']);

  for (let i = -REACH; i <= REACH; i++) for (let j = -REACH - 2; j <= 3; j++) {
    const cx = i * PITCH, cz = j * PITCH, key = `${i},${j}`;
    const park = parks.has(key);
    add('box', [cx, 0, cz], [BLOCK, 0.2, BLOCK], park ? hex('#BBDDB0') : hex('#F3F1EC'), KIND.slab);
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
      add('box', [cx, 0.2, cz], [5.2, h0, 5.2], hex('#FFFFFF'), KIND.wall);
      add('box', [cx, 0.2 + h0, cz], [5.5, 0.35, 5.5], hex('#FFFFFF'), KIND.roof);
      if (key === '2,-1') add('box', [cx, 0.5 + h0, cz], [3.4, 1.5, 3.4], hex('#FFFFFF'), KIND.wall); // the penthouse
      for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4], [-4, 0], [4, 0]]) tree(cx + x, cz + z);
      continue;
    }
    // Lots: two or three to a side. Taller towards the far right, like a real skyline.
    const nx = rnd() < 0.5 ? 2 : 3, nz = rnd() < 0.55 ? 2 : 3;
    const tall = Math.max(0, 1 - Math.hypot(i - 2.5, j + 5) / 4.5);
    for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
      if (nx * nz > 6 && a === 1 && b === 1) { tree(cx, cz, 1.2); continue; } // the courtyard
      const lw = BLOCK / nx, ld = BLOCK / nz;
      const x = cx - BLOCK / 2 + lw * (a + 0.5), z = cz - BLOCK / 2 + ld * (b + 0.5);
      if (rnd() < 0.05) { tree(x - 0.7, z); tree(x + 0.8, z + 0.5); continue; }
      const tower = rnd() < tall * 0.5;
      const h = (2.6 + rnd() * 3.6 + tall * 5) * (tower ? 1.7 : 1);
      house(x, z, lw * (tower ? 0.8 : 0.93), ld * (tower ? 0.8 : 0.93), h, tower || undefined);
    }
    if (rnd() < 0.8) for (const s of [-1, 1]) if (rnd() < 0.7) tree(cx + s * 3.2, cz + 5.35, 0.7);
  }

  for (let n = 0; n < 46; n++) {
    const onX = n % 2 === 0, lane = (Math.floor(rnd() * 10) - 6 + 0.5) * PITCH, side = rnd() < 0.5 ? -0.65 : 0.65;
    const start = (rnd() - 0.5) * 180;
    const p: V3 = onX ? [start, 0.1, Math.min(lane, 2.5 * PITCH) + side] : [lane + side, 0.1, start];
    add('box', p, onX ? [1.5, 0.55, 0.72] : [0.72, 0.55, 1.5], pick(CARS), onX ? KIND.carX : KIND.carZ);
  }

  const pack = (items: Item[]) => new Float32Array(items.flatMap((o) => [...o.p, ...o.s, ...o.c, o.kind, o.seed]));
  return { box: pack(out.box), gableX: pack(out.gableX), gableZ: pack(out.gableZ), ball: pack(out.ball) };
}

/** Geometry of each shape, unit sized and standing on y = 0: position and normal, six floats a vertex. */
export function shapes(): Record<Shape, Float32Array> {
  const tri = (a: V3, b: V3, c: V3, n?: V3): number[] => {
    const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let m: V3 = n ?? [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...m); m = [m[0] / l, m[1] / l, m[2] / l];
    return [...a, ...m, ...b, ...m, ...c, ...m];
  };
  const quad = (a: V3, b: V3, c: V3, d: V3) => [...tri(a, b, c), ...tri(a, c, d)];
  const h = 0.5;
  const box = [
    ...quad([-h, 0, h], [h, 0, h], [h, 1, h], [-h, 1, h]), ...quad([h, 0, -h], [-h, 0, -h], [-h, 1, -h], [h, 1, -h]),
    ...quad([h, 0, h], [h, 0, -h], [h, 1, -h], [h, 1, h]), ...quad([-h, 0, -h], [-h, 0, h], [-h, 1, h], [-h, 1, -h]),
    ...quad([-h, 1, h], [h, 1, h], [h, 1, -h], [-h, 1, -h]),
  ];
  const gx = [
    ...quad([-h, 0, h], [h, 0, h], [h, 1, 0], [-h, 1, 0]), ...quad([h, 0, -h], [-h, 0, -h], [-h, 1, 0], [h, 1, 0]),
    ...tri([h, 0, h], [h, 0, -h], [h, 1, 0]), ...tri([-h, 0, -h], [-h, 0, h], [-h, 1, 0]),
  ];
  const gz: number[] = [];
  for (let i = 0; i < gx.length; i += 3) gz.push(gx[i + 2], gx[i + 1], -gx[i]); // the same roof, turned a quarter

  // A ball: an octahedron split three times.
  let faces: [V3, V3, V3][] = [];
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1], nX: V3 = [-1, 0, 0], nY: V3 = [0, -1, 0], nZ: V3 = [0, 0, -1];
  faces.push([X, Y, Z], [Y, nX, Z], [nX, nY, Z], [nY, X, Z], [Y, X, nZ], [nX, Y, nZ], [nY, nX, nZ], [X, nY, nZ]);
  const mid = (a: V3, b: V3): V3 => { const m: V3 = [a[0] + b[0], a[1] + b[1], a[2] + b[2]], l = Math.hypot(...m); return [m[0] / l, m[1] / l, m[2] / l]; };
  for (let k = 0; k < 2; k++) faces = faces.flatMap(([a, b, c]) => { const d = mid(a, b), e = mid(b, c), f = mid(c, a); return [[a, d, f], [d, b, e], [f, e, c], [d, e, f]] as [V3, V3, V3][]; });
  const ball = faces.flatMap((f) => f.flatMap((v) => [...v, ...v]));
  return { box: new Float32Array(box), gableX: new Float32Array(gx), gableZ: new Float32Array(gz), ball: new Float32Array(ball) };
}
