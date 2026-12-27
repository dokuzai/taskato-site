import { hex, KIND, shore, type City, type Kit } from './cities';
import type { V3 } from './math';

// The town of Taskato Pro: a village on a bay, invented, with its houses on terraces above the beach.
// Unlike the cities it has no streets: the ground rises with the distance from the water.
const CELL = 9, STEP = 2.5;
const all = (...h: string[]) => h.map(hex);

/** Height of the ground of a terrace, from its centre. */
const ground = (x: number, z: number) => { const d = shore(9, x, z); return d < 10 ? 0 : 0.35 + Math.min(9, Math.floor((d - 10) / 7)) * STEP; };

/** The houses of the story: column and row of their terrace, and floors. */
export const HOUSES = [
  { c: [0, -2], n: 3 }, { c: [3, -3], n: 2 }, { c: [-2, -4], n: 3 }, { c: [5, -5], n: 3 },
  { c: [1, -5], n: 2 }, { c: [-1, -6], n: 2 }, { c: [3, -7], n: 3 }, { c: [4, -2], n: 2 },
] as const;
const FLOOR = 1.25;
const centre = ([i, j]: readonly [number, number]): [number, number] => [i * CELL, j * CELL + 9];
/** The middle of the roof of each house, where its pin stands. */
export const roofOf = (i: number): [number, number] => { const [x, z] = centre(HOUSES[i].c); return [x - 0.6, z - 1.2]; };

const WHITE = all('#FFFFFF', '#FFFFFF', '#FFFBF2', '#FFF4E0', '#FBE9CF', '#F9DDC4'), TILE = all('#E0A07C', '#D99570', '#E6AF8C');
const FLAT = all('#FFFFFF', '#F6F1E6', '#FBF6EC'), OLIVE = all('#8FAE84', '#7FA67A', '#9DB98F'), PINK = all('#E77FB0', '#EE9CC0');
const STONE = all('#E3D3B8', '#DCCAAC', '#E9DCC4'), GRASS = all('#B9CFA0', '#AEC896', '#C4D6A9');

