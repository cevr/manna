import {
  noBible,
  placeOf,
  readCitations,
  type Citation,
  type CitationPlace,
} from '@manna/core/local-book';
import { Option } from 'effect';

export const startOf = (citation: Citation): number => citation.end - citation.printed.length;

/** A paragraph's citations as the transcription holds them: the reader's
 *  linked ones, and each relative one it leaves unlinked read from the
 *  chapter the explicit citation before it names, else from `place`, so
 *  settling compares every citation the page prints whatever anchors it. */
export const readAll = (
  text: string,
  place: Option.Option<CitationPlace>,
): ReturnType<typeof readCitations> => {
  const reading = readCitations(text, place, [], noBible);
  const relative = reading.unlinked.flatMap((entry) => {
    const from = Option.firstSomeOf([
      Option.flatMap(entry.candidate, (title) => placeOf(title.replace(/:\d+$/, ''))),
      place,
    ]);
    if (Option.isNone(from)) return [];
    const found = readCitations(entry.printed, from, [], noBible).citations[0];
    if (!found) return [];
    return [{ ...found, start: found.start + entry.start, end: found.end + entry.start }];
  });
  return {
    ...reading,
    citations: [...reading.citations, ...relative].toSorted((left, right) => left.end - right.end),
  };
};

/** The verses a citation names, as keys. */
const versesKeys = (citation: Citation): readonly string[] => [
  ...citation.verses.map(
    (verse) => `${String(citation.book)}:${String(verse.chapter)}:${String(verse.verse)}`,
  ),
  ...citation.chapters.map((chapter) => `${String(citation.book)}:${String(chapter)}`),
];

const numbersOf = (printed: string): readonly string[] => printed.match(/\d+/g) ?? [];

/** The settled text with each citation printed once, as the page prints it:
 *  a citation whose verses the citations just before it in the same list
 *  already name is taken out with its separator ("Gen. 1:31; 2:1 2:1"), a
 *  number repeated at a list's end goes ("3:3, 4, 4", "11:8-10-10"), OCR's
 *  leftover of the numbers after a citation goes ("Dan. 2:39° 39"), a
 *  degree sign read for a colon is a colon ("Col. 3° 3"), and a chapter and
 *  verse set after a citation with no separator gets the semicolon the page
 *  prints ("1 John 5:1 1:6, 7"). */
export const onceEach = (given: string, place: Option.Option<CitationPlace>): string => {
  let text = given
    .replace(/((?:[1-3] )?[A-Z][a-z]+\.? \d{1,3})°\s?(\d{1,3})(?!\d)/g, '$1:$2')
    .replace(/(?<=\d)(,\s?|-)(\d{1,3})\1\2(?!\d)/g, '$1$2')
    .replace(/(?<=[^\d]|^)(\d{1,3})(,\s?|-)\1(?![\d:])/g, '$1')
    .replace(/(?<![\d:])(\d{1,3}:\d{1,3}(?:[-–]\d{1,3})?)(?:[;,]\s?|\s)\1(?![\d:–-])/g, '$1');
  const citations = readAll(text, place).citations.toSorted((left, right) => left.end - right.end);
  const cuts: { from: number; to: number; text: string }[] = [];
  let seen = new Set<string>();
  let previousEnd = -1;
  for (const citation of citations) {
    const start = startOf(citation);
    const gap = text.slice(Math.max(previousEnd, 0), start);
    const follows = previousEnd >= 0;
    if (!follows || !/^[\s;,.]*$/.test(gap)) seen = new Set();
    const keys = versesKeys(citation);
    if (follows && keys.length > 0 && keys.every((key) => seen.has(key))) {
      cuts.push({ from: previousEnd, to: citation.end, text: '' });
      continue;
    }
    if (follows && /^\s+$/.test(gap) && /^\d/.test(citation.printed))
      cuts.push({ from: previousEnd, to: start, text: '; ' });
    for (const key of keys) seen.add(key);
    const rest = text.slice(citation.end);
    const tail =
      /^(?:\s?[°'‘’:;,.)]*\s?\d{1,5})+(?=[.;,)]?(?:$|\s+(?![1-3]\s|[A-Z])))/.exec(rest)?.[0] ?? '';
    const own = numbersOf(citation.printed);
    const repeats =
      tail.length > 0 &&
      numbersOf(tail).every((number) =>
        own.some((mine) => mine.endsWith(number) || number.endsWith(mine)),
      );
    const next = citations.find((other) => startOf(other) >= citation.end);
    const clear = !next || startOf(next) >= citation.end + tail.length;
    if (repeats && clear)
      cuts.push({ from: citation.end, to: citation.end + tail.length, text: '' });
    previousEnd = citation.end;
  }
  for (const cut of cuts.toSorted((left, right) => right.from - left.from))
    text = `${text.slice(0, cut.from)}${cut.text}${text.slice(cut.to)}`;
  return text.replace(/\s{2,}/g, ' ');
};
