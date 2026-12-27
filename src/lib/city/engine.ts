import { shapes, type Shape } from './shapes';
import { at, buildTown, CITY, ROUTE, type Place } from './town';
import { clamp, cross, lerp, lookAt, mix3, mul, norm, ortho, perspective, project, smooth, sub, type V3 } from './math';
import { SHADOW_FS, SHADOW_VS, SKY_FS, SKY_VS, TOWN_FS, TOWN_VS, WAY_FS, WAY_VS } from './shaders';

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

export class City {
  private gl: WebGL2RenderingContext;
  private prog: Record<'town' | 'shadow' | 'sky' | 'way', { p: WebGLProgram; u: Record<string, WebGLUniformLocation> }>;
  private parts: { vao: WebGLVertexArrayObject; verts: number; count: number }[] = [];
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

  constructor(public canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2 not available');
    this.gl = gl;
    const make = (vs: string, fs: string) => {
      const p = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'program');
      const u: Record<string, WebGLUniformLocation> = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i)!.name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n)!; }
      return { p, u };
    };
    this.prog = { town: make(TOWN_VS, TOWN_FS), shadow: make(SHADOW_VS, SHADOW_FS), sky: make(SKY_VS, SKY_FS), way: make(WAY_VS, WAY_FS) };

    const town = buildTown(), geo = shapes();
    const fill = (data: Float32Array) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); };
    const attr = (i: number, n: number, stride: number, off: number, each = 0) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, off * 4); gl.vertexAttribDivisor(i, each); };
    for (const k of Object.keys(geo) as Shape[]) {
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      fill(geo[k]); attr(0, 3, 6, 0); attr(1, 3, 6, 3);
      fill(town[k]); attr(2, 3, 11, 0, 1); attr(3, 3, 11, 3, 1); attr(4, 3, 11, 6, 1); attr(5, 2, 11, 9, 1);
      this.parts.push({ vao, verts: geo[k].length / 6, count: town[k].length / 11 });
    }
    // The ground under everything is one more box, drawn with the rest.
    const ground = gl.createVertexArray()!;
    gl.bindVertexArray(ground);
    fill(geo.box); attr(0, 3, 6, 0); attr(1, 3, 6, 3);
    fill(new Float32Array([0, -0.5, -40, 700, 0.5, 700, 0.62, 0.66, 0.74, 0, 0])); attr(2, 3, 11, 0, 1); attr(3, 3, 11, 3, 1); attr(4, 3, 11, 6, 1); attr(5, 2, 11, 9, 1);
    this.parts.push({ vao: ground, verts: geo.box.length / 6, count: 1 });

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

  /** Push one instant of sound (0 to 1); it starts at `from` and spreads. Buildings follow the phrase, not each syllable: any faster reads as flicker. */
  hear(level: number) { const was = this.voice[0]; this.voice.copyWithin(1, 0); this.voice[0] = was + (level - was) * 0.08; }
  get quiet() { return this.voice.every((v) => v < 0.004); }

  /** Where a point of the town is on screen, in CSS pixels; null when behind the camera. */
  toScreen(p: V3): { x: number; y: number } | null {
    const [x, y, w] = project(this.vp, p);
    return w <= 0 ? null : { x: (x * 0.5 + 0.5) * this.canvas.clientWidth, y: (0.5 - y * 0.5) * this.canvas.clientHeight };
  }

  draw(f: Frame, time: number) {
    const { gl, canvas } = this, L = lightAt(f.hour);
    const w = Math.round(canvas.clientWidth * this.scale), h = Math.round(canvas.clientHeight * this.scale);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const aspect = w / h, tan = Math.tan(f.fov / 2);
    const view = lookAt(f.eye, f.look);
    this.vp = mul(perspective(f.fov, aspect, 1, 420, f.shift[0], f.shift[1]), view);

    const centre: V3 = [f.look[0], 0, f.look[2] - 8];
    const sunEye: V3 = [centre[0] + L.dir[0] * 120, L.dir[1] * 120, centre[2] + L.dir[2] * 120];
    const sunVP = mul(ortho(62, 10, 260), lookAt(sunEye, centre));

    const common = (u: Record<string, WebGLUniformLocation>) => { gl.uniform1fv(u.uVoice, this.voice); gl.uniform1f(u.uPhase, this.phase); gl.uniform2f(u.uFrom, this.from[0], this.from[2]); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uWater, CITY.water); gl.uniformMatrix4fv(u.uSunVP, false, sunVP); };
    const all = () => { for (const p of this.parts) { gl.bindVertexArray(p.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, p.verts, p.count); } };

    // The shadows are drawn again only when the sun or a building has moved.
    const cast = this.quiet ? sunVP.join() : '';
    if (!cast || cast !== this.cast) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.fb);
      gl.viewport(0, 0, 2048, 2048); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(this.prog.shadow.p); common(this.prog.shadow.u); all();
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
    all();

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
