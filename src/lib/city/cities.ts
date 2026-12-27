import type { Lang } from '../../i18n/lang';
import type { V3 } from './math';
import type { Shape } from './shapes';

/** What each instance is; the shader reads it to decide windows, movement and light. */
export const KIND = {
  plain: 0, wall: 1, roof: 2, tree: 3, carX: 4, carZ: 5, slab: 6,
  // Monuments: these stand still when the voice goes by.
  stone: 7, arches: 8, archesRound: 9, glass: 10, lamp: 11, gothic: 12,
  // Painted boards that can be read at any hour.
  sign: 13,
} as const;

export const hex = (h: string): V3 => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)) as V3;
const all = (...h: string[]) => h.map(hex);

/** The tools a city builds its monuments with. */
export type Kit = {
  add: (shape: Shape, p: V3, s: V3, c: V3, kind: number) => void;
  tree: (x: number, z: number, k?: number, style?: Tree) => void;
  rnd: () => number;
};
export type Tree = 'round' | 'palm' | 'pine' | 'cypress' | 'fir';

export type City = {
  walls: V3[]; roofs: V3[]; flats: V3[]; leaves: V3[]; trees: Tree[];
  /** Share of flat roofs, and of chimneys on the others. */
  flat: number; chimneys: number;
  height: (rnd: () => number, i: number, j: number) => number;
  /** Cars and buses: colour, length, height. */
  cars: [V3, number, number][];
  /** The shutters, and how much of their own colour they have. */
  blind: V3; blindTint: number;
  /** 9: the bay of Taskato Pro, with the sea in front of it and to its left. 0 dry land, 1 the sea in front of the town, 2 a river through it, 3 a strait with land across. The shapes are in `shore`, here and in the shader. */
  water: 0 | 1 | 2 | 3 | 9;
  /** Thickness of the haze: 1 hides what is 150 units away. */
  haze: number;
  /** Share of the low flat houses with a wind tower on the roof. */
  wind?: number;
  /** The buildings the story names: their walls, and the pitched roof they have in some cities. */
  told: V3; crown?: V3;
  /** Their heights, where they differ from PLACES. */
  heights?: Partial<Record<string, number>>;
  /** Where the first view looks on a phone, too narrow to show everything: x. */
  aim?: number;
  /** Circles left free of blocks: x, z, radius. */
  clear: V3[];
  monuments: (kit: Kit) => void;
  /** Builds everything instead of the streets and blocks of town.ts. */
  build?: (kit: Kit) => void;
  /** It has a building whose rooms are lit from inside (src/pro/hotel.ts). */
  rooms?: true;
};

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Distance to the water, positive on land. The shader has its twin: change both. */
export function shore(water: number, x: number, z: number): number {
  if (water === 9) {
    const line = (a: number) => 12 - 112 * (1 - smooth(-78, -14, a)) + Math.sin(a * 0.13) * 1.6;
    const slope = (line(x + 1) - line(x - 1)) / 2;
    return (line(x) - z) / Math.sqrt(1 + slope * slope);
  }
  if (water === 1 || water === 3) {
    const d = (z + 62 - 46 * smooth(5, 60, x) - Math.sin(x * 0.11) * 1.2) * 0.75;
    return water === 1 ? d : Math.max(d, Math.min(x - 70 - Math.sin(z * 0.09) * 3, -34 - z));
  }
  if (water === 2) return Math.abs(x - (12 + 30 * smooth(-100, -10, z))) - 7;
  return 99;
}

/* ---------- Las Palmas de Gran Canaria: the bay, the beach and the painted houses ---------- */

