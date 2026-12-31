import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';

import { type Bible, bibleOf, noBible } from '../bible/quoted.js';
import {
  type CitationPlace,
  placeOf,
  readCitations as readCitationsOf,
  readTable,
} from './citations.js';

/** A paragraph read with no place given for a printed citation and no KJV at hand, unless the
 *  test gives them. */
const readCitations = (
  text: string,
  place: Option.Option<CitationPlace>,
  placed: Parameters<typeof readCitationsOf>[2] = [],
  bible: Bible = noBible,
) => readCitationsOf(text, place, placed, bible);

const verses = (text: string, place = Option.none<{ book: number; chapter: number }>()) =>
  readCitations(text, place).citations.map((citation) => ({
    title: citation.title,
    linked: citation.linked,
    verses: citation.verses.map((at) => `${String(at.chapter)}:${String(at.verse)}`),
  }));

/** Every form a nineteenth-century book prints a book in, with the title its
 *  ScriptureRef gets. */
const FORMS: readonly (readonly [string, string])[] = [
  ['Gen. 1:1', 'Genesis 1:1'],
  ['Ex. 20:8', 'Exodus 20:8'],
  ['Exod. 20:8', 'Exodus 20:8'],
  ['Lev. 23:3', 'Leviticus 23:3'],
  ['Num. 6:24', 'Numbers 6:24'],
  ['Deut. 6:5', 'Deuteronomy 6:5'],
  ['Josh. 24:15', 'Joshua 24:15'],
  ['Judg. 6:12', 'Judges 6:12'],
  ['Ruth 1:16', 'Ruth 1:16'],
  ['1 Sam. 15:22', '1 Samuel 15:22'],
  ['I. Sam. 15:22', '1 Samuel 15:22'],
  ['I Sam. 3:10', '1 Samuel 3:10'],
  ['2 Sam. 23:2', '2 Samuel 23:2'],
  ['II Sam. 7:12', '2 Samuel 7:12'],
  ['1 Kings 8:27', '1 Kings 8:27'],
  ['2 Kings 2:11', '2 Kings 2:11'],
  ['1 Chron. 29:11', '1 Chronicles 29:11'],
  ['2 Chron. 7:14', '2 Chronicles 7:14'],
  ['Ezra 7:10', 'Ezra 7:10'],
  ['Neh. 8:8', 'Nehemiah 8:8'],
  ['Esth. 4:14', 'Esther 4:14'],
  ['Job 19:25', 'Job 19:25'],
  ['Ps. 119:105', 'Psalms 119:105'],
  ['Psa. 119:105', 'Psalms 119:105'],
  ['Psalm 23:1', 'Psalms 23:1'],
  ['Prov. 3:5', 'Proverbs 3:5'],
  ['Eccl. 12:13', 'Ecclesiastes 12:13'],
  ['Eccles. 12:13', 'Ecclesiastes 12:13'],
  ['Cant. 2:4', 'Song of Solomon 2:4'],
  ['Song of Sol. 2:4', 'Song of Solomon 2:4'],
  ['Song of Sol 2:4', 'Song of Solomon 2:4'],
  ['Song of Solomon 2:4', 'Song of Solomon 2:4'],
  ['Isa. 53:5', 'Isaiah 53:5'],
  ['Jer. 31:3', 'Jeremiah 31:3'],
  ['Lam. 3:22', 'Lamentations 3:22'],
  ['Eze. 36:26', 'Ezekiel 36:26'],
  ['Ezek. 36:26', 'Ezekiel 36:26'],
  ['Dan. 8:14', 'Daniel 8:14'],
  ['Hos. 4:6', 'Hosea 4:6'],
  ['Joel 2:28', 'Joel 2:28'],
  ['Amos 3:7', 'Amos 3:7'],
  ['Obad. 21', 'Obadiah 1:21'],
  ['Jonah 1:2', 'Jonah 1:2'],
  ['Mic. 6:8', 'Micah 6:8'],
  ['Nah. 1:7', 'Nahum 1:7'],
  ['Hab. 2:14', 'Habakkuk 2:14'],
  ['Zeph. 1:14', 'Zephaniah 1:14'],
  ['Hag. 2:7', 'Haggai 2:7'],
  ['Zech. 4:6', 'Zechariah 4:6'],
  ['Mal. 3:6', 'Malachi 3:6'],
  ['Matt. 24:14', 'Matthew 24:14'],
  ['Mark 16:15', 'Mark 16:15'],
  ['Luke 4:16', 'Luke 4:16'],
  ['John 3:16', 'John 3:16'],
  ['Jno. 3:16', 'John 3:16'],
  ['Acts 2:38', 'Acts 2:38'],
  ['Rom. 6:23', 'Romans 6:23'],
  ['1 Cor. 10:4', '1 Corinthians 10:4'],
  ['II Cor. 5:17', '2 Corinthians 5:17'],
  ['2 Cor. 5:17', '2 Corinthians 5:17'],
  ['Gal. 3:29', 'Galatians 3:29'],
  ['Eph. 2:8', 'Ephesians 2:8'],
  ['Phil. 4:13', 'Philippians 4:13'],
  ['Col. 2:14', 'Colossians 2:14'],
  ['1 Thess. 4:16', '1 Thessalonians 4:16'],
  ['1 Thes. 4:16', '1 Thessalonians 4:16'],
  ['2 Thess. 2:3', '2 Thessalonians 2:3'],
  ['2 Thes. 2:3', '2 Thessalonians 2:3'],
  ['1 Tim. 4:1', '1 Timothy 4:1'],
  ['2 Tim. 3:16', '2 Timothy 3:16'],
  ['Titus 2:13', 'Titus 2:13'],
  ['Tit. 2:13', 'Titus 2:13'],
  ['Philem. 10', 'Philemon 1:10'],
  ['Phile. 10', 'Philemon 1:10'],
  ['Heb. 4:9', 'Hebrews 4:9'],
  ['Jas. 2:10', 'James 2:10'],
  ['James 2:10', 'James 2:10'],
  ['1 Pet. 1:19', '1 Peter 1:19'],
  ['2 Pet. 1:21', '2 Peter 1:21'],
  ['1 Jno. 3:2', '1 John 3:2'],
  ['I John 3:2', '1 John 3:2'],
  ['2 Jno. 7', '2 John 1:7'],
  ['3 Jno. 2', '3 John 1:2'],
  ['III John 2', '3 John 1:2'],
  ['Jude 14', 'Jude 1:14'],
  ['Rev. 14:6', 'Revelation 14:6'],
  ['Apoc. 14:6', 'Revelation 14:6'],
  ['Ps. 23', 'Psalms 23:1'],
  ['Numbers 6', 'Numbers 6:1'],
];

