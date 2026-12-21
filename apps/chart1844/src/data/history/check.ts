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

/** Every place a phrase stands as a name: not in a Scripture citation, nor in the title of a book or newspaper. */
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

/** A passage as a citation: "Revelation 9:13-14". */
export const cited = (passage: Passage): string => {
  const chapter = `${passage.book} ${passage.chapter}`;
  if (passage.precision === 'verse') return `${chapter}:${passage.verse}`;
  if (passage.precision === 'range') return `${chapter}:${passage.from}-${passage.to}`;
  return chapter;
};
