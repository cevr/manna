import { describe, expect, test } from 'bun:test';
import { Option } from 'effect';

import { getBibleBook } from '../bible/canon.js';
import { kjvChapterEnds } from '../bible/chapter-ends.js';
import { type Bible, bibleOf, noBible } from '../bible/quoted.js';
import { readerFor, type VersesReader } from './commentary-links.js';

type VolumeParagraph = Parameters<VersesReader>[0][number];
type CitedVerse = ReturnType<VersesReader>[number][number];
type Node = VolumeParagraph['nodes'][number];

/** A KJV at hand that no text here quotes. */
const quotesNothing = Option.some(noBible);

const citationVerses: VersesReader = (paragraphs) =>
  readerFor('GC', quotesNothing).read(paragraphs);
/** A whole volume read at once. */
const volumeVerses: VersesReader = (paragraphs) => readerFor('5BC', quotesNothing).read(paragraphs);

const label = (verse: CitedVerse): string =>
  `${String(verse.bibleBook)}.${String(verse.bibleChapter)}:${Option.match(verse.bibleVerse, {
    onNone: () => '*',
    onSome: String,
  })}`;

const labels = (verses: readonly CitedVerse[]): string[] => verses.map(label);

const cite = (title: string, printed: string): Node => ({
  _tag: 'ScriptureRef',
  title,
  dataLink: '1965.1',
  children: [{ _tag: 'Text', text: printed }],
});
const text = (value: string): Node => ({ _tag: 'Text', text: value });
const strong = (...children: Node[]): Node => ({
  _tag: 'Unknown',
  tag: 'strong',
  className: '',
  children,
});

/** The verses one citation names, read as a paragraph holding it alone. */
const citedVerses = (title: string, printed: string): readonly CitedVerse[] =>
  citationVerses([{ nodes: [cite(title, printed)] }])[0] ?? [];

const plain = (...nodes: Node[]): VolumeParagraph => ({ nodes: [text('made up '), ...nodes] });
const heading = (title: string, printed: string): VolumeParagraph => ({
  nodes: [strong(cite(title, printed)), text(' made up')],
  element_type: 'p',
});
const sectionTitle = (...nodes: Node[]): VolumeParagraph => ({ nodes, element_type: 'h3' });