describe('readCitations', () => {
  it.each(FORMS)('reads %p as %p', (printed, title) => {
    expect(
      verses(`See ${printed}. Then more.`).map((cited) => [cited.title, cited.linked]),
    ).toEqual([[title, printed]]);
  });

  it('reads a citation with its book, titled with its first verse in full', () => {
    expect(verses('treasures in Egypt." Heb. 11:26. People in that age')).toEqual([
      { title: 'Hebrews 11:26', linked: 'Heb. 11:26', verses: ['11:26'] },
    ]);
  });

  it('reads ranges and lists, old abbreviations and Roman ordinals', () => {
    expect(verses('1 Cor. 10:2-4. And I Peter 1:9, 10; Eze. 18:4; Cant. 2:1')).toEqual([
      { title: '1 Corinthians 10:2', linked: '1 Cor. 10:2-4', verses: ['10:2', '10:3', '10:4'] },
      { title: '1 Peter 1:9', linked: 'I Peter 1:9, 10', verses: ['1:9', '1:10'] },
      { title: 'Ezekiel 18:4', linked: 'Eze. 18:4', verses: ['18:4'] },
      { title: 'Song of Solomon 2:1', linked: 'Cant. 2:1', verses: ['2:1'] },
    ]);
  });

  it.each([
    ['Dan. 11:36 and 37.', 'Dan. 11:36 and 37', ['11:36', '11:37']],
    ['Rom. 5:3, 4, and 7.', 'Rom. 5:3, 4, and 7', ['5:3', '5:4', '5:7']],
    [
      'Dan. 8:3-5 and 9-11 show',
      'Dan. 8:3-5 and 9-11',
      ['8:3', '8:4', '8:5', '8:9', '8:10', '8:11'],
    ],
    ['Dan. viii. 13 and 14.', 'Daniel 8:13 and 14', ['8:13', '8:14']],
    ['Jude 11-13.', 'Jude 11-13', ['1:11', '1:12', '1:13']],
    ['Dan. 11:36 and 37 or the whole passage', 'Dan. 11:36 and 37', ['11:36', '11:37']],
    ['Rom. 1:16 and 17 to the end', 'Rom. 1:16 and 17', ['1:16', '1:17']],
    ['Jude 14 and 15.', 'Jude 14 and 15', ['1:14', '1:15']],
    ['Dan. 7:11 and 26 (see above)', 'Dan. 7:11 and 26', ['7:11', '7:26']],
    ['Rom. 1:16 and 17 it is said', 'Rom. 1:16 and 17', ['1:16', '1:17']],
    ['Rom. 1:16 and 17—the gospel', 'Rom. 1:16 and 17', ['1:16', '1:17']],
    ['Rom. 1:16 and 17”', 'Rom. 1:16 and 17', ['1:16', '1:17']],
    ['Obadiah 3, 4 and 7.', 'Obadiah 3, 4 and 7', ['1:3', '1:4', '1:7']],
    ['Philemon 10 and 11.', 'Philemon 10 and 11', ['1:10', '1:11']],
    ['2 John 9 and 10.', '2 John 9 and 10', ['1:9', '1:10']],
    ['3 John 9 and 11.', '3 John 9 and 11', ['1:9', '1:11']],
    ['Jude 1:11-13.', 'Jude 1:11-13', ['1:11', '1:12', '1:13']],
  ])('reads every verse of %p', (text, linked, named) => {
    expect(verses(text).map((cited) => [cited.linked, cited.verses])).toEqual([[linked, named]]);
  });

  it.each([
    ['verses 36 and 37 describe', '36 and 37', ['11:36', '11:37']],
    ['verses 3, 4 and 7;', '3, 4 and 7', ['11:3', '11:4', '11:7']],
    ['verses 7 and 3.', '7 and 3', ['11:7', '11:3']],
    ['Verses 3, 4, and 7-9.', '3, 4, and 7-9', ['11:3', '11:4', '11:7', '11:8', '11:9']],
  ])('reads every verse of %p from its place', (text, linked, named) => {
    expect(
      verses(text, Option.some({ book: 27, chapter: 11 })).map((cited) => [
        cited.linked,
        cited.verses,
      ]),
    ).toEqual([[linked, named]]);
  });

  it.each([
    ['Dan. 11:36 and 2 Peter 1:4', ['Dan. 11:36', '2 Peter 1:4']],
    ['Jude 14 and 3 John 9', ['Jude 14', '3 John 9']],
    ['Jude 14 and Rev. 1:7', ['Jude 14', 'Rev. 1:7']],
    ['Acts 3:22 and 7:27', ['Acts 3:22', '7:27']],
    ['Nehemiah 7:19, and 80 at a later date', ['Nehemiah 7:19']],
    ['Jude 14 and 40', ['Jude 14']],
    ['Numbers 5:31 and 6', ['Numbers 5:31']],
    ['Nahum 3:15 and 16 other passages', ['Nahum 3:15']],
    ['John 3:16 and 17 of them', ['John 3:16']],
    ['Rev. 7:4 and 12,000 of each', ['Rev. 7:4']],
    ['Dan. 8:14 and 20 years', ['Dan. 8:14']],
    ['Ps. 119:1 and 70 or 80 years', ['Ps. 119:1']],
    ['John 3:16 and 17 or 18 centuries', ['John 3:16']],
    ['Heb. 1:1 and 2 or 3 witnesses', ['Heb. 1:1']],
    ['Matt. 5:36 and 40 to 45 people', ['Matt. 5:36']],
    ['John 3:16 and 17 to 20 others', ['John 3:16']],
    ['John 3:16 and 20 or more texts', ['John 3:16']],
    ['John 3:16 and 17 or eighteen centuries', ['John 3:16']],
    ['Dan. 8:14 and page 20', ['Dan. 8:14']],
    ['Dan. 8:14, and p. 20', ['Dan. 8:14']],
    ['Dan. 8:14 and 20 pp.', ['Dan. 8:14']],
    ['Dan. 7:7 and 8th', ['Dan. 7:7']],
    ['John 3:16 and 17 centuries', ['John 3:16']],
    ['John 3:16 and 30 pieces of silver', ['John 3:16']],
    ['Rom. 8:28 and 31 articles', ['Rom. 8:28']],
    ['Jude 9 and 14 letters', ['Jude 9']],
    ['Heb. 9:3 and 7 lamps', ['Heb. 9:3']],
    ['Dan. 9:24 and 27 A.D.', ['Dan. 9:24']],
    ['Dan. 8:14 and 22 October', ['Dan. 8:14']],
    ['Rom. 5:3, 4, and 7 golden bowls', ['Rom. 5:3, 4']],
    ['Numbers 5:31 and 6; Rom. 5:3', ['Numbers 5:31', 'Rom. 5:3']],
  ])('joins no verse by the "and" of %p', (text, linked) => {
    expect(verses(text).map((cited) => cited.linked)).toEqual(linked);
  });

  it.each([
    ['verse 14 and 30 pieces', '14'],
    ['verses 3 and 20 years', '3'],
    ['verses 3 and 20 or 30 sermons', '3'],
    ['verses 3, 4 and 7 lamps', '3, 4'],
    ['verses 36 and 37 the French nation', '36 and 37'],
  ])('reads %p as linking %p', (text, linked) => {
    expect(
      verses(text, Option.some({ book: 27, chapter: 11 })).map((cited) => cited.linked),
    ).toEqual([linked]);
  });

  it('cuts a relative list before a joined number its chapter lacks', () => {
    expect(
      verses('verses 36 and 99', Option.some({ book: 27, chapter: 11 })).map(
        (cited) => cited.linked,
      ),
    ).toEqual(['36']);
  });

  it('links no verse of "verses 3 and 4 of chapter 5" in the chapter it stands in', () => {
    const reading = readCitations(
      'See verses 3 and 4 of chapter 5.',
      Option.some({ book: 27, chapter: 11 }),
    );
    expect(reading.citations.flatMap((cited) => cited.verses)).toEqual([]);
    expect(reading.unlinked.map((left) => left.printed)).toContain('verses 3 and 4');
  });

  it('reads a number alone as a verse of a one-chapter book, and as a whole chapter of any other', () => {
    expect(
      readCitations(
        'Jude 14, 15. 2 John 7. John 7. Gen. 3 tells it. Ps. 151.',
        Option.none(),
      ).citations.map((cited) => [cited.title, cited.linked, cited.verses.length, cited.chapters]),
    ).toEqual([
      ['Jude 1:14', 'Jude 14, 15', 2, []],
      ['2 John 1:7', '2 John 7', 1, []],
      ['John 7:1', 'John 7', 0, [7]],
      ['Genesis 3:1', 'Gen. 3', 0, [3]],
    ]);
  });

  it('reports what looks like a citation but is not read, and nothing it reads', () => {
    expect(
      readCitations(
        'Song of Sol. 2:4 and Hezekiah 3:4, Ps. 151, Unicornword 2:1; II Bogus. 4:5. Verse 3 and Rev. 1:1.',
        Option.none(),
      ).unread,
    ).toEqual(['Ps. 151', 'Hezekiah 3:4', 'Unicornword 2:1', 'II Bogus. 4:5']);
  });

  it('keeps a number past 3 before a capitalised word in the list', () => {
    expect(verses('Eze. 23:2-4, 43 Jer. 3:1').map((cited) => cited.verses.length)).toEqual([4, 1]);
  });

  it('keeps the last verse of a list or range its quotation follows after a colon', () => {
    const read = (text: string) => verses(text).flatMap((citation) => citation.verses);
    expect(read('Isa. xiv. 12-14: “How art thou fallen')).toEqual(['14:12', '14:13', '14:14']);
    expect(read('Ps. 50:10, 11: Every beast')).toEqual(['50:10', '50:11']);
    expect(read('Jude 14, 15: Behold')).toEqual(['1:14', '1:15']);
    expect(read('Rom. 1:17, 18, 3:4; 5:1')).toEqual(['1:17', '1:18', '3:4', '5:1']);
    expect(read('Rom. 1:17, 3 : 4')).toEqual(['1:17', '3:4']);
  });

  it('reads a Roman chapter a comma parts from its verse', () => {
    const read = (text: string) => verses(text).flatMap((citation) => citation.verses);
    expect(read('The application of Rev. iii, 7, 8, to the Sanctuary')).toEqual(['3:7', '3:8']);
    expect(read('John i, 1; Acts ii, 4')).toEqual(['1:1', '2:4']);
    expect(read('Dan. ii, vii and viii')).toEqual([]);
  });

  it('leaves a number before the next book to that book', () => {
    expect(verses('Rom. 6:23, 2 Peter 1:21; 3:9').map((cited) => cited.verses)).toEqual([
      ['6:23'],
      ['1:21', '3:9'],
    ]);
  });

  it('reads "Verse n" and "chap. c:v" against the chapter cited before, across paragraphs', () => {
    const first = readCitations('the prophet Esaias." Acts 8:30.', Option.none());
    const second = readCitations(
      '"How can I?" Verse 31. Then Verses 34, 35 and chap. 9:1-2.',
      first.place,
    );
    expect(
      second.citations.map((citation) => [citation.title, citation.linked, citation.verses.length]),
    ).toEqual([
      ['Acts 8:31', '31', 1],
      ['Acts 8:34', '34, 35', 2],
      ['Acts 9:1', '9:1-2', 2],
    ]);
    expect(second.nodes[0]).toEqual({ _tag: 'Text', text: '"How can I?" Verse ' });
  });

  it('reads "chap. c:v" of a book named in words just before it, and leaves one that only follows it unlinked', () => {
    const reading = readCitations(
      'hated his own flesh. Eph. 5:29); but St. Matthew (chap. 10:37), and Matthew, chap. 10:38, and In chap. 5:3.',
      Option.none(),
    );
    expect(reading.citations.map((citation) => [citation.title, citation.linked])).toEqual([
      ['Ephesians 5:29', 'Eph. 5:29'],
      ['Matthew 10:37', '10:37'],
      ['Matthew 10:38', '10:38'],
    ]);
    expect(
      reading.unlinked.map((entry) => [entry.printed, Option.getOrElse(entry.candidate, () => '')]),
    ).toEqual([['chap. 5:3', 'Matthew 5:3']]);
  });

  it('keeps a citation the KJV lacks as text and reports it', () => {
    const reading = readCitations('Matt. 24:55 and Verse 3 alone', Option.none());
    expect(reading.citations).toEqual([]);
    expect(reading.unread).toEqual(['Matt. 24:55']);
    expect(reading.nodes).toEqual([{ _tag: 'Text', text: 'Matt. 24:55 and Verse 3 alone' }]);
  });

  it('reads no citation in prose that only looks like one', () => {
    expect(verses('In 1844, at 3:00 the job was done; is 4:5 a time?')).toEqual([]);
  });

  it('reads a place named in full or in short, and none for a chapter the KJV lacks', () => {
    expect(placeOf('Exodus 16')).toEqual(Option.some({ book: 2, chapter: 16 }));
    expect(placeOf('I Cor. 13')).toEqual(Option.some({ book: 46, chapter: 13 }));
    expect(placeOf('Jude 2')).toEqual(Option.none());
    expect(placeOf('Verse 27')).toEqual(Option.none());
  });
});

