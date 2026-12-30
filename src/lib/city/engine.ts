import { shapes, type Shape } from './shapes';
import type { Kit } from './cities';
import { at, buildSet, buildTown, CITY, ROUTE, type Place, type Town } from './town';
import { clamp, cross, lerp, lookAt, mix3, mul, norm, ortho, perspective, project, smooth, sub, type V3 } from './math';
import { SHADOW_FS, SHADOW_VS, SIGN_FS, SIGN_VS, SKY_FS, SKY_VS, TOWN_FS, TOWN_VS, WAY_FS, WAY_VS } from './shaders';

const lin = (h: string): V3 => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)) as V3;

/** The light at each hour. `lit` is the share of windows with somebody in. */
const HOURS = [
  { h: 5.5, zen: lin('#1B2A66'), hor: lin('#7C86C9'), sun: lin('#8FA6E8'), si: 0.5, amb: lin('#6F7FC0'), ai: 0.6, night: 0.75, lit: 0.18 },
  { h: 7.8, zen: lin('#7FB2F7'), hor: lin('#FFDCC8'), sun: lin('#FFC08A'), si: 1.15, amb: lin('#B9CCF5'), ai: 0.78, night: 0, lit: 0.06 },
  { h: 8.9, zen: lin('#4B9BF5'), hor: lin('#CFE7FD'), sun: lin('#FFEFD2'), si: 1.02, amb: lin('#BCD6F8'), ai: 0.6, night: 0, lit: 0 },
  { h: 14, zen: lin('#3D90F2'), hor: lin('#D3EAFD'), sun: lin('#FFF6E6'), si: 1.04, amb: lin('#C2DAF8'), ai: 0.62, night: 0, lit: 0 },
  { h: 17.5, zen: lin('#6A97EA'), hor: lin('#FFE2BC'), sun: lin('#FFD08E'), si: 1.12, amb: lin('#B8C6F0'), ai: 0.6, night: 0, lit: 0.05 },
  { h: 19.6, zen: lin('#3D4DA6'), hor: lin('#DDC3D0'), sun: lin('#FFC79C'), si: 0.72, amb: lin('#8F9AE0'), ai: 0.72, night: 0.35, lit: 0.3 },
  { h: 21.5, zen: lin('#080F33'), hor: lin('#26367C'), sun: lin('#8EA6F2'), si: 0.42, amb: lin('#4C61B4'), ai: 0.5, night: 1, lit: 0.62 },
  { h: 29.5, zen: lin('#1B2A66'), hor: lin('#7C86C9'), sun: lin('#8FA6E8'), si: 0.5, amb: lin('#6F7FC0'), ai: 0.6, night: 0.75, lit: 0.18 },
  { h: 31.8, zen: lin('#7FB2F7'), hor: lin('#FFDCC8'), sun: lin('#FFC08A'), si: 1.15, amb: lin('#B9CCF5'), ai: 0.78, night: 0, lit: 0.06 },
];

function lightAt(hour: number) {
  let i = HOURS.findIndex((k) => k.h > hour);
  i = i < 0 ? HOURS.length - 1 : Math.max(1, i);
  const a = HOURS[i - 1], b = HOURS[i], t = clamp((hour - a.h) / (b.h - a.h));
  const day = ((hour % 24) - 6.6) / 14.2; // 0 at sunrise, 1 at sunset
  const night = lerp(a.night, b.night, t);
  const arc = clamp(day, 0.1, 0.9) * Math.PI;
  const sun = norm([Math.cos(arc) * 0.95, Math.sin(arc) * 0.85 + 0.12, 0.5]);
  const moon = norm([-0.45, 0.62, 0.42]);
  const dir = norm(mix3(sun, moon, smooth(0.35, 0.85, night)));
  return {
    zen: mix3(a.zen, b.zen, t), hor: mix3(a.hor, b.hor, t), night, dir, lit: lerp(a.lit, b.lit, t),
    sun: mix3(a.sun, b.sun, t).map((x) => x * lerp(a.si, b.si, t)) as V3,
    amb: mix3(a.amb, b.amb, t).map((x) => x * lerp(a.ai, b.ai, t)) as V3,
  };
}

