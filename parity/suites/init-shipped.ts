import { initSuite } from '../init-homes.ts';

/** `manna init` in a checkout that has both stores, and with a hymnal at its
 *  address that has no indexes. */
export const suite = initSuite({
  homes: {
    plain: { bible: 'text' },
    kept: { bible: 'numbered', topics: 'numbered', webster: 'numbered', hymnal: 'indexed' },
    older: { bible: 'numbered', topics: 'unnumbered', webster: 'whole', hymnal: 'text' },
  },
  forced: ['plain', 'kept', 'older'],
  shipped: { topics: 'unstamped', webster: 'whole' },
  hymnal: 'partly',
  drawn: 2,
});
