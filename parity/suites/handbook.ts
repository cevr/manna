import { Array as Arr, Deferred, Effect, FileSystem, Path, Schema, Stream } from 'effect';
import * as ChildProcess from 'effect/process/ChildProcess';
import { ChildProcessSpawner } from 'effect/process/ChildProcessSpawner';

import { failing } from '../notes-shelf.ts';
import { notesWorld, recorded } from '../notes-world.ts';
import { jsonForms, refusedForms } from '../parser-forms.ts';
import { PROCESSES, strangers } from '../sabbath-school-replay.ts';
import {
  generator,
  step,
  type Environment,
  type Session,
  type Step,
  type Suite,
} from '../suite.ts';

const encodeJson = Schema.encodeSync(Schema.fromJsonString(Schema.Unknown));

const SECTIONS = {
  '01-well.md': [
    'Here is the section you asked for:',
    '',
    '## 1. The Well — A Sign',
    '',
    'Water “in the wilderness”.',
    '',
    '**Symbols defined here:**',
    '',
    '- **The well** — the word (John 4:14)',
    '  that is carried on',
    '- **an Ox** — strength.',
    '- plain words',
    '',
    '- after the break',
    '**Next:** more',
    '',
  ].join('\n'),
  '02-lamb.md':
    '##   The Lamb\r\n\r\nText\r\n\r\n**symbols DEFINED here:** x\r\n- **Élan** — é. \r\n- **elan** — e\r\n**End** - no\r\n- not this\r\n',
  '03-one-line.md': '## 12.  Alone  ',
  '04-lead.md': '\ufeff# Title\n\n### Third\n##\n##none\n## \u00a0Second # 3. x\n\n## 4. Later\n',
  '05-symbols.md':
    '## Symbols\n**Symbols defined here:**\nstray before\n- **The the** — t\n-not a bullet\n* star\n**bold** ends\n- out\n**Symbols defined here:**\n- out too\n',
  '06-empty.md': '',
  '07-no-heading.md': '# One\n### Three\n',
  '08-end.md':
    '## End\n\n**Symbols defined here:**\n\n- a.\n- **A b** x\n- \n- **Zeta** — z.  \n- **10** — ten\n- **9** — nine\n- **ab-c** — dash\n- **a  b** — two\n- **an  Apple** — a\n- **AN ant** — a',
};

/** Headings by what stands after "##": a number with no title, or one that is
 *  punctuation, a number itself or in digits of another script. */
const TITLES = [
  ...[' 2. ', ' 2.\t', ' 2. \u00a0\u2028', ' 2. \r', '\t2.   ', ' 2.', ' 2', ' .', ' . ', ' ...'],
  ...[' 2. ...', ' 2. —', ' 2. 2024', ' 2. 3. ', ' 2. 3. Four', ' 2. 3. 4. ', ' 2.1. Four'],
  ...[' 2.1 Four', ' 2.Four', ' 2) Four', ' 2 . Four', ' 007. ', ' \u0662. Four', ' \uff12. '],
  ...[' \u0968. ', ' -2. ', ' 2. #', ' 2. ##', '\u00a02. ', '\ufeff2. ', ' 99999999999999999999. '],
  ...[' 2.\u200b', ' 2. \u200b', ' 2.\u0085x', ' \u00b2. ', ' **2. **'],
] as const;

const titled = (title: string) => `##${title}\nText\n\n**Symbols defined here:**\n- **Sign** — s\n`;

const FULL = {
  title: 'The Well — A "Study"',
  topic: 'Wells: and more',
  createdAt: '2026-06-26T12:00:00Z',
  thesis: 'One\nline and $& another',
  method: 'Read.  ',
  outPath: 'out.md',
  sections: [
    { file: '01-well.md', part: 'I — The Method' },
    { file: '02-lamb.md', part: 'Part II — Signs' },
    { file: '03-one-line.md', part: 'I — The Method' },
    { file: '04-lead.md', part: '' },
    { file: '05-symbols.md', part: 'Partial' },
    { file: '08-end.md', part: 'Part II — Signs' },
    { file: './01-well.md', part: 'II' },
  ],
};
const { topic: _topic, createdAt: _createdAt, outPath: _outPath, ...PLAIN } = FULL;
const SHORT = { title: 'T', thesis: 'a', method: 'b' };
const one = (file: string) => ({
  ...SHORT,
  createdAt: 'c',
  sections: [{ file, part: 'I' }],
});

