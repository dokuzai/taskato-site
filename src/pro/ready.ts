// What the page holds back. Build with PRO_ALL=1 to see everything on your own machine.
const all = import.meta.env?.PRO_ALL === '1' || (typeof process !== 'undefined' && process.env.PRO_ALL === '1');
/** Tasks from a photo: built, but never tried yet with a real page and a real model. Until then it is «being built». */
export const PHOTO: boolean = all || false;