const css = (c: V3) => `rgb(${c.map((x) => Math.round(Math.pow(x, 1 / 2.2) * 255)).join(' ')})`;
/** The colour of the haze at an hour, for the text that lies on it, and whether it is dark. */
export function mistAt(hour: number): { color: string; dark: boolean } {
  const L = lightAt(hour);
  // Dark means that white reads better on it than the ink does.
  return { color: css(L.hor), dark: L.hor[0] * 0.2126 + L.hor[1] * 0.7152 + L.hor[2] * 0.0722 < 0.2 };
}

/** Around a building with open rooms the shadows cover a small piece of the town: what is far from it goes to the end of the list. */
function nearFirst(data: Float32Array): { data: Float32Array; near: number } {
  const all = data.length / 11;
  if (!CITY.rooms) return { data, near: all };
  const each = Array.from({ length: all }, (_, i) => data.subarray(i * 11, i * 11 + 11)), close = (d: Float32Array) => Math.abs(d[0] - 13) - d[3] / 2 < 40 && Math.abs(d[2]) - d[5] / 2 < 40;
  const near = each.filter(close), out = new Float32Array(data.length);
  [...near, ...each.filter((d) => !close(d))].forEach((d, i) => out.set(d, i * 11));
  return { data: out, near: near.length };
}

/** The route with its corners rounded, as points with the distance walked so far. */
function walkway() {
  const pts: [number, number][] = [];
  ROUTE.forEach((p, i) => {
    const a = ROUTE[i - 1], b = ROUTE[i + 1];
    if (!a || !b) return void pts.push(p);
    const cut = (q: [number, number]): [number, number] => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(1.6, l / 2) / l; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; };
    const s = cut(a), e = cut(b);
    for (let t = 0; t <= 8; t++) { const u = t / 8, v = 1 - u; pts.push([v * v * s[0] + 2 * v * u * p[0] + u * u * e[0], v * v * s[1] + 2 * v * u * p[1] + u * u * e[1]]); }
  });
  let len = 0;
  return { pts: pts.map((p, i) => { if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); return [p[0], p[1], len] as V3; }), len };
}
const WAY = walkway();
/** A point on the route, from 0 (his last visit) to 1 («goya»). */
export function onRoute(t: number): V3 {
  const s = clamp(t) * WAY.len, i = Math.max(1, WAY.pts.findIndex((p) => p[2] >= s)), a = WAY.pts[i - 1], b = WAY.pts[i];
  const k = (s - a[2]) / (b[2] - a[2] || 1);
  return [lerp(a[0], b[0], k), 0.9, lerp(a[1], b[1], k)];
}

/** Where the text reads from right to left, the town makes room for it on the right. */
const SIDE = document.documentElement.dir === 'rtl' ? -1 : 1;
export type Shot = { eye: V3; look: V3; fov: number; hour: number; route?: number; glow?: number; glowAt?: Place; shift?: [number, number]; /** share of lit windows, instead of what the hour says */ lit?: number };
export type Frame = Required<Omit<Shot, 'glowAt' | 'lit'>> & { glowPos: V3; lit?: number };

export function blend(a: Shot, b: Shot, t: number): Frame {
  const ga = at(a.glowAt ?? b.glowAt ?? 'goya'), gb = at(b.glowAt ?? a.glowAt ?? 'goya');
  return {
    eye: mix3(a.eye, b.eye, t), look: mix3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), hour: lerp(a.hour, b.hour, t),
    route: lerp(a.route ?? 0, b.route ?? 0, t), glow: lerp(a.glow ?? 0, b.glow ?? 0, t), glowPos: mix3(ga, gb, t),
    shift: [lerp(a.shift?.[0] ?? 0, b.shift?.[0] ?? 0, t) * SIDE, lerp(a.shift?.[1] ?? 0, b.shift?.[1] ?? 0, t)],
  };
}