/** Manifests by file, as text: some are not the JSON that is asked for. */
const MANIFESTS: Environment = {
  'handbook.json': encodeJson(FULL),
  'plain.json': encodeJson({ ...PLAIN, createdAt: "it's" }),
  'now.json': encodeJson(PLAIN),
  'extra.json': encodeJson({ ...one('01-well.md'), more: [1], outPath: 'extra.md' }),
  'missing-section.json': encodeJson(one('nothing.md')),
  'no-heading.json': encodeJson(one('07-no-heading.md')),
  'empty-section.json': encodeJson(one('06-empty.md')),
  'folder-section.json': encodeJson(one('.')),
  'up.json': encodeJson(one('../loose.md')),
  'nowhere.json': encodeJson({ ...one('01-well.md'), outPath: 'no/such/folder.md' }),
  'bom.json': `\ufeff${encodeJson(one('01-well.md'))}`,
  'twice.json':
    '{"title":"A","title":"B","thesis":"","method":"","createdAt":"","sections":[{"part":"I","file":"03-one-line.md"}]}',
  'escaped.json':
    '{"title":"\\u00e9\\n\\ud83d\\ude4f","thesis":"\\/","method":"\\t","createdAt":"x","sections":[{"part":"\\u0049","file":"03-one-line.md"}]}\n',
};

/** Texts that are no manifest: what is said of each names its first fault. */
const FAULTY = [
  '',
  ' ',
  '{',
  'nope',
  '[]',
  'null',
  '1',
  '"text"',
  '{}',
  '{"title":1}',
  '{"title":null}',
  '{"title":"T"}',
  '{"title":"T","topic":null}',
  '{"title":"T","topic":2,"thesis":"a"}',
  '{"title":"T","createdAt":true,"thesis":"a","method":"b","sections":[]}',
  '{"title":"T","thesis":"a"}',
  '{"title":"T","thesis":"a","method":"b"}',
  '{"title":"T","thesis":"a","method":"b","outPath":[],"sections":[]}',
  '{"title":"T","thesis":"a","method":"b","sections":{}}',
  '{"title":"T","thesis":"a","method":"b","sections":null}',
  '{"title":"T","thesis":"a","method":"b","sections":[]}',
  '{"title":"T","thesis":"a","method":"b","sections":[1]}',
  '{"title":"T","thesis":"a","method":"b","sections":[{}]}',
  '{"title":"T","thesis":"a","method":"b","sections":[{"file":"01-well.md","part":"I"},{"file":"x"}]}',
  '{"title":"T","thesis":"a","method":"b","sections":[{"part":"I","file":5}]}',
  '{"title":"T","thesis":"a","method":"b","sections":[],}',
  "{'title':'T'}",
];

const LINES = [
  '',
  '',
  'Some words.',
  '# One',
  '## Two words',
  '## 3. Third',
  '## 3. ',
  '## 3. 4. ',
  '##  10.  Spaced ',
  '### Deep',
  '**Symbols defined here:**',
  'x **symbols defined here:** y',
  '**Other:** label',
  '- **The Rock** — Christ',
  '- **a rock.** — small.',
  '- **Ångström** — unit',
  '- bare bullet',
  '-  spaced  bullet . ',
  '  - inner',
  '  carried on',
  '- ** ** odd',
  '- **co-op** — c',
  '- **coop** — c',
  '- **Æon** — ae',
  '- **«quoted»** — q',
  '- an only',
  '\t',
  '\r',
] as const;

/** A handbook for each title, and one of them all. */
const titles: Environment = Object.fromEntries([
  ...TITLES.map((title, i) => [`${i}.md`, titled(title)] as const),
  ...TITLES.map((_, i) => [`${i}.json`, encodeJson(one(`${i}.md`))] as const),
  [
    'all.json',
    encodeJson({
      ...SHORT,
      createdAt: 'c',
      sections: TITLES.map((_, i) => ({ file: `${i}.md`, part: ['I', 'II'][i % 2] ?? '' })),
    }),
  ] as const,
]);

const DRAWN = 24;

