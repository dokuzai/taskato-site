// The order of the questions; their words are in src/i18n. `home`: also on the home page.
import type { Dict } from '../i18n/es.ts';
export type Topic = keyof Dict['faq']['topics'];
export type FaqId = keyof Dict['faq']['items'];
export const TOPICS: Topic[] = ['start', 'price', 'day', 'data'];
const ORDER: [FaqId, Topic, boolean?][] = [
  ['free', 'price', true], ['ai', 'price', true], ['buy', 'price'], ['start', 'start', true], ['wrong', 'day', true], ['install', 'start', true],
  ['phones', 'start'], ['whatsapp', 'day'], ['crm', 'day', true], ['who', 'data'], ['voice', 'data'], ['langs', 'day'], ['us', 'data'],
];
export const faq = (t: Dict) => ORDER.map(([id, topic, home = false]) => ({ id, topic, home, ...t.faq.items[id] }));
