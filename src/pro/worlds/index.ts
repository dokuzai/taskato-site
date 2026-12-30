// One building, one day and one tour of the camera for each trade.
import type { Trade } from '../routes';
import { Site } from './building';
import { Cleaning } from './cleaning';
import { Building } from './hotel';
import { Restaurant } from './restaurant';
import { Service } from './service';
import type { World } from './world';

type Text = () => { name: string };
export const MAKE: Record<Trade, (text: Text) => World> = {
  rentals: (t) => new Building(t), hotel: (t) => new Building(t, true), restaurant: (t) => new Restaurant(t),
  cleaning: (t) => new Cleaning(t), building: (t) => new Site(t), service: (t) => new Service(t),
};
