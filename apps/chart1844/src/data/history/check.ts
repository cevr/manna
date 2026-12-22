import { wordCount } from '../../sources.ts';
import type { Passage } from './schema.ts';

const BOOKS =
  'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation|Maccabees';
const CITATION = new RegExp(
  `(?:[123I]{1,3} )?(?:${BOOKS}),? (?:chapters? )?\\d+[:.] ?\\d+(?:[-\u2013, ;and]*\\d+(?:[:.]\\d+)?)*`,
  'g',
);
const TITLE = new RegExp(
  [
    'Decline and Fall of the Roman (?:\\d+ )?Empire',
    '(?:History|Lives|Annals) of (?:the )?(?:[A-Z][a-z]+ )?(?:Popes|Papacy|Reformation|Romanism|Waldenses|Church)',
    'Letters from Constantinople',
    "Thiers[\u2019']s French Revolution",
    'Scenes in French History',
    "Miller[\u2019']s Lectures",
    'Catholic (?:Christian Instructed|World|Review|Mirror|Dictionary|Encyclop\\w+)',
    'New York (?:Tribune|Independent|Times|Herald|Observer|Sun|World|Evangelist)',
    'London (?:Times|Quarterly|Magazine)',
    'United States Magazine',
    'Moniteur Ottoman',
    '\\bin (?:the|his) [Ll]ife of [A-Z]\\w+',
    'Vatican (?:copy|manuscript|codex)',
    'To the [A-Z]\\w+ he wrote',
    '[Ee]pistle to the [A-Z]\\w+',
    '\\btranslated [^.]{0,40}into (?:the )?(?:English|German|French|Greek|Latin)',
    '(?:English|German|French|Greek|Latin) (?:word|language|tongue|breed)',
  ].join('|'),
  'g',
);

/** A run of characters by its first and the one after its last. */
export interface Stretch {
  readonly from: number;
  readonly to: number;
}

const stretchesOf = (text: string, pattern: RegExp): ReadonlyArray<Stretch> =>
  [...text.matchAll(pattern)].map((found) => ({
    from: found.index,
    to: found.index + found[0].length,
  }));

const meet = (left: Stretch, right: Stretch) => left.from < right.to && right.from < left.to;

/** Every place a phrase stands in a text. */
export const placesOf = (text: string, phrase: string): ReadonlyArray<Stretch> => {
  const places: Array<Stretch> = [];
  for (let at = text.indexOf(phrase); at >= 0; at = text.indexOf(phrase, at + 1))
    places.push({ from: at, to: at + phrase.length });
  return places;
};

/** Every place a phrase stands as a name: not in a Scripture citation, nor in the title of a book, newspaper or epistle, nor as a manuscript or a tongue. */
export const namedAt = (text: string, phrase: string): ReadonlyArray<Stretch> => {
  const places = placesOf(text, phrase);
  if (places.length === 0) return places;
  const quoted = [...stretchesOf(text, CITATION), ...stretchesOf(text, TITLE)];
  return places.filter((place) => !quoted.some((other) => meet(place, other)));
};

/** The pairs of claims on one text of which the phrase of one runs into the phrase of the other somewhere in it. */
export const meetings = <Claim>(
  claims: ReadonlyArray<Claim>,
  placed: (claim: Claim) => ReadonlyArray<Stretch>,
): ReadonlyArray<readonly [Claim, Claim]> => {
  const inOrder = claims
    .flatMap((claim, index) => placed(claim).map((place) => ({ ...place, claim, index })))
    .sort((left, right) => left.from - right.from);
  const met = new Map<string, readonly [Claim, Claim]>();
  inOrder.forEach((place, at) => {
    for (const other of inOrder.slice(at + 1)) {
      if (other.from >= place.to) break;
      if (other.index === place.index) continue;
      const [first, second] = [place, other].sort((left, right) => left.index - right.index);
      if (first && second) met.set(first.index + ' ' + second.index, [first.claim, second.claim]);
    }
  });
  return [...met.values()];
};

/** A text of more than thirty pieces parted by anything but a letter, a digit or an apostrophe. */
const OVER_THIRTY = /^[^A-Za-z0-9']*(?:[A-Za-z0-9']+[^A-Za-z0-9']+){30}[A-Za-z0-9']/;

/** Whether a quotation has thirty words at most; its words are counted only where its pieces could be more. */
export const withinThirty = (quote: string): boolean =>
  !OVER_THIRTY.test(quote) || wordCount(quote) <= 30;

/** Whether two phrases of a text are one name: no place of the first stands clear of a place of the second. */
export const oneName = (left: ReadonlyArray<Stretch>, right: ReadonlyArray<Stretch>): boolean =>
  left.every((place) => right.every((other) => meet(place, other)));

