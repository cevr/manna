import { Effect } from 'effect';

import { writeDrawn } from '../check-quotes.ts';
import { ODD_WRITINGS } from '../egw-read-store.ts';
import { STARTED, watchPrograms } from '../find-world.ts';
import { makeStore } from '../fixtures.ts';
import { failing } from '../notes-shelf.ts';
import { jsonForms, refusedForms } from '../parser-forms.ts';
import { step, type Session, type Step, type Suite } from '../suite.ts';

const both = (...files: ReadonlyArray<string>): ReadonlyArray<Step> => [
  step('check', ...files),
  step('check', ...files, '--json'),
];
const on = (env: Step['env'], steps: ReadonlyArray<Step>): ReadonlyArray<Step> =>
  steps.map((each) => ({ ...each, ...(env && { env }) }));

const GOD_SO_LOVED = 'For God so loved the world, that he gave his only begotten Son';
const TREATED = 'Christ was treated as we deserve, that we might be treated as He deserves';
const LONG =
  'Christ was treated as we deserve, that we might be treated as He deserves. He was condemned for our sins, in which He had no share, that we might be justified by His righteousness, in which we had no share.';

/** One document for each kind of quotation, each line of it named by its gloss. */
const DOCUMENTS = {
  'exact.md': `# Exact
- _John 3:16._ "${GOD_SO_LOVED}" — a part
- _Gen 1:1, 2._ "the earth. And the earth was without form, and void" — over two verses
- _Gen 1:1-2._ "And the earth was without form"
- _Jude 3._ "earnestly contend for the faith" — a book of one chapter
- _Jude 3-4._ "earnestly contend for the faith"
- _III John 1._ "The elder unto the wellbeloved Gaius"
- _Ps 23._ "Surely goodness and mercy shall follow me" — a whole chapter
- _Jonah 1-2._ "vomited out Jonah" — two chapters
- _Obadiah._ "The vision of Obadiah" — a whole book
[SOP DA 25.2] "${TREATED}" — a part
[SOP da  25.2] "${TREATED}" — another spelling
[SOP DA 25] "${TREATED}" — a page
[PIONEER Waggoner, GCDB March 11, 1891, page 75.13] "zzqx"
[PIONEER White, DA 25.2] "${TREATED}"
[PIONEER White, Smith, Bates, DA 25.2] "${TREATED}"
`,
  'near.md': `# Near
- _John 3:16._ "FOR GOD SO LOVED THE WORLD THAT HE GAVE" — case and commas
- _John 3:16._ "For God so loved the world — that he gave" — a dash
- _John 3:16._ "For Gód so loved the world" — an accent
- _John 3:16._ "For God so loved ... his only begotten Son" — dots
- _John 3:16._ "For God so loved … his only begotten Son" — an ellipsis
- _John 3:16._ "For God so loved the world…" — an ellipsis at the end
- _John 3:16._ "For God so liked the world" — a changed word
- _John 3:16._ "For God so the world loved" — another order
- _John 3:16._ "For God loved the world" — a word less
- _John 3:16._ "For God so very loved the world" — a word more
- _John 3:16._ "For God so loved the worl" — a letter less
- _John 3:16._ "or God so loved the world" — from within a word
- _John 3:16._ "For God [the Father] so loved [all] the world" — the quoter's own
- _John 3:16._ "so loved the world [and] For God" — pieces in another order
- _John 3:16._ "[For God so loved]" — nothing but the quoter's own
- _John 3:16._ "—" — no words
- _Song 1:1._ "The song of songs, which is Solomon’s." — another apostrophe
- _Song 1:1._ "The song of songs, which is Solomons" — no apostrophe
- _Dan 8:13._ "How long shall be the vision concerning the daily" — words the KJV supplies
- _Dan 8:13._ "How long the vision the daily" — without them
- _Dan 8:13._ "How long [shall be] the vision" — in their brackets
[SOP DA 25.2] "christ was treated as we deserve that we might" — case and commas
[SOP DA 25.2] "Christ was treated ... as He deserves" — dots
[SOP DA 25.2] "Christ was treated … as He deserves" — an ellipsis
[SOP DA 25.2] "Christ was treated as He deserves" — words left out
[SOP DA 25.2] "Christ was used as we deserve" — a changed word
[SOP DA 25.2] "${LONG}" — more than thirty words
[SOP DA 25.2] "${LONG.replace('condemned', 'blamed … ')}" — all that a witness may not be
`,
  'misattributed.md': `# From elsewhere
- _John 3:17._ "${GOD_SO_LOVED}" — the verse after
- _Rom 3:16._ "${GOD_SO_LOVED}" — another book
[SOP DA 25.1] "${TREATED}" — the paragraph before
[SOP GC 25.2] "${TREATED}" — another book
[PIONEER Smith, DAR 25.2] "${TREATED}" — another author
`,
  'absent.md': `# Nowhere
- _John 3:99._ "${GOD_SO_LOVED}" — no such verse
- _John 99:1._ "${GOD_SO_LOVED}" — no such chapter
- _Jude 99._ "${GOD_SO_LOVED}"
- _Hezekiah 3:16._ "${GOD_SO_LOVED}" — no such book
- _Faith._ "${GOD_SO_LOVED}" — no reference
- _John 3:16._ "${'zzqx word '.repeat(9).trim()}" — a long one, cut in the report
- _John 3:16._ "${'x'.repeat(68)}😀yz" — cut within a character
[SOP XX 1.1] "${TREATED}" — no such code
[SOP DA 99999.1] "${TREATED}" — no such page
[SOP DA] "${TREATED}" — no page
[SOP  ] "${TREATED}"
[PIONEER Nobody] "${TREATED}" — no code
[PIONEER Nobody, ] "${TREATED}" — an empty one
`,
  'shapes.md': `# No quotations
_John 3:16._ "For God so liked" — no dash
- John 3:16. "For God so liked"
- _John 3:16_ "For God so liked"
- _John 3:16._ “For God so liked”
- _John 3:16._ "For God so liked" and more
- _John 3:16._ ""
[SOP DA 25.2 "Christ was used"
[EGW DA 25.2] "Christ was used"
SOP DA 25.2 "Christ was used"
  - _John 3:16._ "For God so liked" — with space before
\t[SOP DA 25.2]"Christ was used"— with none
- _John 3:16._ "For "God" so liked" — marks within
`,
  'windows.md': `# Lines\r\n- _John 3:16._ "For God so liked" — gloss\r\n- _John 3:16._ "For God so liked"\r\n`,
  'marked.md': `\ufeff- _John 3:16._ "For God so liked" — gloss\n`,
  'plain.md': '# Plain\n\nNothing is quoted.\n',
  'empty.md': '',
  '-dash.md': `- _John 3:16._ "For God so liked" — gloss\n`,
  'a "b" é.md': `- _John 3:16._ "For God so liked" — gloss\n`,
  'scripture.md': `- _John 3:16._ "${GOD_SO_LOVED}" — gloss\n`,
  'odd.md': `[SOP ODD 1.1] "a b em in comment verse book" — gloss
[SOP Odd Rows 1.2] "long"
[SOP ODD] "One"
[SOP TWO 1.1] "first second" — two books of one code
`,
  'odd-fine.md':
    '[SOP ODD 1.1] "comment verse"\n[SOP TWO 1.1] "first second" — two books of one code\n',
};
const DRAWN = 16;
const SEEDS = [42, 7];