describe('a citation', () => {
  test('names every verse its printed text names, read in its title', () => {
    expect(labels(citedVerses('John 1:1', 'John 1:1-3, 14'))).toEqual([
      '43.1:1',
      '43.1:2',
      '43.1:3',
      '43.1:14',
    ]);
    expect(labels(citedVerses('John 1:14', '14'))).toEqual(['43.1:14']);
    expect(labels(citedVerses('Hebrews 2:14', '2:14-16'))).toEqual([
      '58.2:14',
      '58.2:15',
      '58.2:16',
    ]);
    expect(labels(citedVerses('Colossians 1:26', 'Colossians 1:26, 27'))).toEqual([
      '51.1:26',
      '51.1:27',
    ]);
    expect(labels(citedVerses('Isaiah 53:5', 'Isaiah 53:5; 1 Peter 2:24'))).toEqual([
      '23.53:5',
      '60.2:24',
    ]);
    expect(labels(citedVerses('Genesis 39:9', 'ch. 39:9'))).toEqual(['1.39:9']);
  });

  test.each([
    ['Daniel 11:36', '36 and 37', ['27.11:36', '27.11:37']],
    ['Daniel 11:36', 'verses 36 and 37', ['27.11:36', '27.11:37']],
    ['Daniel 11:3', 'verses 3, 4 and 7', ['27.11:3', '27.11:4', '27.11:7']],
    [
      '2 Corinthians 3:13',
      'verses 13, 14, and 15 and 16',
      ['47.3:13', '47.3:14', '47.3:15', '47.3:16'],
    ],
    ['Daniel 8:13', 'Daniel 8:13 and 14', ['27.8:13', '27.8:14']],
    ['Daniel 8:3', 'Dan. 8:3-5 and 9, 10', ['27.8:3', '27.8:4', '27.8:5', '27.8:9', '27.8:10']],
    ['Jude 1:11', 'Jude 11-13', ['65.1:11', '65.1:12', '65.1:13']],
    ['Jude 1:1', 'Jude 1-3', ['65.1:1', '65.1:2', '65.1:3']],
    ['Jude 1:14', 'Jude 14 and 15', ['65.1:14', '65.1:15']],
    ['Jude 1:1', 'Jude 1, 2', ['65.1:1', '65.1:2']],
    ['Obadiah 1:3', 'Obad. 3-5', ['31.1:3', '31.1:4', '31.1:5']],
    ['Philemon 1:10', 'Philem. 10–12', ['57.1:10', '57.1:11', '57.1:12']],
    ['2 John 1:9', '2 Jno. 9-11', ['63.1:9', '63.1:10', '63.1:11']],
    ['3 John 1:5', 'III John 5-7', ['64.1:5', '64.1:6', '64.1:7']],
    ['Obadiah 1:3', 'Obadiah 3; Jude 6-8', ['31.1:3', '65.1:6', '65.1:7', '65.1:8']],
    ['Jude 1:11', 'Jude 1:11-13', ['65.1:11', '65.1:12', '65.1:13']],
  ])('titled %p, printed %p, names every verse', (title, printed, named) => {
    expect(labels(citedVerses(title, printed))).toEqual(named);
  });

  test.each([
    ['Daniel 11:36', 'Daniel 11:36 and 2 Peter 1:4', ['27.11:36', '61.1:4']],
    ['Jude 1:14', 'Jude 14 and 40', ['65.1:14']],
    ['Jude 1:20', 'Jude 20-40', ['65.1:20', '65.1:21', '65.1:22', '65.1:23', '65.1:24', '65.1:25']],
    ['Daniel 8:13', 'Daniel 8:13 and 200', ['27.8:13']],
    ['Daniel 8:13', 'Daniel 8:13 and page 14', ['27.8:13']],
    ['Jude 1:1', 'Jude 1', ['65.1:*']],
    ['John 3:1', 'John 3', ['43.3:*']],
    ['Daniel 2:1', 'Daniel 2 and 7', ['27.2:1']],
    ['Isaiah 9:1', 'versus 1 and 2 of chapter 9', ['23.9:1', '23.9:2']],
    ['Daniel 2:1', 'Daniel 2 and 7, and 8 and 11', ['27.2:1']],
    ['Daniel 5:1', "chap's 5 and 8", ['27.5:1']],
  ])('titled %p, printed %p, names no verse more', (title, printed, named) => {
    expect(labels(citedVerses(title, printed))).toEqual(named);
  });

  test('a chapter heading names the whole chapter', () => {
    expect(labels(citedVerses('Genesis 2:1', 'Chapter 2'))).toEqual(['1.2:*']);
  });

  test('a first segment it cannot place names the title, never less', () => {
    expect(labels(citedVerses('Jude 1:14', 'Jude 14, 15'))).toEqual(['65.1:14', '65.1:15']);
    expect(labels(citedVerses('Romans 8:1', 'made up'))).toEqual(['45.8:1']);
    expect(labels(citedVerses('Romans 8:1', ''))).toEqual(['45.8:1']);
  });

  test('a chapter printed bare names that whole chapter, never verse N of chapter N', () => {
    expect(labels(citedVerses('John 9:1', '9'))).toEqual(['43.9:*']);
    expect(labels(citedVerses('John 1:4', 'John 1:4, 5'))).toEqual(['43.1:4', '43.1:5']);
    expect(labels(citedVerses('John 1:1', '1'))).toEqual(['43.1:1']);
    expect(labels(citedVerses('John 9:9', '9'))).toEqual(['43.9:9']);
    expect(labels(citedVerses('Isaiah 55:1', '55-58'))).toEqual([
      '23.55:*',
      '23.56:*',
      '23.57:*',
      '23.58:*',
    ]);
  });

  test("a first segment read in another book than the title's names the title", () => {
    expect(labels(citedVerses('Ezekiel 1:22', 'Ez 1:22'))).toEqual(['26.1:22']);
    expect(labels(citedVerses('Isaiah 53:5', 'Isaiah 53:5; 1 Peter 2:24'))).toEqual([
      '23.53:5',
      '60.2:24',
    ]);
  });

  test('a chapter past its book’s last names nothing', () => {
    expect(labels(citedVerses('Hebrews 11:21', 'Hebrews 11:21, 48:15, 13:2'))).toEqual([
      '58.11:21',
      '58.13:2',
    ]);
    expect(labels(citedVerses('Psalms 150:1', '150, 151'))).toEqual(['19.150:*']);
  });

  test('a chapter list names each chapter', () => {
    expect(labels(citedVerses('Revelation 21:1', 'Revelation 21, 22'))).toEqual([
      '66.21:*',
      '66.22:*',
    ]);
    expect(labels(citedVerses('Revelation 21:1', '21, 22'))).toEqual(['66.21:*', '66.22:*']);
    expect(labels(citedVerses('Daniel 10:1', 'chapters 10, 11, and 12'))).toEqual([
      '27.10:*',
      '27.11:*',
      '27.12:*',
    ]);
    expect(labels(citedVerses('Exodus 3:1', 'Chap. 3, 4'))).toEqual(['2.3:*', '2.4:*']);
    expect(labels(citedVerses('Galatians 3:1', 'Galatians chap. 3, 4'))).toEqual([
      '48.3:*',
      '48.4:*',
    ]);
    expect(labels(citedVerses('Isaiah 56:1', 'chaps. 56, 58'))).toEqual(['23.56:*', '23.58:*']);
    expect(labels(citedVerses('Acts 17:2', 'Chap. 17:2'))).toEqual(['44.17:2']);
    expect(labels(citedVerses('Revelation 1:1', 'Verses 1, 3'))).toEqual(['66.1:1', '66.1:3']);
    expect(labels(citedVerses('Revelation 21:1', 'Revelation 21, 22:1-2'))).toEqual([
      '66.21:*',
      '66.22:1',
      '66.22:2',
    ]);
  });

  test('a bare chapter number, generated, names that chapter whole', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const below = seeded(seed);
      const chapter = below(49) + 2;
      const more = below(3);
      const printed = Array.from({ length: more + 1 }, (_, at) => String(chapter + at)).join(', ');
      expect([seed, labels(citedVerses(`Psalms ${String(chapter)}:1`, printed))]).toEqual([
        seed,
        Array.from({ length: more + 1 }, (_, at) => `19.${String(chapter + at)}:*`),
      ]);
    }
  });

  test('a title that names no verse names nothing', () => {
    expect(citedVerses('made up', 'John 3:16')).toEqual([]);
  });
});

