import { initSuite } from '../init-homes.ts';

const KINDS = [
  ...['old', 'other', 'blank', 'reworded', 'rekeyed', 'skipping', 'fewer', 'thrice'],
  ...['unfound', 'stale', 'text', 'numbered'],
];

/** The census of an installed dictionary that `manna init --force` takes, over
 *  one fault each, with a checkout's empty topics and no hymnal to download. */
export const suite = initSuite({
  homes: Object.fromEntries(
    KINDS.map((webster) => [webster, { bible: 'numbered', webster, hymnal: 'indexed' }]),
  ),
  forced: KINDS,
  shipped: { topics: 'empty' },
  hymnal: 'indexed',
  answer: { status: '404 Not Found' },
  drawn: 0,
});
