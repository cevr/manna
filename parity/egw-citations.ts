import texts from './egw-citation-texts.json' with { type: 'json' };
import { picker } from './html.ts';
import type { generator } from './suite.ts';

type Generator = ReturnType<typeof generator>;

/** The texts that the original's own tests read. */
export const TEXTS = texts;

/** Verses that a text can quote, all in the fixture's KJV. */
export const VERSES = [
  'In the beginning God created the heaven and the earth',
  'Unto two thousand and three hundred days; then shall the sanctuary be cleansed',
  'For God so loved the world, that he gave his only begotten Son',
  'but now commandeth all men every where to repent',
  'for the wages of sin is death; but the gift of God is eternal life',
  'Remember the sabbath day, to keep it holy',
] as const;

/** A name of a book as an old writer prints it. */
const nameOf = (pick: ReturnType<typeof picker>): string =>
  pick(
    ...['Gen.', 'Genesis', 'Ex.', 'Exod.', 'Dan.', 'Daniel', 'Isa.', 'Isaiah', 'Matt.', 'Matthew'],
    ...['John', 'Jno.', 'Acts', 'Rom.', 'Romans', 'Heb.', 'Hebrews', 'Rev.', 'Revelation', 'Apoc.'],
    ...[
      'Jude',
      'Obad.',
      'Philem.',
      'Ps.',
      'Psalm',
      'Psa.',
      'Song of Sol.',
      'Cant.',
      'Eze.',
      'Mal.',
    ],
    ...['1 Cor.', 'I Cor.', 'II Kings', '2 Kings', 'III John', '3 Jno.', '1 Thess.', '2 Pet.'],
    ...['Vol.', 'Testimonies', 'Hezekiah', 'Unicornword', 'DAN.', 'dan.', 'ROMANS'],
  );

const ROMAN = [
  'i',
  'ii',
  'iv',
  'vii',
  'ix',
  'xii',
  'xiv',
  'xx',
  'xxiv',
  'xl',
  'cxix',
  'iiii',
  'xcx',
] as const;

/** One sentence that cites, or nearly, in the ways that the citation reader
 *  tells apart. */
const sentence = (g: Generator): string => {
  const pick = picker(g);
  const small = () => String((g.next() % 31) + 1);
  const number = () =>
    pick(small, small, small, () => pick('0', '99', '150', '151', '200', '1844'))();
  const dash = () => pick('-', '-', '–', ' - ', ' – ');
  const more = (): string =>
    pick(
      () => '',
      () => '',
      () => `${dash()}${number()}`,
      () => `, ${number()}`,
      () => `,${number()}, ${number()}`,
      () => ` and ${number()}`,
      () => `, and ${number()}`,
      () => `; ${number()}:${number()}`,
      () => `; ${pick(...ROMAN)}. ${number()}`,
      () => `, ${number()}${dash()}${number()}; ${number()}:${number()}`,
      () => ` and ${number()} years`,
      () => ` and ${number()} or more`,
    )();
  const absolute = () =>
    `${nameOf(pick)} ${number()}${pick(':', ':', ': ', ' : ')}${number()}${more()}`;
  const quoted = () => `${pick('“', '"')}${pick(...VERSES)}${pick('”', '"')}`;
  const relative = () =>
    pick(
      () =>
        `${pick('verse', 'Verse', 'verses', 'ver.', 'Ver.', 'v.', 'vs.', 'vv.', 'Key-verse,')} ${number()}${more()}`,
      () => `${pick('chap.', 'chapter', 'Chap.', 'ch.', 'Ch.')} ${number()}:${number()}${more()}`,
      () => `${pick('chap.', 'chapter', 'Chapter', 'ch.')} ${number()}${pick('', ', 4', ' and 5')}`,
      () => `${number()}:${number()}${more()}`,
      () => `${pick('10th', '3rd', '1st')} ${pick('verse', 'chapter', 'ver.')}`,
      () =>
        `the ${pick('first', 'tenth', 'twentieth')} ${pick('verse', 'chapter')} of ${pick('Daniel', '1 John')}`,
    )();
  const works = () =>
    pick(
      'Gibbon, Decline and Fall,',
      'Josephus, Ant., book',
      '“Early Writings,” p.',
      'Testimony No.',
      'Review and Herald,',
      'Rol. Ancient History, b. xii,',
      "D'Aubigné, vol. 2,",
    );
  const body = pick(
    absolute,
    absolute,
    absolute,
    () => `${absolute()}; ${absolute()}`,
    () => `${absolute()}. ${relative()}`,
    () => `${absolute()} (${relative()})`,
    () =>
      `${nameOf(pick)} ${pick(...ROMAN)}${pick('. ', ', ', '.', ' ')}${pick(number, () => '')()}${more()}`,
    () => `${nameOf(pick)} ${number()}${pick('', ', 7', ' and 9', '; 12, and 13')}`,
    () => `${nameOf(pick)} ${pick('2nd', '7th', '11th')} ${pick('chap.', 'chapter')}`,
    () => `${nameOf(pick)}, ${pick('chap.', 'ch.')} ${number()}:${number()}`,
    relative,
    relative,
    () => `${quoted()} ${relative()}`,
    () => `${relative()}: ${quoted()}`,
    () => `${quoted()}—${absolute()}`,
    () => `${quoted()} — ${pick('Paul', 'Whittier', 'John')}. ${relative()}`,
    () =>
      `${pick('The book of', 'Paul to the', 'the', 'Greeks and', 'the epistle to the', "Clement's epistle to the")} ${pick('Romans', 'Hebrews', 'Daniel', 'Revelation', '1 Corinthians', 'Samuel')}, ${relative()}`,
    () => `${works()} ${number()}, ${number()}:${number()}`,
    () => `${works()} ${relative()}`,
    () =>
      `${relative()} of ${pick('chapter 4', 'the same chapter', 'this year', 'Romans', 'the fifth chapter')}`,
    () => `at ${number()}:${number()} ${pick('P. M.', "o'clock", 'A.M.', 'par. 3')}`,
  )();
  return `${pick('See ', 'Compare ', 'As in ', '(', 'It is written, ', '', 'The words of ')}${body}${pick('.', '.', ')', '?', '; ', ',', '”')}`;
};