const FIXED: ReadonlyArray<Omit<Session, 'watch'>> = [
  {
    name: 'documents',
    steps: Object.keys(DOCUMENTS)
      .filter((name) => name !== '-dash.md')
      .flatMap((name) => both(name)),
  },
  {
    name: 'files',
    steps: [
      ...both('plain.md', 'exact.md', 'near.md'),
      ...both('plain.md', 'plain.md', './plain.md', '../work/empty.md'),
      ...both('scripture.md', 'exact.md'),
      ...both('missing.md'),
      ...both('near.md', 'missing.md'),
      ...both('missing.md', 'near.md'),
      ...both('.'),
      ...both(''),
      step('check', '--', '-dash.md'),
      step('check', '--json', '--', '-dash.md', 'plain.md'),
      step('check', '-dash.md'),
      step('check'),
      step('check', '--json'),
    ],
  },
  {
    name: 'flags',
    steps: [
      ...jsonForms(['check'], ['near.md']),
      ...jsonForms(['check'], ['scripture.md']),
      ...refusedForms(['check'], ['near.md']),
      step('check', 'help'),
    ],
  },
  {
    name: 'stores',
    steps: [
      ...on({ BIBLE_DB_PATH: '../nothing-here.db' }, [
        ...both('plain.md'),
        ...both('scripture.md'),
        ...both('odd.md'),
      ]),
      ...on({ BIBLE_DB_PATH: '../bin/say' }, both('plain.md')),
      ...on({ EGW_PARAGRAPH_DB: '../made.db' }, [...both('plain.md'), ...both('scripture.md')]),
      ...on({ EGW_PARAGRAPH_DB: '../made.db' }, both('exact.md')),
      ...on({ EGW_PARAGRAPH_DB: '../bin/say' }, [...both('plain.md'), ...both('scripture.md')]),
      ...on({ EGW_PARAGRAPH_DB: '../home/.bible/odd.db' }, [
        ...both('odd.md'),
        ...both('odd-fine.md'),
      ]),
    ],
  },
];

/** `manna check`: every kind of quotation a document makes, and documents that
 *  quote what the seed draws from the stores. */
export const suite: Suite = {
  stores: {},
  home: ['bible.db', 'egw-paragraphs.db'],
  files: DOCUMENTS,
  setup: (world) =>
    Effect.gen(function* () {
      yield* makeStore(world, { file: 'home/.bible/odd.db', sql: ODD_WRITINGS });
      yield* writeDrawn(world, SEEDS, DRAWN);
      yield* watchPrograms(world);
      return {};
    }),
  mutants: [
    'drop-newline',
    'swap-status',
    'reorder-keys',
    'drop-stderr',
    'empty',
    'reorder-arguments',
  ],
  sessions: (seed) => {
    const names = Array.from({ length: DRAWN }, (_, i) => `drawn-${seed}-${i + 1}.md`);
    const sessions: ReadonlyArray<Omit<Session, 'watch'>> = [
      ...FIXED,
      { name: 'drawn', steps: names.flatMap((name) => both(name)) },
      { name: 'drawn together', steps: both(...names) },
    ];
    return sessions.map((session) => ({
      ...session,
      steps: session.steps.map(failing),
      watch: [STARTED],
    }));
  },
};
