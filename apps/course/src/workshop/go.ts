import { entrance, through } from '../parts/entrances.ts';
import { places } from './url.ts';

/** Goes to an address of the workshop's own, as a link to it does. */
export const go = through([
  entrance(places.home),
  entrance(places.plan),
  entrance(places.lessons),
  entrance(places.lesson),
  entrance(places.guides),
  entrance(places.book),
  entrance(places.sheet),
  entrance(places.document),
  entrance(places.decisions),
  entrance(places.decision),
  entrance(places.research),
  entrance(places.researchFile),
  entrance(places.visuals),
]);
