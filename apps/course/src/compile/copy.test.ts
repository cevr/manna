import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';

import { isRead, pagesRead, plainCopy, plainSite, REACH, siteRead, tellsIn } from './copy.ts';
import { readContent, readPages } from './read-content.ts';
import { linesOf } from './source.ts';

const content = readContent(isRead);
const pages = pagesRead(content);

const site = readPages(REACH.site);
const shown = siteRead(site);

const found = (text: string) => tellsIn(linesOf('a.md', text)).map(({ name }) => name);

const WORD = 'a stock word';
const SIGN = 'a signpost';
const LABEL = 'a label that announces';
const THING = 'a thing that does what a person does';
const ONLY = '"not only X, but Y"';
const DASH = 'a dash in the middle of a sentence';
const TURNS = 'a third paragraph running that opens with So, Yet or But';

const saidOf = (law: ReturnType<typeof plainCopy>) =>
  Effect.runSync(
    law.pipe(Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' })),
  );

describe('the copy', () => {
  test('is read in the lessons, the garden, the plan, the questions and the site, and nowhere else', () => {
    const places = [...content.keys()]
      .filter(isRead)
      .map((file) => file.replace(/^(garden|lessons)\/[^/]+\.md$/, '$1/*.md'))
      .map((file) => file.replace(/^((?:garden|lessons)\/[^/]+)\/.+$/, '$1/'))
      .map((file) => file.replace(/^lessons\/\d+\/$/, 'lessons/<number>/'))
      .map((file) => file.replace(/^\w+(-questions\/)\d+/, '<book>$1<chapter>'));
    expect([...new Set(places)].toSorted()).toEqual([
      '<book>-questions/<chapter>.jsonl',
      'cis-questions/cis-key.jsonl',
      'course.md',
      'garden/*.md',
      'garden/lessons/',
      'garden/notes/',
      'garden/types/',
      'garden/verses.json',
      'lessons/<number>/',
    ]);
    expect([
      ...new Set(
        [...site.keys()].map((file) =>
          file.replace(/^(\.\.\/src\/(?:reader|parts|chart|stops))\/.+$/, '$1/'),
        ),
      ),
    ]).toEqual([
      '../index.html',
      '../src/reader/',
      '../src/parts/',
      '../src/chart/',
      '../src/stops/',
      '../src/compile/garden.ts',
    ]);
  });

  test('of every page a learner or his teacher reads has none of the marks of machine-written prose', () => {
    const tells = pages
      .flatMap(tellsIn)
      .map(({ line, name, words }) => `${line.file}:${String(line.line)}: ${name}: ${words}`);
    expect(tells).toEqual([]);
  });

  test('of the pages themselves has none', () => {
    expect(shown.length).toBeGreaterThan(20);
    expect(shown.flatMap((line) => tellsIn([line]))).toEqual([]);
  });

  test.each([
    ['garden/notes/babylon.md', '**The Bible names it.** After the flood.', LABEL],
    ['garden/notes/babylon.md', '^ Shinar: a place with a rich history', WORD],
    ['garden/notes/babylon.md', '| Gold | Not just a king, but a kingdom |', ONLY],
    [
      'course.md',
      '| **25** | 31-56 | Four kingdoms | Name not just the horn but the judgment |',
      ONLY,
    ],
    ['course.md', '| Babylon | **History shows it.** |', LABEL],
    ['course.md', '- **Sources:** SDP 50, a pivotal chapter', WORD],
    ['garden/lessons/031.json', '"caption": "A vibrant table"', WORD],
    ['garden/lessons/033.json', '"at": 11.2, "text": "A vibrant head of gold"', WORD],
    ['cis-questions/cis-key.jsonl', '{"question": "What does Psalm 56:8 show?"}', THING],
    ['gc-questions/003.jsonl', '{"reply": "It played a pivotal role."}', WORD],
  ])('of %s is refused at its line for "%s"', (file, planted, name) => {
    const text = content.get(file) ?? '';
    const line = String(text.split('\n').length + 1);
    const said = saidOf(plainCopy(new Map([[file, `${text}\n${planted}`]])));
    expect(said).toStartWith(`content/${file}:${line}: ${name}: `);
  });

  test.each([
    [
      '../index.html',
      'Learn Bible prophecy',
      'Not just a course but a vibrant journey',
      'index.html:10',
    ],
    ['../index.html', '>Prophecy and History', '>A deep dive into prophecy', 'index.html:7'],
    [
      '../src/reader/row.tsx',
      '`The printed note, ',
      '`This note explains the word, ',
      'src/reader/row.tsx:150',
    ],
    [
      '../src/chart/app.tsx',
      'Close the index',
      'This index paves the way',
      'src/chart/app.tsx:1357',
    ],
    [
      '../src/stops/stop-view.tsx',
      'Back to the text',
      'A deep dive into the text',
      'src/stops/stop-view.tsx:358',
    ],
    [
      '../src/compile/garden.ts',
      'Take it after this lesson.',
      'This lesson paves the way.',
      'src/compile/garden.ts:589',
    ],
  ])('of %s is refused at its line where "%s" is "%s"', (file, words, planted, place) => {
    const source = site.get(file) ?? '';
    expect(source).toContain(words);
    expect(saidOf(plainSite(new Map([[file, source.replace(words, planted)]])))).toStartWith(
      `${place}: `,
    );
  });
});

describe('a mark', () => {
  test.each([
    [LABEL, '**History shows it.** We count the kingdom from 606 B.C.'],
    [LABEL, '**The name comes back.** The old kingdom had fallen.'],
    [THING, 'Revelation uses its name again.'],
    [THING, 'The Bible itself names the second kingdom.'],
    [THING, 'The Bible has named the third kingdom.'],
    [THING, 'The Bible must show us what it pictures.'],
    [THING, 'The book of Daniel never names the fourth kingdom.'],
    [THING, 'History shows it, and [[verse:luke-2-1|Luke 2:1]] agrees.'],
    [THING, 'Lesson 38 tells the whole story.'],
    [THING, 'Which verses name them?'],
    [THING, 'What does Matthew 12:36, 37 show to be recorded?'],
    [THING, 'This course counts the kingdom from 606 B.C.'],
    [THING, 'The chapter says only "worth less".'],
    [WORD, 'The statue stands as a picture of history.'],
    [WORD, 'The walls are a testament to his pride.'],
    [WORD, 'Daniel plays a pivotal role.'],
    [WORD, 'Babylon has a rich history.'],
    [SIGN, 'Now hear the last call.'],
    [SIGN, 'She put it this way: "Prophecy has traced".'],
    [SIGN, 'Let us look at the four metals.'],
    [SIGN, 'The king slept. Here is what he saw.'],
    [ONLY, 'He was not just a captive, but a prophet.'],
    [ONLY, 'It is not a city, it is a church.'],
    [DASH, 'He saw one thing—a stone.'],
    [TURNS, 'So he slept.\n\nBut he woke.\n\n^ Woke: rose\n\nYet he forgot.'],
  ])('is found: %s, in %s', (name, text) => {
    expect(found(text)).toContain(name);
  });

  test.each([
    '**From the Bible.** After the flood, men found a plain.',
    '**The call to come out.** Before the old city fell, God told his people.',
    '**Say it back:** Gold is Babylon.',
    '1. **It conquered and crushed the others.** "it subdued all things" (DAR 56.3)',
    'The Bible says, "Thou art this head of gold".',
    'Genesis says that the place was Babel.',
    'Haskell explains the chapter, and names the four kingdoms.',
    'We read the names in the Bible.',
    'The New Testament was written in Greek.',
    'Forty years Israel made its journey through the desert.',
    'Daniel serves the king as he did before.',
    'He was over all the realm.',
    'Here an angel stood by him.',
    'Babylon is not the last kingdom. It is the first.',
    'It was not only Daniel who prayed.',
    '- "Thou art this head of gold." — the first kingdom is Babylon.',
    'Smith wrote, "the great empires—Babylon, Medo-Persia" and "This plays a crucial part".',
    '> "The Bible names it, and history shows it."',
    'So he slept.\n\nBut he woke.\n\nThen he forgot.\n\nYet Daniel knew.',
  ])('is not found in %s', (text) => {
    expect(found(text)).toEqual([]);
  });
});
