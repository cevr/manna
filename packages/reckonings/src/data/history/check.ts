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
    'Story of the Seer of Patmos',
    'True Wesleyan',
    '(?:Tennessee|National) Baptist',
    'The Congregationalist, (?:January|February|March|April|May|June|July|August|September|October|November|December)',
    'Travels in (?:[A-Z][a-z]+, )*(?:and )?[A-Z][a-z]+',
    'New England',
    'English America',
    'International Sabbath',
    'Charles Beecher',
    "Turk[\u2019']s Islands",
    '(?:Hilary|Martin) of [A-Z][a-z]+',
    'Independent American Catholic Church',
    '(?:London|Berwick|Vienna|Hamburg|Basel|Christiania), (?:England|Austria|Germany|Switzerland|Norway)',
    '[A-Z][a-z]+, of (?:England|Germany|France|Scotland|Ireland),',
    '[A-Z]\\w+, in (?:the|his) [Ll]ife of [A-Z]\\w+',
    'Vatican (?:copy|manuscript|codex)',
    'To the [A-Z]\\w+ he wrote',
    '[Ee]pistle to the [A-Z]\\w+',
    '\\btranslated [^.]{0,40}into (?:the )?(?:English|German|French|Greek|Latin)(?! [a-z]*(?:territor|camp|land|kingdom|empire|provinc|countr|line|throne))',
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

/** Capitalised words that name nothing beside a name: articles, prepositions, conjunctions, pronouns, auxiliaries and the marks of an era. */
const FUNCTION_WORDS = new Set(
  'The A An And But Or Nor In On At By From To For Of With Under After Before Since During Between Through Following Within Without Upon When While Where Wherever As If That This These Those It He They We His Her Its Their Our My Your All What Who Which Why How Is Are Was Were Did Does Do Had Has Have Let Now Then There Here Thus So Though Although Yet Not No Again Meanwhile Finally Hereafter Likewise Whether Because Until Till Said O BC AD B C D I'.split(
    ' ',
  ),
);
const nameWord = (word = '') => {
  if (FUNCTION_WORDS.has(word.replace(/[’'.]+$/, ''))) return '';
  return word;
};

/**
 * What a name hangs on by "of", where that opens with a capital ("Church of England", "Sketches of Persia"), or the
 * "one", "another" or "a certain" that makes it a stranger's ("one Wesley, a grocer"); nothing where it hangs on neither.
 */
const headOf = (before: string): string => {
  const head = /(?<!\p{L})(\p{Lu}[\p{L}’']*) of (?:the )?$/u.exec(before);
  if (head && nameWord(head[1]) !== '') return head[0];
  return /(?<!\p{L})(?:[Oo]ne|[Aa]nother|[Aa] certain) $/u.exec(before)?.[0] ?? '';
};

/**
 * A phrase with the capitalised word that stands directly before it and the one directly after it, parted from it by
 * a space, a hyphen or a possessive alone ("New England", "Tennessee Baptist", "Beecher’s Life"), or with what
 * it hangs on; nothing where it stands free. A title or a ship's name that is the bare name ("the steamer Egypt") stands
 * free too, so this law cannot see it, and only a reader of the paragraph can.
 */
export const besideAt = (text: string, { from, to }: Stretch): string => {
  const before = nameWord(/(?<!\p{L})(\p{Lu}[\p{L}’'.]*)[ -]$/u.exec(text.slice(0, from))?.[1]);
  const after = /^((?:[’']s?)?[ -])(\p{Lu}[\p{L}’']*)/u.exec(text.slice(to));
  const next = nameWord(after?.[2]);
  const head = headOf(text.slice(0, from));
  if (before === '' && head !== '') return text.slice(from - head.length, to);
  if (before === '' && next === '') return '';
  const start = from - Number(before !== '') * (before.length + 1);
  const end = to + Number(next !== '') * (after?.[0].length ?? 0);
  return text.slice(start, end);
};

const LINK =
  /(?<!\p{L})(\p{Lu}[\p{L}’']*) (of|and|by|under|against|over|in|on|from|to|for|with) (?:the |ancient |all |old |a )*$/u;

/** The words by which a phrase hangs on a capitalised word before it, wherever it stands as a name in a text, with the connective ("Jerusalem by the Roman", by). */
export const linksOf = (
  text: string,
  phrase: string,
): ReadonlyArray<{ readonly words: string; readonly by: string }> =>
  namedAt(text, phrase).flatMap(({ from, to }) => {
    const link = LINK.exec(text.slice(0, from));
    if (!link || nameWord(link[1]) === '') return [];
    return [{ words: text.slice(from - link[0].length, to), by: link[2] ?? '' }];
  });

/** What stands beside a phrase wherever it stands as a name in a text; nothing where one place at least is clear. */
export const besides = (text: string, phrase: string): ReadonlyArray<string> => {
  const pairs = namedAt(text, phrase).map((place) => besideAt(text, place));
  if (pairs.includes('')) return [];
  return pairs;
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

const chapterRuns = new WeakMap<ReadonlyArray<string>, ReadonlyArray<ReadonlyArray<string>>>();

/** The runs of seven words of each verse of a chapter, made once for the chapter whoever quotes it. */
const runsOfVerses = (verses: ReadonlyArray<string>): ReadonlyArray<ReadonlyArray<string>> => {
  const made = chapterRuns.get(verses);
  if (made) return made;
  const runs = verses.map((verse) => runsOf(verse, 7));
  chapterRuns.set(verses, runs);
  return runs;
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
    ...[...runsOfVerses(verses).entries()]
      .filter(([, runs]) => runs.some((run) => held.has(run)))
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