const palmas: City = {
  walls: all('#FFFFFF', '#FFFFFF', '#FFF6E3', '#F9CF62', '#F2A07C', '#8CCBDD', '#A5D6B4', '#F6BFC6', '#F7DDA6', '#9DBDE6', '#EF8F72'),
  roofs: all('#E0A07C', '#D99570'), flats: all('#F6F1E6', '#EFE6D6', '#E9D2B8', '#F8F5EE'), leaves: all('#5FAE6E', '#79BC72', '#4C9C66'),
  trees: ['palm', 'palm', 'palm', 'round'], flat: 0.9, chimneys: 0.1,
  height: (rnd, i, j) => { const beach = Math.max(0, 1 - Math.abs(shore(1, i * 13, j * 13) - 14) / 12); return 2.4 + rnd() * 3.2 + (rnd() < (i < -1 ? beach * 0.55 : 0) ? 5 + rnd() * 4 : 0); },
  cars: [['#FFFFFF', 1.5, 0.55], ['#4FA6D8', 1.5, 0.55], ['#F2B84B', 1.5, 0.55], ['#FFFFFF', 1.5, 0.55], ['#F6D24A', 2.8, 0.95]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#8A6A4B'), blindTint: 0.35, water: 1, haze: 0.62, told: hex('#FFFFFF'), heights: { direccion: 12 },
  aim: 11, clear: [[-13, -39, 6]],
  monuments({ add, tree, rnd }) {
    const stone = hex('#CFC3AE'), pale = hex('#F3E9D6'), dark = hex('#A99C86');
    // The cathedral of Santa Ana, with its two bell towers, and the square in front.
    add('box', [-13, 0, -39], [12, 0.2, 13], hex('#F1E8D8'), KIND.slab);
    add('box', [-13, 0.2, -42], [6.6, 7, 9], pale, KIND.gothic);
    add('gableZ', [-13, 7.2, -42], [6.6, 1.8, 9], stone, KIND.stone);
    add('box', [-13, 0.2, -37.2], [8.6, 8, 1.4], stone, KIND.arches);
    for (const x of [-16.6, -9.4]) {
      add('box', [x, 0.2, -37.2], [2.5, 11.5, 2.5], stone, KIND.arches);
      add('box', [x, 11.7, -37.2], [2.9, 0.4, 2.9], dark, KIND.stone);
      add('cylinder', [x, 12.1, -37.2], [2, 2.2, 2], stone, KIND.archesRound);
      add('ball', [x, 14.3, -37.2], [1.05, 1.3, 1.05], dark, KIND.stone);
      add('cone', [x, 15.4, -37.2], [0.35, 1.3, 0.35], dark, KIND.stone);
    }
    add('cylinder', [-13, 8, -43], [4, 2.4, 4], stone, KIND.archesRound);
    add('ball', [-13, 10.4, -43], [2, 1.9, 2], hex('#D8A06F'), KIND.stone);
    for (const x of [-17.5, -15, -11, -8.5]) tree(x, -33.6, 1);

    // The promenade: palms along the sand, and parasols on it.
    const PAR = all('#FFFFFF', '#F9CF62', '#5DB5D6', '#F2937A');
    for (let x = -88; x < 84; x += 3.4) {
      let z = -75; while (shore(1, x, z) < 8.6 && z < 20) z += 0.5;
      if (z < 20) tree(x, z, 1.05 + rnd() * 0.3, 'palm');
      if (z < 20 && rnd() < 0.8) {
        const px = x + rnd() * 2, pz = z - 4.4 - rnd() * 3.2, d = shore(1, px, pz);
        if (d > 1.6 && d < 7) { add('box', [px, 0.05, pz], [0.09, 1.1, 0.09], hex('#EFE6D6'), KIND.stone); add('cone', [px, 0.95, pz], [1.7, 0.5, 1.7], PAR[Math.floor(rnd() * PAR.length)], KIND.stone); }
      }
    }
    // The lighthouse on its rock, at the end of the bay.
    add('ball', [47, 0, -78], [9, 2.6, 6], hex('#B79C80'), KIND.stone);
    add('ball', [55, 0, -80], [7, 1.8, 5], hex('#A98D72'), KIND.stone);
    add('box', [51, 1.6, -79], [4, 2, 2.6], hex('#FFFFFF'), KIND.stone);
    add('cylinder', [47, 2, -78], [2.6, 14, 2.6], hex('#FFFFFF'), KIND.stone);
    add('cylinder', [47, 16, -78], [3.4, 0.4, 3.4], hex('#D9DEE4'), KIND.stone);
    add('cylinder', [47, 16.4, -78], [1.8, 1.7, 1.8], hex('#FFE9A8'), KIND.lamp);
    add('cone', [47, 18.1, -78], [2.4, 1.3, 2.4], hex('#E2795A'), KIND.stone);
    // Sails.
    for (const [x, z, k] of [[22, -72, 1.1], [32, -92, 1.5], [6, -96, 1.4], [66, -62, 1.2], [-22, -88, 1.3], [44, -56, 0.9], [18, -122, 2], [72, -100, 1.8]]) {
      add('box', [x, 0.02, z], [2.6 * k, 0.45 * k, 0.8 * k], hex('#FFFFFF'), KIND.stone);
      add('pyramid', [x - 0.35 * k, 0.6 * k, z], [1.7 * k, 3.6 * k, 0.12 * k], hex('#FFFFFF'), KIND.stone);
      add('pyramid', [x + 0.75 * k, 0.6 * k, z], [1 * k, 2.5 * k, 0.12 * k], hex('#F4E3C4'), KIND.stone);
    }
    // La Isleta: old volcanoes across the water.
    const lava = all('#B08D76', '#A5836F', '#BC9A7F');
    for (const [x, z, w, h] of [[-46, -150, 70, 22], [-12, -160, 56, 15], [-84, -140, 60, 17], [20, -172, 60, 10]]) add('cone', [x, -0.5, z], [w, h, w * 0.7], lava[Math.floor(rnd() * 3)], KIND.stone);
  },
};

/* ---------- Rome: ochre walls, tiles, domes and umbrella pines ---------- */

const roma: City = {
  walls: all('#F2C894', '#EDB482', '#F6DDB5', '#E9A67E', '#F8E8CC', '#F0BF9A', '#F5D39F', '#E8B690', '#FBF1DF'),
  roofs: all('#DC9C78', '#D6906C', '#E4AC8A', '#DDA283'), flats: all('#EFE0C8', '#E7D3B6'), leaves: all('#5E9A6A', '#6FA873', '#4F8B60'),
  trees: ['pine', 'pine', 'cypress', 'round'], flat: 0.14, chimneys: 0.35,
  height: (rnd) => 3 + rnd() * 3.1,
  cars: [['#FFFFFF', 1.5, 0.55], ['#F4F1EA', 1.5, 0.55], ['#D9674F', 1.2, 0.6], ['#5D83B8', 1.5, 0.55], ['#8FBF9A', 1.1, 0.6]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#5D8A72'), blindTint: 0.6, water: 0, haze: 0.7, told: hex('#FFF3DC'), crown: hex('#D98F68'), heights: { direccion: 9.4, goya: 9, oficina: 7.6 },
  clear: [[29, -62, 15], [1, -76, 13], [13, -26, 5], [-26, -52, 4], [-39, -26, 4]],
  monuments({ add, tree, rnd }) {
    const trav = hex('#EAD3AE'), warm = hex('#DDBE93'), lead = hex('#A9BEC6'), pale = hex('#F7EDDC'), paving = hex('#EFE3CD');
    // The Colosseum: the inner ring whole, the outer one broken as it is.
    const cx = 29, cz = -62;
    add('cylinder', [cx, 0, cz], [31, 0.2, 28], paving, KIND.slab);
    add('ring', [cx, 0.2, cz], [24, 9, 20], warm, KIND.archesRound);
    add('ring', [cx, 0.2, cz], [19.6, 6, 15.8], trav, KIND.stone);
    add('ring', [cx, 0.2, cz], [15.8, 3.4, 12.2], warm, KIND.stone);
    add('arc', [cx, 0.2, cz], [26.6, 13.4, 22.6], trav, KIND.archesRound);
    for (let a = 0; a < 6.2; a += 0.42) tree(cx + Math.sin(a) * 16.4, cz + Math.cos(a) * 14.6, 0.9 + rnd() * 0.3, a > 2 && a < 4.4 ? 'cypress' : 'pine');

    // Saint Peter's, with its square and the obelisk.
    const px = 1, pz = -78;
    add('box', [px, 0, pz + 4], [26, 0.2, 26], paving, KIND.slab);
    add('box', [px, 0.2, pz], [17, 8.4, 13], pale, KIND.gothic);
    add('box', [px, 0.2, pz + 7.2], [19, 9.4, 1.8], trav, KIND.arches);
    add('gableX', [px, 9.6, pz + 7.2], [7, 1.6, 2], pale, KIND.stone);
    add('box', [px, 9.6, pz + 7.2], [19.4, 0.5, 2.1], pale, KIND.stone);
    add('cylinder', [px, 8.6, pz], [10.6, 5.6, 10.6], trav, KIND.archesRound);
    add('cylinder', [px, 14.2, pz], [11.4, 0.6, 11.4], pale, KIND.stone);
    add('ball', [px, 14.8, pz], [5.1, 7.4, 5.1], lead, KIND.stone);
    add('cylinder', [px, 21.6, pz], [1.9, 2.4, 1.9], pale, KIND.archesRound);
    add('cone', [px, 24, pz], [2.1, 2.2, 2.1], lead, KIND.stone);
    add('box', [px, 26, pz], [0.18, 1.7, 0.18], hex('#E7C46A'), KIND.stone); add('box', [px, 26.9, pz], [0.9, 0.18, 0.18], hex('#E7C46A'), KIND.stone);
    for (const s of [-1, 1]) {
      add('cylinder', [px + s * 6.3, 8.6, pz + 3.6], [3.2, 2.2, 3.2], trav, KIND.archesRound); add('ball', [px + s * 6.3, 10.8, pz + 3.6], [1.6, 2, 1.6], lead, KIND.stone);
      add('box', [px + s * 11, 0.2, pz + 12], [1.6, 3.4, 10], trav, KIND.arches);
    }
    add('pyramid', [px, 0.2, pz + 14], [1.1, 9, 1.1], hex('#D9A98C'), KIND.stone);

    // The Pantheon, among the houses.
    add('box', [13, 0, -26], [10, 0.2, 10], paving, KIND.slab);
    add('cylinder', [13, 0.2, -27.2], [8, 4.4, 8], warm, KIND.archesRound);
    add('cylinder', [13, 4.6, -27.2], [7.2, 0.6, 7.2], hex('#CDB28C'), KIND.stone);
    add('ball', [13, 5, -27.2], [3.4, 1.9, 3.4], hex('#C9C4B8'), KIND.stone);
    add('box', [13, 0.2, -22.6], [5.8, 3.4, 2.4], trav, KIND.arches);
    add('gableZ', [13, 3.6, -22.6], [6.2, 1.6, 2.7], pale, KIND.stone);

    // Two baroque churches.
    for (const [x, z] of [[-26, -52], [-39, -26]]) {
      add('box', [x, 0, z], [10, 0.2, 10], paving, KIND.slab);
      add('box', [x, 0.2, z], [6, 6, 8], pale, KIND.gothic); add('box', [x, 0.2, z + 4.2], [6.8, 7.4, 0.9], trav, KIND.arches); add('gableZ', [x, 7.6, z + 4.2], [4.4, 1.2, 0.9], pale, KIND.stone);
      add('cylinder', [x, 6.2, z - 0.6], [4.6, 2.6, 4.6], trav, KIND.archesRound); add('ball', [x, 8.8, z - 0.6], [2.3, 2.9, 2.3], lead, KIND.stone); add('cylinder', [x, 11.4, z - 0.6], [0.7, 1.2, 0.7], pale, KIND.stone); add('cone', [x, 12.6, z - 0.6], [0.9, 1, 0.9], lead, KIND.stone);
      for (const s of [-1, 1]) tree(x + s * 4.4, z + 2, 1, 'cypress');
    }
    // A fountain in the first garden.
    add('cylinder', [0, 0.2, 0], [4, 0.45, 4], pale, KIND.stone); add('cylinder', [0, 0.62, 0], [3.5, 0.05, 3.5], hex('#7FC2DA'), KIND.stone);
    add('cylinder', [0, 0.2, 0], [0.5, 1.9, 0.5], pale, KIND.stone); add('cylinder', [0, 1.9, 0], [1.7, 0.25, 1.7], pale, KIND.stone);
  },
};

/* ---------- London: brick terraces, the Thames and its landmarks ---------- */

const london: City = {
  walls: all('#D0937A', '#C68A72', '#DBA486', '#E8CBA4', '#DDBB92', '#FFFFFF', '#F6F0E4', '#C6896F', '#EADCC6', '#BCD0E4', '#F2D7D9'),
  roofs: all('#93A3BC', '#8797B2', '#A3AFC2', '#C08C74', '#9DABC0'), flats: all('#D9DCE0', '#C9CFD8'), leaves: all('#6BA673', '#7DB37E', '#5B9968'),
  trees: ['round'], flat: 0.16, chimneys: 0.95,
  height: (rnd) => 3 + rnd() * 2.6,
  cars: [['#D8342B', 2.7, 1.35], ['#22262E', 1.5, 0.62], ['#D8342B', 2.7, 1.35], ['#FFFFFF', 1.5, 0.55], ['#22262E', 1.5, 0.62], ['#5B7FB0', 1.5, 0.55]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#FFFFFF'), blindTint: 0.75, water: 2, haze: 0.74, told: hex('#FFFFFF'), crown: hex('#9DADC4'), heights: { direccion: 9 },
  aim: 11, clear: [[23, -37, 8], [47, -52, 8], [-1, -80, 8], [15, -84, 5]],
  monuments({ add, tree, rnd }) {
    const gold = hex('#E2C08C'), sand = hex('#D9B783'), slate = hex('#6F7E92'), white = hex('#FFFFFF'), stone = hex('#EDE6D8'), blue = hex('#7DB4DC');
    // Westminster, on the bank, and the clock tower at its end.
    add('box', [22.4, 0, -39], [11, 0.2, 18], hex('#C9DDBB'), KIND.slab);
    add('box', [24.6, 0.2, -41], [4.6, 6.2, 13], gold, KIND.gothic);
    add('gableZ', [24.6, 6.4, -41], [4.6, 1.6, 13], slate, KIND.stone);
    for (let z = -47; z <= -35; z += 3) for (const x of [22.2, 27]) { add('box', [x, 0.2, z], [0.55, 8, 0.55], sand, KIND.stone); add('pyramid', [x, 8.2, z], [0.7, 1.5, 0.7], sand, KIND.stone); }
    add('box', [24.6, 0.2, -48.6], [4.4, 13.5, 4.4], gold, KIND.gothic);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add('pyramid', [24.6 + a * 1.9, 13.7, -48.6 + b * 1.9], [0.8, 2.6, 0.8], sand, KIND.stone);
    const bx = 24.4, bz = -31.6;
    add('box', [bx, 0.2, bz], [3, 16, 3], gold, KIND.gothic);
    add('box', [bx, 16.2, bz], [3.5, 3.6, 3.5], sand, KIND.stone);
    for (const [x, z, sx, sz] of [[0, 1.78, 1.36, 0.1], [0, -1.78, 1.36, 0.1], [1.78, 0, 0.1, 1.36], [-1.78, 0, 0.1, 1.36]]) add('ball', [bx + x, 18, bz + z], [sx, 1.36, sz], hex('#FFF9E8'), KIND.lamp);
    add('box', [bx + 0.0, 18, bz + 1.9], [0.13, 1.05, 0.06], hex('#1F2937'), KIND.stone); add('box', [bx - 0.36, 17.94, bz + 1.9], [0.74, 0.13, 0.06], hex('#1F2937'), KIND.stone);
    add('box', [bx - 1.9, 18, bz], [0.06, 1.05, 0.13], hex('#1F2937'), KIND.stone);
    add('pyramid', [bx, 19.8, bz], [3.7, 3.2, 3.7], slate, KIND.stone); add('box', [bx, 21.6, bz], [1.5, 1.5, 1.5], gold, KIND.arches); add('pyramid', [bx, 23.1, bz], [1.8, 5, 1.8], slate, KIND.stone);

    // The big wheel, across the river.
    add('wheel', [46, 1.4, -52], [21, 21, 0.7], white, KIND.stone);
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) add('box', [46 + s * (0.7 + k * 0.75), 11.4 - (k + 1) * 1.9, -51], [0.42, 2.1, 0.42], white, KIND.stone);
    add('ball', [46, 11.9, -51.6], [0.8, 0.8, 1], white, KIND.stone);
    for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; add('ball', [46 + Math.cos(a) * 10.9, 11.9 + Math.sin(a) * 10.9, -51.6], [0.62, 0.5, 0.5], hex('#CFE4F4'), KIND.lamp); }

    // Tower Bridge.
    const mz = -68, mx = 12 + 30 * smooth(-100, -10, mz);
    add('box', [mx, 2.2, mz], [30, 0.6, 2.6], blue, KIND.stone);
    add('box', [mx, 10, mz], [8, 0.7, 1.2], blue, KIND.stone); add('box', [mx, 11.6, mz], [8, 0.4, 1.2], white, KIND.stone);
    for (const s of [-1, 1]) {
      const x = mx + s * 4.6;
      add('box', [x, 0, mz], [4, 2.2, 4.6], stone, KIND.stone); add('box', [x, 2.2, mz], [3, 11, 3], stone, KIND.gothic);
      add('pyramid', [x, 13.2, mz], [2.6, 4.4, 2.6], slate, KIND.stone);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { add('box', [x + a * 1.4, 2.2, mz + b * 1.4], [0.6, 12, 0.6], stone, KIND.stone); add('pyramid', [x + a * 1.4, 14.2, mz + b * 1.4], [0.7, 2, 0.7], slate, KIND.stone); }
      for (let k = 0; k < 7; k++) { const t = k / 7; add('box', [x + s * (1.8 + t * 8), 2.6, mz], [0.28, 7.2 * (1 - t) * (1 - t) + 0.5, 0.28], blue, KIND.stone); add('box', [x + s * (2.3 + t * 8), 2.7 + 7.2 * (1 - t) * (1 - t), mz], [1.3, 0.35, 0.5], blue, KIND.stone); }
    }
    // Saint Paul's.
    const px = -1, pz = -80;
    add('box', [px, 0, pz], [15, 0.2, 15], hex('#E9E6DF'), KIND.slab); add('box', [px, 0.2, pz], [8, 7, 14], stone, KIND.gothic);
    add('cylinder', [px, 7.2, pz], [7.4, 4.6, 7.4], stone, KIND.archesRound); add('ball', [px, 11.8, pz], [3.7, 5, 3.7], hex('#A9B8C2'), KIND.stone);
    add('cylinder', [px, 16.4, pz], [1.3, 2, 1.3], stone, KIND.archesRound); add('cone', [px, 18.4, pz], [1.1, 2.6, 1.1], hex('#E3C16E'), KIND.stone);
    for (const s of [-1, 1]) { add('box', [px + s * 3.2, 0.2, pz + 7.4], [2, 9.4, 2], stone, KIND.arches); add('cone', [px + s * 3.2, 9.6, pz + 7.4], [1.8, 2.8, 1.8], slate, KIND.stone); }
    // The City, beyond: the glass pyramid, the cucumber and their neighbours.
    add('pyramid', [15, 0, -84], [8.4, 40, 8.4], hex('#A9CDE8'), KIND.glass);
    add('ball', [4.5, 10, -101], [4.6, 19, 4.6], hex('#8FBFD9'), KIND.glass);
    for (const [x, z, w, h] of [[12, -104, 7, 27], [-8, -106, 6, 22], [22, -108, 6, 32], [-3, -112, 7, 30]]) add('box', [x, 0, z], [w, h, w], hex('#B4CFE4'), KIND.glass);
    // Trees along the embankment, and boats.
    for (let z = 24; z > -64; z -= 3.6) for (const s of [-1, 1]) { const c = 12 + 30 * smooth(-100, -10, z); if (rnd() < 0.75 && !(s < 0 && z < -28 && z > -52)) tree(c + s * 8.6, z, 0.85); }
    for (const [x, z] of [[41, -4], [38, -30], [28, -58]]) { add('box', [x, 0.02, z], [1.3, 0.6, 4.4], white, KIND.stone); add('box', [x, 0.6, z + 0.3], [1, 0.55, 2.8], hex('#C94A3F'), KIND.stone); }
  },
};

/* ---------- Istanbul: mosques, the Galata tower and the bridge between two continents ---------- */

const istanbul: City = {
  walls: all('#F5E2C4', '#F0CBAA', '#F8EDDA', '#EBBB9F', '#E1E6E9', '#F4D596', '#CCDEE4', '#F5CDC4', '#FFFFFF', '#E7C9A8'),
  roofs: all('#CF8C6C', '#D89A78', '#C58264', '#D6977A'), flats: all('#EFE6D8', '#E3E0DA'), leaves: all('#6AA875', '#5B9A69', '#7DB57F', '#E7A9C6'),
  trees: ['round', 'round', 'cypress'], flat: 0.24, chimneys: 0.45,
  height: (rnd) => 3 + rnd() * 3.6,
  cars: [['#F7C52B', 1.5, 0.58], ['#F7C52B', 1.5, 0.58], ['#D9473C', 4.4, 1.1], ['#FFFFFF', 1.5, 0.55], ['#F7C52B', 1.5, 0.58], ['#5D83B8', 1.5, 0.55]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#8E6E58'), blindTint: 0.3, water: 3, haze: 0.68, told: hex('#FFF8EA'), crown: hex('#D4937A'), heights: { direccion: 8.4 }, aim: 12,
  clear: [[0, -47, 11], [-34, -46, 11], [13, -26, 4]],
  monuments({ add, tree, rnd }) {
    const stone = hex('#EDE4D3'), lead = hex('#A7B4BF'), gold = hex('#E7C46A'), paving = hex('#EEE6D8');
    const minaret = (x: number, z: number, h: number) => {
      add('box', [x, 0.2, z], [1.5, h * 0.3, 1.5], stone, KIND.stone); add('cylinder', [x, 0.2 + h * 0.3, z], [1.05, h * 0.5, 1.05], stone, KIND.stone);
      for (const k of [0.52, 0.72]) add('cylinder', [x, h * k, z], [1.75, 0.42, 1.75], stone, KIND.stone);
      add('cone', [x, 0.2 + h * 0.8, z], [1.25, h * 0.24, 1.25], lead, KIND.stone); add('box', [x, h * 1.03, z], [0.12, 0.8, 0.12], gold, KIND.stone);
    };
    // A great mosque: domes stepping down from the middle one, a courtyard and its minarets.
    const mosque = (x: number, z: number, wall: V3, k: number, towers: number) => {
      add('box', [x, 0, z + 2], [20 * k, 0.2, 24 * k], paving, KIND.slab);
      add('box', [x, 0.2, z], [14 * k, 5.4 * k, 14 * k], wall, KIND.arches);
      add('box', [x, 5.6 * k, z], [10.6 * k, 2 * k, 10.6 * k], wall, KIND.gothic);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) add('ball', [x + a * 5 * k, 6 * k, z + b * 5 * k], [3.5 * k, 3 * k, 3.5 * k], lead, KIND.stone);
      for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { add('ball', [x + a * 5.5 * k, 5.6 * k, z + b * 5.5 * k], [1.5 * k, 1.5 * k, 1.5 * k], lead, KIND.stone); }
      add('cylinder', [x, 7.6 * k, z], [9 * k, 1.7 * k, 9 * k], wall, KIND.archesRound);
      add('ball', [x, 9.2 * k, z], [4.5 * k, 4 * k, 4.5 * k], lead, KIND.stone); add('box', [x, 13 * k, z], [0.16, 1.5, 0.16], gold, KIND.stone);
      add('box', [x, 0.2, z + 10.2 * k], [14 * k, 2.6 * k, 6.4 * k], wall, KIND.arches);
      for (let i = -2; i <= 2; i++) add('ball', [x + i * 2.7 * k, 2.8 * k, z + 12.4 * k], [1.15 * k, 1 * k, 1.15 * k], lead, KIND.stone);
      const h = 23 * k; minaret(x - 8 * k, z + 7 * k, h); minaret(x + 8 * k, z + 7 * k, h);
      if (towers > 2) { minaret(x - 8 * k, z - 7 * k, h); minaret(x + 8 * k, z - 7 * k, h); }
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) tree(x + s * 9.4 * k, z + (i * 4 + 9) * k, 1, 'cypress');
    };
    mosque(0, -49, stone, 1, 4);
    mosque(-34, -48, hex('#E9B79C'), 0.92, 4);

    // The Galata tower.
    add('cylinder', [13, 0, -26], [9.6, 0.2, 9.6], paving, KIND.slab);
    add('cylinder', [13, 0.2, -26], [5, 11, 5], hex('#E2D3BB'), KIND.stone); add('cylinder', [13, 3.4, -26], [5.15, 0.3, 5.15], stone, KIND.stone);
    add('cylinder', [13, 11.2, -26], [5.4, 2.6, 5.4], hex('#E9DDC8'), KIND.archesRound); add('cylinder', [13, 13.8, -26], [6, 0.35, 6], stone, KIND.stone);
    add('cylinder', [13, 14.1, -26], [4.3, 1.7, 4.3], hex('#E2D3BB'), KIND.archesRound); add('cone', [13, 15.8, -26], [5, 5, 5], hex('#7F93A6'), KIND.stone); add('box', [13, 20.6, -26], [0.14, 1.2, 0.14], gold, KIND.stone);

    // The bridge from Europe to Asia.
    const z = -62, a = 30, b = 66, steel = hex('#D7DEE6'), top = 21, deck = 7;
    add('box', [47, deck, z], [74, 0.6, 2.4], steel, KIND.stone);
    for (const x of [a, b]) { for (const s of [-1, 1]) add('box', [x, 0, z + s * 1.5], [1.1, top, 0.8], steel, KIND.stone); for (const y of [9, 14.5, 20]) add('box', [x, y, z], [1, 0.9, 3], steel, KIND.stone); add('box', [x, 0, z], [3.4, 1.4, 5], stone, KIND.stone); }
    const cable = (x: number) => { const t = (x - a) / (b - a); return t < 0 ? top + (x - a) * 0.95 : t > 1 ? top - (x - b) * 0.95 : deck + 1.4 + (top - deck - 1.4) * (2 * t - 1) ** 2; };
    for (let x = 16; x < 81; x += 0.75) { const y = cable(x), y2 = cable(x + 0.75), low = Math.min(y, y2); if (low > deck) add('box', [x + 0.375, low, z + 1.3], [0.78, Math.abs(y2 - y) + 0.22, 0.2], steel, KIND.stone); }
    for (let x = a + 2; x < b; x += 2) add('box', [x, deck, z + 1.3], [0.1, cable(x) - deck, 0.1], steel, KIND.stone);

    // The Maiden's Tower on its islet.
    add('cylinder', [47, 0, -44], [7, 0.7, 6], hex('#CFC4B2'), KIND.stone); add('box', [46, 0.7, -44], [3.6, 2, 3], hex('#FFFFFF'), KIND.gothic); add('gableX', [46, 2.7, -44], [3.8, 0.9, 3.2], hex('#C98566'), KIND.stone);
    add('box', [48.3, 0.7, -44], [1.8, 5.2, 1.8], hex('#FFFFFF'), KIND.gothic); add('cylinder', [48.3, 5.9, -44], [2, 0.8, 2], hex('#FFE9A8'), KIND.lamp); add('ball', [48.3, 6.7, -44], [0.95, 1, 0.95], lead, KIND.stone); add('box', [48.3, 7.6, -44], [0.1, 1.4, 0.1], gold, KIND.stone);
    // Ferries, white with their yellow funnels.
    for (const [x, zz, k] of [[36, -46, 1], [57, -30, 1.1], [18, -78, 1.2], [48, -84, 1.2], [-14, -84, 1.2]]) {
      add('box', [x, 0.02, zz], [6.4 * k, 0.7 * k, 1.7 * k], hex('#33465E'), KIND.stone); add('box', [x, 0.7 * k, zz], [5.6 * k, 0.75 * k, 1.6 * k], hex('#FFFFFF'), KIND.gothic); add('box', [x + 0.2, 1.45 * k, zz], [3.6 * k, 0.6 * k, 1.3 * k], hex('#FFFFFF'), KIND.stone);
      add('cylinder', [x + 0.4, 2 * k, zz], [0.7 * k, 1.1 * k, 0.7 * k], hex('#F2B632'), KIND.stone);
    }
    // Asia: green hills with houses, and one more mosque on the skyline.
    const far = (x: number, zz: number, y: number) => { const w = 2.4 + rnd() * 2, h = 2 + rnd() * 2.4; add('box', [x, y, zz], [w, h, 2.6], istanbul.walls[Math.floor(rnd() * 10)], KIND.gothic); add('gableX', [x, y + h, zz], [w + 0.2, 0.9, 2.8], istanbul.roofs[Math.floor(rnd() * 4)], KIND.stone); };
    for (const [x, zz, w, h, d] of [[98, -92, 40, 15, 44], [54, -146, 60, 13, 24], [-6, -152, 66, 11, 24], [-66, -146, 56, 14, 24]]) {
      add('ball', [x, -1, zz], [w, h, d], hex('#7FB18A'), KIND.stone);
      for (let i = 0; i < 46; i++) { const u = (rnd() - 0.5) * 1.7, v = rnd() * 0.85, r = 1 - u * u - v * v; if (r > 0.05) far(x + u * w, zz + v * d, Math.max(0, -1 + h * Math.sqrt(r) - 0.5)); }
    }
    for (let i = 0; i < 34; i++) { const x = 73 + rnd() * 22, zz = -40 - rnd() * 40; if (shore(3, x, zz) > 2.5) far(x, zz, 0.1); }
    for (let x = -88; x < 40; x += 4) { let q = -75; while (shore(3, x, q) < 3.2 && q < 20) q += 0.5; if (rnd() < 0.7) tree(x, q, 0.9, 'round'); }
  },
};

