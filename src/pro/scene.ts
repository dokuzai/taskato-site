// The business behind the Taskato Pro pages, one for each trade, and the name on its board.
import type { Trade } from './routes';
import { MAKE } from './worlds';
import type { World } from './worlds/world';

/** The name on the board, which the visitor can change. */
export const sign = { name: document.querySelector<HTMLElement>('[data-stage]')!.dataset.sign ?? '' };
const text = () => sign;
const made: Partial<Record<Trade, World>> = {};
export const worldOf = (t: Trade): World => (made[t] ??= MAKE[t](text));