/** The verses a citation names with `after` beside it, its quotations held to `bible`. */
const besideText = (
  title: string,
  printed: string,
  after: string,
  bible: Bible = noBible,
): readonly string[] =>
  labels(
    readerFor('SITI', Option.some(bible)).read([
      { nodes: [text('made up '), cite(title, printed), text(after)] },
    ])[0] ?? [],
  );

describe('the text beside a citation', () => {
  test.each([
    [
      'SITI July 26, 1883, page 329.11',
      'Acts 26:4',
      'verses 4 and 5',
      ' of chapter 12 is worthy of notice.',
      ['44.26:4'],
    ],
    [
      'SITI September 6, 1883, page 401.8',
      'Acts 20:15',
      'verses 15 and 33',
      ' of chapter 16, to be convinced',
      ['44.20:15'],
    ],
    [
      'ARSH February 14, 1865, page 92.3',
      'Hebrews 4:14',
      'verses 14 and 15',
      ' of chap. 3: “For we are made partakers',
      ['58.4:14'],
    ],
    [
      'SITI January 20, 1888, page 46.1',
      '1 John 5:6',
      'verses 6 and 7',
      ' of Genesis 4 are not quoted',
      ['62.5:6'],
    ],
    [
      'ARSH June 3, 1862, page 6.14',
      'Revelation 2:10',
      'verses 10, 14 and 15',
      ' of the next chapter, we may see',
      ['66.2:10'],
    ],
    [
      'SITI January 10, 1884, page 21.7',
      '2 Corinthians 11:12',
      'verses 12 and 13',
      ' of the next chapter. Continuing',
      ['47.11:12'],
    ],
    [
      'MWM 250.3',
      '1 Peter 1:7',
      '1 Peter 1:7 and 1',
      '3: ‘That the trial of your faith',
      ['60.1:7'],
    ],
    [
      'S23D 18.2',
      'Daniel 8:21',
      'verses 21 and 23',
      ', compared with Daniel 8:16, show that the ninth chapter',
      ['27.8:21'],
    ],
    [
      'the chapter in the link',
      'Daniel 11:36',
      'verses 36 and 37 of chapter 12',
      ', we read',
      ['27.11:36'],
    ],
    [
      'the chapter before',
      'Isaiah 41:6',
      'verses 6 and 7',
      ' of the preceding chapter',
      ['23.41:6'],
    ],
    [
      'the chapter that stands before',
      'Isaiah 41:6',
      'verses 6 and 7',
      ' of the chapter before.',
      ['23.41:6'],
    ],
    ['a Roman chapter', 'Daniel 11:9', 'verses 9 and 10', ' of chapter xii.', ['27.11:9']],
    ['an upper-case one', 'Daniel 11:9', 'verses 9 and 10', ' of chap. VII, we read', ['27.11:9']],
    ['an ordinal chapter', 'Daniel 8:9', 'verses 9 and 10', ' in the seventh chapter', ['27.8:9']],
    [
      'a compound ordinal',
      'Psalms 31:1',
      'verses 1 and 2',
      ' of the thirty-second Psalm',
      ['19.31:1'],
    ],
    [
      'an ordinal with no "chapter"',
      'Romans 7:3',
      'verses 3 and 4',
      ' of the 8th of Romans',
      ['45.7:3'],
    ],
    [
      'the same chapter of another book',
      'John 4:6',
      'verses 6 and 7',
      ' of chapter 4 of Genesis',
      ['43.4:6'],
    ],
  ])('adds no verse where it names another place: %s', (_, title, printed, after, named) => {
    expect(besideText(title, printed, after)).toEqual(named);
  });

  test.each([
    [
      'Daniel 11:2',
      'verses 2 and 3',
      ' of chapter 11: “There shall stand up',
      ['27.11:2', '27.11:3'],
    ],
    ['Daniel 7:26', 'verses 26 and 27', ' of Daniel 7. Now', ['27.7:26', '27.7:27']],
    ['Deuteronomy 10:6', 'verses 6 and 7', ' in Deuteronomy 10 interrupting', ['5.10:6', '5.10:7']],
    ['Romans 8:3', 'verse 3 and 4 of the 8th chapter', ': “For what', ['45.8:3', '45.8:4']],
    ['Genesis 49:16', 'verses 16 and 28', ' of this very chapter: “Dan', ['1.49:16', '1.49:28']],
    ['James 2:17', 'verses 17 and 18', ' of the same chapter.', ['59.2:17', '59.2:18']],
    ['Psalms 89:14', 'verses 14 and 15', ' of the Psalm from which', ['19.89:14', '19.89:15']],
    ['Psalms 32:8', 'verses 8 and 9', ' of the thirty-second Psalm', ['19.32:8', '19.32:9']],
    ['Hebrews 9:8', 'verses 8 and 12', ', and chap 10:19, in each', ['58.9:8', '58.9:12']],
    [
      'Isaiah 41:6',
      'verses 6 and 7',
      ' with verses 18-20 of the preceding chapter.',
      ['23.41:6', '23.41:7'],
    ],
    ['Daniel 9:21', 'verses 21 and 23', ', compared with Daniel 8:16', ['27.9:21', '27.9:23']],
    ['Daniel 11:9', 'verses 9 and 10', ' of chapter xi. we read', ['27.11:9', '27.11:10']],
    ['Daniel 11:9', 'verses 9 and 10', ' of the chapter before us', ['27.11:9', '27.11:10']],
    ['Daniel 11:9', 'verses 9 and 10', ' in the chapter I quoted', ['27.11:9', '27.11:10']],
    ['Revelation 6:16', 'verses 16 and 17', ' of the words of John', ['66.6:16', '66.6:17']],
  ])('keeps the verses of %p, printed %p, before %p', (title, printed, after, named) => {
    expect(besideText(title, printed, after)).toEqual(named);
  });

  const bible = bibleOf([
    {
      book: 45,
      chapter: 8,
      verse: 3,
      text: 'For what the law could not do, in that it was weak through the flesh',
    },
    {
      book: 45,
      chapter: 12,
      verse: 3,
      text: 'For I say, through the grace given unto me, to every man that is among you',
    },
    {
      book: 48,
      chapter: 3,
      verse: 10,
      text: 'For as many as are of the works of the law are under the curse',
    },
    {
      book: 61,
      chapter: 3,
      verse: 12,
      text: 'Looking for and hasting unto the coming of the day of God',
    },
  ]);

  test.each([
    [
      'ARSH September 26, 1865, page 134.6',
      'Romans 12:3',
      'verses 3 and 4',
      ', “For what the law could not do, in that it was weak through the flesh, God sending”',
      ['45.12:3'],
    ],
    [
      'GTI 107.1',
      'Colossians 1:9',
      'verses 9 and 10',
      '. “They which be of faith,” but “as many as are of the works of the law are under the curse.”',
      ['51.1:9'],
    ],
  ])(
    'adds no verse where it quotes the same verses of another chapter: %s',
    (_, title, printed, after, named) => {
      expect(besideText(title, printed, after, bible)).toEqual(named);
    },
  );

  test.each([
    ['adds no verse', 'SITI 1537.820', 'Verse 3. This repeats ', ['62.3:1']],
    [
      'keeps the verses',
      'a citation between',
      'Verse 3. See 1 John 3:4 and ',
      ['62.3:1', '62.3:2'],
    ],
    ['keeps the verses', 'another verse cited', 'Verse 9. This repeats ', ['62.3:1', '62.3:2']],
  ])('%s after a quotation cited by its verse in another chapter: %s', (_, __, between, named) => {
    const quoted = '“For what the law could not do, in that it was weak through the flesh.” ';
    const read = readerFor('SITI', Option.some(bible)).read;
    expect(
      labels(
        read([{ nodes: [text(quoted + between), cite('1 John 3:1', 'verses 1 and 2')] }])[0] ?? [],
      ),
    ).toEqual(named);
  });

  test.each([
    ['adds no verse', 'close by', 230, ['45.12:3']],
    ['keeps the verses', 'far on', 300, ['45.12:3', '45.12:4']],
  ])('%s where another chapter is quoted %s', (_, __, distance, named) => {
    const after = `${'made up '.repeat(40).slice(0, distance)}“For what the law could not do, in that it was weak”`;
    expect(besideText('Romans 12:3', 'verses 3 and 4', after, bible)).toEqual(named);
  });

  test('with no KJV at hand, leaves a citation that prints only verses waiting', () => {
    const reader = readerFor('SITI', Option.none());
    const paragraphs = [
      { nodes: [cite('Colossians 1:9', 'verses 9 and 10')] },
      { nodes: [cite('Romans 12:3', 'Romans 12:3 and 4')] },
      { nodes: [cite('Daniel 11:36', '36 and 37')] },
      { nodes: [cite('John 3:18', 'verse 18')] },
      { nodes: [cite('Acts 26:4', 'verses 4 and 5'), text(' of chapter 12')] },
    ];

    expect(reader.read(paragraphs).map(labels)).toEqual([
      ['51.1:9'],
      ['45.12:3', '45.12:4'],
      ['27.11:36'],
      ['43.3:18'],
      ['44.26:4'],
    ]);
    expect(reader.waiting()).toBe(2);
  });

  test('adds no verse where the same citation, said again, quotes another chapter', () => {
    const again = cite('Romans 12:3', 'verses 3 and 4');
    const quoted = text(': “For what the law could not do, in that it was weak through the flesh”');
    const read = readerFor('SITI', Option.some(bible)).read;
    expect(
      labels(read([{ nodes: [again, text(' are close. Read '), again, quoted] }])[0] ?? []),
    ).toEqual(['45.12:3']);
  });

  test.each([
    [
      'quotes a verse the citation names',
      'Romans 12:3',
      'verses 3 and 4',
      ', “For I say, through the grace given unto me, to every man that is among you,”',
      ['45.12:3', '45.12:4'],
    ],
    [
      'quotes a verse of another number',
      'Romans 12:5',
      'verses 5 and 6',
      ', “For what the law could not do, in that it was weak through the flesh”',
      ['45.12:5', '45.12:6'],
    ],
    [
      'quotes words the KJV lacks',
      'Romans 12:3',
      'verses 3 and 4',
      ', “what the law was unable to do”',
      ['45.12:3', '45.12:4'],
    ],
    [
      'prints a numbered book',
      '2 John 1:9',
      '2 John 9-10',
      ', “For as many as are of the works of the law are under the curse.”',
      ['63.1:9', '63.1:10'],
    ],
    [
      'cites the quotation itself',
      'Jude 1:12',
      'Jude 12, 13',
      '. Or, as Peter says, 2 Peter 3:12, “Looking for and hasting unto the coming of the day of God.”',
      ['65.1:12', '65.1:13'],
    ],
  ])('keeps the verses where it %s', (_, title, printed, after, named) => {
    expect(besideText(title, printed, after, bible)).toEqual(named);
  });
});

