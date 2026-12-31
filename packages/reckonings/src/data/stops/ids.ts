/**
 * The stops of the tour, in the order they are read. A stop's id is its address (`/stops/<id>`) and
 * its number its place here, so an id once shipped is never changed. The page's opening script reads
 * this list, so it holds no words of a stop.
 */
export const STOP_IDS = [
  'before-the-earth',
  'six-thousand-years',
  'the-promise',
  'the-seven-times',
  'the-great-jubilee',
  'the-kingdoms',
  '2300-days',
  'rome',
  'the-messiah',
  'churches-and-seals',
  'the-daily-taken-away',
  'the-1260-years',
  'the-trumpets',
  'time-of-the-end',
  'william-miller',
  'october-22-1844',
  'time-no-longer',
  'the-sealing',
  'when-mercy-ends',
  'earth-made-new',
] as const;

/** The id of the list of quotations at a stop's foot, which every stop has. */
export const WORDS_QUOTED = 'the-words-quoted';

export type StopId = (typeof STOP_IDS)[number];