/** A seed's handbooks, each a folder of its own. */
const drawn = (seed: number): Environment => {
  const g = generator(seed * 6007);
  const section = () =>
    Arr.makeBy(3 + (g.next() % 14), (i) => {
      if (i === 1) return g.pick('## Head', '## 1. Head', '## 1. ', '##\tTabbed', '## The — Head');
      return g.pick(...LINES);
    }).join(g.pick('\n', '\n', '\r\n'));
  return Object.fromEntries(
    Arr.makeBy(DRAWN, (i) => {
      const count = 1 + (g.next() % 5);
      const folder = drawnFolder(seed, i);
      const manifest = {
        title: g.pick('Title', "A 'quoted' title", 'Ünï — x'),
        ...g.pick({}, { topic: 'a: b' }),
        createdAt: '2026-01-02',
        thesis: g.pick('Thesis.', ''),
        method: 'Method.',
        sections: Arr.makeBy(count, (n) => ({
          file: `${n}.md`,
          part: g.pick('I', 'II — b', 'Part III', 'part iv'),
        })),
      };
      return [
        [`${folder}/handbook.json`, encodeJson(manifest)] as const,
        ...Arr.makeBy(count, (n) => [`${folder}/${n}.md`, section()] as const),
      ];
    }).flat(),
  );
};
const drawnFolder = (seed: number, i: number) => `drawn/${recorded(seed)}-${i}`;

const saved = (...args: ReadonlyArray<string>): Step => step('handbook', 'save', ...args);
const from = (manifest: string, ...more: ReadonlyArray<string>) =>
  saved('book', '--manifest', `book/${manifest}`, ...more);
const faulty = (i: number) => `faulty/${i}.json`;

const kept = { watch: [PROCESSES], trees: ['work'] };

/** The manifest that is a pipe: what reads it is alive while it is read. */
const PIPE = 'work/pipe.json';

const sessions = (seed: number): ReadonlyArray<Session> => [
  {
    name: 'group',
    steps: [
      step('handbook'),
      step('handbook', 'svae'),
      step('handbook', ''),
      ...jsonForms(['handbook'], []),
      ...refusedForms(['handbook'], []),
    ],
  },
  {
    name: 'flags',
    steps: [
      ...refusedForms(['handbook', 'save'], ['book', '--dry-run']),
      saved(),
      saved(''),
      saved('missing'),
      saved('loose.md'),
      saved('book', 'more', '--dry-run'),
      saved('--dry-run', 'book/'),
      saved('--dry-run', './book/../book'),
      saved('--dry-run', 'linked'),
      saved('book', '--dry-run', '--dry-run'),
      saved('book', '--no-dry-run', '--out', 'negated.md'),
      saved('book', '--dry-run=maybe'),
      saved('book', '--dry-run', 'yes'),
      saved('book', '--out', 'a.md', '-o', 'b.md'),
      saved('book', '--out'),
      saved('book', '--manifest'),
      saved('book', '--manifest', 'book/plain.json', '--manifest', 'x'),
      saved('--', 'book'),
    ],
    ...kept,
  },
  {
    name: 'save',
    steps: [
      saved('book'),
      saved('book'),
      saved('book', '--out', 'other.md'),
      saved('book', '-o=third.md'),
      from('plain.json', '--out', 'plain "x".md'),
      from('plain.json', '--out', 'plain.md', '--dry-run'),
      from('plain.json'),
      from('plain.json', '--dry-run'),
      from('extra.json'),
      from('up.json', '-o', 'up.md'),
      from('bom.json', '-o', 'bom.md'),
      from('twice.json', '-o', 'twice.md'),
      from('escaped.json', '-o', 'escaped.md'),
      saved('empty'),
      saved('book', '--manifest', 'nothing.json'),
      saved('book', '--manifest', ''),
      saved('.', '--manifest', 'book/handbook.json'),
      from('missing-section.json', '-o', 'x.md'),
      from('no-heading.json', '-o', 'x.md'),
      from('empty-section.json', '-o', 'x.md'),
      from('whole.json', '-o', 'whole.md'),
      /** Its document holds the time, so its file is left out of what is compared. */
      from('now.json', '-o', '../home/now.md'),
    ],
    ...kept,
  },
  {
    name: 'over a file',
    steps: [
      saved('book', '-o', 'long.md'),
      saved('book', '-o', 'link.md'),
      saved('book', '-o', '../home/link-to-new.md'),
      saved('book', '-o', 'program.md'),
      saved('book', '-o', 'private.md'),
      saved('book', '-o', 'read-only/there.md'),
      failing(saved('book', '-o', 'read-only/new.md')),
      failing(saved('book', '-o', 'locked.md')),
      failing(saved('book', '-o', 'book')),
      failing(saved('book', '-o', '')),
      failing(from('nowhere.json')),
      failing(from('folder-section.json', '-o', 'x.md')),
      failing(saved('book', '--manifest', 'book', '-o', 'x.md')),
      failing(saved('book', '--manifest', 'closed.json', '-o', 'x.md')),
    ],
    ...kept,
  },
  {
    name: 'titles',
    steps: [...TITLES.map((_, i) => `${i}`), 'all'].map((name) =>
      saved('titles', '--manifest', `titles/${name}.json`, '-o', `titled-${name}.md`),
    ),
    ...kept,
  },
  { name: 'faulty', steps: FAULTY.map((_, i) => saved('book', '--manifest', faulty(i))), ...kept },
  { name: 'process', steps: [saved('book', '--manifest', 'pipe.json', '-o', 'piped.md')], ...kept },
  {
    name: 'drawn',
    steps: Arr.makeBy(DRAWN, (i) =>
      step('handbook', 'save', drawnFolder(seed, i), '-o', `${drawnFolder(seed, i)}.md`),
    ),
    ...kept,
  },
];