describe("a citation past its chapter's last verse", () => {
  test('a range stops at the last verse', () => {
    expect(labels(citedVerses('John 21:24', 'John 21:24-26'))).toEqual(['43.21:24', '43.21:25']);
    expect(labels(citedVerses('John 21:24', '21:24, 25'))).toEqual(['43.21:24', '43.21:25']);
    expect(labels(citedVerses('Psalms 1:1', '1:1-20'))).toEqual(
      Array.from({ length: 6 }, (_, at) => `19.1:${String(at + 1)}`),
    );
  });

  test('a range whose end prints the next chapter and its verse runs into that chapter', () => {
    expect(labels(citedVerses('Mark 8:27', 'Mark 8:27-91'))).toEqual([
      ...Array.from({ length: 12 }, (_, at) => `41.8:${String(at + 27)}`),
      '41.9:1',
    ]);
    expect(labels(citedVerses('Hebrews 5:12', '5:12-61, 3'))).toEqual([
      '58.5:12',
      '58.5:13',
      '58.5:14',
      '58.6:1',
      '58.6:3',
    ]);
    expect(labels(citedVerses('Hebrews 5:12', 'Hebrews 5:12-60'))).toEqual([
      '58.5:12',
      '58.5:13',
      '58.5:14',
    ]);
  });

  test('a verse past the end, or a range starting there, names nothing', () => {
    expect(labels(citedVerses('Matthew 13:54', 'Matthew 13:54-58, 101'))).toEqual([
      '40.13:54',
      '40.13:55',
      '40.13:56',
      '40.13:57',
      '40.13:58',
    ]);
    expect(labels(citedVerses('Daniel 12:8', '12:8-10, 15-17'))).toEqual([
      '27.12:8',
      '27.12:9',
      '27.12:10',
    ]);
    expect(labels(citedVerses('Numbers 23:24', 'Numbers 23:24, 249'))).toEqual(['4.23:24']);
  });

  test('the verse counts are passed in', () => {
    const tens = (book: number, chapter: number) =>
      Option.filter(Option.some(10), () => book === 43 && chapter <= 3);
    const paragraphs = [plain(cite('John 1:9', 'John 1:9-12')), plain(cite('John 3:9', '3:9-41'))];
    expect(readerFor('GC', quotesNothing, tens).read(paragraphs).map(labels)).toEqual([
      ['43.1:9', '43.1:10'],
      ['43.3:9', '43.3:10'],
    ]);
    expect(readerFor('GC', quotesNothing).read(paragraphs).map(labels)).toEqual([
      ['43.1:9', '43.1:10', '43.1:11', '43.1:12'],
      [...Array.from({ length: 28 }, (_, at) => `43.3:${String(at + 9)}`), '43.4:1'],
    ]);
  });

  test("no stored link, generated, names a verse past its chapter's last", () => {
    for (let seed = 1; seed <= 300; seed++) {
      const below = seeded(seed);
      const paragraphs = Array.from({ length: below(4) + 1 }, () => {
        const book = below(66) + 1;
        const name = Option.getOrThrow(getBibleBook(book)).name;
        const chapters = Option.getOrThrow(getBibleBook(book)).chapters;
        const chapter = below(chapters) + 1;
        const last = Option.getOrThrow(kjvChapterEnds(book, chapter));
        const from = below(last + 5) + 1;
        const to = from + below(90);
        const lostColon = `${String(chapter + 1)}${String(below(30) + 1)}`;
        const printings = [
          `${name} ${String(chapter)}:${String(from)}-${String(to)}`,
          `${String(chapter)}:${String(from)}-${String(to)}`,
          `${String(chapter)}:${String(from)}-${lostColon}, ${String(below(40) + 1)}`,
          `${String(from)}-${String(to)}, ${String(to + 1)}`,
          `${String(from)}, ${String(to)}`,
          `${name} ${String(chapter)}:${String(to)}`,
        ];
        return plain(
          cite(
            `${name} ${String(chapter)}:${String(from)}`,
            printings[below(printings.length)] ?? '',
          ),
        );
      });
      const code = ['5BC', 'GC'][below(2)] ?? 'GC';
      const rows = readerFor(code, quotesNothing).read(paragraphs).flat();
      const past = rows.filter((row) =>
        Option.exists(row.bibleVerse, (number) =>
          Option.match(kjvChapterEnds(row.bibleBook, row.bibleChapter), {
            onNone: () => true,
            onSome: (last) => number < 1 || number > last,
          }),
        ),
      );
      expect([seed, past.map(label)]).toEqual([seed, []]);
    }
  });
});