const at = (book: number, chapter: number) => Option.some({ book, chapter });

/** Each printed form the cite-forms measurement taught, with where reading starts, the
 *  titles it links and the text each link prints. */
const TAUGHT: readonly (readonly [
  string,
  Option.Option<{ book: number; chapter: number }>,
  readonly (readonly [string, string])[],
])[] = [
  ['Dan. viii. 14', Option.none(), [['Daniel 8:14', 'Daniel 8:14']]],
  ['Rev. xiv. 6-12', Option.none(), [['Revelation 14:6', 'Revelation 14:6-12']]],
  ['Matt. xxiv. 14.', Option.none(), [['Matthew 24:14', 'Matthew 24:14']]],
  ['Ps. xxiii. 1', Option.none(), [['Psalms 23:1', 'Psalm 23:1']]],
  ['Dan. viii. 13, 14; ix. 24', Option.none(), [['Daniel 8:13', 'Daniel 8:13, 14; 9:24']]],
  [
    'Gen. 2:2, 3. Ps. 23.',
    Option.none(),
    [
      ['Genesis 2:2', 'Gen. 2:2'],
      ['Psalms 23:1', 'Ps. 23'],
    ],
  ],
  [
    'Daniel 2, 7 and 8.',
    Option.none(),
    [
      ['Daniel 2:1', 'Daniel 2'],
      ['Daniel 7:1', '7'],
      ['Daniel 8:1', '8'],
    ],
  ],
  ['John 7 years he labored', Option.none(), []],
  ['He read Mark 3 times', Option.none(), []],
  ['Daniel 12 men came', Option.none(), []],
  ['Acts 2', Option.none(), [['Acts 2:1', 'Acts 2']]],
  [
    'Psalm 91; 119:142, 151',
    Option.none(),
    [
      ['Psalms 91:1', 'Psalm 91'],
      ['Psalms 119:142', '119:142, 151'],
    ],
  ],
  ['as before, (25:34, 35)', at(40, 24), [['Matthew 25:34', '25:34, 35']]],
  [
    'Ch 15:7 and ch. 21:1',
    at(23, 1),
    [
      ['Isaiah 15:7', '15:7'],
      ['Isaiah 21:1', '21:1'],
    ],
  ],
  [
    'the four beasts of chapter 7. Verse 17.',
    at(27, 2),
    [
      ['Daniel 7:1', '7'],
      ['Daniel 7:17', '17'],
    ],
  ],
  [
    'the Omega, as in chapter 1:8. Verse 14, as before noticed',
    at(66, 22),
    [
      ['Revelation 1:8', '1:8'],
      ['Revelation 22:14', '14'],
    ],
  ],
  [
    'ver. 14, vers. 3-5, v.9, V. 2, Ver, 7',
    at(1, 5),
    [
      ['Genesis 5:14', '14'],
      ['Genesis 5:3', '3-5'],
      ['Genesis 5:9', '9'],
      ['Genesis 5:2', '2'],
      ['Genesis 5:7', '7'],
    ],
  ],
  ['Luke informs us (3:1-3) that', at(40, 1), [['Luke 3:1', '3:1-3']]],
  ['In 1Samuel it is the house of the Lord. Chap 1:7', at(7, 1), [['1 Samuel 1:7', '1:7']]],
  ['Isaiah speaks of both (ver. 20)', at(66, 21), []],
  ['Read Revelation 13:5: and', Option.none(), [['Revelation 13:5', 'Revelation 13:5']]],
  [
    'the faith. 2 Peter 3:7, 13.  John 14:1, 2.',
    Option.none(),
    [
      ['2 Peter 3:7', '2 Peter 3:7'],
      ['John 14:1', 'John 14:1, 2'],
    ],
  ],
  ['the Seer 37Romans 8:18.)', Option.none(), [['Romans 8:18', 'Romans 8:18']]],
  ['Vol. 4:310 and Church 5:120 and p. 3:4', at(1, 1), []],
];

