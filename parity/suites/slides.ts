import texts from '../slides-texts.json' with { type: 'json' };
import { notesWorld, saying } from '../notes-world.ts';
import { generator, step, type Step, type Suite } from '../suite.ts';

/** Answers of Keynote's list script, and texts that are none of it; the first has
 *  a slide of each kind. */
const ANSWERS = [texts.answers[0] ?? '', ...texts.answers.slice(1)] as const;
const LISTED = ANSWERS[0];

/** Beat sheets and lists of verses, whole and with one fault each. */
const SHEETS = Object.keys(texts.sheets).filter((name) => name.includes('wrong'));
const VERSES = Object.keys(texts.verses);

/** One of these for each way a deck is named. */
const DECKS = ['talk', 'talk.key', './a/../b/talk', '~/talk', '/x//y/The "w".key', 'dir/'] as const;

const SAYS = [
  'DONE 1',
  '  spaced \u00a0',
  '',
  'ERROR: no',
  'ERRORS',
  ' ERROR: late',
  'two\nlines',
] as const;

const WORDS = [
  'Grace',
  'say "so"',
  'back\\',
  'two\nlines',
  'cr\r\nlf',
  '«deck»',
  '$HOME',
  'é🙂',
  "it's",
  '',
] as const;

const slides = (says: string, ...args: ReadonlyArray<string>): Step => ({
  ...step('slides', ...args),
  env: { ...saying(says), NOTES_HURRIED: '1' },
});

const drawn = (seed: number): ReadonlyArray<Step> => {
  const g = generator(seed);
  const word = () => g.pick(...WORDS);
  const deck = () => g.pick(...DECKS);
  const image = () => g.pick('one.png', '/x/./one.png', '../«name».png', 'a "b"/c.png', 'dir/');
  const flag = (name: string, value: () => string) => g.pick([], [`--${name}=${value()}`]);
  const says = () => g.pick(...SAYS);
  return Array.from({ length: 60 }, () =>
    g.pick(
      () =>
        slides(
          says(),
          'build',
          g.pick('sheets/whole.json', 'sheets/clean.json'),
          `--out=${g.pick('deck', 'a/b.key', '/nowhere/deck.key', 'new/"d"')}`,
          ...flag('theme', word),
          ...flag('master', word),
          ...g.pick([], ['--open']),
        ),
      () =>
        slides(
          says(),
          'swap',
          deck(),
          word(),
          image(),
          ...flag('image-dir', () => g.pick('pictures', '/x', '..')),
        ),
      () => slides(says(), 'interleave', deck(), 'verses/some.json', ...flag('master', word)),
      () =>
        slides(
          says(),
          'insert',
          deck(),
          word(),
          image(),
          ...flag('caption', word),
          ...flag('note', word),
          ...flag('master', word),
          ...flag('image-dir', () => g.pick('pictures', '/x', '..')),
        ),
      () => slides(says(), 'move', deck(), word(), word(), ...g.pick([], ['--before'])),
      () => slides(g.pick(...ANSWERS), 'list', deck(), ...g.pick([], ['--json'])),
    )(),
  );
};

/** `manna slides`: each script that Keynote is given, and what is said of each
 *  answer. Keynote is never asked: `osascript` is the one of `notes-world.ts`. */
export const suite: Suite = {
  stores: {},
  files: { ...texts.sheets, ...texts.verses },
  setup: notesWorld({
    bytes: {
      'work/sheets/latin.json': new Uint8Array(
        Buffer.from('{"beats":[{"line":"caf\xe9"}]}', 'latin1'),
      ),
    },
  }),
  mutants: ['drop-newline', 'swap-status', 'drop-stderr', 'empty', 'reorder-arguments'],
  sessions: (seed) => [
    {
      name: 'slides',
      steps: [
        slides(''),
        ...ANSWERS.flatMap((text) => [
          slides(text, 'list', 'talk'),
          slides(text, 'list', 'talk', '--json'),
        ]),
        ...[...DECKS, ''].flatMap((deck) => [
          slides(LISTED, 'list', deck),
          slides('DONE', 'move', deck, 'a', 'b'),
          slides('DONE', 'swap', deck, 'a', 'b.png'),
          slides('DONE', 'insert', deck, 'a', 'b.png'),
          slides('DONE', 'interleave', deck, 'verses/some.json'),
        ]),
        ...SAYS.flatMap((says) => [
          slides(says, 'move', 'talk', 'a', 'b', '--before'),
          slides(says, 'build', 'sheets/whole.json', '--out', 'made/deck'),
        ]),
        ...SHEETS.map((name) => ({
          ...slides('DONE', 'build', name, '--out=x.key'),
          fails: name.includes('-14.'),
        })),
        ...VERSES.map((name) => slides('DONE', 'interleave', 'talk', name)),
        slides('DONE', 'build', 'sheets/clean.json', '--out=.key', '--open'),
        slides('DONE', 'build', 'sheets/none.json', '--out=x'),
        slides('DONE', 'build', 'sheets/clean.json'),
        slides('DONE', 'build', 'sheets/latin.json', '--out=x'),
        { ...slides('DONE', 'build', 'sheets', '--out=x'), fails: true },
        ...drawn(seed),
      ],
      watch: ['home/host-calls.log'],
    },
  ],
};
