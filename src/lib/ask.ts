// Finds the written answer closest to what someone types. Plain word matching in the browser: no model, nothing sent.
import type { Lang } from '../i18n/lang.ts';
export type Entry = { q: string; a: string; k?: string };
const EMPTY: Record<Lang, Set<string>> = {
  es: new Set('de la el los las un una unos unas y o a en con por para que se es me mi mis tu tus su sus lo del al como cual cuanto puedo tengo hay si no'.split(' ')),
  en: new Set('the an and or to in on of with for by at is are am be do does did it its my me you your we our this that how what when who which can could would will have has there if not no'.split(' ')),
  tr: new Set('bir ve veya ya ile icin gibi mi mu ne neler neden nasil nedir hangi kim kac var yok ben sen siz biz bu su o da de ki daha en cok benim beni bana sizin olan olur musun miyim misiniz edebilir nerede'.split(' ')),
  ar: new Set('في من على الى عن مع او ام ان هل ما ماذا كيف متى اين اي هو هي هذا هذه لي لدي انا انت لو لا نعم يمكن يمكنني عند كل شيء'.split(' ')),
  ru: new Set('и в во на с со по за из от до для не ни но а или ли что это как где кто чем мне мой моя мои меня мы вы вас вам ваш он она они его ее есть можно могу будет если так же бы у о об к'.split(' ')),
  el: new Set('ο η το οι τα του τησ των τον την τη στο στη στην στον στουσ στισ στα σε και ή αν να θα με για από απο ωσ που πωσ τι ποιοσ ποια ποιο ποιεσ ποτε ειναι εχω εχει εχετε μπορω μου μασ σασ σου τουσ εγω εσεισ αυτο ενα μια ενασ δεν οχι ναι κι οταν'.split(' ')),
  sq: new Set('e i te se ne me per nga dhe ose apo a si cfare kush ku kur pse cili cila cilat eshte jane kam ka keni mund ta te tij une ju ne ai ajo ky kjo im ime mi mia juaj tuaj nje do po jo nuk nese qe duhet dot'.split(' ')),
  it: new Set('di il lo la gli le un uno una ed in con per che si mi mio mia miei mie tu tuo tua suo sua del dello della dei degli delle al allo alla ai agli alle da dal nel come quale quali quanto quanta posso ho ha hai se non no sono sei'.split(' ')),
};
const near = (a: string, b: string) => a === b || (Math.min(a.length, b.length) > 3 && (a.startsWith(b.slice(0, 5)) && b.startsWith(a.slice(0, 5))));

/** The best entry for a question, or -1 when none is a fair answer. */
export function find(question: string, list: Entry[], lang: Lang): number {
  const words = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655]/g, '').replace(/ı/g, 'i').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ς/g, 'σ').split(/[^a-z0-9ñα-ωа-я\u0621-\u064a]+/)
    .map((w) => w.replace(/^[وف]?(?:[بك]?ال|لل)(?=.{3})/, '')).filter((w) => w.length > 1 && !EMPTY[lang].has(w));
  const asked = words(question);
  if (!asked.length) return -1;
  let best = -1, top = 0;
  list.forEach((e, i) => {
    const q = words(`${e.q} ${e.k ?? ''}`), a = words(e.a);
    const score = asked.reduce((s, w) => s + (q.some((x) => near(x, w)) ? 3 : a.some((x) => near(x, w)) ? 1 : 0), 0);
    if (score > top) { top = score; best = i; }
  });
  return top >= Math.min(3, asked.length) ? best : -1;
}
