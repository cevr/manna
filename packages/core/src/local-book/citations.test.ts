import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';

import { bibleOf, placeOf, readCitations, readTable } from './citations.js';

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
    const table = readTable('Hosea 1:10\tthe Gentiles\tRomans 9:25\n” 3:5\tReturn\tMatthew 2:15');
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
