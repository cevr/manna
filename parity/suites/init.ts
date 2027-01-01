import { initSuite } from '../init-homes.ts';

/** `manna init` with nothing shipped beside it: what each state of `~/.bible`
 *  becomes. */
export const suite = initSuite({
  homes: {
    fresh: {},
    full: {
      ...{ bible: 'numbered', topics: 'numbered', webster: 'whole', hymnal: 'indexed' },
      'egw-paragraphs': 'text',
    },
    plain: { bible: 'text' },
    stale: { bible: 'text', topics: 'text', hymnal: 'unindexed' },
    logged: {
      ...{ bible: 'numbered+', topics: 'numbered+', webster: 'numbered+', hymnal: 'indexed+' },
    },
    logless: { bible: 'numbered+', hymnal: 'unindexed+' },
    orphans: { bible: 'numbered', topics: 'orphan', webster: 'orphan', hymnal: 'orphan' },
    scriptureless: { bible: 'orphan' },
    unnumbered: { bible: 'unnumbered', topics: 'unnumbered', webster: 'unnumbered' },
    away: { bible: 'numbered', topics: 'numbered+' },
    linked: { bible: 'numbered' },
    ...{ bookless: { bible: 'bookless' }, verseless: { bible: 'verseless' } },
    ...{ strongless: { bible: 'strongless' }, openless: { bible: 'openless' } },
    ...{ tskeless: { bible: 'tskeless' }, marginless: { bible: 'marginless' } },
    ...{ topicless: { bible: 'topicless' }, unproved: { bible: 'unproved' } },
  },
  forced: [
    ...['full', 'logged', 'unnumbered', 'linked', 'bookless', 'verseless', 'strongless'],
    ...['openless', 'tskeless', 'marginless', 'topicless', 'unproved'],
  ],
  shipped: {},
  hymnal: 'indexed',
  drawn: 4,
});