/** Answers whoever opens the pipe with a manifest, once it has written down the
 *  Bun and Node processes of that moment. */
const answerPipe = Effect.fn('answerPipe')(function* (dir: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner;
  const pipe = path.join(dir, PIPE);
  yield* spawner.exitCode(ChildProcess.make('mkfifo', [pipe], { forceKillAfter: '5 seconds' }));
  const looked = yield* Deferred.make<Uint8Array>();
  const writer = yield* spawner.spawn(
    ChildProcess.make('/bin/sh', ['-c', 'exec 3>"$1"; echo open; cat >&3', 'sh', pipe], {
      stdin: Stream.fromEffect(Deferred.await(looked)),
      forceKillAfter: '1 second',
    }),
  );
  const look = Effect.gen(function* () {
    const opened = yield* Stream.runCollect(Stream.take(writer.stdout, 1));
    if (opened.length === 0) return;
    const names = yield* strangers();
    yield* fs.writeFileString(
      path.join(dir, PROCESSES),
      `read\n${names.map((name) => `${name}\n`).join('')}`,
    );
    yield* Deferred.succeed(looked, new TextEncoder().encode(encodeJson(FULL)));
  });
  yield* Effect.forkScoped(Effect.ignore(look));
});

const files = (folder: string, texts: Environment): Environment =>
  Object.fromEntries(
    Object.entries(texts).map(([name, text]) => [`work/${folder}${name}`, text] as const),
  );

const long = 'An old document that is longer than any new one.\n'.repeat(200);

const world = (dir: string) =>
  notesWorld({
    texts: {
      ...files('book/', SECTIONS),
      ...files('book/', MANIFESTS),
      ...files('titles/', titles),
      ...files('faulty/', Object.fromEntries(FAULTY.map((text, i) => [`${i}.json`, text]))),
      ...files('', drawn(7)),
      ...files('', drawn(42)),
      'work/book/whole.json': encodeJson(one(`${dir}/work/loose.md`)),
      'work/empty/.keep': '',
      'work/loose.md': '## Loose\n',
      'work/long.md': long,
      'work/linked-to.md': long,
      'work/program.md': long,
      'work/private.md': 'short\n',
      'work/locked.md': 'locked\n',
      'work/closed.json': '{}',
      'work/read-only/there.md': long,
    },
    links: {
      'work/linked': 'book',
      'work/link.md': 'linked-to.md',
      'home/link-to-new.md': '../work/made-through-a-link.md',
    },
    modes: {
      'work/program.md': 0o755,
      'work/private.md': 0o600,
      'work/locked.md': 0o444,
      'work/closed.json': 0,
      'work/read-only': 0o555,
    },
  });

export const suite: Suite = {
  stores: {},
  setup: (given, session) =>
    Effect.tap(world(given.dir)(given, session), () => answerPipe(given.dir)),
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  sessions,
};
