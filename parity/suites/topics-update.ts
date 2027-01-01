import { Effect, Schema } from 'effect';

import { replaying, REQUESTS, type Answer } from '../sabbath-school-replay.ts';
import { generator, step, type Session, type Step, type Suite } from '../suite.ts';
import { PAGE, provenance, released, topicStores } from '../topic-stores.ts';

const SITE = 'https://github.com/parity';

/** What each release holds. */
const RELEASES = {
  whole: PAGE,
  journaled: `PRAGMA journal_mode = WAL;${PAGE}`,
  stamped: PAGE + provenance('packaged', 'older', '3'),
  pageless: 'DELETE FROM topics;',
  aliasless: `${PAGE} DELETE FROM topic_aliases;`,
  edgeless: `${PAGE} DROP TABLE topic_edges;`,
  factless: `${PAGE} DROP TABLE meta;`,
  newer: `${PAGE} UPDATE meta SET value = '2' WHERE key = 'schema_major';`,
  worded: `${PAGE} UPDATE meta SET value = '1.0' WHERE key = 'schema_major';`,
};
const NAMES = [
  ...['whole', 'journaled', 'stamped', 'pageless', 'aliasless', 'edgeless', 'factless', 'newer'],
  ...['worded', 'text', 'short', 'long', 'other', 'absent', 'moved', 'cut', 'quoted'],
];

/** A release as most are. */
interface Plain {
  readonly answer: Answer;
  readonly revision: string;
}
const PLAIN: Plain = { answer: {}, revision: 'topics-7' };

/** What is installed when a session starts. */
const HOMES = {
  older: PAGE + provenance('packaged', 'topics-1', '1'),
  same: PAGE + provenance('packaged', 'topics-7', '7'),
  later: PAGE + provenance('packaged', 'topics-9', '9'),
  unnumbered: PAGE + provenance('workspace', 'topics-x'),
  broken: 'DROP TABLE topics;',
  logged: `PRAGMA journal_mode = WAL;${PAGE}${provenance('packaged', 'topics-1', '1')}`,
};

const encode = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

const update = (home: string, name: string, ...flags: ReadonlyArray<string>): Step => ({
  ...step('topics', 'update', ...flags),
  env: { HOME: `../homes/${home}`, BIBLE_CONTENT_MANIFEST_URL: `${SITE}/${name}.json` },
});

/** The store and everything that an install may leave beside it. */
const left = (home: string) =>
  ['-shm', '.building', '.building-wal', '.building-shm', '.provenance.json', ''].map(
    (tail) => `homes/${home}/.bible/topics.db${tail}`,
  );

const after = (
  name: string,
  steps: ReadonlyArray<Step>,
  homes: ReadonlyArray<string>,
): Session => ({
  name,
  steps,
  digests: homes.flatMap(left),
  watch: [REQUESTS],
});

/** `manna topics update`, over releases that a server on this machine has in
 *  place of github.com. */
export const suite: Suite = {
  stores: {},
  files: {
    '../homes/older/.bible/topics.db.provenance.json': '{}',
    '../homes/older/.bible/topics.db.building': 'left by another',
  },
  setup: (world, session) =>
    Effect.gen(function* () {
      const releases = Object.entries(RELEASES).map(([name, sql]) => [`pages/${name}.db`, sql]);
      const homes = Object.entries(HOMES).map(([name, sql]) => [
        `homes/${name}/.bible/topics.db`,
        sql,
      ]);
      yield* topicStores(world, Object.fromEntries([...releases, ...homes]), [
        'homes/logged/.bible/topics.db',
      ]);
      const whole = yield* released(world, 'pages/whole.db');
      const stores = yield* Effect.forEach(Object.keys(RELEASES), (name) =>
        Effect.map(released(world, `pages/${name}.db`), (store) => [name, store] as const),
      );
      const text = new TextEncoder().encode('no store at all\n');
      const odd = {
        text: {
          body: text,
          sha256: `sha256:${new Bun.CryptoHasher('sha256').update(text).digest('hex')}`,
          size: text.length,
        },
        short: { ...whole, size: whole.size - 1 },
        long: { ...whole, size: whole.size + 1 },
        other: { ...whole, sha256: `sha256:${'0'.repeat(64)}` },
        absent: { ...whole, answer: { status: '404 Not Found' } },
        moved: {
          ...whole,
          answer: { status: '302 Found', headers: [`Location: ${SITE}/whole.db`] },
        },
        cut: { ...whole, answer: { cut: 9000 } },
        quoted: { ...whole, revision: 'topics\' "é"; --' },
      };
      const pages = [...stores, ...Object.entries(odd)].flatMap(([name, store]) => {
        const { body, sha256, size, answer, revision } = { ...PLAIN, ...store };
        const entry = {
          revision: revision,
          url: `${SITE}/${name}.db`,
          sha256,
          size,
          schema_major: 1,
          generation: 7,
        };
        const manifest = encode({ revision: 'r1', artifacts: { topics: entry } });
        return [
          [`${SITE}/${name}.json`, { body: manifest }],
          [`${SITE}/${name}.db`, { body, ...answer }],
        ] as const;
      });
      return yield* replaying(Object.fromEntries(pages))(world, session);
    }),
  mutants: ['drop-newline', 'swap-status', 'reorder-keys', 'empty', 'reorder-arguments'],
  sessions: (seed) => {
    const g = generator(seed);
    return [
      ...NAMES.map((name) =>
        after(
          name,
          [update('older', name), update('none', name), update('none', name, '--json')],
          ['older', 'none'],
        ),
      ),
      ...Object.keys(HOMES).map((home) =>
        after(
          `over ${home}`,
          [update(home, 'whole', '--json'), update(home, 'whole'), step('topics', 'status')],
          [home],
        ),
      ),
      ...Array.from({ length: 3 }, (_, i) =>
        after(
          `seed-${seed}-${i}`,
          Array.from({ length: 5 }, () =>
            update(
              g.pick('older', 'same', 'unnumbered', 'none', 'logged'),
              g.pick('whole', 'whole', ...NAMES),
              ...g.pick<ReadonlyArray<string>>([], ['--json']),
            ),
          ),
          ['older', 'same', 'unnumbered', 'none', 'logged'],
        ),
      ),
    ];
  },
};
