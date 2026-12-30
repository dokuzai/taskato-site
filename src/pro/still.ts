// The business behind the pages where nothing else happens.
import { town, type View } from '../scripts/town';
import type { Trade } from './routes';
import { worldOf } from './scene';
export function still(views: Record<string, View>, trade: Trade = 'rentals') {
  let ready = false;
  const life = worldOf(trade);
  town(views, (city, f) => {
    if (!ready) { ready = true; city.change(life, true); void document.fonts.ready.then(() => city.relabel()); }
    life.hour = f.hour;
  });
}