/* ---------- Dubai: the tallest tower, the sail in the sea and the houses with wind towers ---------- */

const dubai: City = {
  walls: all('#F3E3C6', '#EAD3AE', '#FBF4E6', '#E3C79E', '#FFFFFF', '#F0DABB', '#DDBE94', '#F7EBD6', '#E9CDB4'),
  roofs: all('#D9B588', '#CFA97C'), flats: all('#EFE2CA', '#E3D0AF', '#EADAC0', '#F3EBDC'), leaves: all('#5E9F62', '#74B06C', '#4F9062'),
  trees: ['palm', 'palm', 'palm', 'round'], flat: 1, chimneys: 0, wind: 0.13,
  height: (rnd, i, j) => 2.3 + rnd() * 2.7 + (j < -3 && i < -1 && rnd() < 0.5 ? 5 + rnd() * 6 : 0),
  cars: [['#FFFFFF', 1.5, 0.55], ['#F1DDB6', 1.5, 0.58], ['#FFFFFF', 1.6, 0.72], ['#2B3040', 1.6, 0.72], ['#F1DDB6', 1.5, 0.58], ['#C9484A', 2.8, 1]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#A98458'), blindTint: 0.35, water: 1, haze: 0.62, told: hex('#FFFFFF'), aim: 2,
  clear: [[1, -50, 6.5], [-13, -39, 6], [-39, -49, 7], [13, -26, 5], [-17, -57, 5]],
  monuments({ add, tree, rnd }) {
    const steel = hex('#C3D6E6'), glass = hex('#A5C6DE'), white = hex('#FFFFFF'), stone = hex('#F4EBDB'), gold = hex('#DDB565'), sand = hex('#E9CF9F'), paving = hex('#F2E8D6');
    // Burj Khalifa: three wings around a core, each step ending one wing higher than the one before.
    const bx = 1, bz = -50;
    add('cylinder', [bx, 0, bz], [13, 0.2, 13], paving, KIND.slab);
    add('cylinder', [bx, 0.2, bz], [3.1, 40, 3.1], steel, KIND.glass);
    for (let k = 0; k < 12; k++) {
      const a = (k % 3) * (Math.PI * 2 / 3) + 0.5, out = 4.3 - Math.floor(k / 3) * 1.02, h = 7 + k * 2.65;
      add('cylinder', [bx + Math.sin(a) * out, 0.2, bz + Math.cos(a) * out], [2.5 - k * 0.05, h, 2.5 - k * 0.05], k % 2 ? glass : steel, KIND.glass);
      add('cylinder', [bx + Math.sin(a) * out, 0.2 + h, bz + Math.cos(a) * out], [2.3 - k * 0.05, 0.22, 2.3 - k * 0.05], white, KIND.stone);
    }
    add('cylinder', [bx, 40, bz], [2, 3.4, 2], steel, KIND.glass); add('cylinder', [bx, 43.4, bz], [1.1, 2.6, 1.1], steel, KIND.stone); add('cone', [bx, 46, bz], [0.7, 7, 0.7], white, KIND.stone);
    // Its neighbours: the twin towers with slanted tops, and the avenue.
    for (const [x, z, h] of [[-15.4, -58.4, 23], [-19.6, -55.8, 19]]) { add('box', [x, 0, z], [3, h, 3], steel, KIND.glass); add('pyramid', [x, h, z], [3, 5.5, 3], glass, KIND.glass); }

    // The Frame: two towers and the bridge between them.
    const fx = -39, fz = -49;
    add('box', [fx, 0, fz], [15, 0.2, 12], hex('#C4DFB6'), KIND.slab);
    for (const s of [-1, 1]) { add('box', [fx + s * 4.6, 0.2, fz], [2, 21, 1.7], gold, KIND.gothic); add('box', [fx + s * 5.75, 0.2, fz], [0.3, 21, 1.9], hex('#F0D28E'), KIND.stone); }
    add('box', [fx, 0.2, fz], [11.8, 2.2, 1.7], gold, KIND.stone); add('box', [fx, 19, fz], [11.8, 2.6, 1.7], gold, KIND.arches); add('box', [fx, 21.4, fz], [12.2, 0.4, 2.1], hex('#F0D28E'), KIND.stone);
    for (const x of [-6, -3, 3, 6]) tree(fx + x, fz + 4.6, 1, 'palm');

    // A white mosque with its dome and two minarets.
    const mx = -13, mz = -41;
    add('box', [mx, 0, mz + 2], [12, 0.2, 13], paving, KIND.slab);
    add('box', [mx, 0.2, mz], [8, 4.4, 7], stone, KIND.arches); add('box', [mx, 4.6, mz], [8.4, 0.35, 7.4], white, KIND.stone);
    add('cylinder', [mx, 4.9, mz], [4.6, 1.5, 4.6], stone, KIND.archesRound); add('ball', [mx, 6.7, mz], [2.3, 2.7, 2.3], white, KIND.stone); add('box', [mx, 9.3, mz], [0.14, 1.3, 0.14], gold, KIND.stone);
    for (const s of [-1, 1]) {
      const x = mx + s * 4.6, z = mz + 3.6;
      add('box', [x, 0.2, z], [1.5, 6, 1.5], stone, KIND.stone); add('box', [x, 6.2, z], [2, 0.4, 2], white, KIND.stone); add('cylinder', [x, 6.6, z], [1.1, 4.6, 1.1], stone, KIND.stone);
      add('cylinder', [x, 11.2, z], [1.7, 0.35, 1.7], white, KIND.stone); add('cylinder', [x, 11.5, z], [0.8, 1.6, 0.8], stone, KIND.archesRound); add('ball', [x, 13.4, z], [0.6, 0.8, 0.6], white, KIND.stone); add('box', [x, 14, z], [0.1, 0.9, 0.1], gold, KIND.stone);
      for (const q of [-1.5, 1.5, 6]) tree(mx + s * 5.4, mz + q, 0.9, 'palm');
    }

    // The Museum of the Future: a silver ring on a green hill.
    const ux = 13, uz = -26;
    add('ball', [ux, 0, uz], [4.7, 2, 4.4], hex('#8CC088'), KIND.stone);
    for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, thick = 1.25 - Math.sin(a) * 0.3; add('ball', [ux + Math.cos(a) * 4.3 - Math.sin(a) * 0.5, 6.3 + Math.sin(a) * 3.6, uz], [thick, thick, thick * 1.5], hex('#D5DEE8'), KIND.stone); }
    add('box', [ux, 10.7, uz], [0.5, 0.35, 0.5], white, KIND.stone);
    for (const [x, z] of [[-4.6, 3.6], [4.6, 3.6], [-4.6, -3.6], [4.6, -3.6]]) tree(ux + x, uz + z, 0.9, 'palm');

    // Burj Al Arab: a sail on its own island, white cloth in front and the mast behind.
    const sx = 45, sz = -53, H = 25, n = 36;
    add('cylinder', [sx, -0.4, sz], [15, 1, 11], sand, KIND.stone); add('cylinder', [sx, 0.6, sz], [12.5, 0.3, 8.6], paving, KIND.stone);
    for (let k = 0; k < n; k++) {
      const t = k / n, w = 9.2 * Math.pow(1 - Math.pow(t, 1.7), 0.75) + 0.5;
      add('box', [sx + 4.4 - w / 2, 0.9 + t * H, sz], [w, H / n + 0.02, 4.4 - t * 2.4], k % 4 === 3 ? hex('#8FBDDC') : white, KIND.stone);
      if (k % 2 === 0) add('box', [sx + 4.4 - w - 0.1, 0.9 + t * H, sz], [0.5, H / n * 2.3, 4.8 - t * 2.4], hex('#DCE7F0'), KIND.stone);
    }
    add('box', [sx + 4.7, 0.9, sz], [0.8, H + 4, 1.2], white, KIND.stone); add('cone', [sx + 4.7, H + 4.9, sz], [0.6, 4, 0.6], white, KIND.stone);
    add('cylinder', [sx + 1.2, H * 0.86, sz + 2.4], [3.4, 0.3, 3.4], hex('#DCE7F0'), KIND.stone);
    add('box', [sx + 1, 0.4, -36], [1.6, 0.4, 24], paving, KIND.stone);
    for (const x of [-5, -3, 6]) tree(sx + x, sz + 3.4, 0.9, 'palm');

    // The beach: palms and white parasols, and three camels out for a walk.
    for (let x = -88; x < 84; x += 3.4) {
      let z = -75; while (shore(1, x, z) < 8.6 && z < 20) z += 0.5;
      if (z < 20 && Math.abs(x - 46) > 2) tree(x, z, 1.05 + rnd() * 0.3, 'palm');
      if (z < 20 && rnd() < 0.7) {
        const px = x + rnd() * 2, pz = z - 4.4 - rnd() * 3.2, d = shore(1, px, pz);
        if (d > 1.6 && d < 7) { add('box', [px, 0.05, pz], [0.09, 1.1, 0.09], white, KIND.stone); add('cone', [px, 0.95, pz], [1.7, 0.5, 1.7], rnd() < 0.7 ? white : hex('#7CC3D6'), KIND.stone); }
      }
    }
    for (let k = 0; k < 3; k++) {
      const x = 24 + k * 2.8; let z = -70; while (shore(1, x, z) < 3.4) z += 0.25;
      const coat = hex('#B98A55');
      add('ball', [x, 1.25, z], [0.72, 0.4, 0.34], coat, KIND.stone); add('ball', [x - 0.05, 1.6, z], [0.3, 0.36, 0.24], coat, KIND.stone);
      add('box', [x + 0.78, 1.2, z], [0.18, 1.05, 0.18], coat, KIND.stone); add('box', [x + 0.95, 2.15, z], [0.5, 0.22, 0.22], coat, KIND.stone);
      for (const [a, b] of [[-0.45, -0.18], [-0.45, 0.18], [0.45, -0.18], [0.45, 0.18]]) add('box', [x + a, 0, z + b], [0.12, 1.1, 0.12], coat, KIND.stone);
    }
    // Dhows, with one slanted sail.
    for (const [x, z, k] of [[20, -74, 1.2], [31, -66, 1], [64, -40, 1.1], [4, -84, 1.3], [66, -66, 1.3], [-24, -82, 1.3], [40, -92, 1.6], [-50, -88, 1.4]]) {
      const wood = hex('#8A5A34');
      add('box', [x, 0.02, z], [3 * k, 0.6 * k, 1 * k], wood, KIND.stone); add('box', [x - 1.5 * k, 0.4 * k, z], [0.7 * k, 0.75 * k, 1 * k], wood, KIND.stone); add('box', [x + 1.6 * k, 0.5 * k, z], [0.5 * k, 0.6 * k, 0.5 * k], wood, KIND.stone);
      add('box', [x, 0.5 * k, z], [0.12 * k, 4 * k, 0.12 * k], wood, KIND.stone); add('pyramid', [x + 0.35 * k, 0.95 * k, z], [2.6 * k, 3.6 * k, 0.12 * k], hex('#FFF6E4'), KIND.stone);
    }
    // The Marina and the Palm across the water: slim towers on a strip of sand.
    for (const [x, z, w, d] of [[-52, -136, 58, 12], [22, -142, 62, 12], [84, -118, 34, 14]]) add('ball', [x, 0, z], [w, 0.9, d], sand, KIND.stone);
    const TOWER = all('#A9C7DE', '#BCD3E4', '#93B8D3', '#D9CDB8', '#C6D9E6');
    for (let k = 0; k < 44; k++) {
      const x = -98 + k * 4.6 + rnd() * 2, z = (x > 66 ? -118 : -138) + rnd() * 10 - 5, h = 9 + rnd() * rnd() * 34, w = 2.6 + rnd() * 1.8;
      add('box', [x, 0.4, z], [w, h, w], TOWER[Math.floor(rnd() * 5)], KIND.glass);
      if (rnd() < 0.45) add('pyramid', [x, 0.4 + h, z], [w, 2 + rnd() * 5, w], TOWER[Math.floor(rnd() * 5)], KIND.glass); else if (rnd() < 0.5) add('box', [x, h, z], [0.3, 4, 0.3], white, KIND.stone);
    }
    // One of them turns as it rises.
    for (let k = 0; k < 13; k++) add('cylinder', [-30 + Math.sin(k * 0.5) * 0.5, 0.4 + k * 3, -128 + Math.cos(k * 0.5) * 0.5], [4.4, 3.05, 4.4], k % 2 ? steel : glass, KIND.glass);
  },
};