describe('the forms the measurement taught', () => {
  it.each(TAUGHT)('reads %p', (text, start, expected) => {
    expect(
      readCitations(text, start).citations.map((citation) => [citation.title, citation.linked]),
    ).toEqual(expected.map(([title, linked]) => [title, linked]));
  });

  it('reports a Testimonies page as no Bible citation, and a Roman chapter with no book as one', () => {
    expect(
      readCitations('Church 5:120; Vol. 4:310; Test. 2:40; chap. xii. 5', Option.none()).unread,
    ).toEqual(['chap. xii. 5']);
  });

  it('links a relative citation only when anchored, and reports it unlinked otherwise', () => {
    const titles = (text: string, start = Option.none<{ book: number; chapter: number }>()) => {
      const reading = readCitations(text, start);
      return [
        reading.citations.map((citation) => citation.title),
        reading.unlinked.map((entry) => entry.printed),
      ];
    };
    expect(titles('Verse 3.', at(1, 1))).toEqual([['Genesis 1:3'], []]);
    expect(titles('Verse 3.')).toEqual([[], ['Verse 3']]);
    expect(titles('Rom. 5:1. Verse 3.')).toEqual([['Romans 5:1'], ['Verse 3']]);
    expect(titles('Rom. 5:1. Isaiah says the same. Verse 3.')).toEqual([
      ['Romans 5:1'],
      ['Verse 3'],
    ]);
    expect(
      titles('Rom. 5:1. “And the ten horns out of this kingdom are ten kings.” Verse 3.'),
    ).toEqual([['Romans 5:1'], ['Verse 3']]);
    expect(titles('Key-verse, 3:11.')).toEqual([[], ['3:11']]);
    expect(titles('the people.”-9:1, 2.')).toEqual([[], ['9:1, 2']]);
  });

  it('reads a Roman chapter with no verse after a book as the whole chapter, written in Arabic', () => {
    const read = (text: string) => {
      const reading = readCitations(text, Option.none());
      return [
        reading.nodes
          .map((node) => {
            if (node._tag === 'Text') return node.text;
            if (node._tag === 'ScriptureRef')
              return `[${node.children.map((child) => Option.getOrElse(Option.liftPredicate(child, (at) => at._tag === 'Text').pipe(Option.map((at) => at.text)), () => '')).join('')}|${node.title}]`;
            return '';
          })
          .join(''),
        reading.unread,
        reading.citations.filter((citation) => citation.converted).length,
      ];
    };
    const table: readonly (readonly [string, string, readonly string[], number])[] = [
      ['Read Ps. xxiii. and rest.', 'Read [Psalm 23|Psalms 23:1] and rest.', [], 1],
      [
        'Read the whole of Deut. xxx. There',
        'Read the whole of [Deuteronomy 30|Deuteronomy 30:1]. There',
        [],
        1,
      ],
      ['in Acts ix., we are told', 'in [Acts 9|Acts 9:1], we are told', [], 1],
      ['thy fellows. Ps. xlv.', 'thy fellows. [Psalm 45|Psalms 45:1].', [], 1],
      ['(Lev. xvi.), an', '([Leviticus 16|Leviticus 16:1]), an', [], 1],
      ['seen. 2 Chron. xxvi.', 'seen. [2 Chronicles 26|2 Chronicles 26:1].', [], 1],
      ['Job xxiii. 10; John xiv. And', '[Job 23:10|Job 23:10]; [John 14|John 14:1]. And', [], 2],
      [
        'the mark. Eze. viii., ix. In',
        'the mark. [Ezekiel 8|Ezekiel 8:1], [9|Ezekiel 9:1]. In',
        [],
        2,
      ],
      ['Isa. liii., liv., and more', '[Isaiah 53|Isaiah 53:1], [54|Isaiah 54:1], and more', [], 2],
      ['Ps. 23 and', '[Ps. 23|Psalms 23:1] and', [], 0],
      ['Isa. xl.-xlvi. tell', 'Isa. xl.-xlvi. tell', ['Isa. xl.-xlvi.'], 0],
      ['Ps. cli. and', 'Ps. cli. and', ['Ps. cli.'], 0],
      ['Mark xx. and', 'Mark xx. and', ['Mark xx.'], 0],
      ['Mark I said', 'Mark I said', [], 0],
      ['John C. Smith', 'John C. Smith', [], 0],
      ['Job I am', 'Job I am', [], 0],
      ['Acts I. Then', 'Acts I. Then', [], 0],
      ['Charles I. reigned', 'Charles I. reigned', [], 0],
      ['Job civil. no', 'Job civil. no', [], 0],
      ['Book iii.) says', 'Book iii.) says', [], 0],
    ];
    expect(table.map(([text]) => read(text))).toEqual(
      table.map(([, stored, unread, converted]) => [stored, unread, converted]),
    );
  });

  it('reports a relative citation that only follows an explicit one with the verse it suggests, and links it once its place is declared', () => {
    const candidates = (text: string) =>
      readCitations(text, Option.none()).unlinked.map((entry) => [
        entry.printed,
        Option.getOrElse(entry.candidate, () => ''),
      ]);
    expect(candidates('Dan. 8:13. Then verse 14 and chap. 9:25.')).toEqual([
      ['verse 14', 'Daniel 8:14'],
      ['chap. 9:25', 'Daniel 9:25'],
    ]);
    expect(candidates('Rom. 5:1. Isaiah says the same. Verse 3.')).toEqual([['Verse 3', '']]);
    expect(
      readCitations('Dan. 8:13. Then verse 14.', Option.none(), [
        { printed: 'verse 14', place: { book: 27, chapter: 8 } },
      ]).citations.map((citation) => citation.title),
    ).toEqual(['Daniel 8:13', 'Daniel 8:14']);
    expect(
      readCitations('Verse 13. Rom. 5:1. Verse 3.', at(27, 8)).citations.map(
        (citation) => citation.title,
      ),
    ).toEqual(['Daniel 8:13', 'Romans 5:1']);
  });

  it('reports each relative form it does not link, so none is missed silently', () => {
    const reported = (text: string) =>
      readCitations(text, Option.none()).unlinked.map((entry) => entry.printed);
    expect(reported('between the 13th and 14th verses of Revelation 6')).toEqual([
      '13th and 14th verses',
    ]);
    expect(reported('He translates the 5th verse of ch 1. thus')).toEqual(['5th verse']);
    expect(reported('The 15th v. interprets the 1st v. and')).toEqual(['15th v.', '1st v.']);
    expect(reported('In the eighth chapter of 1 Kings we')).toEqual(['eighth chapter of 1 Kings']);
    expect(reported('Also 21 chap. and 34.')).toEqual(['21 chap.']);
    expect(reported('John 14 to 16 chap. This')).toEqual(['16 chap.']);
    expect(reported('in 14 Rev. Babylon must fall')).toEqual(['14 Rev.']);
    expect(reported('show that chapters 53 to 59. are')).toEqual(['chapters 53 to 59']);
    expect(reported('described in Chaps. 36 - 39. -')).toEqual(['Chaps. 36 - 39']);
    expect(reported('in John 13. 14. 15. and 16. chapters, used')).toEqual([
      '13. 14. 15. and 16. chapters',
    ]);
    expect(
      reported('Chapter 53. the passion; 54. the New Jerusalem; and 57. the apostasy'),
    ).toEqual(['Chapter 53', '54.', '57.']);
    expect(reported('will flow. 22, “And he shewed me a pure river')).toEqual(['22,']);
    expect(reported('Key-verse, 6.-Like Paul’s')).toEqual(['Key-verse, 6']);
    expect(readCitations('in chap. lxii: “Thou shalt', Option.none()).unread).toEqual([
      'chap. lxii',
    ]);
  });

  it('reads a list of chapters joined by ", and", and a chapter before its quotation', () => {
    expect(
      readCitations('Daniel 7 and 12, and Revelation 9, 12, and 13.', Option.none()).citations.map(
        (citation) => citation.title,
      ),
    ).toEqual([
      'Daniel 7:1',
      'Daniel 12:1',
      'Revelation 9:1',
      'Revelation 12:1',
      'Revelation 13:1',
    ]);
    expect(
      readCitations(
        'speaks particularly in Leviticus 16: “And the Lord said',
        Option.none(),
      ).citations.map((citation) => citation.title),
    ).toEqual(['Leviticus 16:1']);
    expect(
      readCitations('- Ver. 9: “I pray for them', at(43, 17)).citations.map(
        (citation) => citation.title,
      ),
    ).toEqual(['John 17:9']);
  });

  it('reads a table by rows and cells, a ditto from its column above', () => {
    const table = readTable(
      'Hosea 1:10\tthe Gentiles\tRomans 9:25\n” 3:5\tReturn\tMatthew 2:15',
      noBible,
    );
    expect(table.citations.map((citation) => [citation.title, citation.start])).toEqual([
      ['Hosea 1:10', 0],
      ['Romans 9:25', 24],
      ['Hosea 3:5', 38],
      ['Matthew 2:15', 49],
    ]);
  });

  it('reads a relative verse from the one chapter the words before it quote', () => {
    const bible = bibleOf([
      { book: 1, chapter: 5, verse: 9, text: '9 And Enos lived ninety years, and begat Cainan:' },
      {
        book: 1,
        chapter: 1,
        verse: 9,
        text: '9 And God said, Let the waters under the heaven be gathered',
      },
      {
        book: 27,
        chapter: 7,
        verse: 24,
        text: 'And the ten horns out of this kingdom are ten kings that shall arise',
      },
    ]);
    const titles = (text: string) =>
      readCitations(text, Option.none(), [], bible).citations.map((citation) => citation.title);
    expect(titles('Gen. 1:1. “And Enos lived ninety years, and begat Cainan.” v. 9.')).toEqual([
      'Genesis 1:1',
      'Genesis 5:9',
    ]);
    expect(titles('“And the ten horns out of this kingdom are ten kings.” Verse 24.')).toEqual([
      'Daniel 7:24',
    ]);
    expect(
      titles('Dan. 7:1. “And the ten horns out of this kingdom are ten kings.” Verse 25.'),
    ).toEqual(['Daniel 7:1']);
  });
});

