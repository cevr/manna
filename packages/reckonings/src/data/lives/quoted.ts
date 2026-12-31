import { Option, Schema } from 'effect';

import type { Quote, Scripture, Work } from '../../schema.ts';
import { present, unless } from './check.ts';
import { isWholeClause } from './line/grounds.ts';
import { isFields, type Fields } from './records.ts';

/**
 * Who speaks in a paragraph whose book is another man's: a letter a paper prints, or an extract. `words` are what the
 * paragraph `at` prints of him, as his signature, the heading or the editor's note.
 */
export const speakers: ReadonlyArray<{
  readonly work: string;
  readonly ref: string;
  readonly by: string;
  readonly name: string;
  readonly at: string;
  readonly words: string;
}> = [
  {
    work: 'mwv1',
    ref: 'MWV1 244.1',
    by: 'James Ferguson',
    name: 'Ferguson',
    at: 'MWV1 244',
    words: 'EXTRACT FROM FERGUSON’S ASTRONOMY',
  },
  {
    work: 'review-1856-vol7',
    ref: 'ARSH January 10,  1856, page 114.1',
    by: 'Hiram Edson',
    name: 'Edson',
    at: 'ARSH January 3,  1856, page 105.6',
    words: 'The following article was received from Bro. Edson',
  },
  {
    work: 'herald-1844-autumn',
    ref: 'HST October 2,  1844, page 69.18',
    by: 'C. S., Advent Herald',
    name: 'C. S.',
    at: 'HST October 2,  1844, page 69.19',
    words: 'are we ready? C. S.',
  },
  {
    work: 'herald-1844-spring',
    ref: 'HST April 3,  1844, page 69.3',
    by: 'Samuel S. Snow',
    name: 'Samuel S. Snow',
    at: 'HST April 3,  1844, page 69.6',
    words: 'New York, Feb. 16, 1844. Samuel S. Snow.',
  },
  {
    work: 'herald-1844-spring',
    ref: 'HST April 3,  1844, page 69.4',
    by: 'Samuel S. Snow',
    name: 'Samuel S. Snow',
    at: 'HST April 3,  1844, page 69.6',
    words: 'New York, Feb. 16, 1844. Samuel S. Snow.',
  },
  {
    work: 'herald-1844-autumn',
    ref: 'HST November 27,  1844, page 123.1',
    by: 'Josiah Litch',
    name: 'Litch',
    at: 'HST November 27,  1844, page 122',
    words: 'Letter from Br. J. Litch',
  },
];

/** The printed verses that begin or end inside a clause, or stop before a "but not", each read whole beside its verse. */
export const cuts: ReadonlyArray<Scripture> = [
  {
    ref: 'Joshua 24:29',
    text: 'Joshua the son of Nun, the servant of the LORD, died, [being] an hundred and ten years old.',
  },
  {
    ref: 'Genesis 8:13',
    text: 'in the six hundredth and first year, in the first [month], the first [day] of the month, the waters were dried up from off the earth',
  },
  {
    ref: 'Judges 10:8',
    text: 'eighteen years, all the children of Israel that [were] on the other side Jordan',
  },
  {
    ref: 'Acts 13:20',
    text: 'he gave [unto them] judges about the space of four hundred and fifty years, until Samuel the prophet.',
  },
  {
    ref: 'Acts 13:21',
    text: 'Saul the son of Cis, a man of the tribe of Benjamin, by the space of forty years.',
  },
  {
    ref: '1 Kings 6:1',
    text: 'in the four hundred and eightieth year after the children of Israel were come out of the land of Egypt',
  },
  { ref: 'Judges 9:1', text: 'And Abimelech the son of Jerubbaal went to Shechem' },
  { ref: 'Judges 10:1', text: 'And after Abimelech there arose to defend Israel Tola' },
  {
    ref: 'Judges 10:8',
    text: 'And that year they vexed and oppressed the children of Israel: eighteen years, all the children of Israel that [were] on the other side Jordan',
  },
  { ref: '1 Samuel 10:21', text: 'the tribe of Benjamin' },
  { ref: '1 Samuel 10:21', text: 'Saul the son of Kish was taken' },
  { ref: '2 Kings 8:25', text: 'did Ahaziah the son of Jehoram king of Judah begin to reign.' },
  {
    ref: '2 Kings 25:4',
    text: 'And the city was broken up, and all the men of war [fled] by night',
  },
  {
    ref: '1 Kings 16:31',
    text: 'he took to wife Jezebel the daughter of Ethbaal king of the Zidonians, and went and served Baal',
  },
  { ref: '1 Kings 16:29', text: 'reigned over Israel in Samaria twenty and two years.' },
  { ref: '2 Kings 15:17', text: 'ten years in Samaria.' },
  { ref: 'Ezra 3:2', text: 'Zerubbabel the son of Shealtiel' },
  { ref: 'Haggai 1:1', text: 'Zerubbabel the son of Shealtiel, governor of Judah' },
  { ref: 'Luke 3:23', text: 'the son of Joseph, which was [the son] of Heli,' },
  { ref: 'Matthew 1:6', text: 'David the king begat Solomon' },
  { ref: '2 Chronicles 29:30', text: 'with the words of David, and of Asaph the seer.' },
  { ref: '1 Kings 11:29', text: 'the prophet Ahijah the Shilonite found him in the way' },
  {
    ref: '2 Kings 23:15',
    text: 'the altar that [was] at Bethel, [and] the high place which Jeroboam the son of Nebat, who made Israel to sin, had made,',
  },
  {
    ref: '2 Kings 18:10',
    text: 'in the sixth year of Hezekiah, that [is] the ninth year of Hoshea king of Israel, Samaria was taken.',
  },
  {
    ref: '2 Kings 17:6',
    text: 'the king of Assyria took Samaria, and carried Israel away into Assyria',
  },
  { ref: 'Matthew 2:1', text: 'Now when Jesus was born in Bethlehem of Judaea' },
  {
    ref: 'Daniel 9:25',
    text: 'from the going forth of the commandment to restore and to build Jerusalem',
  },
  {
    ref: 'Daniel 8:8',
    text: 'when he was strong, the great horn was broken; and for it came up four notable ones toward the four winds of heaven.',
  },
  { ref: 'Daniel 9:26', text: 'shall Messiah be cut off' },
];