/** A paragraph of such sentences. */
export const cited = (g: Generator): string =>
  Array.from({ length: (g.next() % 4) + 1 }, () => sentence(g))
    .join(g.pick(' ', ' ', ' and ', ' The people were glad. '))
    .trim();

const TITLES = [
  ...['Genesis 1:1', 'Daniel 8:13', 'Daniel 11:36', 'Romans 12:3', 'John 9:1', 'John 21:24'],
  ...['Jude 1:14', 'Revelation 21:1', 'Hebrews 5:12', 'Matthew 13:54', 'Isaiah 55:1', 'Mark 8:27'],
  ...['2 John 1:9', 'Exodus 20:8', 'Romans 6:23', 'John 3:16', 'made up', 'Psalms 119:105'],
  ...['1 Corinthians 13:1', 'Acts 17:30', 'Dan 2', 'Rev. 14:6-12', ''],
] as const;

/** One link as a book of the library prints it: its title, its own text, and
 *  the text before and after it. */
export const linked = (g: Generator) => {
  const pick = picker(g);
  const title = pick(...TITLES);
  const number = () => String((g.next() % 40) + 1);
  const joined = () =>
    pick(
      () => `${number()} and ${number()}`,
      () => `${number()}, ${number()}`,
      () => `${number()}-${number()}`,
      () => `${number()}, ${number()}, and ${number()}`,
      () => `${number()}:${number()}${pick('-', '–', ', ', ' and ')}${number()}`,
      () => `${number()}:${number()}; ${number()}:${number()}`,
      number,
    )();
  const printed = pick(
    () => title,
    () => title,
    () => `${title}${pick('-', '–', ', ', '; ', ' and ')}${joined()}`,
    () =>
      `${pick('verse', 'verses', 'vs.', 'vers.', 'versus')} ${joined()}${pick('', '', ' of chapter 9', ' in Romans')}`,
    () => `${pick('ch.', 'chap.', 'chapters', 'Chapter', "chap's", 'Daniel chap.')} ${joined()}`,
    joined,
    () => pick(TEXTS.linked[0] ?? '', ...TEXTS.linked.slice(1)),
    () => `${pick('Jude', 'Obad.', '2 Jno.', 'III John', 'Philem.')} ${joined()}`,
  )();
  const after = pick(
    () => '',
    () => '. The people were glad.',
    () =>
      ` of ${pick('the third chapter', 'chapter 12', 'chap. xii', 'the same chapter', 'Romans 9', 'the ninth of Daniel', 'the chapter before us', 'the chapter before', 'an earlier chapter')}`,
    () => `, compared with Daniel ${number()}:1`,
    () => `: “${pick(...VERSES)}”`,
    () => '1 and more',
    () => ` ${pick(TEXTS.linked[0] ?? '', ...TEXTS.linked.slice(1))}`,
  )();
  const before = pick(
    () => 'We read ',
    () => '',
    () => `“${pick(...VERSES)}” (verse ${number()}). `,
    () => `“${pick(...VERSES)}” verse 23. And `,
  )();
  return { title, printed, before, after };
};
