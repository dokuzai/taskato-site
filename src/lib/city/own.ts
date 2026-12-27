import type { City } from './cities';
/** A page that brings its own town sets it here before the rest loads (see src/pro/Home.astro). */
export const own: { city?: City } = {};