const versesOf = (passage: Passage): Stretch => {
  if (passage.precision === 'verse') return { from: passage.verse, to: passage.verse };
  if (passage.precision === 'range') return { from: passage.from, to: passage.to };
  return { from: 1, to: Infinity };
};

/** Whether a passage lies inside what a chapter of a book expounds; one known only by its chapter lies in any part of it. */
export const expoundedIn = (expounds: ReadonlyArray<Passage>, passage: Passage): boolean =>
  expounds.some((part) => {
    if (part.book !== passage.book || part.chapter !== passage.chapter) return false;
    if (passage.precision === 'chapter') return true;
    const [whole, verses] = [versesOf(part), versesOf(passage)];
    return whole.from <= verses.from && verses.to <= whole.to;
  });

const UNITS = 'first|second|third|fourth|fifth|sixth|seventh|eighth|ninth'.split('|');
const TEENS =
  'tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth'.split(
    '|',
  );
const VALUES = new Map<string, number>([
  ...UNITS.map((word, at) => [word, at + 1] as const),
  ...TEENS.map((word, at) => [word, at + 10] as const),
  ['twenty', 20],
  ['twentieth', 20],
  ['thirty', 30],
  ['thirtieth', 30],
  ['forty', 40],
  ['fortieth', 40],
]);
const ORDINAL = `(?:(?:twenty|thirty|forty)[- ](?:${UNITS.join('|')})|twentieth|thirtieth|fortieth|${TEENS.join('|')}|${UNITS.join('|')})`;
const VERSE_SAID = new RegExp(
  `\\b(${ORDINAL}) verse(?: of (?:the )?(?:(${ORDINAL}) chapter|(?:chapter |Daniel |Revelation )?(${ORDINAL}|\\d+)\\b))?`,
  'gi',
);

const ordinal = (words: string): number =>
  words
    .toLowerCase()
    .split(/[- ]/)
    .reduce((sum, word) => sum + (VALUES.get(word) ?? 0), 0);

/** A verse a text gives in words, with its chapter where the words give that too. */
export interface VerseSaid {
  readonly verse: number;
  readonly chapter?: number;
}

/** Every verse a text gives as an ordinal: "the thirty-first verse of the eleventh chapter" is 31 of 11. */
export const versesSaid = (text: string): ReadonlyArray<VerseSaid> =>
  [...text.matchAll(VERSE_SAID)].map(([, verse = '', inWords = '', bare = '']) => {
    const chapter = inWords + bare;
    if (chapter === '') return { verse: ordinal(verse) };
    return { verse: ordinal(verse), chapter: Number(chapter) || ordinal(chapter) };
  });

/** Whether a passage of one verse has its number only from another chapter's verse, or from the last word of a compound ordinal. */
export const misread = (passage: Passage, text: string): boolean => {
  if (passage.precision !== 'verse') return false;
  const said = versesSaid(text);
  const ownChapter = ({ chapter }: VerseSaid) => (chapter ?? passage.chapter) === passage.chapter;
  if (said.some((given) => given.verse === passage.verse && ownChapter(given))) return false;
  return said.some(
    (given) =>
      (given.verse === passage.verse && !ownChapter(given)) ||
      (given.verse > 20 && given.verse % 10 === passage.verse),
  );
};

const wordsOf = (text: string): ReadonlyArray<string> =>
  text
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0);

const runsOf = (text: string, length: number): ReadonlyArray<string> => {
  const words = wordsOf(text);
  return words
    .slice(0, Math.max(0, words.length - length + 1))
    .map((_, at) => words.slice(at, at + length).join(' '));
};

/** The verses of a chapter a text cites by number or quotes seven words running of; a text without any can be put no finer than the chapter. */
export const versesGiven = (
  passage: Passage,
  verses: ReadonlyArray<string>,
  text: string,
): ReadonlyArray<number> => {
  const short = passage.book.slice(0, 3);
  const citation = new RegExp(`\\b${short}(?:[a-z]+|\\.) ${passage.chapter}:(\\d+)`, 'g');
  const held = new Set(runsOf(text, 7));
  return [
    ...[...text.matchAll(citation)].map(([, verse]) => Number(verse)),
    ...[...verses.entries()]
      .filter(([, verse]) => runsOf(verse, 7).some((run) => held.has(run)))
      .map(([at]) => at + 1),
  ];
};

/** A passage as a citation: "Revelation 9:13-14". */
export const cited = (passage: Passage): string => {
  const chapter = `${passage.book} ${passage.chapter}`;
  if (passage.precision === 'verse') return `${chapter}:${passage.verse}`;
  if (passage.precision === 'range') return `${chapter}:${passage.from}-${passage.to}`;
  return chapter;
};
