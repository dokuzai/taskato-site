// The building of the Taskato Pro pages and the name on its roof.
import { Life } from './hotel';
export { Life };
/** The name on the roof, which the visitor can change. */
export const sign = { name: document.querySelector<HTMLElement>('[data-stage]')!.dataset.sign ?? '' };
export const life = new Life(() => sign);
