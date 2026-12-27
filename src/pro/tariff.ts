// The price, counted in flats: each window that lights up is one of theirs.
import { fill } from '../i18n/lang';
import type { Plan } from './price';
const el = document.querySelector<HTMLElement>('[data-tariff]')!, $ = (s: string) => el.querySelector<HTMLElement>(s)!;
const plans = JSON.parse(el.dataset.plans!) as Plan[], say = JSON.parse(el.dataset.say!) as Record<string, string>;
const many = $('[data-many]') as HTMLInputElement, flats = [...el.querySelectorAll('.block i')];
const write = (at: HTMLElement, s: string) => { if (at.textContent !== s) at.textContent = s; };
function show() {
  const n = +many.value, p = plans.find((x) => n <= x.flats);
  flats.forEach((f, i) => f.classList.toggle('on', i < n));
  write($('[data-flats]'), n === +many.max ? `${n}+` : String(n));
  write($('[data-euros]'), p ? fill(el.dataset.money!, { n: p.euros }) : say.big);
  write($('[data-month]'), p?.euros ? say.month : '');
  write($('[data-what]'), p ? fill(p.euros ? say.paid : say.free, p) : fill(say.bigNote, { flats: plans.at(-1)!.flats }));
}
many.addEventListener('input', show);
show();