/** Where a point falls in a shot that isn't drawn yet: from -1 to 1, across and up. */
export function look(s: Shot, p: V3, aspect: number): [number, number] {
  const [x, y] = project(mul(perspective(s.fov, aspect, 1, 420, s.shift?.[0], s.shift?.[1]), lookAt(s.eye, s.look)), p);
  return [x, y];
}

export type Add = (shape: Shape, p: V3, s: V3, c: V3, kind: number) => void;
type Sign = { p: V3; w: number; h: number; /** place in the picture, in pixels */ uv: [number, number, number, number]; /** how much it shines at night */ lit: number };
/** What moves in a town that has a building with its rooms open. */
export type Live = {
  /** Called before each picture: adds everything that is there at that moment. */
  draw: (add: Add, time: number) => void;
  /** What stands there and never moves. */
  shell: (kit: Kit) => void;
  /** The light of each room (less than 0: there is no room there), up to twenty; the box they are in: x, y, z of its corner; width, height and depth of a room; how many across and up; and where in a room its lamp hangs. */
  cells: Float32Array; house: [number, number, number, number, number, number]; grid: [number, number]; lamp: V3;
  signs: Sign[]; labels: (g: CanvasRenderingContext2D) => void;
};
const PICTURE = [1024, 320];

type Program = { p: WebGLProgram; u: Record<string, WebGLUniformLocation> };
type Programs = Record<'town' | 'shadow' | 'sky' | 'way' | 'sign', Program>;
/** `?3d` draws the town on any machine, for tools/stills.mjs and for looking at it without a graphics chip; `?3d=centro` leaves out what depends on where the words end. */
export const ASKED = new URLSearchParams(location.search).get('3d');

/** Without a graphics chip the processor draws each picture, for tenths of a second, and nothing else on the page answers meanwhile. */
function byProcessor(gl: WebGL2RenderingContext): boolean {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
}

/** Lets the page answer and paint between two pieces of work. */
const pause = () => new Promise<void>((go) => setTimeout(go));

/** Compiles everything at once and waits without holding the page, where the browser can say when it is done. */
async function compile(gl: WebGL2RenderingContext): Promise<Programs> {
  const start = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    const parts = ([[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const).map(([type, src]) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, CITY.rooms ? src.replace('\n', '\n#define ROOMS\n') : src); gl.compileShader(s); gl.attachShader(p, s);
      return s;
    });
    gl.linkProgram(p);
    return { p, parts };
  };
  const all = { town: start(TOWN_VS, TOWN_FS), shadow: start(SHADOW_VS, SHADOW_FS), sky: start(SKY_VS, SKY_FS), way: start(WAY_VS, WAY_FS), sign: start(SIGN_VS, SIGN_FS) };
  const ext = gl.getExtension('KHR_parallel_shader_compile');
  if (ext) while (!gl.isContextLost() && !Object.values(all).every(({ p }) => gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR))) await new Promise((go) => setTimeout(go, 16));
  const out = {} as Programs;
  for (const k of Object.keys(all) as (keyof Programs)[]) {
    const { p, parts } = all[k];
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(parts.map((s) => gl.getShaderInfoLog(s)).join('') || (gl.getProgramInfoLog(p) ?? 'program'));
    const u: Program['u'] = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i)!.name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n)!; }
    out[k] = { p, u };
    await pause();
  }
  return out;
}