function build({ add, tree, rnd }: Kit) {
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  const olive = (x: number, y: number, z: number, k = 1) => {
    add('box', [x, y, z], [0.2 * k, 0.9 * k, 0.2 * k], hex('#9C8468'), KIND.tree);
    add('ball', [x, y + 1.35 * k, z], [0.95 * k, 0.75 * k, 0.95 * k], pick(OLIVE), KIND.tree);
  };
  const cypress = (x: number, y: number, z: number, k = 1) => add('ball', [x, y + 1.9 * k, z], [0.45 * k, 2.1 * k, 0.45 * k], hex('#4F8B66'), KIND.tree);
  const flowers = (x: number, y: number, z: number) => { add('ball', [x, y + 0.45, z], [0.75, 0.55, 0.5], pick(PINK), KIND.tree); add('ball', [x + 0.7, y + 0.3, z + 0.1], [0.5, 0.4, 0.4], pick(PINK), KIND.tree); };

  const house = (x: number, y: number, z: number, n: number, told = false) => {
    const w = told ? 5.6 : 4 + rnd() * 1.8, d = 4 + rnd() * 0.8, h = n * FLOOR, wall = told ? hex('#FFFFFF') : pick(WHITE);
    add('box', [x, y, z], [w, h, d], wall, KIND.wall);
    if (told || rnd() < 0.6) {
      add('box', [x, y + h, z], [w + 0.14, 0.28, d + 0.14], pick(FLAT), KIND.roof);
      if (!told) add('box', [x + w * 0.22, y + h + 0.28, z - d * 0.2], [1.3, 0.9, 1.3], wall, KIND.roof);
    } else add(w > d ? 'gableX' : 'gableZ', [x, y + h, z], [w + 0.4, 1.1, d + 0.4], pick(TILE), KIND.roof);
    // A lower wing with its terrace on top.
    const s = told ? 1 : rnd() < 0.5 ? -1 : 1;
    if (told || rnd() < 0.7) {
      add('box', [x + s * (w / 2 + 0.85), y, z + 0.5], [1.7, FLOOR, d - 1], wall, KIND.wall);
      add('box', [x + s * (w / 2 + 0.85), y + FLOOR, z + 0.5], [1.8, 0.2, d - 0.9], pick(FLAT), KIND.roof);
    }
    if (rnd() < 0.65) flowers(x - s * w * 0.3, y, z + d / 2 + 0.45);
    if (told) { // a pool in front, so the houses of the story are easy to find
      add('box', [x + 0.2, y, z + d / 2 + 1.15], [3.6, 0.1, 1.5], hex('#FFFFFF'), KIND.stone);
      add('box', [x + 0.2, y + 0.04, z + d / 2 + 1.15], [3.1, 0.1, 1.05], hex('#4CC4DC'), KIND.stone);
    }
  };

  const told = new Map(HOUSES.map((h) => [h.c.join(), h.n as number]));
  const church = '-3,-7';
  for (let j = 0; j >= -14; j--) for (let i = -11; i <= 13; i++) {
    const [x, z] = centre([i, j]), y = ground(x, z), key = `${i},${j}`;
    if (!y) continue;
    add('box', [x, 0, z], [CELL, y - 0.12, CELL], pick(STONE), KIND.stone);
    add('box', [x, y - 0.12, z], [CELL, 0.12, CELL], told.has(key) ? hex('#EFE8D8') : pick(GRASS), KIND.stone);
    const n = told.get(key);
    if (n) { house(x - 0.6, y, z - 1.2, n, true); cypress(x - 3.9, y, z - 2, 0.9); olive(x + 3.6, y, z + 2.9, 0.8); continue; }
    if (key === church) {
      add('box', [x + 0.8, y, z], [4.4, 3.6, 6.4], hex('#FFF8EA'), KIND.stone); add('gableZ', [x + 0.8, y + 3.6, z], [4.9, 1.5, 6.8], TILE[0], KIND.stone);
      add('box', [x - 2.4, y, z + 1.8], [2, 7.2, 2], hex('#FFFFFF'), KIND.stone); add('box', [x - 2.4, y + 7.2, z + 1.8], [2, 2, 2], hex('#FFFFFF'), KIND.arches);
      add('pyramid', [x - 2.4, y + 9.2, z + 1.8], [2.4, 1.5, 2.4], TILE[1], KIND.stone);
      cypress(x + 3.9, y, z + 3, 1.2); continue;
    }
    // Houses crowd above the beach and thin out up the hill, into olive groves.
    if (rnd() < (j > -9 && i > -7 ? 0.74 : 0.16)) {
      const n = rnd() < 0.3 ? 3 : 2;
      house(x + (rnd() - 0.5) * 1.6, y, z - 0.8 + (rnd() - 0.5), n);
      if (rnd() < 0.6) olive(x + 3.7, y, z + 2.6 + rnd(), 0.75 + rnd() * 0.3);
      if (rnd() < 0.4) cypress(x - 3.9, y, z + 1 - rnd() * 3, 0.8 + rnd() * 0.4);
    } else for (let k = 0; k < 5; k++) olive(x + (rnd() - 0.5) * 7.6, y, z + (rnd() - 0.5) * 7.6, 0.8 + rnd() * 0.5);
  }

  // The beach: palms, parasols and their beds.
  const PAR = all('#FFFFFF', '#FFFFFF', '#F9CF62', '#5DB5D6');
  for (let x = -44; x < 100; x += 3.1) for (const [away, what] of [[8.8, 'palm'], [5.4, 'shade'], [3.4, 'shade']] as const) {
    let z = 30; while (shore(9, x, z) < away && z > -90) z -= 0.4;
    if (what === 'palm') { if (rnd() < 0.5) tree(x, z, 1 + rnd() * 0.3, 'palm'); continue; }
    if (rnd() < 0.25) continue;
    const px = x + rnd() * 0.7;
    add('box', [px, 0.05, z], [0.09, 1.1, 0.09], hex('#EFE6D6'), KIND.stone); add('cone', [px, 0.95, z], [1.7, 0.5, 1.7], pick(PAR), KIND.stone);
    add('box', [px + 1, 0.05, z + 0.3], [0.5, 0.16, 1.2], hex('#FFFFFF'), KIND.stone);
  }
  // The jetty, and boats.
  add('box', [-13, 0.1, 19], [1.7, 0.35, 21], hex('#E9D8B8'), KIND.stone); add('box', [-10, 0.1, 28.6], [7, 0.35, 1.7], hex('#E9D8B8'), KIND.stone);
  for (let z = 11; z < 29; z += 3.4) for (const s of [-0.75, 0.75]) add('box', [-13 + s, 0, z], [0.2, 0.9, 0.2], hex('#B99F7C'), KIND.stone);
  const boat = (x: number, z: number, c: V3, k = 1) => { add('box', [x, 0.05, z], [2.4 * k, 0.5 * k, 1 * k], c, KIND.stone); add('box', [x - 0.2 * k, 0.5 * k, z], [1 * k, 0.45 * k, 0.7 * k], hex('#FFFFFF'), KIND.stone); };
  boat(-15.6, 15, hex('#5DB5D6')); boat(-15.7, 21, hex('#FFFFFF')); boat(-10.4, 18, hex('#F9CF62')); boat(-10.4, 23.5, hex('#FFFFFF')); boat(24, 24, hex('#FFFFFF'), 1.2);
  for (const [x, z, k] of [[-58, -8, 1.3], [-74, -40, 1.6], [-92, -14, 1.5], [-104, -78, 2], [-50, 22, 1], [-128, -50, 2]]) {
    add('box', [x, 0.02, z], [2.6 * k, 0.45 * k, 0.8 * k], hex('#FFFFFF'), KIND.stone);
    add('pyramid', [x - 0.35 * k, 0.6 * k, z], [1.7 * k, 3.6 * k, 0.12 * k], hex('#FFFFFF'), KIND.stone);
    add('pyramid', [x + 0.75 * k, 0.6 * k, z], [1 * k, 2.5 * k, 0.12 * k], hex('#F4E3C4'), KIND.stone);
  }
  // Mountains behind, and the far side of the bay.
  const hill = all('#A9BC95', '#9FB48E', '#B5BFA0');
  for (const [x, z, w, h] of [[-26, -168, 52, 30], [22, -172, 58, 46], [70, -160, 56, 38], [118, -150, 60, 48], [46, -146, 40, 25], [-2, -150, 34, 20], [-160, -230, 70, 20], [-225, -210, 60, 13]]) add('ball', [x, -3, z], [w, h, w * 0.6], pick(hill), KIND.stone);
}

export const BAY: City = {
  walls: WHITE, roofs: TILE, flats: FLAT, leaves: all('#5FAE6E', '#79BC72', '#4C9C66'), trees: ['palm'], flat: 1, chimneys: 0, height: () => 3, cars: [],
  blind: hex('#5E93B8'), blindTint: 0.65, water: 9, haze: 0.5, told: hex('#FFFFFF'), clear: [], monuments: () => {}, build,
};