const isQuote = Schema.is(
  Schema.Struct({
    work: Schema.String,
    ref: Schema.String,
    by: Schema.String,
    text: Schema.String,
  }),
);
const isScripture = Schema.is(Schema.Struct({ ref: Schema.String, text: Schema.String }));
const within = (record: Fields): ReadonlyArray<Fields> => [
  record,
  ...Object.values(record).filter(isFields).flatMap(within),
];
/** Every quotation in the records, wherever it stands in them. */
export const quotesIn = (from: Fields): ReadonlyArray<Quote> => within(from).filter(isQuote);
/** Every verse in the records, wherever it stands in them. */
export const versesIn = (from: Fields): ReadonlyArray<Scripture> =>
  within(from)
    .filter((each) => isScripture(each))
    .filter((each) => !isQuote(each));

/** Whether a paper is named as its own speaker, with the day of the issue or without: "Signs of the Times, August 1, 1840". */
const isPaper = (work: Work, { by, ref }: Quote): boolean => {
  const [, paper = '', , day = ''] = /^(.+?)(, ([A-Z][a-z]+ \d+, \d{4}))?$/.exec(by) ?? [];
  return (
    /Herald|Signs of the Times/.test(paper) &&
    `${work.title} ${work.author} ${work.yearBasis}`.includes(paper) &&
    ref.replace(/ +/g, ' ').includes(day)
  );
};
/**
 * What is wrong with the names printed beside the quotations: one who is not the author of its book, nor the paper itself,
 * nor read as the speaker of the paragraph; a reading whose words the source has not; and a reading no quotation needs.
 */
export const authorProblems = (
  quotes: ReadonlyArray<Quote>,
  works: ReadonlyMap<string, Work>,
  paragraphs: ReadonlyMap<string, ReadonlyArray<{ readonly text: string }>>,
): ReadonlyArray<string> => [
  ...quotes.flatMap((quote) => {
    const read = speakers.filter((each) => each.ref === quote.ref).map((each) => each.by);
    return Option.match(present(works.get(quote.work)), {
      onNone: () => [`${quote.ref}: no work ${quote.work}`],
      onSome: (work) =>
        unless(
          read.includes(quote.by) ||
            (read.length === 0 && (quote.by === work.author || isPaper(work, quote))),
          `${quote.ref} is ${[...read, work.author][0]}'s, not ${quote.by}'s`,
        ),
    });
  }),
  ...speakers.flatMap(({ ref, by, name, at, words }) => [
    ...unless(
      (paragraphs.get(at) ?? []).some((each) => each.text.includes(words)),
      `${at}: not word for word: ${words}`,
    ),
    ...unless(
      by.includes(name) && words.toLowerCase().includes(name.toLowerCase()),
      `${ref}: "${words}" does not name ${by}`,
    ),
    ...unless(
      quotes.some((quote) => quote.ref === ref),
      `${ref}: no quotation needs its speaker`,
    ),
  ]),
];

const DENIED = /^[,;:.]? ?but\b[^,;:.?]*\b(?:not|no|never|neither|nor)\b/;
const bare = (text: string) => text.replace(/[¶‹›]/g, '').trim();
/** Whether a verse is printed from clause to clause, its last mark kept or left, and does not stop before a "but not". */
export const isCutAtMarks = (verse: string, text: string): boolean => {
  const [whole, words] = [bare(verse), bare(text)];
  const rest = whole.slice(whole.indexOf(words) + words.length);
  return (
    (isWholeClause(whole, words) || isWholeClause(whole, words.replace(/[,;:.?]$/, ''))) &&
    !DENIED.test(rest)
  );
};
/** What is wrong with the cut of the printed verses: one cut inside a clause that was not read so, and a reading no verse needs. */
export const cutProblems = (
  scriptures: ReadonlyArray<Scripture>,
  verses: ReadonlyMap<string, string>,
): ReadonlyArray<string> => {
  const keyOf = ({ ref, text }: Scripture) => `${ref}: "${text}"`;
  const cut = new Set(
    scriptures.filter((each) => !isCutAtMarks(verses.get(each.ref) ?? '', each.text)).map(keyOf),
  );
  const read = new Set(cuts.map(keyOf));
  return [
    ...[...cut].filter((key) => !read.has(key)).map((key) => `${key} is cut inside a clause`),
    ...[...read].filter((key) => !cut.has(key)).map((key) => `${key}: no printed verse is cut so`),
  ];
};