export class City {
  private parts: { vao: WebGLVertexArrayObject; verts: number; count: number; /** how many of them, the first ones, can cast a shadow that is seen */ near: number }[] = [];
  private moving = new Map<Shape, { vao: WebGLVertexArrayObject; buf: WebGLBuffer; verts: number; data: Float32Array; n: number }>();
  private signs?: { vao: WebGLVertexArrayObject; tex: WebGLTexture; buf: WebGLBuffer; count: number; g: CanvasRenderingContext2D };
  private live?: Live;
  private set: { vao: WebGLVertexArrayObject; buf: WebGLBuffer; verts: number; count: number }[] = [];
  /** One building goes down into the ground and the next comes up: how tall it is now, and since when it moves. */
  private rise = 1; private next?: Live; private since = -1;
  private odd = false;
  private shapesOf = new Map<Shape, WebGLBuffer>();
  private way: { vao: WebGLVertexArrayObject; count: number };
  private shadow: { fb: WebGLFramebuffer; tex: WebGLTexture };
  private vp = new Float32Array(16);
  /** Pixels drawn per CSS pixel; lowered when the machine struggles. */
  scale = Math.min(window.devicePixelRatio || 1, 2);
  voice = new Float32Array(32);
  /** How far the sound is between one step and the next (0 to 1), so that it glides instead of jumping. */
  phase = 0;
  private cast = '';
  from: V3 = at('oficina');

  /** Prepares the town in small pieces. Fails where there is no WebGL 2 or no graphics chip: there the page keeps its picture. */
  static async open(canvas: HTMLCanvasElement): Promise<City> {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2 not available');
    if (ASKED === null && byProcessor(gl)) { gl.getExtension('WEBGL_lose_context')?.loseContext(); throw new Error('no graphics chip'); }
    const prog = await compile(gl), town = buildTown();
    await pause();
    return new City(canvas, gl, prog, town);
  }

