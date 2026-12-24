import { failing, failingOn } from '../notes-shelf.ts';
import { ASKED, generated, generatedNames, notesWorld, recorded, saying } from '../notes-world.ts';
import { brokenStore, refusedForms } from '../parser-forms.ts';
import { generator, step, type Session, type Suite } from '../suite.ts';

const ID = 'x-coredata://6A3F0000/ICNote/p12';
const DRAWN = 16;

const SECTIONS = `---
topic: Faith
---

# Faith that *works*

An opening before any section.

## 1. The word

- _Heb 11:1._ "Now faith is the substance of things hoped for" — gloss
? Ask one
Ask: what is hoped for?

### Within

↗ up

## Part II — The work

[SOP DA 25.2] "Christ was treated as we deserve" — the exchange
▸ builds on: 1

## The work

⇄ Rom 4:3

## ***

## Ünïcode — “two” 🙏
`;

const FILES = {
  'sections.md': SECTIONS,
  'split-already.md': `---\ntopic: Faith\napple_note_split:\n  the-word: ${ID}\n  gone: x\n  empty: ""\n---\n# Faith\n\n## The word\n\nText\n\n## Empty\n\nText\n\n## New\n\nText\n`,
  'split-odd.md': '---\napple_note_split:\n  the-word: 12\n---\n# Faith\n\n## The word\n\nText\n',
  'plain.md': '# Plain\n\nNothing is quoted.\n',
  'noted.md': `---\napple_note_id: ${ID}\ntopic: Noted\n---\n# Heading\n\nText\n`,
  'topical.md': '---\ntopic: 12\n---\nText with no heading\n',
  'number.md': '---\napple_note_id: 12\n---\n# Number\n',
  'empty.md': '',
  'windows.md': '# Win\r\n\r\n## One\r\nText\r\n## Two\r\nText\r\n',
  'broken.md': '---\na: [1\n---\n# Broken\n',
  '-dash.md': '# --dash / slash\n',
  'locked.md': '# Locked\n',
  'right.md': [
    '# Right',
    '- _John 3:16._ "For God so loved the world, that he gave his only begotten Son" — gloss',
    '- _Gen 1:1, 2._ "And the earth was without form, and void" — gloss',
    '- _1 John 4:8._ "GOD is love"',
    '- _Rom 4:3._ "Abraham believed God, and it was counted unto him" — gloss',
    '[SOP DA 25.2] "Christ was treated as we deserve, that we might be treated as He deserves" — gloss',
  ].join('\n'),
  'wrong.md': [
    '---\ntopic: Wrong\n---\n',
    '- _John 3:16._ "For God so liked the world" — gloss',
    '- _Hezekiah 3:16._ "No such book" — gloss',
    '- _John 99:1._ "No such chapter" — gloss',
    '- _John 3._ "A whole chapter" — gloss',
    '[SOP DA 25.2] "Christ was treated as He deserves" — gloss',
    '[SOP XX 1.1] "No such writing" — gloss',
    '[SOP DA 99999.1] "No such page" — gloss',
    `[SOP DA 25.2] "${'Christ was treated as we deserve '.repeat(6)}" — too long`,
    '[SOP DA 25.2] "Christ was treated … as He deserves" — spliced',
    '[PIONEER Nobody] "No refcode" — gloss',
    '[PIONEER Waggoner, GCDB March 11, 1891, page 75.13] "Not what he said" — gloss',
  ].join('\n'),
  ...generated('export', DRAWN),
};

const VERSES = [
  '_John 1:1._ "In the beginning was the Word"',
  '_John 1:1._ "In the beginning was a Word"',
  '_Ps 23:1._ "The LORD is my shepherd; I shall not want."',
  '_Ps 23:1, 2._ "I shall not want. He maketh me to lie down"',
  '_Ps 23:1-3._ "He restoreth my soul"',
  '_Isa 53:5._ "with his stripes we are healed"',
  '_Isa 53:5._ "with his stripes … healed"',
  '_Song 1:1._ "The song of songs, which is Solomon’s."',
  '_III John 1._ "The elder unto the wellbeloved Gaius"',
  '_Jude 3._ "earnestly contend for the faith"',
  '_John 1:99._ "nothing"',
  '_the word._ "word"',
] as const;
const [verse, ...verses] = VERSES;

/** Documents that quote, given on the command line's one path that is no fixed
 *  file: each step writes none, so they are files of the world. */