/* ---------- Moscow: Saint Basil's and the Kremlin by the river, golden domes and towers with spires ---------- */

const moscow: City = {
  walls: all('#F6D98F', '#F3E3BE', '#FFFFFF', '#CFE3CF', '#F4CDB8', '#BFD8E8', '#F0BE96', '#EDE6DA', '#F7E7A8', '#DDCFE3', '#E3A88F'),
  roofs: all('#8FB39C', '#7FA58E', '#A3AEBB', '#C38D78', '#94A5B5'), flats: all('#E4E4E0', '#D6DADF', '#EFEAE0'), leaves: all('#6BA673', '#5B9968', '#86B66F', '#4F8B60'),
  trees: ['round', 'round', 'fir'], flat: 0.22, chimneys: 0.4,
  height: (rnd) => 3 + rnd() * 3.4,
  cars: [['#FFFFFF', 1.5, 0.55], ['#F7CB3B', 1.5, 0.58], ['#2F6FC4', 4.2, 1.1], ['#2B3040', 1.6, 0.66], ['#F7CB3B', 1.5, 0.58], ['#A9B6C6', 1.5, 0.55]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#FFFFFF'), blindTint: 0.45, water: 2, haze: 0.68, told: hex('#FFFFFF'), crown: hex('#86AD96'), heights: { direccion: 8.4 }, aim: 13,
  clear: [[20.5, -36, 9], [-5, -61, 7], [3, -71, 11], [-15, -70, 10], [47, -51, 11], [-38, -52, 9], [33, -86, 10], [13, -23, 4]],
  monuments({ add: put, tree, rnd }) {
    // Saint Basil's is drawn a fifth larger than its measures, so it stands out among the houses.
    let grow = 1; const bx = 20.5, bz = -36;
    const add: Kit['add'] = (shape, [x, y, z], [w, h, d], c, kind) => put(shape, [bx + (x - bx) * grow, y * grow, bz + (z - bz) * grow], [w * grow, h * grow, d * grow], c, kind);
    const brick = hex('#D18467'), white = hex('#FFFFFF'), pale = hex('#F5EFE2'), gold = hex('#EDBE4F'), green = hex('#6BA48A'), paving = hex('#E9E2D6'), ruby = hex('#FF6A55');
    /** The tip of a dome: a small ball and its spire. */
    const tip = (x: number, y: number, z: number, r: number) => { add('ball', [x, y, z], [r * 0.16, r * 0.16, r * 0.16], gold, KIND.stone); add('box', [x, y, z], [r * 0.09, r * 1.05, r * 0.09], gold, KIND.stone); add('box', [x, y + r * 0.66, z], [r * 0.5, r * 0.09, r * 0.09], gold, KIND.stone); };
    const onion = (x: number, y: number, z: number, r: number, c: V3) => {
      add('ball', [x, y + r * 0.72, z], [r, r * 0.98, r], c, KIND.stone); add('cone', [x, y + r * 1.22, z], [r * 1.72, r * 1.5, r * 1.72], c, KIND.stone); tip(x, y + r * 2.62, z, r);
    };
    /** Saint Basil's domes are turbans of two colours. */
    const TURBAN = [0.74, 0.92, 1, 1.02, 0.97, 0.87, 0.73, 0.57, 0.41, 0.27, 0.16, 0.08];
    const turban = (x: number, y: number, z: number, r: number, a: V3, b: V3) => {
      TURBAN.forEach((w, k) => add('cylinder', [x, y + k * r * 0.2, z], [w * r * 2, r * 0.2, w * r * 2], k % 2 ? b : a, KIND.stone)); tip(x, y + r * 2.42, z, r);
    };

    // Saint Basil's: eight chapels around a tall tent, no two domes alike.
    add('cylinder', [bx, 0, bz], [17, 0.2, 17], paving, KIND.slab);
    grow = 1.2;
    add('box', [bx, 0.2, bz], [11.4, 2.3, 11.4], brick, KIND.arches); add('box', [bx, 2.5, bz], [11.7, 0.3, 11.7], white, KIND.stone);
    const chapel = (x: number, z: number, w: number, h: number, r: number, a: V3, b: V3) => {
      add('cylinder', [x, 2.6, z], [w, h, w], brick, KIND.archesRound);
      for (const k of [0.42, 0.98]) add('cylinder', [x, 2.6 + h * k, z], [w + 0.28, 0.26, w + 0.28], white, KIND.stone);
      add('cylinder', [x, 2.8 + h, z], [w * 0.66, r * 0.7, w * 0.66], pale, KIND.stone);
      turban(x, 2.8 + h + r * 0.6, z, r, a, b);
    };
    chapel(bx - 4.1, bz, 2.7, 5.4, 1.5, hex('#4F9BC9'), white); chapel(bx + 4.1, bz, 2.7, 5.4, 1.5, hex('#E9B44C'), hex('#4F9A78'));
    chapel(bx, bz + 4.1, 2.8, 5.8, 1.6, hex('#4F9A78'), hex('#F0C257')); chapel(bx, bz - 4.1, 2.7, 5.4, 1.5, hex('#D98268'), white);
    chapel(bx - 3.9, bz + 3.9, 2.1, 3.2, 1.15, hex('#D98268'), hex('#F3DFA8')); chapel(bx + 3.9, bz + 3.9, 2.1, 3.2, 1.15, hex('#5AA0CC'), hex('#F0C257'));
    chapel(bx - 3.9, bz - 3.9, 2.1, 3.6, 1.15, hex('#4F9A78'), white); chapel(bx + 3.9, bz - 3.9, 2.1, 3.6, 1.15, hex('#D98268'), hex('#6BA48A'));
    add('box', [bx, 2.6, bz], [3.4, 8.8, 3.4], brick, KIND.gothic); add('box', [bx, 11.4, bz], [3.8, 0.35, 3.8], white, KIND.stone);
    add('cylinder', [bx, 11.7, bz], [3, 1.6, 3], pale, KIND.archesRound); add('cone', [bx, 13.3, bz], [3.3, 7, 3.3], brick, KIND.stone);
    for (const [k, w] of [[0.12, 3.02], [0.34, 2.3], [0.56, 1.58]]) add('cylinder', [bx, 13.3 + 7 * k, bz], [w, 0.24, w], white, KIND.stone);
    add('cylinder', [bx, 18.9, bz], [0.95, 0.9, 0.95], pale, KIND.stone); onion(bx, 19.6, bz, 0.85, gold);
    grow = 1;
    for (const [x, z] of [[-8, 6.6], [-8.2, 2], [-8, -6.2], [0, 8.3], [6, 7.6]]) tree(bx + x, bz + z, 0.9, 'round');

    // The Kremlin: its wall with swallow-tailed merlons, and the towers with green tents and a star.
    const wall = (x1: number, z1: number, x2: number, z2: number) => {
      const long = Math.hypot(x2 - x1, z2 - z1), onX = z1 === z2;
      add('box', [(x1 + x2) / 2, 0, (z1 + z2) / 2], onX ? [long, 3.6, 1] : [1, 3.6, long], brick, KIND.stone);
      for (let d = 0.5; d < long; d += 1) { const x = onX ? x1 + d : x1, z = onX ? z1 : z1 - d; for (const s of [-0.2, 0.2]) add('box', [x + (onX ? s : 0), 3.6, z + (onX ? 0 : s)], onX ? [0.2, 0.75, 0.6] : [0.6, 0.75, 0.2], brick, KIND.stone); }
    };
    const tower = (x: number, z: number, w: number, h: number, clock = false) => {
      add('box', [x, 0, z], [w, h * 0.46, w], brick, KIND.gothic); add('box', [x, h * 0.46, z], [w * 1.12, 0.45, w * 1.12], white, KIND.stone);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add('pyramid', [x + a * w * 0.46, h * 0.46 + 0.4, z + b * w * 0.46], [w * 0.22, h * 0.1, w * 0.22], white, KIND.stone);
      add('box', [x, h * 0.46, z], [w * 0.72, h * 0.22, w * 0.72], brick, clock ? KIND.stone : KIND.arches);
      if (clock) for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        add('ball', [x + a * w * 0.37, h * 0.59, z + b * w * 0.37], [a ? 0.09 : w * 0.27, w * 0.27, b ? 0.09 : w * 0.27], hex('#2D3850'), KIND.stone);
        add('ball', [x + a * w * 0.385, h * 0.59, z + b * w * 0.385], [a ? 0.09 : w * 0.2, w * 0.2, b ? 0.09 : w * 0.2], hex('#F4D27A'), KIND.lamp);
      }
      add('box', [x, h * 0.68, z], [w * 0.8, 0.3, w * 0.8], white, KIND.stone); add('box', [x, h * 0.7, z], [w * 0.5, h * 0.07, w * 0.5], pale, KIND.arches);
      add('pyramid', [x, h * 0.76, z], [w * 0.66, h * 0.23, w * 0.66], green, KIND.stone); add('box', [x, h * 0.96, z], [0.14, h * 0.07, 0.14], gold, KIND.stone);
      add('ball', [x, h * 1.045, z], [0.42, 0.42, 0.16], ruby, KIND.lamp);
    };
    add('box', [-5, 0, -68], [32, 0.18, 18], hex('#C9DDBB'), KIND.slab);
    wall(-21, -60, 10, -60); wall(10, -60, 10, -76); wall(-21, -60, -21, -76); 
    tower(-4, -59.6, 4, 23, true); tower(10, -60, 2.8, 15); tower(-21, -60, 2.8, 15); tower(-13, -60, 2.4, 12); tower(4, -60, 2.2, 11); tower(10, -75, 2.8, 14);
    // Inside: a cathedral with five golden domes, the bell tower and the yellow palace.
    const church = (x: number, z: number, k: number, wide: number) => {
      add('box', [x, 0.2, z], [wide * k, 7 * k, wide * k], white, KIND.gothic); add('box', [x, 0.2 + 7 * k, z], [(wide + 0.5) * k, 0.4 * k, (wide + 0.5) * k], pale, KIND.stone);
      const d = wide * 0.3;
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { add('cylinder', [x + a * d * k, 7.5 * k, z + b * d * k], [1.7 * k, 2.3 * k, 1.7 * k], white, KIND.archesRound); onion(x + a * d * k, 9.6 * k, z + b * d * k, 1.15 * k, gold); }
      add('cylinder', [x, 7.5 * k, z], [wide * 0.36 * k, 3.8 * k, wide * 0.36 * k], white, KIND.archesRound); onion(x, 11.1 * k, z, wide * 0.235 * k, gold);
    };
    church(-13.5, -68, 0.95, 8);
    add('box', [4, 0.2, -70], [8.5, 6, 6], hex('#F3D287'), KIND.gothic); add('gableX', [4, 6.2, -70], [8.8, 1.7, 6.3], green, KIND.stone);
    for (const [y, w, h] of [[0.2, 3.6, 9], [9.2, 3, 5], [14.2, 2.4, 3.4]]) { add('cylinder', [-3.4, y, -70], [w, h, w], white, KIND.archesRound); add('cylinder', [-3.4, y + h - 0.2, -70], [w + 0.4, 0.3, w + 0.4], pale, KIND.stone); }
    onion(-3.4, 17.4, -70, 1.6, gold);
    for (let x = -19; x < 9; x += 2.6) if (Math.abs(x + 4) > 2.4) tree(x, -57.6, 0.95, 'fir');

    // Christ the Saviour, white and gold, across the river.
    add('box', [47, 0, -51], [20, 0.2, 20], paving, KIND.slab); add('box', [47, 0.2, -51], [15, 1, 15], pale, KIND.stone);
    for (const [w, d] of [[8, 13.4], [13.4, 8]]) add('box', [47, 1.2, -51], [w, 9, d], white, KIND.gothic);
    add('box', [47, 1.2, -51], [10.6, 8.4, 10.6], pale, KIND.arches);
    add('gableZ', [47, 10.2, -51], [8.2, 1.6, 13.6], pale, KIND.stone); add('gableX', [47, 10.2, -51], [13.6, 1.6, 8.2], pale, KIND.stone);
    add('cylinder', [47, 10.4, -51], [7, 5, 7], white, KIND.archesRound); add('cylinder', [47, 15.4, -51], [7.3, 0.35, 7.3], pale, KIND.stone); onion(47, 14.9, -51, 3.7, gold);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { add('cylinder', [47 + a * 4.3, 9.6, -51 + b * 4.3], [2.5, 3, 2.5], white, KIND.archesRound); onion(47 + a * 4.3, 12.4, -51 + b * 4.3, 1.4, gold); }
    for (const x of [-8.6, 8.6]) for (const z of [-6, -1, 4, 8.6]) tree(47 + x, -51 + z, 1);

    // Two of the seven tall sisters: steps, corner turrets and a spire with its star.
    const sister = (x: number, z: number, k: number, c: V3) => {
      add('box', [x, 0, z], [17 * k, 0.2, 14 * k], paving, KIND.slab); add('box', [x, 0.2, z], [15 * k, 8 * k, 6 * k], c, KIND.gothic);
      for (const s of [-1, 1]) { add('box', [x + s * 6 * k, 0.2, z], [3.6 * k, 12 * k, 6.6 * k], c, KIND.gothic); add('box', [x + s * 6 * k, 12.2 * k, z], [2 * k, 2 * k, 2 * k], pale, KIND.arches); add('pyramid', [x + s * 6 * k, 14.2 * k, z], [1.8 * k, 4.4 * k, 1.8 * k], gold, KIND.stone); }
      for (const [w, y, h] of [[7.4, 0.2, 18], [5.8, 18.2, 6], [4.2, 24.2, 4], [2.6, 28.2, 3]]) {
        add('box', [x, y * k, z], [w * k, h * k, w * k * 0.92], c, KIND.gothic); add('box', [x, (y + h) * k, z], [(w + 0.4) * k, 0.4 * k, (w + 0.2) * k], white, KIND.stone);
        if (w > 3) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add('pyramid', [x + a * w * 0.42 * k, (y + h) * k, z + b * w * 0.38 * k], [0.8 * k, 2.6 * k, 0.8 * k], pale, KIND.stone);
      }
      add('pyramid', [x, 31.2 * k, z], [1.8 * k, 12 * k, 1.8 * k], gold, KIND.stone); add('ball', [x, 43.4 * k, z], [0.7 * k, 0.7 * k, 0.3 * k], hex('#FFE08A'), KIND.lamp);
    };
    sister(33, -86, 0.95, hex('#F0E2C8')); sister(-38, -52, 0.72, hex('#EFD9C0'));

    // The Bolshoi: eight columns and the chariot on top.
    add('box', [13, 0, -26], [10, 0.2, 10], paving, KIND.slab); add('box', [13, 0.2, -28], [7.4, 6, 5.6], hex('#F6E3C2'), KIND.gothic); add('gableX', [13, 6.2, -28], [7.7, 1.4, 5.9], green, KIND.stone);
    add('box', [13, 0.2, -24], [6.6, 0.4, 2.8], pale, KIND.stone); for (let k = 0; k < 8; k++) add('cylinder', [10.2 + k * 0.8, 0.6, -23.1], [0.42, 3.8, 0.42], white, KIND.stone);
    add('box', [13, 4.4, -24], [6.6, 0.6, 2.8], white, KIND.stone); add('gableZ', [13, 5, -24], [6.8, 1.4, 2.9], pale, KIND.stone);
    for (const s of [-0.75, -0.25, 0.25, 0.75]) add('box', [13 + s, 6.3, -22.9], [0.26, 0.8, 0.9], hex('#7F9C8C'), KIND.stone); add('box', [13, 6.3, -23.8], [0.9, 1.1, 0.5], hex('#7F9C8C'), KIND.stone);

    // A white bridge of one arch, boats, and trees along the embankment.
    const mz = -47, mx = 12 + 30 * smooth(-100, -10, mz);
    add('box', [mx, 2.4, mz], [24, 0.5, 2.6], pale, KIND.stone);
    for (let k = -14; k <= 14; k++) { const t = k / 14, y = 7.4 * (1 - t * t); add('box', [mx + t * 9.4, y + 0.5, mz + 1.2], [0.75, 0.55, 0.4], white, KIND.stone); if (k % 2 === 0 && y > 2.2) add('box', [mx + t * 9.4, 2.7, mz + 1.2], [0.1, y - 2, 0.1], white, KIND.stone); }
    for (let z = 24; z > -84; z -= 3.6) for (const s of [-1, 1]) { const c = 12 + 30 * smooth(-100, -10, z); if (rnd() < 0.75 && Math.abs(z - mz) > 3 && !(s < 0 && z < -26 && z > -46)) tree(c + s * 8.6, z, 0.85, 'round'); }
    for (const [x, z] of [[41, -6], [37.5, -30], [25.5, -58], [18, -76]]) { add('box', [x, 0.02, z], [1.4, 0.6, 5], white, KIND.stone); add('box', [x, 0.6, z + 0.2], [1.15, 0.6, 3.6], hex('#CFE2F0'), KIND.gothic); add('box', [x, 1.2, z + 0.2], [1.3, 0.12, 3.8], hex('#3F7FC6'), KIND.stone); }

    // Moscow City beyond, with the tower that turns as it rises, and the television tower on its own.
    const GLASS = all('#A9C7DE', '#BCD3E4', '#93B8D3', '#D8B48C', '#C6D9E6');
    for (const [x, z, w, h, c] of [[-24, -112, 6, 38, 0], [-16, -106, 5, 30, 3], [-9, -114, 6, 46, 1], [6, -112, 6, 34, 2], [13, -118, 5, 40, 4], [-31, -106, 5, 26, 2]]) { add('box', [x, 0, z], [w, h, w], GLASS[c], KIND.glass); add('pyramid', [x, h, z], [w, 4, w], GLASS[c], KIND.glass); }
    for (let k = 0; k < 16; k++) add('box', [-1.5 + Math.sin(k * 0.42) * 0.7, k * 2.1, -108 + Math.cos(k * 0.42) * 0.7], [4.6 - Math.abs(Math.sin(k * 0.42)) * 0.7, 2.14, 4.6 - Math.abs(Math.cos(k * 0.42)) * 0.7], GLASS[k % 2], KIND.glass);
    add('cone', [-62, 0, -104], [8, 14, 8], pale, KIND.stone); add('cylinder', [-62, 8, -104], [1.8, 26, 1.8], pale, KIND.stone); add('cylinder', [-62, 31, -104], [4, 3.4, 4], hex('#BFD0DE'), KIND.archesRound); add('cone', [-62, 34, -104], [1.5, 20, 1.5], pale, KIND.stone);
  },
};