describe("a volume's paragraphs", () => {
  test('each paragraph under a verse heading comments on that verse, up to the next heading', () => {
    const verses = volumeVerses([
      sectionTitle(cite('John 1:1', 'Chapter 1')),
      heading('John 1:12', '12'),
      heading('John 1:14', '14'),
      plain(),
      { nodes: [strong(text('A made-up subheading'))] },
      { nodes: [strong(text('('), cite('Philippians 2:6', 'Philippians 2:6')), text(')')] },
      plain(cite('Hebrews 2:14', 'Hebrews 2:14')),
      heading('John 1:16', '16'),
      sectionTitle(text('A made-up title')),
      plain(),
    ]);
    expect(verses.map(labels)).toEqual([
      [],
      ['43.1:12'],
      ['43.1:14'],
      ['43.1:14'],
      ['43.1:14'],
      ['43.1:14', '50.2:6'],
      ['43.1:14', '58.2:14'],
      ['43.1:16'],
      [],
      [],
    ]);
  });

  test('a paragraph names each verse once', () => {
    const verses = volumeVerses([heading('John 1:1', '1'), plain(cite('John 1:1', 'John 1:1, 1'))]);
    expect(verses.map(labels)).toEqual([['43.1:1'], ['43.1:1']]);
  });
});