  private constructor(public canvas: HTMLCanvasElement, private gl: WebGL2RenderingContext, private prog: Programs, town: Town) {
    const geo = shapes();
    const fill = (data: Float32Array) => { const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
    const attr = (i: number, n: number, stride: number, off: number, each = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, off * 4); gl.vertexAttribDivisor(i, each); };
    for (const k of Object.keys(geo) as Shape[]) {
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      this.shapesOf.set(k, fill(geo[k])); attr(0, 3, 6, 0); attr(1, 3, 6, 3);
      const { data, near } = nearFirst(town[k]);
      fill(data); attr(2, 3, 11, 0, 1); attr(3, 3, 11, 3, 1); attr(4, 3, 11, 6, 1); attr(5, 2, 11, 9, 1);
      this.parts.push({ vao, verts: geo[k].length / 6, count: data.length / 11, near });
    }
    // The ground under everything is one more box, drawn with the rest.
    const ground = gl.createVertexArray()!;
    gl.bindVertexArray(ground);
    fill(geo.box); attr(0, 3, 6, 0); attr(1, 3, 6, 3);
    fill(new Float32Array([0, -0.5, -40, 700, 0.5, 700, 0.62, 0.66, 0.74, 0, 0])); attr(2, 3, 11, 0, 1); attr(3, 3, 11, 3, 1); attr(4, 3, 11, 6, 1); attr(5, 2, 11, 9, 1);
    this.parts.push({ vao: ground, verts: geo.box.length / 6, count: 1, near: 1 });

    const strip: number[] = [];
    WAY.pts.forEach((p, i) => {
      const a = WAY.pts[Math.max(0, i - 1)], b = WAY.pts[Math.min(WAY.pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = (-(b[1] - a[1]) / l) * 0.42, nz = ((b[0] - a[0]) / l) * 0.42;
      strip.push(p[0] + nx, p[1] + nz, p[2], p[0] - nx, p[1] - nz, p[2]);
    });
    const wayVao = gl.createVertexArray()!;
    gl.bindVertexArray(wayVao);
    fill(new Float32Array(strip)); attr(0, 3, 3, 0);
    this.way = { vao: wayVao, count: strip.length / 3 };

    const tex = gl.createTexture()!, fb = gl.createFramebuffer()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 2048, 2048, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.shadow = { fb, tex };
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
  }

  /** Puts another building in the place of this one. `now`: without the change being seen. */
  change(live: Live, now = false) {
    if (live === (this.next ?? this.live)) return;
    if (now || !this.live) { this.next = undefined; this.since = -1; this.rise = 1; this.enliven(live); } else { this.next = live; if (this.since < 0 || this.rise === 1) this.since = -2; }
  }
  private grow(time: number) {
    if (this.since === -2) this.since = time;
    if (this.since < 0) return;
    const t = time - this.since;
    if (this.next) {
      if (t < 0.26) { this.rise = Math.min(this.rise, 1 - Math.pow(t / 0.26, 2)); return; }
      this.enliven(this.next); this.next = undefined; this.since = time; this.rise = 0; return;
    }
    this.rise = t > 0.95 ? 1 : Math.max(0, 1 - Math.pow(1 - t / 0.95, 3) * Math.cos(t * 7.5)); // it lands with a little bounce
    if (this.rise === 1 && t > 0.95) this.since = -1;
  }

  /** Gives the town a building, and what moves in it. */
  enliven(live: Live) {
    const { gl } = this, geo = shapes(), first = !this.live;
    this.live = live;
    for (const p of this.set) { gl.deleteVertexArray(p.vao); gl.deleteBuffer(p.buf); }
    this.set = [];
    const still = buildSet((kit) => live.shell(kit));
    for (const k of Object.keys(geo) as Shape[]) if (still[k].length) {
      const vao = gl.createVertexArray()!, buf = gl.createBuffer()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.shapesOf.get(k)!);
      for (const [i, off] of [[0, 0], [1, 3]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, off * 4); }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, still[k], gl.STATIC_DRAW);
      for (const [i, n, off] of [[2, 3, 0], [3, 3, 3], [4, 3, 6], [5, 2, 9]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 44, off * 4); gl.vertexAttribDivisor(i, 1); }
      this.set.push({ vao, buf, verts: geo[k].length / 6, count: still[k].length / 11 });
    }
    this.cast = '';
    if (first) for (const k of Object.keys(geo) as Shape[]) {
      const vao = gl.createVertexArray()!, buf = gl.createBuffer()!, size = k === 'box' || k === 'soft' ? 1100 : 400;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.shapesOf.get(k)!);
      for (const [i, off] of [[0, 0], [1, 3]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, off * 4); }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, size * 44, gl.DYNAMIC_DRAW);
      for (const [i, n, off] of [[2, 3, 0], [3, 3, 3], [4, 3, 6], [5, 2, 9]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 44, off * 4); gl.vertexAttribDivisor(i, 1); }
      this.moving.set(k, { vao, buf, verts: geo[k].length / 6, data: new Float32Array(size * 11), n: 0 });
    }
    const quads = live.signs.flatMap(({ p: [x, y, z], w, h, uv: [a, b, c, d], lit }) => {
      const [u0, v0, u1, v1] = [a / PICTURE[0], b / PICTURE[1], (a + c) / PICTURE[0], (b + d) / PICTURE[1]];
      const at = (i: number, j: number) => [x + (i - 0.5) * w, y + j * h, z, i ? u1 : u0, j ? v0 : v1, lit];
      return [at(0, 0), at(1, 0), at(1, 1), at(0, 0), at(1, 1), at(0, 1)].flat();
    });
    if (this.signs) { gl.deleteVertexArray(this.signs.vao); gl.deleteTexture(this.signs.tex); gl.deleteBuffer(this.signs.buf); }
    const vao = gl.createVertexArray()!, tex = gl.createTexture()!, buf = gl.createBuffer()!, picture = document.createElement('canvas');
    [picture.width, picture.height] = PICTURE;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(quads), gl.STATIC_DRAW);
    for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); }
    this.signs = { vao, tex, buf, count: quads.length / 6, g: picture.getContext('2d')! };
    this.relabel();
  }
  /** Paints the words again, after they change. */
  relabel() {
    const { gl, signs } = this;
    if (!signs || !this.live) return;
    signs.g.clearRect(0, 0, ...PICTURE as [number, number]); this.live.labels(signs.g);
    gl.bindTexture(gl.TEXTURE_2D, signs.tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, signs.g.canvas); gl.generateMipmap(gl.TEXTURE_2D);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  }
  private add: Add = (shape, p, s, c, kind) => {
    const m = this.moving.get(shape)!, at = m.n * 11;
    if (at + 11 > m.data.length) return;
    const d = m.data; d[at] = p[0]; d[at + 1] = p[1]; d[at + 2] = p[2]; d[at + 3] = s[0]; d[at + 4] = s[1]; d[at + 5] = s[2]; d[at + 6] = c[0]; d[at + 7] = c[1]; d[at + 8] = c[2]; d[at + 9] = kind; d[at + 10] = 0;
    m.n++;
  };

  /** Push one instant of sound (0 to 1); it starts at `from` and spreads. Buildings follow the phrase, not each syllable: any faster reads as flicker. */
  hear(level: number) { const was = this.voice[0]; this.voice.copyWithin(1, 0); this.voice[0] = was + (level - was) * 0.08; }
  get quiet() { return this.voice.every((v) => v < 0.004); }

  /** Where a point of the town is on screen, in CSS pixels; null when behind the camera. */
  toScreen(p: V3): { x: number; y: number } | null {
    const [x, y, w] = project(this.vp, p);
    return w <= 0 ? null : { x: (x * 0.5 + 0.5) * this.canvas.clientWidth, y: (0.5 - y * 0.5) * this.canvas.clientHeight };
  }

  /** While it is on trial, one picture at a time, and how long the machine took to finish each: the browser alone would accept them faster than they are drawn. */
  trial: number[] | null = null;
  private asked: { done: WebGLSync; at: number } | null = null;

  draw(f: Frame, time: number) {
    if (this.asked) {
      if (this.gl.getSyncParameter(this.asked.done, this.gl.SYNC_STATUS) !== this.gl.SIGNALED) return;
      this.trial?.push(performance.now() - this.asked.at); this.gl.deleteSync(this.asked.done); this.asked = null;
    }
    this.paint(f, time);
    const done = this.trial && this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (done) { this.asked = { done, at: performance.now() }; this.gl.flush(); }
  }

  private paint(f: Frame, time: number) {
    const { gl, canvas } = this, L = lightAt(f.hour);
    const w = Math.round(canvas.clientWidth * this.scale), h = Math.round(canvas.clientHeight * this.scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const aspect = w / h, tan = Math.tan(f.fov / 2);
    const view = lookAt(f.eye, f.look);
    this.vp = mul(perspective(f.fov, aspect, 1, 420, f.shift[0], f.shift[1]), view);

    if (this.live) {
      this.grow(time);
      for (const m of this.moving.values()) m.n = 0;
      this.live.draw(this.add, time);
      for (const m of this.moving.values()) if (m.n) { gl.bindBuffer(gl.ARRAY_BUFFER, m.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, m.data, 0, m.n * 11); }
    }
    const H = this.live?.house;
    const centre: V3 = H ? [12.75, 3, 0.4] : [f.look[0], 0, f.look[2] - 8];
    const sunEye: V3 = [centre[0] + L.dir[0] * 120, L.dir[1] * 120, centre[2] + L.dir[2] * 120];
    const sunVP = mul(ortho(H ? 26 : 62, 10, 260), lookAt(sunEye, centre));

    const common = (u: Record<string, WebGLUniformLocation>) => { gl.uniform1fv(u.uVoice, this.voice); gl.uniform1f(u.uPhase, this.phase); gl.uniform2f(u.uFrom, this.from[0], this.from[2]); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uWater, CITY.water); gl.uniformMatrix4fv(u.uSunVP, false, sunVP); };
    const all = (u: Record<string, WebGLUniformLocation>, casting = false) => { gl.uniform1f(u.uRise, 1); for (const p of this.parts) { gl.bindVertexArray(p.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, p.verts, casting ? p.near : p.count); } if (this.rise < 0.01) return; gl.uniform1f(u.uRise, this.rise); for (const p of this.set) { gl.bindVertexArray(p.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, p.verts, p.count); } for (const m of this.moving.values()) if (m.n) { gl.bindVertexArray(m.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, m.verts, m.n); } };

    // The shadows are drawn again only when the sun or a building has moved.
    const cast = this.quiet ? sunVP.join() : '';
    this.odd = !this.odd; // what moves casts its shadow every other picture
    if (!cast || cast !== this.cast || (H && this.odd)) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.fb);
      gl.viewport(0, 0, 2048, 2048); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(this.prog.shadow.p); common(this.prog.shadow.u); all(this.prog.shadow.u, true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    this.cast = cast;
    gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT);

    const sky = (u: Record<string, WebGLUniformLocation>) => { gl.uniform3fv(u.uZenith, L.zen); gl.uniform3fv(u.uHorizon, L.hor); gl.uniform3fv(u.uSunCol, L.sun); gl.uniform3fv(u.uSun, L.dir); gl.uniform1f(u.uNight, L.night); };
    const S = this.prog.sky;
    gl.useProgram(S.p); sky(S.u); gl.uniform1f(S.u.uTime, time);
    const fwd = norm(sub(f.look, f.eye)), right = norm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
    gl.uniform3fv(S.u.uF, fwd); gl.uniform3fv(S.u.uR, right); gl.uniform3fv(S.u.uU, up);
    gl.uniform4f(S.u.uRay, tan * aspect, tan, -f.shift[0], -f.shift[1]);
    gl.depthMask(false); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthMask(true); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);

    const T = this.prog.town;
    gl.useProgram(T.p); common(T.u); sky(T.u);
    gl.uniformMatrix4fv(T.u.uVP, false, this.vp); gl.uniform3fv(T.u.uEye, f.eye); gl.uniform3fv(T.u.uAmbient, L.amb); gl.uniform1f(T.u.uLit, f.lit ?? L.lit);
    gl.uniform4f(T.u.uGlow, f.glowPos[0], f.glowPos[2], 7, f.glow); gl.uniform3f(T.u.uGlowCol, 0.1, 0.45, 1);
    gl.uniform4f(T.u.uBlind, ...CITY.blind, CITY.blindTint); gl.uniform1f(T.u.uHaze, CITY.haze);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.shadow.tex); gl.uniform1i(T.u.uShadow, 0);
    if (this.live && H) { gl.uniform1fv(T.u.uCell, this.live.cells); gl.uniform3f(T.u.uHouse, H[0], H[1], H[2]); gl.uniform3f(T.u.uCellSize, H[3], H[4], H[5]); gl.uniform2f(T.u.uGrid, ...this.live.grid); gl.uniform3f(T.u.uLamp, ...this.live.lamp); }
    all(T.u);
    if (this.signs && this.rise > 0.01) {
      const G = this.prog.sign;
      gl.useProgram(G.p); gl.uniformMatrix4fv(G.u.uVP, false, this.vp); gl.uniform1f(G.u.uNight, L.night); gl.uniform1f(G.u.uRise, this.rise); gl.bindTexture(gl.TEXTURE_2D, this.signs.tex); gl.uniform1i(G.u.uText, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      gl.bindVertexArray(this.signs.vao); gl.drawArrays(gl.TRIANGLES, 0, this.signs.count);
      gl.disable(gl.BLEND); gl.depthMask(true);
    }

    if (f.route > 0.001) {
      const W = this.prog.way;
      gl.useProgram(W.p); gl.uniformMatrix4fv(W.u.uVP, false, this.vp); gl.uniform1f(W.u.uTo, clamp(f.route) * WAY.len); gl.uniform1f(W.u.uTime, time); 
      gl.bindVertexArray(this.way.vao); gl.disable(gl.CULL_FACE);
      gl.uniform1f(W.u.uAlpha, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.way.count);
      // Where a building hides the route, it shows through faintly.
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.GREATER); gl.depthMask(false);
      gl.uniform1f(W.u.uAlpha, 0.45); gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.way.count);
      gl.disable(gl.BLEND); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.enable(gl.CULL_FACE);
    }
  }
}