const quoting = (seed: number) => {
  const g = generator(seed * 104729);
  return Array.from({ length: 12 }, (_, i) => {
    const lines = Array.from(
      { length: 1 + (g.next() % 5) },
      () => `- ${g.pick(verse, ...verses)} — gloss`,
    );
    return [`quoting-${seed}-${i}.md`, `# Quoting ${i}\n\n${lines.join('\n')}\n`] as const;
  });
};
const quotingNames = (seed: number) => quoting(recorded(seed)).map(([name]) => name);

const run = (files: ReadonlyArray<string>, ...more: ReadonlyArray<string>) =>
  step('export', ...files.flatMap((file) => ['-f', file]), ...more);
const PASSING = [
  'sections.md',
  'split-already.md',
  'split-odd.md',
  'plain.md',
  'noted.md',
  'topical.md',
  'empty.md',
  'windows.md',
  'right.md',
];

/** A document that quotes nothing opens no store, so a broken one is not seen. */
const unopened = brokenStore('EGW_PARAGRAPH_DB', 'export', '-f', 'plain.md').map((each) => ({
  ...each,
  usage: false,
}));

const asked = { watch: [ASKED], trees: ['work'] };

const fixed: ReadonlyArray<Session> = [
  {
    name: 'dry',
    steps: [
      ...PASSING.flatMap((name) => [run([name], '--dry-run'), run([name], '--dry-run', '--split')]),
      run(PASSING, '--dry-run', '--folder', 'F'),
      run(PASSING, '--dry-run', '--force-create', '--split', '--folder', 'a "b"'),
      run(['number.md'], '--dry-run'),
    ],
    ...asked,
  },
  {
    name: 'whole',
    steps: [
      run(PASSING),
      run(PASSING),
      run(['noted.md'], '--force-create'),
      run(['plain.md'], '--force-create', '--folder', ''),
      step('export', '--files=-dash.md', '--folder', 'a "b" \\ c/d 🙏'),
      { ...run(['read-only/one.md']), env: saying('  spaced id: "x"  ') },
    ],
    ...asked,
  },
  {
    name: 'split',
    steps: [
      run(PASSING, '--split'),
      run(PASSING, '--split'),
      run(['split-already.md'], '--split', '--force-create'),
      run(['-dash.md'.replace('-', './-')], '--split', '--folder', 'One "folder"'),
      { ...run(['read-only/one.md'], '--split'), env: saying('id') },
    ],
    ...asked,
  },
  {
    name: 'refused',
    steps: [
      step('export'),
      step('export', '--dry-run', '--split'),
      failing(run(['plain.md', 'missing.md'])),
      run(['sub']),
      failing(run(['broken.md', 'plain.md'])),
      failing(run(['plain.md', 'locked.md', 'windows.md'])),
      failingOn(run(['noted.md'], '--split'), 'Error: gone'),
      failingOn(run(['noted.md']), 'Error: gone'),
      step('export', 'plain.md'),
      step('export', '--folder', 'a', '--folder', 'b'),
      step('export', '--dry'),
      step('export', '--no-dry-run', '--no-split', '--split'),
      run(['plain.md'], '--no-dry-run', '--split=false', '--force-create=no'),
      ...refusedForms(['export'], ['--files', 'plain.md', '--dry-run']),
    ],
    ...asked,
  },
  {
    name: 'misquoted',
    steps: [
      failing(run(['wrong.md'])),
      failing(run(['plain.md', 'wrong.md', 'right.md'], '--dry-run')),
      ...brokenStore('BIBLE_DB_PATH', 'export', '-f', 'right.md'),
      ...brokenStore('EGW_PARAGRAPH_DB', 'export', '-f', 'right.md'),
      ...unopened,
    ],
    ...asked,
  },
];

export const suite: Suite = {
  stores: {},
  home: ['bible.db', 'egw-paragraphs.db'],
  files: {
    ...FILES,
    ...Object.fromEntries([...quoting(42), ...quoting(7)]),
  },
  setup: notesWorld({
    texts: { 'work/read-only/one.md': '# One\n\n## A\n\nb\n', 'work/sub/x.md': '' },
    modes: { 'work/locked.md': 0o444, 'work/read-only': 0o555 },
  }),
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  sessions: (seed) => [
    ...fixed,
    {
      name: 'drawn',
      steps: generatedNames('export', seed, DRAWN).flatMap((name) => [
        failing(run([name], '--split', '--dry-run')),
        failing(run([name])),
        failing(run([name], '--split')),
      ]),
      ...asked,
    },
    { name: 'quoting', steps: quotingNames(seed).map((name) => failing(run([name]))), ...asked },
  ],
};