describe('a book outside the commentary', () => {
  test('is read for its citations alone: an opening citation is no heading', () => {
    const paragraphs = [heading('John 1:14', '14'), plain(), sectionTitle(cite('John 1:1', '1'))];
    expect(readerFor('GC', quotesNothing).read(paragraphs).map(labels)).toEqual([
      ['43.1:14'],
      [],
      ['43.1:1'],
    ]);
    expect(readerFor('5BC', quotesNothing).read(paragraphs).map(labels)).toEqual([
      ['43.1:14'],
      ['43.1:14'],
      [],
    ]);
  });
});

/** A seeded generator, so a failure names the seed that made it. */
const seeded = (seed: number) => {
  let state = seed >>> 0;
  return (n: number): number => {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
    return state % n;
  };
};

type Made =
  | { readonly kind: 'title' }
  | { readonly kind: 'heading'; readonly verse: number }
  | { readonly kind: 'plain'; readonly cites: readonly number[] };

const madeParagraph = (made: Made): VolumeParagraph => {
  switch (made.kind) {
    case 'title':
      return sectionTitle(text('A made-up title'));
    case 'heading':
      return heading(`John 3:${String(made.verse)}`, String(made.verse));
    case 'plain':
      return plain(
        ...made.cites.map((verse) => cite(`Mark 2:${String(verse)}`, `Mark 2:${String(verse)}`)),
      );
  }
};

