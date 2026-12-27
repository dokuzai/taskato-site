// The building behind the pages where nothing else happens.
import { town, type View } from '../scripts/town';
import { life } from './scene';
export function still(views: Record<string, View>) {
  let ready = false;
  town(views, (city, f) => {
    if (!ready) { ready = true; city.enliven(life); void document.fonts.ready.then(() => city.relabel()); }
    life.hour = f.hour;
  });
}
