import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { extract, isTeaching, logicalLines, type TeachingFile } from './extract.ts';
import { garble } from './garble.ts';
import { hopsIn, spanLabel } from './refs.ts';

const VERSES = new Map<string, string>([
  [
    '26:28:14',
    'Thou art the anointed cherub that covereth; and I have set thee so: thou wast upon the holy mountain of God.',
  ],
  [
    '26:28:15',
    'Thou wast perfect in thy ways from the day that thou wast created, till iniquity was found in thee.',
  ],
  [
    '58:8:5',
    'Who serve unto the example and shadow of heavenly things, as Moses was admonished of God when he was about to make the tabernacle.',
  ],
  [
    '19:99:1',
    'The LORD reigneth; let the people tremble: he sitteth between the cherubims; let the earth be moved.',
  ],
  [
    '2:25:20',
    'And the cherubims shall stretch forth their wings on high, covering the mercy seat with their wings.',
  ],
]);

const verseText = (book: number, chapter: number, verse: number) =>
  VERSES.get(`${book}:${chapter}:${verse}`) ?? '';

const TEACHING = [
  '# The covering cherub',
  '',
  '## MAP',
  '',
  '1. The covering cherub — Eze 28:14',
  '2. A station, not a crown — CL 9.5',
  '3. Thou wast perfect — Eze 28:15',
  '',
  '---',
  '',
  '## 1. The covering cherub — Eze 28:14',
  '',
  '- _Eze 28:14._ "Thou art the anointed cherub that covereth" — the title is a station,',
  '  not a compliment',
  '- _Eze 28:15._ "perfect in thy ways" — perfect in thy ways till iniquity',
  '- _Heb 8:5._ "example and shadow" — compare Ps 99:1 here',
  '- chain: Ex 25:20 (wings cover mercy seat) → Heb 8:5 (copy of heavenly) →',
  '  Ps 99:1 (He sits between) → Rev 11 (ark still there)',
  '',
  '[TANGENT] wings: Ex 25:20 (cover) → Eze 28:14 (covereth)',
  '',
  '[⟲] the same throne in Ps 99:1 and Heb 8:5',
  '',
  '```',
  '- chain: Gen 1:1 (inside a fence) → John 1:1 (never read)',
  '```',
  '',
  'A `[⟲]` marker in backticks is about the format, Gen 1:1 and John 1:1.',
].join('\n');

const FILES: readonly TeachingFile[] = [
  { path: 'packages/cli/outputs/teachings/cherub.md', text: TEACHING },
  { path: 'packages/cli/outputs/teachings/DECISIONS.md', text: TEACHING },
  { path: 'packages/cli/outputs/teachings/gather/notes.md', text: TEACHING },
];

describe('the frozen test drawn from the teaching files', () => {
  it.effect('is the same, byte for byte, each time it is drawn from the same files', () =>
    Effect.sync(() => {
      const first = extract(FILES, verseText, 1);
      const second = extract([...FILES].reverse(), verseText, 1);
      expect(second).toStrictEqual(first);
    }),
  );

  it.effect(
    'takes a gloss to its verse, and leaves out one that names a reference or quotes its verse',
    () =>
      Effect.sync(() => {
        const glosses = extract(FILES, verseText, 1).find.filter((item) => item.group === 'gloss');
        expect(glosses.map((item) => [item.query, item.verse, item.line])).toEqual([
          ['the title is a station, not a compliment', 'Ezekiel 28:14', 13],
        ]);
      }),
  );

  it.effect(
    'takes a MAP phrase to its anchor verse, and leaves out one anchored on a refcode',
    () =>
      Effect.sync(() => {
        const maps = extract(FILES, verseText, 1).find.filter((item) => item.group === 'map');
        expect(maps.map((item) => [item.query, item.verse])).toEqual([
          ['The covering cherub', 'Ezekiel 28:14'],
        ]);
      }),
  );

  it.effect('garbles a bullet verse into a query that names no reference', () =>
    Effect.sync(() => {
      const garbled = extract(FILES, verseText, 1).find.filter((item) => item.group === 'garbled');
      expect(garbled.map((item) => item.verse)).toEqual([
        'Ezekiel 28:14',
        'Ezekiel 28:15',
        'Hebrews 8:5',
      ]);
      expect(garbled.every((item) => item.ops.length > 0 && hopsIn(item.query).length === 0)).toBe(
        true,
      );
    }),
  );

  it.effect(
    'pairs each neighbouring hop of his chain, tangent and thread lines, by file and line, outside code and backticks',
    () =>
      Effect.sync(() => {
        const ties = extract(FILES, verseText, 1).ties;
        expect(ties.map((tie) => `${tie.kind} ${tie.from} > ${tie.to} :${tie.line}`)).toEqual([
          'chain Exodus 25:20 > Hebrews 8:5 :17',
          'chain Hebrews 8:5 > Psalms 99:1 :17',
          'tangent Exodus 25:20 > Ezekiel 28:14 :20',
          'thread Psalms 99:1 > Hebrews 8:5 :22',
        ]);
      }),
  );

  it.effect('reads only his teaching documents, not memos or gathered material', () =>
    Effect.sync(() => {
      expect(isTeaching('packages/cli/outputs/teachings/cherub.md')).toBe(true);
      expect(isTeaching('packages/cli/outputs/studies/x/SERIES-OUTLINE-v2.md')).toBe(false);
      expect(isTeaching('packages/cli/outputs/studies/x/reference/egw/a.md')).toBe(false);
      expect(isTeaching('packages/cli/outputs/studies/_BLUEPRINT.md')).toBe(false);
      expect(isTeaching('packages/cli/outputs/decks/a.json')).toBe(false);
    }),
  );

  it.effect('joins a wrapped line to the line it continues', () =>
    Effect.sync(() => {
      expect(logicalLines('- chain: A →\n  B\n- next\n\nplain\ncontinued')).toEqual([
        { line: 1, text: '- chain: A → B' },
        { line: 3, text: '- next' },
        { line: 5, text: 'plain continued' },
      ]);
    }),
  );
});

describe('a citation in prose', () => {
  it.effect('is each book-led reference in order, with the verses listed after it', () =>
    Effect.sync(() => {
      const labels = (text: string) =>
        hopsIn(text).map((hop) => hop.spans.map(spanLabel).join(' + ') || `chapter of ${hop.book}`);
      expect(labels('Jude 9 (Michael) → 1 Thess 4:16 → John 5:28-29, per DAR 513.2')).toEqual([
        'Jude 1:9',
        '1 Thessalonians 4:16',
        'John 5:28-29',
      ]);
      expect(
        labels('2 Cor 2:3, 4; 7:8 and Song of Solomon 2:1, 1 Ki 19:8 (Gen 3) Study 5'),
      ).toEqual([
        '2 Corinthians 2:3 + 2 Corinthians 2:4 + 2 Corinthians 7:8',
        'Song of Solomon 2:1',
        '1 Kings 19:8',
        'chapter of 1',
      ]);
    }),
  );
});

describe('the garbling script', () => {
  it.effect('gives the same query for the same seed, and a different one from the verse', () =>
    Effect.sync(() => {
      const text = VERSES.get('26:28:14') ?? '';
      expect(garble(text, 7)).toEqual(garble(text, 7));
      expect(garble(text, 7).query).not.toBe(text.toLowerCase());
      expect(garble(text, 7).query.split(' ').length).toBeLessThanOrEqual(12);
    }),
  );
});
