import type { V3 } from './math';

/** Unit sized and standing on y = 0, except the ball (radius 1) and the wheel (standing on its rim). */
export type Shape = 'box' | 'gableX' | 'gableZ' | 'ball' | 'cylinder' | 'cone' | 'pyramid' | 'ring' | 'arc' | 'wheel' | 'palm' | 'soft' | 'puff';

type Vert = [p: V3, n: V3];

/** Geometry of each shape: position and normal, six floats a vertex. */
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
  const gableX = [
    ...quad([-h, 0, h], [h, 0, h], [h, 1, 0], [-h, 1, 0]), ...quad([h, 0, -h], [-h, 0, -h], [-h, 1, 0], [h, 1, 0]),
    ...tri([h, 0, h], [h, 0, -h], [h, 1, 0]), ...tri([-h, 0, -h], [-h, 0, h], [-h, 1, 0]),
  ];
  const gableZ: number[] = [];
  for (let i = 0; i < gableX.length; i += 3) gableZ.push(gableX[i + 2], gableX[i + 1], -gableX[i]); // the same roof, turned a quarter
  const pyramid = [
    ...tri([-h, 0, h], [h, 0, h], [0, 1, 0]), ...tri([h, 0, h], [h, 0, -h], [0, 1, 0]),
    ...tri([h, 0, -h], [-h, 0, -h], [0, 1, 0]), ...tri([-h, 0, -h], [-h, 0, h], [0, 1, 0]),
  ];

  // A ball: an octahedron split twice.
  let faces: [V3, V3, V3][] = [];
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1], nX: V3 = [-1, 0, 0], nY: V3 = [0, -1, 0], nZ: V3 = [0, 0, -1];
  faces.push([X, Y, Z], [Y, nX, Z], [nX, nY, Z], [nY, X, Z], [Y, X, nZ], [nX, Y, nZ], [nY, nX, nZ], [X, nY, nZ]);
  const mid = (a: V3, b: V3): V3 => { const m: V3 = [a[0] + b[0], a[1] + b[1], a[2] + b[2]], l = Math.hypot(...m); return [m[0] / l, m[1] / l, m[2] / l]; };
  const split = () => faces.flatMap(([a, b, c]) => { const d = mid(a, b), e = mid(b, c), f = mid(c, a); return [[a, d, f], [d, b, e], [f, e, c], [d, e, f]] as [V3, V3, V3][]; });
  const smooth = () => faces.flatMap((f) => f.flatMap((v) => [...v, ...v]));
  faces = split(); const puff = smooth(); // the same ball with fewer sides, for what is small or far
  faces = split(); const ball = smooth();

  // Round things, with the light running smoothly around them.
  const round = (a: Vert, b: Vert, c: Vert, d: Vert) => [a, b, c, a, c, d].flatMap(([p, n]) => [...p, ...n]);
  const on = (a: number, r: number, y: number): V3 => [Math.sin(a) * r, y, Math.cos(a) * r];
  const out = (a: number, k = 1): V3 => [Math.sin(a) * k, 0, Math.cos(a) * k];
  const around = (n: number, from: number, to: number, piece: (a: number, b: number) => number[]) =>
    Array.from({ length: n }, (_, i) => piece(from + ((to - from) * i) / n, from + ((to - from) * (i + 1)) / n)).flat();
  const TURN = Math.PI * 2;
  const cylinder = around(24, 0, TURN, (a, b) => [
    ...round([on(a, h, 0), out(a)], [on(b, h, 0), out(b)], [on(b, h, 1), out(b)], [on(a, h, 1), out(a)]),
    ...tri(on(a, h, 1), on(b, h, 1), [0, 1, 0], [0, 1, 0]),
  ]);
  const cone = around(24, 0, TURN, (a, b) => tri(on(a, h, 0), on(b, h, 0), [0, 1, 0]));
  /** A wall that goes round: outer face, inner face and top. */
  const wall = (n: number, from: number, to: number, inner: number) => around(n, from, to, (a, b) => [
    ...round([on(a, h, 0), out(a)], [on(b, h, 0), out(b)], [on(b, h, 1), out(b)], [on(a, h, 1), out(a)]),
    ...round([on(b, inner, 0), out(b, -1)], [on(a, inner, 0), out(a, -1)], [on(a, inner, 1), out(a, -1)], [on(b, inner, 1), out(b, -1)]),
    ...round([on(a, h, 1), Y], [on(b, h, 1), Y], [on(b, inner, 1), Y], [on(a, inner, 1), Y]),
  ]);
  const ring = wall(40, 0, TURN, 0.42);
  const A = -2.5, B = 0.62;
  const arc = [
    ...wall(28, A, B, 0.455),
    ...quad(on(A, 0.455, 0), on(A, h, 0), on(A, h, 1), on(A, 0.455, 1)), ...quad(on(B, h, 0), on(B, 0.455, 0), on(B, 0.455, 1), on(B, h, 1)),
  ];
  // A wheel facing the viewer: rim and spokes.
  const rim = (a: number, r: number, z: number): V3 => [Math.cos(a) * r, h + Math.sin(a) * r, z];
  const wheel = [
    ...around(40, 0, TURN, (a, b) => [
      ...quad(rim(a, 0.472, h), rim(a, h, h), rim(b, h, h), rim(b, 0.472, h)),
      ...quad(rim(a, h, -h), rim(a, 0.472, -h), rim(b, 0.472, -h), rim(b, h, -h)),
      ...quad(rim(a, h, h), rim(a, h, -h), rim(b, h, -h), rim(b, h, h)),
      ...quad(rim(a, 0.472, -h), rim(a, 0.472, h), rim(b, 0.472, h), rim(b, 0.472, -h)),
    ]),
    ...around(16, 0, TURN, (a) => { const w = 0.007; return [
      ...quad(rim(a - 0.25, w, 0), rim(a - w, 0.48, 0), rim(a + w, 0.48, 0), rim(a + 0.25, w, 0)),
      ...quad(rim(a + 0.25, w, 0), rim(a + w, 0.48, 0), rim(a - w, 0.48, 0), rim(a - 0.25, w, 0)),
    ]; }),
  ];
  // The crown of a palm: fronds that rise and fall, seen from both sides.
  const palm = around(9, 0, TURN, (a) => {
    const side = 0.17, c = on(a, 0.06, 0.1), l1 = on(a - side, 0.55, 0.3), r1 = on(a + side, 0.55, 0.3), m1 = on(a, 0.55, 0.42), tip = on(a, 1, -0.28);
    const half = [[c, l1, m1], [c, m1, r1], [m1, l1, tip], [m1, tip, r1]] as [V3, V3, V3][];
    return half.flatMap(([p, q, r]) => [...tri(p, q, r), ...tri(p, r, q, [0, 1, 0])]);
  });
  // A box with its edges rounded, for whatever is soft: beds, cushions, clothes.
  const soft: number[] = [], R = 0.3, cut = [-1, -1 + R, 1 - R, 1], N = cut.length - 1;
  const bent = (p: V3): Vert => { const q = p.map((v) => Math.max(R - 1, Math.min(1 - R, v))), d = p.map((v, i) => v - q[i]), l = Math.hypot(...d), n = d.map((v) => v / l) as V3; return [[(q[0] + n[0] * R) / 2, (q[1] + n[1] * R + 1) / 2, (q[2] + n[2] * R) / 2], n]; };
  for (let axis = 0; axis < 3; axis++) for (const s of [-1, 1]) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const on = (a: number, b: number) => { const p: V3 = [0, 0, 0]; p[axis] = s; p[(axis + 1) % 3] = s > 0 ? a : b; p[(axis + 2) % 3] = s > 0 ? b : a; return bent(p); };
    soft.push(...round(on(cut[i], cut[j]), on(cut[i + 1], cut[j]), on(cut[i + 1], cut[j + 1]), on(cut[i], cut[j + 1])));
  }
  return Object.fromEntries(Object.entries({ box, gableX, gableZ, ball, cylinder, cone, pyramid, ring, arc, wheel, palm, soft, puff }).map(([k, v]) => [k, new Float32Array(v)])) as Record<Shape, Float32Array>;
}