const madeVolume = (below: (n: number) => number): Made[] =>
  Array.from({ length: below(30) }, (): Made => {
    const kind = below(6);
    if (kind === 0) return { kind: 'title' };
    if (kind === 1) return { kind: 'heading', verse: below(20) + 1 };
    return { kind: 'plain', cites: Array.from({ length: below(3) }, () => below(5) + 1) };
  });

describe('a volume, generated', () => {
  test("each paragraph's verses are its heading's and its own citations', once each", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const made = madeVolume(seeded(seed));
      let under: string[] = [];
      const expected = made.map((paragraph) => {
        if (paragraph.kind === 'title') {
          under = [];
          return [];
        }
        if (paragraph.kind === 'heading') {
          under = [`43.3:${String(paragraph.verse)}`];
          return under;
        }
        return [...new Set([...under, ...paragraph.cites.map((verse) => `41.2:${String(verse)}`)])];
      });
      expect([seed, volumeVerses(made.map(madeParagraph)).map(labels)]).toEqual([seed, expected]);
    }
  });

  test('read in parts, a volume gives what it gives read whole', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const below = seeded(seed);
      const paragraphs = madeVolume(below).map(madeParagraph);
      const read = readerFor('5BC', quotesNothing).read;
      const parts: (readonly CitedVerse[])[] = [];
      for (let from = 0; from < paragraphs.length;) {
        const to = from + below(5) + 1;
        parts.push(...read(paragraphs.slice(from, to)));
        from = to;
      }
      expect([seed, parts.map(labels)]).toEqual([seed, volumeVerses(paragraphs).map(labels)]);
    }
  });

  test("a book's citations are each paragraph's own, whatever stands before it", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const made = madeVolume(seeded(seed));
      const expected = made.map((paragraph) => {
        if (paragraph.kind === 'title') return [];
        if (paragraph.kind === 'heading') return [`43.3:${String(paragraph.verse)}`];
        return [...new Set(paragraph.cites.map((verse) => `41.2:${String(verse)}`))];
      });
      expect([seed, citationVerses(made.map(madeParagraph)).map(labels)]).toEqual([seed, expected]);
    }
  });
});
