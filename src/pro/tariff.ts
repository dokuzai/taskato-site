// The price, counted in flats or in people: each window that lights up is one of theirs.
import { fill } from '../i18n/lang';
import type { Plan } from './price';
import { onTrade } from './switch';
const el = document.querySelector<HTMLElement>('[data-tariff]')!, $ = (s: string) => el.querySelector<HTMLElement>(s)!;
const plans = JSON.parse(el.dataset.plans!) as Plan[], many = $('[data-many]') as HTMLInputElement;
const write = (at: HTMLElement, s: string) => { if (at.textContent !== s) at.textContent = s; };
function show() {
  const say = JSON.parse(el.dataset.say!) as Record<string, string>, by = el.dataset.by as 'flats' | 'people', n = +many.value, p = plans.find((x) => n <= x[by]);
  el.querySelectorAll('.block i').forEach((f, i) => f.classList.toggle('on', i < n));
  write($('[data-flats]'), n === +many.max ? `${n}+` : String(n));
  write($('[data-euros]'), p ? fill(el.dataset.money!, { n: p.euros }) : say.big);
  write($('[data-month]'), p?.euros ? say.month : '');
  write($('[data-what]'), p ? fill(p.euros ? say.paid : say.free, p) : fill(say.bigNote, { ...plans.at(-1)! }));
}
many.addEventListener('input', show);
show();
let by = el.dataset.by;
onTrade(() => { if (by !== el.dataset.by) { by = el.dataset.by; many.max = el.dataset.most!; many.value = el.dataset.start!; } show(); });