describe('a relative chapter is never a people’s or another work’s', () => {
  const relative = (text: string) =>
    readCitations(text, Option.none())
      .citations.filter((citation) => citation.relative)
      .map((citation) => citation.title);

  /** BRHC89 22.11 as the page prints it: Gibbon’s note, which opens on "the Romans". */
  const GIBBON =
    '“The empire of the Romans filled the world; and when that empire fell into the hands of a single person, the world became a safe and dreary prison for his enemies. ‘Wherever you are,’ said Cicero to the exiled Marcellus, ‘remember that you are equally within the power of the conqueror.’”—Gibbon’s Decline and Fall of the Roman Empire, chap. 3, par. 37.';

  it('takes no people for a book', () => {
    for (const text of [
      GIBBON,
      'In this vision of Daniel’s we have brought into view, by the representation of four great beasts, four great kingdoms. Daniel 7:3: “And four great beasts came up from the sea, diverse from one another.” Now read Daniel 7:17: “These great beasts, which are four, are four kings, which shall arise out of the earth:” and verse 23: “Thus he said, The fourth beast shall be the fourth kingdom upon earth, which 34 shall be diverse from all kingdoms and shall devour the whole earth, and shall tread it down, and break it in pieces.” Can it be possible that this learned man can call this fourth beast Antiochus? How can the Syrian kingdom be called “diverse from all kingdoms?” It arose in the same manner as the other three, out of Alexander’s kingdom. Antiochus never added either of the other three kingdoms to his; although he calculated to unite Egypt with his own; yet the Romans prevented it. [Rol., Book 18, chap. 2, sec. 2.] “And shall devour the whole earth, and shall tread it down, and shall break it in pieces.”',
      'The Latin kingdom, was the kingdom of Rome, or the Roman government in its pagan form. For, about the time paganism ceased in the Roman empire, the Latin language ceased to be spoken as a living language; and the Latin kingdom might be said to expire. When did the number of his name begin and end? I answer, it began when the Roman government first commenced its union with the church. The first league between the people of 184 God and the Latin government, took effect at the time when Bacchiades, a Grecian general, left off, at the command of the Romans, to trouble the Jews, B. C. one hundred and fifty-eight years. (See chapter 3. on Daniel 11:23, One hundred and fifty-eight years from six hundred and sixty-six, will leave, after Christ, five hundred and eight years. At the expiration of that time, the paganism of Rome disappeared, and the Roman government has from that year, been a professed Christian government.',
      'We have see',
      'It was the first league ever made between the Jews and Romans. See chap. 10.',
      'He sent to the Phoenicians and Romans; see chap. 5.',
      'The Hebrews of that age kept it; see chap. 4.',
      'The Jews rejected him; chap. 3.',
      'Paul preached to the Corinthians, chap. 2.',
      'The kings of Judah did evil; chap. 21.',
      'The Acts of the apostles were many; chap. 2.',
    ])
      expect([text.slice(0, 40), relative(text)]).toEqual([text.slice(0, 40), []]);
  });

  it('reads a book named as a book, and Paul’s readers as his letter', () => {
    const rows: readonly (readonly [string, string[]])[] = [
      ['Paul writes in the epistle to the Romans, chap. 3, that all have sinned.', ['Romans 3:1']],
      ['This is shown in Romans, chapter 3.', ['Romans 3:1']],
      ['So we read in the book of Hebrews, chap. 11.', ['Hebrews 11:1']],
      ['Paul, in Hebrews, chap. 4, speaks of a rest.', ['Hebrews 4:1']],
      ['The vision of Daniel, chap. 7, shows four beasts.', ['Daniel 7:1']],
      ['The prophecy of Daniel speaks of the sanctuary in chap. 8.', ['Daniel 8:1']],
      [
        'This same Apostle tells the Romans “that Christ is the end of the law for righteousness to every one that believeth.” 10:4',
        ['Romans 10:4'],
      ],
      [
        'Christ having been set forth, crucified among them, it was easy for the Galatians to understand the words of chapter 2:20: “I am crucified with Christ.” When he was set forth, crucified among them, it was easy enough for all who were willing, to be crucified with him.',
        ['Galatians 2:20'],
      ],
      ['Then the Galatians were bewitched, as we read in chap. 3.', ['Galatians 3:1']],
      ['The Ephesians and Colossians alike heard it; see chap. 2.', ['Colossians 2:1']],
    ];
    for (const [text, titles] of rows) expect([text, relative(text)]).toEqual([text, titles]);
  });

  it('takes no chapter of another work for Scripture, and a book named after the work still reads', () => {
    for (const text of [
      GIBBON,
      '2. “The empire of the Romans filled the world, and when that empire fell into the hands of a single person, the world became a safe and dreary prison for his enemies. The slave of imperial despotism, whether he was condemned to drag his gilded chain in Rome and the Senate, or to wear out a life of exile on the barren rock of Seriphus, or the frozen banks of the Danube, expected his fate in silent despair. To resist was fatal, and it was impossible to fly. On every side he was encompassed with a vast extent of sea and land, which he could never hope to traverse without being discovered, seized, and restored to his irritated master. Beyond the frontiers his anxious view could discover nothing except the ocean, inhospitable deserts, hostile tribes of barbarians, of fierce manners and unknown language, or dependent kings, who would gladly purchase the emperor’s protection by the sacrifice of an obnoxious fugitive. ‘Wherever you are,’ said Cicero to the exiled Marcellus, ‘remember that you are equally within the power of the conqueror.’”—Gibbon. 1[Page 320] “Decline and Fall of the Roman Empire,” chap 3, par. 37.',
      'Having taken us down through the secular events of the empire to the end of the seventy weeks, the prophet, in verse 23, takes us back to the time when the Romans became directly connected with the people of God by the Jewish league, B. C. 161; from which point we are then taken down in a direct line of events to the final triumph of the church, and the setting up of God’s everlasting kingdom. The Jews, being grievously oppressed by the Syrian kings, sent an embassy to Rome, to solicit the aid of the Romans, and to join themselves in “a league of amity and confederacy with them.” 1 Mac. 8; Prideaux, II, 166; Josephus’s Antiquities, book 12, chap. 10, sec. 6. The Romans listened to the request of the Jews, and granted them a decree, couched in these words: —',
      'As yet, but little reference has been made to the people of God, or the Jews, except the breaking of the prince of the covenant. The angel is now about to give their connection with the Romans, the power which was to continue, to the end, to oppress them. The first league ever made between the Jews and Romans, was that related by Josephus, (Ant. b. 12. chap. 10.) to which the reader is referred. The Grecians were at war with the Jews, and greatly oppressed and afflicted them. Bacchiades, a Grecian general, left off to trouble the Jews, at the command of the Romans, after this league. And, after this, the Grecians never more returned to vex and trouble the Jews. The time when Bacchiades thus left off to trouble them, was B. C. 158. From that time the Romans began to work deceitfully, and gradually to gain an ascendency over the Jews, until at length they became tributary to Rome, and were governed by high priests and: kings appointed by the Roman government. “For he shall come up, and become strong with a small people.” Rome was, in its beginning, a small republican people, 73 but about the time of this league, they had become the most formidable of any nation then in existence, and all kingdoms stood in fear of them.',
      'Augsburg had been fixed upon as the place of trial, and the Reformer set out on foot to perform the journey thither. Serious fears were entertained in his behalf. Threats had been made openly that he would be seized and murdered on the way, and his friends begged him not to venture. They 135 even entreated him to leave Wittenberg for a time and find safety with those who would gladly protect him. But he would not leave the position where God had placed him. He must continue faithfully to maintain the truth, notwithstanding the storms that were beating upon him. His language was: “I am like Jeremiah, a man of strife and contention; but the more their threats increase, the more my joy is multiplied.... They have already destroyed my honor and my reputation. One single thing remains; it is my wretched body: let them take it; they will thus shorten my life by a few hours. But as for my soul, they cannot take that. He who desires to proclaim the word of Christ to the world, must expect death at every moment.”—Ibid., b. 4, ch. 4.',
      'The trial was to take place at Augsburg, and the Reformer set out on foot. There had been threats that he would be murdered on the way, and his friends begged him not to go. But he said, “I am like Jeremiah, a man of strife and contention; but the more their threats increase, the more my joy is multiplied.... They have already destroyed my honor and my reputation.... As for my soul, they cannot take that. Whoever wants to proclaim the word of Christ to the world must expect death at every moment.”17J. H. Merle D’Aubigné, History of the Reformation of the Sixteenth Century, book 4, chapter 4.',
      '“We have also gratifying intelligence to communicate to you relative to unity of judgment on the subject of the most holy feast of Easter; for this point also has been happily settled through your prayers; so that all the brethren in the East who have heretofore kept this festival when the Jews did, will henceforth conform to the Romans and to us, and to all who from the earliest time have observed our period of celebrating Easter.” 18[Page 484] Socrates’s “Ecclesiastical History,” book i. chap 9.',
      '8. Diocletian and Maximian also established each a court and a ceremonial modeled upon that of the king of Persia. Whoever would address the emperor must pass a succession of guards and officers, and “when a subject was at last admitted to the imperial presence, he was required, whatever might be his rank, to fall prostrate on the ground, and to adore according to the Eastern fashion the divinity of his lord and master.” The two emperors assumed not exactly crowns, but diadems, the first that had been worn by Romans since the abolition of the kingly office. “The sumptuous robes of Diocletian and his successors were of silk and gold, and it is remarked with indignation that even their shoes were studded with precious stones.” 3[Page 411] Id., chap 13, par. 28.',
      'Jerusalem, Fall of, Efforts of Titus to Save the Temple.—Why do you trample upon dead bodies in this temple? and why do you pollute this holy house with the blood of both foreigners and Jews themselves? I appeal to the gods of my own country, and to every god that ever had any regard to this place; (for I do not suppose it to be now regarded by any of them;) I also appeal to my own army, and to those Jews that are now with me, and even to yourselves, that I do not force you to defile this your sanctuary; and if you will but change the place whereon you will fight, no Roman shall either come near your sanctuary, or offer any affront to it; nay, I will endeavor to preserve you your holy house, whether you will or not.—Appeal of Titus to Jews, in “Wars of the Jews,” Josephus, book 6, chap. 2, par. 4.',
      '“Among the historians, the first place is due to Matthew Paris, a writer of the highest merit, both in point of knowledge and prudence.” 3Maclaine’s Mosheim, cent. xiii, part ii, chap 1, sect. 5.',
      'Advent, Second, Message of Revelation 14; Sir Isaac Newton on Last Reform Movement.—For as the few and obscure prophecies concerning Christ’s first coming were for setting up the Christian religion, which all nations have since corrupted; so the many and clear prophecies concerning the things to be done at Christ’s second coming, are not only for predicting but also for effecting a recovery and re-establishment of the long-lost truth, and setting up a kingdom wherein dwells righteousness.—“Observations upon the Prophecies of Daniel and the Apocalypse of St. John,” Sir Isaac Newton, part II, chap. 1, p. 252. London: J. Darby and T. Browne, 1733.',
      '“It is manifest, therefore, that we should look upon the bishop even as we would upon the Lord himself.” “It is well to reverence both God and the bishop. He who honors the bishop has been honored of God; he who does anything without the knowledge of the bishop, does (in reality) serve the devil.”—Ignatius. 11[Page 401] “Epistle to the Ephesians,” chap 6, and “To the Smyrnaeans,” chap 9.',
      '40. “The Roman ceremonial worship was very elaborate and minute, applying to every part of daily life. It consisted in sacrifices, prayers, festivals, and the investigations by auguries and haruspices, of the will of the gods and the course of future events. The Romans accounted themselves an exceedingly religious people, because their religion was so intimately connected with the affairs of home and State .... Thus religion everywhere met the public life of the Roman by its festivals, and laid an equal yoke on his private life by its requisition of sacrifices, prayers, and auguries. All pursuits must be conducted according to a system carefully laid down by the College Pontiffs .... If a man went out to walk, there was a form to be recited; if he mounted his chariot, another.”—James Freeman Clarke. 11[Page 357] “Ten Great Religions,” chap 7, sec. iii, pars. 1, 4.',
      'Josephus justly takes notice in the cases of Samuel, Antiq. B. V. ch. 4. sect. 1, and Daniel, Antiq. B. X. ch. 11. sect. 3.',
    ])
      expect([text.slice(-60), relative(text)]).toEqual([text.slice(-60), []]);
    const rows: readonly (readonly [string, string[]])[] = [
      [
        'That Popery is the power denoted by the “little horn” of Daniel 7. is clear, inasmuch as the description of it will apply to no other power. No Daguerreotype likeness can agree 84 better with the original than this description does with Popery. Nearly all Protestant writers on the prophecies (excepting a few who have recently written with the avowed design of opposing Mr. Miller’s calculations) agree in the opinion that Popery is intended by this power.-Set: Mr. Dowling’s note, p. 18: and Dr. Clarke on 2 Thessalonians, chap 2.',
        ['2 Thessalonians 2:1'],
      ],
      [
        'Twenty-Three Hundred Days, Apparently the Earliest Works Fixing Common Beginning with Seventy Weeks, b. c. 457.—I have lately seen a small pamphlet, which was first published in America, by the Rev. William E. Davis, South Carolina, and republished in 1818, at Workington in the north of England. This author asserts that the two thousand three hundred days commenced with Daniel’s seventy weeks which are mentioned in chap. 9:24. In this opinion I am constrained to concur.... Having mentioned my obligation to this author, I shall now endeavor to avail myself of the ideas which he has suggested.—“Two Essays on Daniel’s Prophetic Number of Two Thousand Three Hundred Days, and on the Christian’s Duty to Inquire into the Church’s Deliverance,” Archibald Mason (minister of the gospel, Wishawton, Scotland), p. 9. Newburgh: printed from the Glasgow edition, Ward M. Gazlay, 1820. (British Museum Library.)',
        ['Daniel 9:24'],
      ],
      [
        'We now enter upon a prophecy of future events, clothed not in figures and symbols, as in the visions of chapters 2, 7, and 8, but given mostly in plain language. Many of the signal events of the world’s history, from the days of Daniel to the end of the world, are here brought to view. This prophecy, says Bishop Newton, may not improperly be said to be a comment and explanation of the vision of chapter 8; a statement showing how clearly he perceived the connection between that vision and the remainder of the book.',
        ['Daniel 8:1'],
      ],
      ['See Mosheim, cent. xiii, part ii, chap 1. Daniel, chap. 7, agrees.', ['Daniel 7:1']],
    ];
    for (const [text, titles] of rows)
      expect([text.slice(-60), relative(text)]).toEqual([text.slice(-60), titles]);
  });
  it('takes "the" and words that describe the people as the people', () => {
    for (const text of [
      'The legions of the unwarlike Romans were driven back across the river; see chap. 3.',
      'These were the faithful Hebrews of that age; see chap. 4.',
    ])
      expect([text, relative(text)]).toEqual([text, []]);
    expect(relative('as he does in the book of Hebrews, he says in chapter 9:1')).toEqual([
      'Hebrews 9:1',
    ]);
  });

  it('takes an epistle to a people by another writer than a Bible writer for that writer’s', () => {
    for (const text of [
      '“He comes as the judge of the living and the dead. His blood will God require of those who do not believe in Him. But He who raised Him up from the dead wilt raise up us also, if we do His will and walk in His commandments, and love what He loved.” 4242) The Epistle of Polycarp to the Philippians, chap. 2, in ANF, vol. 1, p. 33. (Italics supplied.',
      'In common with Polycarp, 32The Epistle of Polycarp to the Philippians, chap. 2, in ANF, vol. 1, p. 33; Eusebius, Church History, book 4, chap 15, in NPNF, d series, vol. 1, pp. 188-193. Justin believed that eternal life is obtained through Jesus Christ, for he set forth in his Dialogue a clear statement that the soul is not in its own nature immortal. 33Justin, Dialogue With Trypho, chaps. 5, 6 in ANF vol. 1, pp. 197 198. Immortality through Christ was clearly the animating hope of the primitive Christians and the goal of the martyrs. Justin placed the heavenly reward at the time of the resurrection, not considering as Christians those “who say there is no resurrection of the dead, and that their souls, when they die, are taken to heaven.” 34Justin, First Apology, chaps. 18, 20, in ANF, vol. 1, pp. 168-170; Dialogue With Trypho, chaps. 80, 81, in ANF, vol. 1, pp. 239, 240. The subsequent abandonment of this position became a contributing factor to the later repudiation of the advent hope.',
    ])
      expect([text.slice(0, 60), relative(text)]).toEqual([text.slice(0, 60), []]);
    for (const text of [
      'Paul’s Epistle to the Ephesians, chap. 4, speaks of one body.',
      'Clement, in his letter, quotes Ephesians, chap. 4, on the one body.',
    ])
      expect([text, relative(text)]).toEqual([text, ['Ephesians 4:1']]);
  });

  it('takes a book named as a quotation’s source only when the quotation is in it', () => {
    for (const text of [
      'After these strong statements, the reader will doubtless have some curiosity to read a little of this “trash.” Accordingly, we give a few extracts from it. In the epistle to the Ephesians, chapter 1, we find the following:— “On hearing that I came bound from Syria for the common name and hope, trusting through your prayers to be permitted to fight with beasts at Rome, that so by martyrdom I may indeed become the disciple of him ‘who gave himself for us, an offering and sacrifice to God’ (ye hastened to see me).”',
      '“It is manifest, therefore, that we should look upon the bishop even as we would upon the Lord himself.”—Epistle to the Ephesians, chap. 4, 5, 6.',
      'The writer seems to have an idea that only by 109 martyrdom could he be a true disciple of the Lord, and he manifests an unseemly haste for it, which we are sure would not be the case with a holy man who was really expecting martyrdom. On this point we quote again:—“For it is not my desire to act towards you as a manpleaser, but as pleasing God, even as also ye please him. For neither shall I ever have such (another) opportunity of attaining to God; nor will ye, if ye shall now be silent, ever be entitled to the honor of a better work. For if ye are silent concerning me, I shall become God’s; but if you show your love to my flesh, I shall again have to run my race. Pray, then, do not seek to confer any greater favor upon me than that I be sacrificed to God while the alter is still prepared; that, being gathered together in love, ye may sing praise to the Father, through Christ Jesus, that God has deemed me, the bishop of Syria, worthy to be sent for from the East unto the West. It is good to set from the world unto God, that I may rise again to him.”—Epistle to the Romans, chap. 2.',
    ])
      expect([text.slice(-60), relative(text)]).toEqual([text.slice(-60), []]);
    const ignatius = readCitations(
      'The following “great mystery” which this pseudo-Ignatius reveals, shows that the writer was a fit companion for Hermas and the pseudo-Barnabas:— “Now the virginity of Mary was hidden from the prince of this world, as was also her offspring, and the death of the Lord; three mysteries of renown, which were wrought in silence by God. How, then, was he manifested to the world? A star shone forth in heaven above all the other stars, the light of which was inexpressible, while its novelty struck men with astonishment. And all the rest of the stars, with the sun and moon, formed a chorus to this star, and its light was exceedingly great above them all. And there was agitation felt as to whence this new spectacle came, so unlike to everything else (in the heavens). Hence every kind of magic was destroyed, and every bond of wickedness disappeared; ignorance was removed, and the old kingdom abolished, God himself being manifested in human form for the renewal of eternal life. And now that took a beginning which had been prepared by God. Henceforth all things 112 were in a state of tumult, because he meditated the abolition of death.”—Epistle to the Ephesians, chap. 1:9.',
      Option.none(),
    );
    expect([ignatius.citations.map((citation) => citation.title), ignatius.unread]).toEqual([
      [],
      ['Ephesians, chap. 1:9'],
    ]);
    const malachi =
      '“Behold I will send you Elijah the Prophet, before the coming of the great and dreadful day of the Lord.”—Malachi, ch. 4.';
    const bible = bibleOf([
      {
        book: 39,
        chapter: 4,
        verse: 5,
        text: 'Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD:',
      },
    ]);
    expect(
      readCitations(malachi, Option.none(), [], bible).citations.map((citation) => citation.title),
    ).toEqual(['Malachi 4:1']);
    expect(relative(malachi)).toEqual([]);
    const introduced =
      'In the epistle to the Ephesians, chapter 4, we find the following:— “For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish.”';
    const john = bibleOf([
      {
        book: 43,
        chapter: 3,
        verse: 16,
        text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
      },
    ]);
    expect(
      readCitations(introduced, Option.none(), [], john).citations.map(
        (citation) => citation.title,
      ),
    ).toEqual(['Ephesians 4:1']);
    expect(relative(introduced)).toEqual([]);
    for (const text of [
      'In the epistle to the Ephesians, chapter 4, we read: “It is manifest, therefore, that we should look upon the bishop even as we would upon the Lord himself.”',
      '“It is manifest, therefore, that we should look upon the bishop even as we would upon the Lord himself,” says the epistle to the Ephesians, chap. 4.',
    ])
      expect([text, relative(text)]).toEqual([text, ['Ephesians 4:1']]);
  });

  it('takes a chapter after a volume of another work for that work’s', () => {
    const text =
      'The rabbis of Josephus’ time believed that Rome was the power which was to be superseded by the Messiah’s kingdom. They derived this from the book of Daniel, and also from the popular tradition of the sixth millennium of the world, as the kingdom of God, with the Messiah appearing in the fifth millennium. This expectation increased from the second quarter of the first century, and especially after the destruction of the temple in A.D. 70, and on into the second century. There was “a widespread tradition” that “Rome was the fourth and last empire that subdued Palestine,” that “salvation would come upon 203 the fall of Rome,” and “that the Messianic era would be ushered in at the beginning of the fifth chiliad or during that period.” 35Joseph Sarachek, The Doctrine o the Messiah in Medieval Jewish Literature, p 11, 13; see also Abba Hillel Silver, A History of Messianic Speculation in Israel, pp. 5, 6, 21-23, Two first-century rabbis are mentioned in the treatment of later Jewish interpretation in Volume II, chapter 8.';
    expect(relative(text)).toEqual([]);
  });
});
