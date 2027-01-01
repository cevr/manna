import { Effect } from 'effect';

import { corpusOf } from '../egw-search-world.ts';
import { makeStore } from '../fixtures.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';

const failing = (...words: ReadonlyArray<string>): Step => ({
  ...step('egw', ...words),
  fails: true,
});

/** Words that few paragraphs hold, so that no two scores tie
 *  (ergo/search/DIFFERENCES.md), and words of every kind. */
const RARE = ['law', 'grace', 'patience', 'saints', 'faith'] as const;
const WORDS = [...RARE, 'the', 'and', 'of', "faith's", 'zzz'] as const;

const FIXED: ReadonlyArray<Session> = [
  {
    name: 'words',
    steps: [
      step('egw', 'law and'),
      step('egw', 'law', 'grace'),
      step('egw', ' the patience ', 'of the saints '),
      step('egw', '"law', 'and', 'grace"'),
      step('egw', 'café 漢字'),
      step('egw', 'zzz yyy'),
      step('egw', 'he AND "'),
      step('egw', "'the law"),
      step('egw', 'PP 45.3.2'),
      step('egw', '--', '--json', 'grace'),
      failing('!!!', '...'),
      step('egw', 'search', 'nope', '--help'),
      step('egw', 'law', '--json'),
    ],
  },
  {
    name: 'no store',
    steps: ['none', 'unnamed'].map((home) => ({
      ...failing('law', 'and'),
      env: { HOME: `../homes/${home}` },
    })),
  },
];

/** `manna egw <words>`: the paragraphs of any book that hold every word. */
export const suite: Suite = {
  stores: {},
  files: {},
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  setup: (world) =>
    Effect.gen(function* () {
      const { sql } = corpusOf(7);
      yield* makeStore(world, {
        file: 'home/.bible/egw-paragraphs.db',
        sql: `${sql} UPDATE paragraphs SET para_id = ref_code WHERE para_id IS NULL;`,
      });
      yield* makeStore(world, { file: 'homes/unnamed/.bible/egw-paragraphs.db', sql });
      return {};
    }),
  sessions: (seed) => {
    const g = generator(seed);
    return [
      ...FIXED,
      {
        name: `seed-${seed}`,
        steps: Array.from({ length: 16 }, () =>
          step(
            'egw',
            g.pick(...RARE),
            ...Array.from({ length: 1 + (g.next() % 3) }, () => g.pick(...WORDS)),
          ),
        ),
      },
    ];
  },
};