/* ---------- Athens: the Acropolis over the houses, and the Saronic gulf ---------- */

const athens: City = {
  walls: all('#FFFFFF', '#FFFFFF', '#FBF1DC', '#F6DFB0', '#F2CB98', '#FFFFFF', '#EFBFA2', '#D5E5F0', '#F9E6BD', '#BFD8EA'),
  roofs: all('#D98E68', '#CF8461', '#E0A17C'), flats: all('#F7F2E8', '#EFE7DA', '#E6DCCB', '#FAF7F0'), leaves: all('#8FAE84', '#7DA57A', '#A3B98E', '#6E9C72'),
  trees: ['round', 'round', 'cypress', 'pine'], flat: 0.62, chimneys: 0.2,
  height: (rnd) => 2.4 + rnd() * 3.4,
  cars: [['#F7CB3B', 1.5, 0.56], ['#FFFFFF', 1.5, 0.55], ['#F7CB3B', 1.5, 0.56], ['#3F82C9', 3.4, 1], ['#FFFFFF', 1.5, 0.55], ['#8FB4D2', 1.5, 0.55]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#3E7DB8'), blindTint: 0.6, water: 1, haze: 0.62, told: hex('#FFFFFF'), heights: { direccion: 10 }, aim: 13,
  clear: [[19, -36, 12.5], [23, -24.5, 5.4], [-14, -43, 6], [0, -40, 6], [-44, -50, 13], [-28, -42, 5.4]],
  monuments({ add, tree, rnd }) {
    const marble = hex('#FBF1DC'), warm = hex('#F1DFBC'), shade = hex('#EFE0BF'), rock = hex('#DCD0B4'), grass = hex('#B4CB98'), white = hex('#FFFFFF'), blue = hex('#3F86C8'), tile = hex('#D98E68');
    /** A column with its base and its square top. */
    const column = (x: number, y: number, z: number, h: number, w: number) => {
      add('cylinder', [x, y, z], [w, h, w], marble, KIND.stone); add('box', [x, y + h - w * 0.35, z], [w * 1.35, w * 0.35, w * 1.35], warm, KIND.stone);
    };
    /** Columns all around: `nx` across the front, `nz` along the side. */
    const colonnade = (x: number, y: number, z: number, w: number, d: number, h: number, nx: number, nz: number, r: number) => {
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (i === 0 || j === 0 || i === nx - 1 || j === nz - 1) column(x - w / 2 + (w * i) / (nx - 1), y, z - d / 2 + (d * j) / (nz - 1), h, r);
    };

    // The rock: slopes with olive trees and cypresses, and the old walls that make the top flat.
    const ax = 19, az = -36, top = 9;
    add('ball', [ax, -0.6, az], [14.6, 8.2, 12], grass, KIND.stone); add('ball', [ax + 5, -0.5, az - 1], [10.4, 8.4, 10.4], rock, KIND.stone); add('ball', [ax - 6, -0.5, az + 1], [8, 7.4, 9.4], rock, KIND.stone);
    for (const [x, z, w, d, y] of [[0, 0, 19, 13, top], [-7.4, 2.4, 8, 8.4, top - 1], [2, 5.4, 10, 5, top - 0.6]]) { add('box', [ax + x, 2, az + z], [w, y - 2, d], shade, KIND.stone); add('box', [ax + x, y - 2.6, az + z], [w + 0.12, 0.22, d + 0.12], hex('#D9C59B'), KIND.stone); add('box', [ax + x, y, az + z], [w + 0.4, 0.3, d + 0.4], warm, KIND.stone); }
    // Boulders against the walls, so the rock and the walls grow into each other.
    for (const [x, z, w, h, d] of [[-10.6, 6, 3.8, 4.6, 2.8], [-6.6, 7.4, 3.6, 4, 2.4], [-3.6, 8.4, 3, 4.7, 2], [0.6, 8.6, 3.2, 3.8, 1.8], [7.4, 7, 4.4, 4.6, 2.6], [10, 4.4, 4, 5.2, 4.4], [-11.6, 1, 2.6, 5, 4.4], [-10, -4.6, 3, 5.2, 3.6], [10.6, -2, 3.4, 5, 5]]) add('ball', [ax + x, 0.4, az + z], [w, h, d], h > 4.65 ? rock : grass, KIND.stone);
    for (let k = 0; k < 34; k++) {
      const a = rnd() * Math.PI * 2, r = 0.86 + rnd() * 0.16, x = Math.sin(a) * 14.6 * r, z = Math.cos(a) * 12 * r, y = 8.2 * Math.sqrt(Math.max(0, 1 - r * r)) - 1;
      if (Math.abs(x - 4) < 6 && z > 4) continue; // the theatre is there
      add('ball', [ax + x, Math.max(0.6, y) + 0.7, az + z], k % 3 ? [0.95, 1, 0.95] : [0.42, 1.9, 0.42], hex(k % 3 ? '#8FAE84' : '#5F9068'), KIND.tree);
    }

    // The Parthenon: steps, columns all around, the front with its pediment, and open to the sky behind it.
    const px = ax + 2.6, pz = az - 0.4, py = top + 0.3;
    for (const k of [0, 1, 2]) add('box', [px, py + k * 0.28, pz], [11.6 - k * 0.55, 0.28, 12.4 - k * 0.55], marble, KIND.stone);
    const base = py + 0.84, W = 9.4, D = 10.4, H = 5;
    colonnade(px, base, pz, W, D, H, 8, 9, 0.78);
    add('box', [px, base, pz - 0.6], [7.6, 4.6, 8.4], hex('#F3D9A6'), KIND.lamp);
    for (const [x, z, w, d] of [[2, 8.1, 9.6, 0.4], [-7.4, 6.8, 7.6, 0.4], [-11.6, 2.4, 0.4, 7], [9.7, 0, 0.4, 12]]) add('box', [ax + x, 5.6, az + z], [w, 0.24, d], hex('#F3D9A6'), KIND.lamp); // the floodlights
    for (const s of [-1, 1]) { add('box', [px, base + H, pz + (s * D) / 2], [W + 1.1, 1.1, 1.15], marble, KIND.stone); add('box', [px + (s * W) / 2, base + H, pz], [1.15, 1.1, D], marble, KIND.stone); add('box', [px, base + H + 1.1, pz + (s * D) / 2], [W + 1.6, 0.25, 1.6], warm, KIND.stone); add('gableZ', [px, base + H + 1.35, pz + (s * D) / 2], [W + 1.5, 2.1, 1.3], marble, KIND.stone); }
    for (let k = 0; k < 9; k++) add('box', [px - W / 2 + k * (W / 8), base + H + 0.28, pz + D / 2 + 0.6], [0.3, 0.6, 0.06], shade, KIND.stone);

    // The gate, the small temple of Athena Nike on its bastion, and the Erechtheion with its porch of maidens.
    const gx = ax - 7.6, gz = az + 3.4, gy = top - 0.7;
    add('box', [gx, gy, gz - 1.6], [6, 2.8, 1.2], warm, KIND.arches); for (let k = 0; k < 6; k++) column(gx - 2.7 + k * 1.08, gy, gz, 3, 0.46);
    add('box', [gx, gy + 3, gz - 0.8], [6.4, 0.55, 2.4], marble, KIND.stone); add('gableZ', [gx, gy + 3.55, gz - 0.8], [6.5, 1.2, 2.5], marble, KIND.stone);
    add('box', [ax - 1.4, 2, az + 6.6], [2.8, top - 1.6, 2.8], shade, KIND.stone); for (const z of [-0.8, 0.8]) for (let k = 0; k < 4; k++) column(ax - 2.3 + k * 0.6, top + 0.4, az + 6.6 + z, 1.5, 0.24);
    add('box', [ax - 1.4, top + 0.4, az + 6.6], [1.5, 1.4, 1], marble, KIND.stone); add('box', [ax - 1.4, top + 1.9, az + 6.6], [2.3, 0.32, 2.1], marble, KIND.stone); add('gableZ', [ax - 1.4, top + 2.2, az + 6.6], [2.4, 0.6, 2.2], marble, KIND.stone);
    const ex = ax - 6.4, ez = az - 4;
    add('box', [ex, top + 0.3, ez], [4.4, 3, 3], warm, KIND.arches); add('gableX', [ex, top + 3.3, ez], [4.8, 1, 3.4], marble, KIND.stone);
    add('box', [ex + 0.6, top + 0.3, ez + 2.3], [2.4, 0.6, 1.5], marble, KIND.stone); for (const s of [-0.9, -0.3, 0.3, 0.9]) { add('cone', [ex + 0.6 + s, top + 0.9, ez + 2.8], [0.42, 1.5, 0.42], marble, KIND.stone); add('ball', [ex + 0.6 + s, top + 2.1, ez + 2.8], [0.17, 0.22, 0.17], marble, KIND.stone); }
    add('box', [ex + 0.6, top + 2.3, ez + 2.3], [2.6, 0.35, 1.7], marble, KIND.stone);
    // The flag at the far end of the rock.
    add('cylinder', [ax + 9, top, az - 5], [0.16, 5.4, 0.16], white, KIND.stone); for (let k = 0; k < 5; k++) add('box', [ax + 10.3, top + 3.6 + k * 0.34, az - 5], [2.6, 0.34, 0.08], k % 2 ? white : blue, KIND.stone);

    // The theatre at the foot of the rock: rows of marble in half a circle, and the tall wall with arches.
    const tx = 23, tz = -25;
    add('cylinder', [tx, 0, tz + 0.6], [10.4, 0.24, 10.4], hex('#EDE4D0'), KIND.slab); add('cylinder', [tx, 0.24, tz + 0.6], [3.4, 0.06, 3.4], shade, KIND.slab);
    for (let row = 0; row < 7; row++) { const r = 2.1 + row * 0.55, n = 10 + row * 3; for (let k = 0; k <= n; k++) { const a = Math.PI / 2 + (Math.PI * k) / n; add('box', [tx + Math.sin(a) * r, 0.2, tz + 0.4 + Math.cos(a) * r], [0.72, 0.35 + row * 0.55, 0.72], row % 2 ? marble : warm, KIND.stone); } }
    add('box', [tx, 0.2, tz + 3.4], [10.6, 2.1, 0.7], shade, KIND.arches); for (const s of [-1, 1]) add('box', [tx + s * 4.6, 0.2, tz + 3.2], [1.8, 4.2, 1.2], shade, KIND.arches);

    // What is left of the temple of Zeus: the tallest columns of the city.
    add('box', [-14, 0, -43], [11, 0.2, 9], hex('#D9DDBA'), KIND.slab); add('box', [-14, 0.2, -43], [9, 0.35, 6.4], warm, KIND.stone);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) if (i + j !== 0 && !(i === 1 && j === 1) && !(i === 0 && j === 1)) column(-17.6 + i * 1.8, 0.55, -45.2 + j * 2.2, 8.4, 0.86);
    for (const j of [0, 2]) add('box', [-12.2, 8.9, -45.2 + j * 2.2], [6.4, 0.8, 1], marble, KIND.stone); add('box', [-10.4, 8.9, -43], [1, 0.8, 4.6], marble, KIND.stone);
    column(-18.6, 0.55, -40.8, 8.4, 0.86);

    // The marble stadium, open towards the viewer.
    const sx = 0, sz = -40;
    add('box', [sx, 0, sz + 0.6], [11.4, 0.2, 12.4], hex('#EDE4D0'), KIND.slab); add('box', [sx, 0.2, sz + 1.6], [3.4, 0.05, 9.4], hex('#D9A07E'), KIND.slab);
    for (let k = 0; k < 6; k++) { const o = 2 + k * 0.56, h = 0.4 + k * 0.42; for (const s of [-1, 1]) add('box', [sx + s * o, 0.2, sz + 1.6], [0.56, h, 9.4], k % 2 ? marble : white, KIND.stone); for (let a = 0; a <= 12; a++) { const t = (Math.PI * a) / 12; add('box', [sx + Math.cos(t) * o, 0.2, sz - 3.1 - Math.sin(t) * o * 0.8], [0.8, h, 0.8], k % 2 ? marble : white, KIND.stone); } }

    // The parliament, over its square.
    add('box', [-28, 0, -41], [10.4, 0.2, 9.4], hex('#EDE4D0'), KIND.slab); add('box', [-28, 0.2, -42.6], [9, 5.4, 4.6], hex('#F3D9A4'), KIND.gothic); add('box', [-28, 5.6, -42.6], [9.4, 0.35, 5], white, KIND.stone);
    for (let k = 0; k < 6; k++) column(-29.9 + k * 0.76, 0.2, -39.6, 3, 0.32); add('box', [-28, 3.2, -39.8], [4.6, 0.45, 1.6], white, KIND.stone); add('gableZ', [-28, 5.9, -40.6], [4.4, 1.1, 1.2], white, KIND.stone);
    for (const x of [-32, -24]) for (const z of [-38, -40]) tree(x, z, 0.9, 'cypress');

    // Lycabettus: a pointed hill in the middle of the houses, with its white chapel.
    add('ball', [-44, -1, -50], [14, 11, 12.6], hex('#A3C08C'), KIND.stone); add('ball', [-43, 2, -50.4], [9, 12.6, 8.4], hex('#9CBB88'), KIND.stone);
    add('ball', [-44, 3, -49.6], [4.6, 13, 4.4], rock, KIND.stone); add('ball', [-46.4, 3, -48.6], [3.6, 9.8, 3.4], rock, KIND.stone); add('box', [-44, 15, -50], [4, 1.3, 3.6], shade, KIND.stone);
    const chapel = (x: number, y: number, z: number, k: number) => {
      add('box', [x, y, z], [2 * k, 1.5 * k, 2.4 * k], white, KIND.arches); add('cylinder', [x, y + 1.5 * k, z], [1.5 * k, 0.6 * k, 1.5 * k], white, KIND.stone); add('ball', [x, y + 2.1 * k, z], [0.8 * k, 0.75 * k, 0.8 * k], blue, KIND.stone);
      add('box', [x, y + 2.8 * k, z], [0.08 * k, 0.6 * k, 0.08 * k], white, KIND.stone); add('box', [x, y + 3.1 * k, z], [0.34 * k, 0.08 * k, 0.08 * k], white, KIND.stone);
      add('box', [x - 1.2 * k, y, z + 1.4 * k], [0.7 * k, 2.6 * k, 0.5 * k], white, KIND.arches); add('gableX', [x - 1.2 * k, y + 2.6 * k, z + 1.4 * k], [0.8 * k, 0.4 * k, 0.55 * k], white, KIND.stone);
    };
    chapel(-44, 16.3, -50, 0.95);
    for (let k = 0; k < 26; k++) { const a = rnd() * Math.PI * 2, q = 0.45 + rnd() * 0.5; add('ball', [-43 + Math.sin(a) * 9 * q, 1.7 + 12.6 * Math.sqrt(1 - q * q), -50.4 + Math.cos(a) * 8.4 * q], k % 2 ? [0.42, 1.6, 0.42] : [0.95, 0.8, 0.95], hex(k % 2 ? '#6E9C72' : '#7DA57A'), KIND.tree); }
    for (let k = 0; k < 40; k++) { const a = rnd() * Math.PI * 2, r = 0.62 + rnd() * 0.36; add('ball', [-44 + Math.sin(a) * 14 * r, 11 * Math.sqrt(1 - r * r) - 0.4, -50 + Math.cos(a) * 12.6 * r], k % 3 ? [1.05, 0.85, 1.05] : [0.45, 1.8, 0.45], hex(k % 2 ? '#7DA57A' : '#6E9C72'), KIND.tree); }

    // A Byzantine church by the houses, and white chapels by the water.
    add('box', [6.6, 0.2, -52.5], [3.6, 2.6, 4.4], hex('#E3BE9A'), KIND.arches); add('gableZ', [6.6, 2.8, -52.5], [3.9, 0.8, 4.6], tile, KIND.stone); add('cylinder', [6.6, 3, -52.5], [2, 1.6, 2], hex('#E3BE9A'), KIND.archesRound); add('ball', [6.6, 4.6, -52.5], [1.15, 0.8, 1.15], tile, KIND.stone);
    chapel(39, 0.2, -23, 1.5); chapel(-6, 0.2, -53, 1.2);

    // The gulf: palms and parasols on the sand, a ferry, sails, a trireme and the islands.
    for (let x = -88; x < 84; x += 4.2) {
      let z = -75; while (shore(1, x, z) < 8.6 && z < 20) z += 0.5;
      const near = Math.hypot((x - ax) / 15, (z - az) / 12.6) < 1;
      if (z < 20 && !near) tree(x, z, 0.95, rnd() < 0.5 ? 'pine' : 'palm');
      const d = z - 4.6; if (z < 20 && rnd() < 0.7 && shore(1, x + 1, d) > 1.6) { add('box', [x + 1, 0.05, d], [0.09, 1.1, 0.09], white, KIND.stone); add('cone', [x + 1, 0.95, d], [1.7, 0.5, 1.7], rnd() < 0.5 ? blue : white, KIND.stone); }
    }
    const fx = 42, fz = -70;
    add('box', [fx, 0, fz], [17, 1.6, 4.4], blue, KIND.stone); add('box', [fx, 1.6, fz], [16.4, 1.7, 4.2], white, KIND.gothic); add('box', [fx - 0.6, 3.3, fz], [13, 1.4, 3.8], white, KIND.gothic); add('box', [fx - 1.4, 4.7, fz], [9, 1.1, 3.2], white, KIND.arches); add('box', [fx - 4.4, 5.8, fz], [1.7, 2, 1.5], blue, KIND.stone); add('pyramid', [fx + 9.2, 0, fz], [3.4, 1.6, 4.4], blue, KIND.stone);
    for (const [x, z, k] of [[20, -74, 1.2], [60, -52, 1], [4, -90, 1.4], [70, -88, 1.7], [-20, -84, 1.3], [50, -46, 0.85], [26, -110, 2]]) {
      add('box', [x, 0.02, z], [2.6 * k, 0.45 * k, 0.8 * k], white, KIND.stone); add('pyramid', [x - 0.35 * k, 0.6 * k, z], [1.7 * k, 3.6 * k, 0.12 * k], white, KIND.stone); add('pyramid', [x + 0.75 * k, 0.6 * k, z], [1 * k, 2.5 * k, 0.12 * k], hex('#CFE2F2'), KIND.stone);
    }
    const qx = 6, qz = -73;
    add('box', [qx, 0.1, qz], [8.4, 0.7, 1.3], hex('#B98A5E'), KIND.stone); add('box', [qx, 0.8, qz], [8, 0.2, 1.5], hex('#9A6E48'), KIND.stone); add('pyramid', [qx + 4.6, 0.1, qz], [1.4, 1.7, 0.9], hex('#B98A5E'), KIND.stone); add('box', [qx - 4.1, 0.6, qz], [0.5, 1.8, 0.8], hex('#9A6E48'), KIND.stone);
    add('box', [qx, 0.9, qz], [0.16, 4.6, 0.16], hex('#9A6E48'), KIND.stone); for (let k = 0; k < 5; k++) add('box', [qx, 2.1 + k * 0.6, qz + 0.12], [3.8, 0.6, 0.12], k % 2 ? blue : white, KIND.stone);
    for (let k = 0; k < 11; k++) add('box', [qx - 3.2 + k * 0.62, 0.25, qz + 1], [0.09, 0.08, 1.5], shade, KIND.stone);
    for (const [x, z, w, h] of [[-40, -128, 44, 6.4], [2, -140, 36, 9], [44, -134, 46, 6], [92, -122, 34, 8]]) { add('ball', [x, -1, z], [w * 0.6, h, 7], hex('#A9B8A6'), KIND.stone); add('ball', [x + w * 0.4, -1, z + 2], [w * 0.4, h * 0.62, 6], hex('#B6C1AC'), KIND.stone); }
  },
};

