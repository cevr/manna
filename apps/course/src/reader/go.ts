import { entrance, through } from '../parts/entrances.ts';
import { linkOf } from '../parts/link.tsx';
import { places } from './url.ts';

/** Goes to an address of the reader's own, as a link to it does. */
export const go = through([
  entrance(places.front),
  entrance(places.tour),
  entrance(places.stop),
  entrance(places.chart),
  entrance(places.lesson),
  entrance(places.book),
  entrance(places.chapter),
  entrance(places.study),
  entrance(places.note),
]);

/** A link within the reader's pages. */
export const Link = linkOf(go);
