// Reads what Say.astro left in the page.
export { fill } from '../i18n/lang';
export const lang = document.documentElement.lang as import('../i18n/lang').Lang;
export const say = <T>() => JSON.parse(document.getElementById('say')!.textContent!) as T;