/* ---------- An Albanian town that is on no map: Krujë, Berat, Gjirokastër, Tirana and the Riviera in one bay ---------- */

const albania: City = {
  walls: all('#FFFFFF', '#FFFFFF', '#FBF3E4', '#F7E3BE', '#F3CFA0', '#FFFFFF', '#F2C3A8', '#CFE3DC', '#F9EBC8', '#D6E4F0', '#E9D3E0'),
  roofs: all('#D59B7B', '#DDA888', '#CB9072', '#DFB090'), flats: all('#F3ECE0', '#E9E1D3'), leaves: all('#7FA97C', '#93B586', '#6A9C72', '#A4BA92'),
  trees: ['round', 'round', 'cypress', 'pine'], flat: 0.36, chimneys: 0.5,
  height: (rnd) => 2.4 + rnd() * 3.3,
  cars: [['#FFFFFF', 1.5, 0.55], ['#F2C53D', 1.5, 0.56], ['#4C86C6', 1.5, 0.55], ['#FFFFFF', 3.2, 1], ['#8FB4D2', 1.5, 0.55], ['#5FA08A', 1.5, 0.55]].map(([c, l, h]) => [hex(c as string), l as number, h as number]),
  blind: hex('#8A5E42'), blindTint: 0.55, water: 1, haze: 0.6, told: hex('#FFFFFF'), crown: hex('#D79E7E'), heights: { direccion: 9 }, aim: 13,
  clear: [[19, -36, 12.8], [23, -23.5, 5.6], [-14, -43, 8], [0, -41, 6.4], [-44, -50, 13], [-28, -42, 6]],
  monuments({ add, tree, rnd }) {
    const white = hex('#FFFFFF'), stone = hex('#E6DAC2'), old = hex('#D8C9AC'), rock = hex('#D3CAB6'), grass = hex('#A9C592'), tile = hex('#D39674'), wood = hex('#9A7457'), slate = hex('#B4B9BC'), pane = hex('#3F5570'), warm = hex('#F6D9A0'), flag = hex('#D5434A'), dark = hex('#33343C'), lead = hex('#A9B7C0'), gold = hex('#E7C46A'), paving = hex('#EFE7D8');
    /** The flag, with the eagle as a small dark sign. */
    const banner = (x: number, y: number, z: number, k: number) => {
      add('cylinder', [x, y, z], [0.16 * k, 5 * k, 0.16 * k], white, KIND.stone); add('box', [x + 1.35 * k, y + 3.1 * k, z], [2.6 * k, 1.8 * k, 0.08], flag, KIND.stone);
      add('box', [x + 1.35 * k, y + 3.4 * k, z + 0.06], [0.24 * k, 1.1 * k, 0.06], dark, KIND.stone); for (const s of [-1, 1]) for (const [dx, y0, h] of [[0.26, 3.75, 0.62], [0.5, 3.95, 0.5], [0.72, 4.1, 0.34]]) add('box', [x + (1.35 + s * dx) * k, y + y0 * k, z + 0.06], [0.24 * k, h * k, 0.06], dark, KIND.stone);
    };
    /** Battlements along a wall, on the side that faces the viewer and on the other. */
    const merlons = (x: number, y: number, z: number, w: number, d: number) => {
      for (let q = -w / 2 + 0.3; q < w / 2; q += 1.05) for (const s of [-1, 1]) add('box', [x + q, y, z + (s * d) / 2], [0.58, 0.6, 0.34], stone, KIND.stone);
      for (let q = -d / 2 + 0.8; q < d / 2 - 0.4; q += 1.05) for (const s of [-1, 1]) add('box', [x + (s * w) / 2, y, z + q], [0.34, 0.6, 0.58], stone, KIND.stone);
    };
    /** A house of Berat: white, on a stone foot, with a row of big windows under a wide roof of tiles. */
    const windows = (x: number, y: number, z: number, w: number, foot: number) => {
      add('box', [x, y - foot, z], [w - 0.25, foot + 0.9, 2.5], old, KIND.stone); add('box', [x, y + 0.9, z + 0.12], [w, 2.5, 2.7], white, KIND.stone);
      const n = Math.round(w / 0.86); for (let k = 0; k < n; k++) for (const [row, h] of [[1.25, 1.1], [2.65, 0.6]]) { const u = x - w / 2 + ((k + 0.5) * w) / n; add('box', [u, y + row - 0.12, z + 1.48], [0.56, 0.09, 0.1], wood, KIND.stone); add('box', [u, y + row, z + 1.5], [0.42, h, 0.05], rnd() < 0.36 ? warm : pane, rnd() < 0.5 ? KIND.lamp : KIND.stone); }
      add('box', [x, y + 3.4, z + 0.15], [w + 0.7, 0.16, 3.5], wood, KIND.stone); add('gableX', [x, y + 3.55, z + 0.15], [w + 0.8, 0.95, 3.6], tile, KIND.stone);
    };
    /** A tower house of Gjirokastër: stone below, white above, under a roof of grey slabs. */
    const kulla = (x: number, y: number, z: number, k: number) => {
      add('box', [x, y, z], [3 * k, 3.4 * k, 2.8 * k], old, KIND.stone); add('box', [x, y + 0.2 * k, z + 1.42 * k], [0.8 * k, 1.3 * k, 0.06], wood, KIND.stone);
      add('box', [x, y + 3.4 * k, z + 0.12], [3.3 * k, 1.7 * k, 3 * k], white, KIND.stone); for (const u of [-1.1, -0.37, 0.37, 1.1]) add('box', [x + u * k, y + 3.75 * k, z + 1.53 * k + 0.12], [0.44 * k, 0.95 * k, 0.05], u < 0 ? warm : pane, u < 0 ? KIND.lamp : KIND.stone);
      add('pyramid', [x, y + 5.1 * k, z + 0.1], [4.1 * k, 1.35 * k, 3.8 * k], slate, KIND.stone);
    };

    // The castle hill: rock behind, and on the side of the town the houses of a thousand windows, one row over another.
    const ax = 19, az = -36, top = 9.4;
    add('ball', [ax, -0.6, az], [14.4, 8.6, 12], grass, KIND.stone); add('ball', [ax + 5.4, -0.5, az - 1.6], [9.6, 9, 9.6], rock, KIND.stone); add('ball', [ax - 5, -0.5, az - 2], [9, 8.8, 8.6], rock, KIND.stone);
    for (const [row, z, y, n, from] of [[0, 9.6, 0.4, 4, -8.4], [1, 6.9, 3.1, 4, -6.6], [2, 4.2, 5.7, 3, -5.2]]) for (let k = 0; k < n; k++) {
      const x = from + k * 4.5 + (rnd() - 0.5) * 0.5; if (row === 0 && x > 1) continue; // the ancient stage is there
      windows(ax + x, y + (rnd() - 0.5) * 0.5, az + z - Math.abs(x) * 0.12, 3.5 + rnd() * 0.6, y > 1 ? 2.4 : 0.3);
    }
    for (let k = 0; k < 30; k++) {
      const a = rnd() * Math.PI * 2, r = 0.8 + rnd() * 0.2, x = Math.sin(a) * 14.4 * r, z = Math.cos(a) * 12 * r; if (z > 2 && Math.abs(x) < 11) continue;
      add('ball', [ax + x, Math.max(0.6, 8.6 * Math.sqrt(Math.max(0, 1 - r * r)) - 1) + 0.7, az + z], k % 3 ? [1, 1, 1] : [0.44, 1.9, 0.44], hex(k % 3 ? '#8FB184' : '#5F9068'), KIND.tree);
    }
    // The castle of Krujë: the walls, the keep with its arches, the round watchtower and the flag.
    add('box', [ax, 3, az - 2.4], [17, top - 3, 9.4], old, KIND.stone); add('box', [ax, top - 0.7, az - 2.4], [17.2, 0.26, 9.6], stone, KIND.stone); merlons(ax, top, az - 2.4, 16.8, 9.2);
    for (const [x, z] of [[-8.4, 2.2], [8.4, 2.2], [-8.4, -7], [8.4, -7]]) { add('cylinder', [ax + x, 1.6, az + z], [3.2, top - 0.2, 3.2], old, KIND.stone); add('cylinder', [ax + x, top + 1.4, az + z], [3.5, 0.4, 3.5], stone, KIND.stone); for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; add('box', [ax + x + Math.sin(a) * 1.5, top + 1.8, az + z + Math.cos(a) * 1.5], [0.5, 0.55, 0.5], stone, KIND.stone); } }
    add('box', [ax + 2.4, top, az - 3.4], [8, 4.2, 5], hex('#F0E2C4'), KIND.arches); add('box', [ax + 2.4, top + 4.2, az - 3.4], [8.4, 0.3, 5.4], stone, KIND.stone); merlons(ax + 2.4, top + 4.5, az - 3.4, 8, 5);
    for (const s of [-1, 1]) { add('box', [ax + 2.4 + s * 3.4, top, az - 0.9], [1.7, 5.8, 1.7], hex('#F0E2C4'), KIND.gothic); add('box', [ax + 2.4 + s * 3.4, top + 5.8, az - 0.9], [2, 0.3, 2], stone, KIND.stone); merlons(ax + 2.4 + s * 3.4, top + 6.1, az - 0.9, 1.7, 1.7); }
    add('cylinder', [ax - 4.4, top - 0.4, az - 2.8], [3.4, 8.4, 3.4], hex('#EBDDBF'), KIND.stone); add('cylinder', [ax - 4.4, top + 5.6, az - 2.8], [3.44, 1.6, 3.44], hex('#EBDDBF'), KIND.archesRound); add('cylinder', [ax - 4.4, top + 8, az - 2.8], [3.9, 0.4, 3.9], stone, KIND.stone);
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; add('box', [ax - 4.4 + Math.sin(a) * 1.7, top + 8.4, az - 2.8 + Math.cos(a) * 1.7], [0.55, 0.6, 0.55], stone, KIND.stone); }
    banner(ax + 8.4, top + 1.6, az + 2.2, 0.9); // low enough to stay clear of the first words on a phone

    // Apollonia: the six columns that are left of its council house, with the steps of the small theatre in front.
    const tx = 23.4, tz = -26;
    add('box', [tx, 0, tz + 2.4], [11, 0.22, 9.4], hex('#D9DFBC'), KIND.slab); add('box', [tx, 0.2, tz], [9, 0.5, 2.6], stone, KIND.stone); add('box', [tx, 0.7, tz - 0.7], [7.6, 3.6, 0.4], old, KIND.arches);
    for (let k = 0; k < 6; k++) { const x = tx - 3.6 + k * 1.44; add('cylinder', [x, 0.7, tz + 0.4], [0.56, 3.9, 0.56], white, KIND.stone); add('cone', [x, 4.3, tz + 0.4], [0.5, 0.1, 0.5], white, KIND.stone); add('box', [x, 4.3, tz + 0.4], [0.85, 0.35, 0.85], stone, KIND.stone); }
    add('box', [tx, 4.65, tz + 0.2], [8.6, 0.7, 1.5], white, KIND.stone); add('gableZ', [tx, 5.35, tz + 0.2], [8.8, 1.7, 1.6], stone, KIND.stone);
    for (let row = 0; row < 4; row++) { const r = 1.6 + row * 0.6, n = 8 + row * 3; for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + (Math.PI * k) / n; add('box', [tx + Math.sin(a) * r, 0.2, tz + 3 + Math.cos(a) * r], [0.7, 0.25 + row * 0.3, 0.7], row % 2 ? white : stone, KIND.stone); } }

    // The square: the mosque of Et’hem Bey, the clock tower and Skanderbeg on his horse.
    const mx = -15.6, mz = -46;
    add('box', [-14, 0, -42.6], [14.4, 0.2, 13], paving, KIND.slab);
    add('box', [mx, 0.2, mz], [5.2, 4, 5.2], hex('#FBEFD6'), KIND.gothic); add('cylinder', [mx, 4.2, mz], [4.8, 0.9, 4.8], hex('#FBEFD6'), KIND.archesRound); add('ball', [mx, 5, mz], [2.45, 2.1, 2.45], lead, KIND.stone); add('box', [mx, 7, mz], [0.12, 0.9, 0.12], gold, KIND.stone);
    add('box', [mx, 0.2, mz + 3.6], [7.4, 2.5, 2.4], hex('#FBEFD6'), KIND.arches); add('box', [mx, 2.7, mz + 3.6], [7.8, 0.2, 2.8], wood, KIND.stone); add('gableX', [mx, 2.9, mz + 3.6], [7.9, 0.7, 2.9], tile, KIND.stone);
    add('cylinder', [mx + 4, 0.2, mz + 1], [1.1, 9.4, 1.1], white, KIND.stone); add('cylinder', [mx + 4, 7.4, mz + 1], [1.8, 0.4, 1.8], stone, KIND.stone); add('cone', [mx + 4, 9.6, mz + 1], [1.3, 2.6, 1.3], lead, KIND.stone); add('box', [mx + 4, 12.1, mz + 1], [0.1, 0.7, 0.1], gold, KIND.stone);
    add('box', [-9.4, 0.2, -46.6], [2.3, 11, 2.3], hex('#EBD9B4'), KIND.stone); for (const y of [3.4, 7]) add('box', [-9.4, y, -46.6], [2.5, 0.22, 2.5], stone, KIND.stone); add('box', [-9.4, 10.8, -46.6], [2.9, 0.3, 2.9], stone, KIND.stone); add('box', [-9.4, 11.1, -46.6], [1.9, 1.7, 1.9], hex('#EBD9B4'), KIND.arches); add('pyramid', [-9.4, 12.8, -46.6], [2.5, 2, 2.5], tile, KIND.stone);
    for (const [x, z, w, d] of [[-9.4, -45.42, 1.4, 0.08], [-8.22, -46.6, 0.08, 1.4]]) { add('box', [x, 8.2, z], [w, 1.4, d], hex('#FFF3CF'), KIND.lamp); add('box', [x + (w < 1 ? 0.05 : 0), 8.85, z + (d < 1 ? 0.05 : 0)], [w < 1 ? 0.06 : 0.1, 0.55, d < 1 ? 0.06 : 0.1], dark, KIND.stone); }
    const hx = -11.4, hz = -39.6, bronze = hex('#6F7F78');
    add('box', [hx, 0.2, hz], [3.4, 0.4, 2.2], stone, KIND.stone); add('box', [hx, 0.6, hz], [2.6, 1.7, 1.4], old, KIND.stone);
    add('ball', [hx, 3.7, hz], [1.05, 0.5, 0.42], bronze, KIND.stone); for (const [u, w] of [[-0.75, 0.2], [-0.6, -0.2], [0.55, 0.2]]) add('box', [hx + u, 2.3, hz + w], [0.18, 1.2, 0.18], bronze, KIND.stone); add('box', [hx + 0.95, 2.95, hz - 0.2], [0.55, 0.16, 0.16], bronze, KIND.stone);
    add('box', [hx + 0.95, 3.8, hz], [0.36, 1, 0.3], bronze, KIND.stone); add('ball', [hx + 1.2, 4.8, hz], [0.42, 0.22, 0.2], bronze, KIND.stone); add('cone', [hx - 1.05, 2.8, hz], [0.3, 1.1, 0.3], bronze, KIND.stone);
    add('cone', [hx, 3.95, hz], [0.85, 1.5, 0.7], bronze, KIND.stone); add('ball', [hx, 5.3, hz], [0.24, 0.3, 0.24], bronze, KIND.stone); add('cone', [hx, 5.5, hz], [0.36, 0.34, 0.3], bronze, KIND.stone); add('box', [hx + 0.5, 4.7, hz + 0.3], [0.9, 0.09, 0.09], bronze, KIND.stone);
    for (const x of [-20, -7.8]) for (const z of [-38, -40.6]) tree(x, z, 0.9, 'round');

    // The old bridge of Mes over its river, between two meadows.
    const bx = 0, bz = -41.4;
    add('box', [bx, 0, bz], [12.4, 0.2, 11], hex('#C3D6A2'), KIND.slab); add('box', [bx, 0.2, bz], [6.6, 0.04, 11], hex('#5FB6BE'), KIND.slab); for (const s of [-1, 1]) add('box', [bx + s * 3.5, 0.2, bz], [0.6, 0.12, 11], paving, KIND.slab);
    const hump = (x: number) => 0.5 + 3.5 * Math.max(0, 1 - (x / 6) ** 2), arch = (x: number) => (Math.abs(x) < 3.1 ? 2.9 * Math.sqrt(1 - (x / 3.1) ** 2) : Math.abs(Math.abs(x) - 4.5) < 0.62 ? 0.9 : 0);
    for (let x = -6; x < 6; x += 0.25) { const lo = Math.max(0.2, arch(x + 0.125)), hi = hump(x + 0.125); add('box', [bx + x + 0.125, lo, bz], [0.26, hi - lo, 2], old, KIND.stone); for (const s of [-1, 1]) add('box', [bx + x + 0.125, hi, bz + s * 0.9], [0.26, 0.32, 0.2], stone, KIND.stone); }
    for (const [x, z] of [[-5, -45.6], [5, -45.2], [-5.2, -37.4], [5.2, -37.2]]) tree(x, z, 1, x < 0 ? 'cypress' : 'round');

    // The pyramid of Tirana with its steps, and a church of Berat.
    add('box', [-28, 0, -42], [11.6, 0.2, 10.6], paving, KIND.slab);
    for (let k = 0; k < 9; k++) add('cylinder', [-28, 0.2 + k * 0.6, -42.4], [9.8 - k * 0.98, 0.6, 9.8 - k * 0.98], k % 2 ? white : hex('#EEF1F3'), KIND.stone);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.26; for (let j = 0; j < 8; j++) { const r = 4.5 - j * 0.5; add('box', [-28 + Math.sin(a) * r, 0.2, -42.4 + Math.cos(a) * r], [0.7, 1 + j * 0.62, 0.7], hex('#8FBAD6'), KIND.stone); } }
    [['#F2C53D', -31.6, -37.8], ['#5FA08A', -24.6, -37.6], ['#4C86C6', -28.6, -37.2]].forEach(([c, x, z]) => add('box', [x as number, 0.2, z as number], [1.2, 1.1, 1.2], hex(c as string), KIND.arches));
    add('box', [7, 0.2, -52], [3.4, 2.6, 4.6], stone, KIND.arches); add('gableZ', [7, 2.8, -52], [3.8, 0.9, 4.9], tile, KIND.stone); add('cylinder', [7, 3, -52.4], [1.9, 2, 1.9], old, KIND.archesRound); add('cone', [7, 5, -52.4], [2.4, 1, 2.4], tile, KIND.stone); add('box', [7, 5.9, -52.4], [0.08, 0.7, 0.08], gold, KIND.stone); add('box', [7, 6.25, -52.4], [0.36, 0.08, 0.08], gold, KIND.stone);
    add('box', [4.6, 0.2, -50.4], [1.3, 5, 1.3], old, KIND.arches); add('pyramid', [4.6, 5.2, -50.4], [1.7, 0.9, 1.7], tile, KIND.stone);

    // The stone town: tower houses climbing to a long wall with its clock.
    const gx = -44, gz = -50;
    add('ball', [gx, -1, gz], [14, 9.6, 12.6], hex('#9FBC8C'), KIND.stone); add('ball', [gx + 1, 1, gz - 1], [9.6, 10.4, 7.6], rock, KIND.stone);
    add('box', [gx, 6, gz - 1.4], [14, 6.6, 4.6], old, KIND.arches); add('box', [gx, 12.6, gz - 1.4], [14.3, 0.3, 4.9], stone, KIND.stone); merlons(gx, 12.9, gz - 1.4, 14, 4.6);
    add('box', [gx + 5, 9, gz - 1.4], [2.4, 9.4, 2.4], stone, KIND.stone); add('box', [gx + 5, 16.4, gz - 0.16], [1.3, 1.3, 0.08], hex('#FFF3CF'), KIND.lamp); add('box', [gx + 5, 18.4, gz - 1.4], [2.7, 0.3, 2.7], stone, KIND.stone); add('pyramid', [gx + 5, 18.7, gz - 1.4], [2.7, 1.8, 2.7], slate, KIND.stone);
    for (const [x, y, z, k] of [[-8.4, 3.6, 5.4, 0.86], [-3.6, 5.2, 4.6, 0.9], [1.4, 5.2, 4.8, 0.86], [6.2, 4, 5, 0.9], [-5.8, 1.6, 9, 0.95], [-0.8, 2, 9.4, 0.9], [4.2, 1.6, 9.2, 0.95], [9.8, 1.2, 6.4, 0.9]]) { add('box', [gx + x, 0, gz + z], [3 * k, y + 0.1, 2.8 * k], old, KIND.stone); kulla(gx + x, y, gz + z, k); }
    for (let k = 0; k < 26; k++) { const a = rnd() * Math.PI * 2, r = 0.74 + rnd() * 0.24, z = Math.cos(a) * 12.6 * r; add('ball', [gx + Math.sin(a) * 14 * r, 9.6 * Math.sqrt(1 - r * r) - 0.4, gz + z], k % 3 ? [1, 0.9, 1] : [0.45, 1.8, 0.45], hex(k % 2 ? '#7DA57A' : '#6E9C72'), KIND.tree); }

    // The Riviera: palms and straw parasols, and here and there one of the old bunkers, painted by now.
    let painted = 0;
    for (let x = -88; x < 84; x += 4.2) {
      let z = -75; while (shore(1, x, z) < 8.6 && z < 20) z += 0.5;
      if (z < 20 && Math.hypot((x - ax) / 15, (z - az) / 12.6) >= 1) tree(x, z, 0.95, rnd() < 0.45 ? 'pine' : 'palm');
      const d = z - 4.6; if (z >= 20 || shore(1, x + 1, d) < 1.6) continue;
      if (rnd() < 0.22) { const c = hex(['#7FC0C9', '#F2C53D', '#E9A08A', '#C9CDCB'][painted++ % 4]); add('cylinder', [x + 1, 0, d], [2.5, 0.75, 2.5], hex('#DDDCD4'), KIND.stone); add('ball', [x + 1, 0.7, d], [1.35, 0.85, 1.35], c, KIND.stone); add('box', [x + 1, 0.32, d + 1.22], [0.9, 0.2, 0.1], dark, KIND.stone); }
      else if (rnd() < 0.8) { add('box', [x + 1, 0.05, d], [0.09, 1.1, 0.09], white, KIND.stone); add('cone', [x + 1, 0.95, d], [1.7, 0.6, 1.7], hex('#E3C68A'), KIND.stone); }
    }
    // The bay: the green islets of Ksamil, sails, fishing boats, and the mountains that fall into the sea with snow on top.
    for (const [x, z, k] of [[42, -62, 1], [56, -72, 1.4], [34, -84, 1.2]]) { add('ball', [x, -0.6, z], [6 * k, 1.5, 3.8 * k], hex('#EAD9B0'), KIND.stone); add('ball', [x, -0.3, z], [4.8 * k, 2.2 * k, 2.9 * k], hex('#7FAE7E'), KIND.stone); for (let q = 0; q < 9; q++) add('ball', [x + (rnd() - 0.5) * 7 * k, 1.7 * k, z + (rnd() - 0.5) * 3 * k], q % 3 ? [1.1, 1, 1.1] : [0.5, 1.9, 0.5], hex(q % 2 ? '#6A9C72' : '#7FA97C'), KIND.tree); }
    for (const [x, z, k] of [[18, -72, 1.2], [60, -52, 1], [4, -92, 1.4], [74, -88, 1.6], [-20, -84, 1.3], [48, -48, 0.85]]) { add('box', [x, 0.02, z], [2.6 * k, 0.45 * k, 0.8 * k], white, KIND.stone); add('pyramid', [x - 0.35 * k, 0.6 * k, z], [1.7 * k, 3.6 * k, 0.12 * k], white, KIND.stone); add('pyramid', [x + 0.75 * k, 0.6 * k, z], [1 * k, 2.5 * k, 0.12 * k], hex('#CFE2F2'), KIND.stone); }
    for (const [x, z, c] of [[8, -68, '#4C86C6'], [28, -64, '#F2C53D'], [-8, -72, '#5FA08A']] as [number, number, string][]) { add('box', [x, 0.02, z], [2.6, 0.55, 0.95], hex(c), KIND.stone); add('box', [x - 0.5, 0.55, z], [0.9, 0.8, 0.7], white, KIND.stone); }
    // Each mountain is a crowd of peaks, the snow on the highest ones, and round green hills at its feet.
    for (const [x, z, w, h] of [[-112, -124, 44, 25], [-80, -138, 48, 32], [-44, -146, 46, 25], [-10, -152, 46, 30], [26, -154, 46, 23], [60, -150, 44, 28], [96, -138, 44, 21]]) {
      for (const [u, v, k, d] of [[0, 0, 1, 0], [-0.3, 0.05, 0.74, 5], [0.27, 0.04, 0.82, 4], [0.52, 0.02, 0.56, 7], [-0.55, 0, 0.5, 8], [0.1, 0, 0.58, 10]]) {
        const q = h * k * (0.93 + rnd() * 0.14), px = x + u * w + rnd() * 3, pz = z + d, pw = w * (0.42 + k * 0.4);
        add('pyramid', [px, -1, pz], [pw, q, 20], hex(d > 6 ? '#9DB7A6' : d > 3 ? '#94AEA5' : '#8BA5A2'), KIND.stone);
        if (q > 17) { add('pyramid', [px, -1 + q * 0.7, pz + 0.1], [pw * 0.31, q * 0.31, 6.4], hex('#FFFFFF'), KIND.stone); add('pyramid', [px + pw * 0.07, -1 + q * 0.6, pz + 1.2], [pw * 0.14, q * 0.26, 5], hex('#FFFFFF'), KIND.stone); }
      }
      for (const u of [-0.45, -0.05, 0.4]) add('ball', [x + u * w, -1.5, z + 16], [w * 0.3, h * (0.2 + rnd() * 0.12), 9], hex('#A6BFA4'), KIND.stone);
    }
  },
};

export const CITIES: Record<Lang, City> = { es: palmas, it: roma, en: london, tr: istanbul, ar: dubai, ru: moscow, el: athens, sq: albania };
