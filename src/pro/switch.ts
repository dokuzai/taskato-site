// Another trade without leaving the page. Every trade has a page of its own, and its links work by themselves; here its
// words take the place of the ones in view, so that the building can change in front of the visitor.
import { pageview } from '@vercel/analytics';

const pages = new Map<string, Promise<Document>>(), after: (() => void)[] = [];
/** Called once the words of another trade are in place. */
export const onTrade = (fn: () => void) => void after.push(fn);

const load = (url: string) => {
  const key = new URL(url, location.href).pathname;
  if (!pages.has(key)) {
    const page = fetch(key).then(async (r) => { if (!r.ok) throw new Error(String(r.status)); return new DOMParser().parseFromString(await r.text(), 'text/html'); });
    pages.set(key, page); page.catch(() => pages.delete(key));
  }
  return pages.get(key)!;
};

/** What the page itself changes while it is used (classes, styles, what is hidden) is left alone. */
const KEEP = new Set(['class', 'style', 'hidden', 'open', 'value', 'checked', 'min', 'max', 'aria-pressed', 'aria-valuetext', 'tabindex']);
function sync(a: Element, b: Element) {
  if (['canvas', 'noscript'].includes(a.localName) || (a.localName === 'script' && a.id !== 'say') || a.localName === 'style') return;
  for (const { name, value } of [...b.attributes]) if ((!KEEP.has(name) || (name === 'value' && a.hasAttribute('data-name'))) && a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (a.hasAttribute('aria-current') && !b.hasAttribute('aria-current')) a.removeAttribute('aria-current');
  const was = [...a.childNodes], will = [...b.childNodes];
  if (was.length === will.length && was.every((n, i) => n.nodeName === will[i].nodeName)) was.forEach((n, i) => one(n, will[i]));
  else a.replaceChildren(...will.map((n) => document.importNode(n, true)));
}
function one(n: Node, m: Node) { if (n instanceof Element) sync(n, m as Element); else if (n.nodeValue !== m.nodeValue) n.nodeValue = m.nodeValue; }

const PARTS = ['.top', '#main', '.foot'], HEAD = ['meta[name=description]', 'link[rel=canonical]', 'link[rel=alternate]'];
let here = location.pathname, turn = 0;
const links = () => [...document.querySelectorAll<HTMLAnchorElement>('.pick a[data-trade]')];
/** On a phone the row of trades is wider than the screen: the chosen one is always in view. */
function centre(smooth: boolean) {
  for (const a of links()) if (a.hasAttribute('aria-current')) { const row = a.closest('ul')!; row.scrollTo({ left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'instant' }); }
}

async function go(url: string, from?: Element, push = true) {
  const mine = ++turn, to = new URL(url, location.href);
  for (const a of links()) if (new URL(a.href).pathname === to.pathname) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  centre(!!from);
  let page: Document;
  try { page = await load(url); if (!page.querySelector('#say')) throw new Error('not a trade'); } catch { if (mine === turn) location.href = url; return; }
  if (mine !== turn) return;
  const stay = from ?? document.querySelector('[data-view].on'), top = stay?.getBoundingClientRect().top;
  for (const s of PARTS) sync(document.querySelector(s)!, page.querySelector(s)!);
  document.title = page.title;
  for (const s of HEAD) { const next = page.querySelectorAll(s); document.querySelectorAll(s).forEach((el, i) => { if (next[i]) sync(el, next[i]); }); }
  here = to.pathname;
  if (push) history.pushState(null, '', to.pathname);
  pageview({ path: to.pathname, route: to.pathname }); // Visits.astro only counts the page that was opened; without it, this does nothing.
  after.forEach((fn) => fn());
  // The words before it may be longer now: what the visitor touched stays under the finger.
  if (stay && top !== undefined) scrollBy({ top: stay.getBoundingClientRect().top - top, behavior: 'instant' });
}

const trade = (e: Event) => (e.target as Element).closest?.<HTMLAnchorElement>('.pick a[data-trade]');
addEventListener('click', (e) => {
  const a = trade(e);
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (new URL(a.href).pathname !== here) void go(a.href, a);
});
for (const kind of ['pointerover', 'focusin', 'touchstart']) addEventListener(kind, (e) => { const a = trade(e); if (a) load(a.href).catch(() => {}); }, { passive: true });
addEventListener('popstate', () => { if (location.pathname !== here) void go(location.pathname, undefined, false); });
centre(false);
