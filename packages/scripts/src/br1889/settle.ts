/**
 * Every Scripture citation of the transcription settled against the other
 * readings of its page, in the order the orchestrator set (q1, 15 Dec):
 *
 * 1. words: where the answer prints the verse's words, the reading whose
 *    citation names the verses those words are from wins, whatever the vote;
 * 2. vote: else a value three of the four readings hold (copy A's tesseract
 *    and Vision readings, copy B's two of the same printed page) wins;
 * 3. look: else the page image was looked at and the choice is recorded in
 *    `settled.ts`;
 * 4. open: what none of these settles fails the check.
 *
 * A citation is placed in each reading by the letters before it, so OCR's
 * punctuation and spacing do not matter. The transcription (tesseract's
 * reading of copy A, else B) is the text edited: a citation replaced, put
 * where OCR lost it, or taken out.
 */

import {
  noBible,
  placeOf,
  readCitations,
  type Citation,
  type CitationPlace,
} from '@manna/core/local-book';
import { Option } from 'effect';

import { cleanCitations, cleanText, joinLines } from './transcribe.ts';

/** The KJV text of one verse, empty when the KJV has none. */
export type VerseText = (book: number, chapter: number, verse: number) => string;

/** One OCR reading of the pages a paragraph stands on. */
export interface OtherReading {
  readonly name: string;
  readonly text: string;
}

/** A choice made by looking at the page image: on `page`, the citation the
 *  transcription read as `read` ('' for none) is `chosen` ('' for none). */
export interface Look {
  readonly page: number;
  readonly read: string;
  readonly chosen: string;
  /** The citation another reading names at the slot, when the look keeps
   *  none there (a citation a reading set a line away from its print). */
  readonly about?: string;
  /** Words printed right before the citation, when the page has another
   *  citation tesseract reads alike: the look settles only the one they
   *  stand before. */
  readonly near?: string;
  readonly saw: string;
}

/** The rule that settled a citation. */
export type Rule = 'agreed' | 'words' | 'vote' | 'look' | 'open';

/** One settled citation: what the transcription read, what it now prints,
 *  and why. */
export interface Settlement {
  readonly page: number;
  readonly rule: Rule;
  readonly read: string;
  readonly chosen: string;
  readonly readings: readonly string[];
  readonly evidence: string;
  /** Whether a quotation of four words or more stands before the citation,
   *  so its words were held against the verse it names. */
  readonly quoted: boolean;
}

/** A quoted passage whose words do not match the verses its citations name. */
export interface Mismatch {
  readonly page: number;
  readonly cited: string;
  readonly score: number;
  readonly quote: string;
}

interface Folded {
  readonly letters: string;
  readonly at: readonly number[];
}

/** A text's letters, lower-cased, each with its place in the text. */
export const fold = (text: string): Folded => {
  let letters = '';
  const at: number[] = [];
  [...text].forEach((char, index) => {
    if (/[A-Za-z]/.test(char)) {
      letters += char.toLowerCase();
      at.push(index);
    }
  });
  return { letters, at };
};

const keyOf = (citation: Citation): string =>
  `${String(citation.book)}:${citation.verses.map((verse) => `${String(verse.chapter)}.${String(verse.verse)}`).join(',')}`;

/** A citation as one reading has it, placed by the letters before it. */
interface Placed {
  readonly letters: number;
  readonly printed: string;
  readonly key: string;
  readonly citation: Option.Option<Citation>;
  readonly start: number;
  readonly end: number;
}

const startOf = (citation: Citation): number => citation.end - citation.printed.length;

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

/** A paragraph's citations, each with the count of letters before it. */
export const ownCitations = (
  text: string,
  place: Option.Option<CitationPlace>,
): readonly Placed[] => {
  const folded = fold(text);
  const reading = readAll(text, place);
  const lettersBefore = (index: number): number => folded.at.filter((at) => at < index).length;
  const read = reading.citations.map((citation) => ({
    letters: lettersBefore(startOf(citation)),
    printed: citation.printed,
    key: keyOf(citation),
    citation: Option.some(citation),
    start: startOf(citation),
    end: citation.end,
  }));
  const unread = reading.unread.flatMap((printed) => {
    const start = text.indexOf(printed);
    if (start < 0) return [];
    return [
      {
        letters: lettersBefore(start),
        printed,
        key: `unread:${printed}`,
        citation: Option.none<Citation>(),
        start,
        end: start + printed.length,
      },
    ];
  });
  return [...read, ...unread].toSorted((left, right) => left.letters - right.letters);
};

const WINDOW = 16;

/** Every place a run of letters from `own` stands in `other`, moved by
 *  `shift`; tried at a few offsets, since OCR may have misread any one
 *  stretch. */
const hitsOf = (
  own: string,
  other: string,
  offsets: readonly number[],
  shift: (offset: number) => number,
): readonly number[] => {
  const hits = new Set<number>();
  for (const offset of offsets) {
    const window = own.slice(offset, offset + WINDOW);
    if (window.length < WINDOW) continue;
    for (let at = other.indexOf(window); at >= 0; at = other.indexOf(window, at + 1))
      hits.add(at + shift(offset));
  }
  return [...hits];
};

const OFFSETS = [0, 8, 16, 24, 32, 48, 64];

/** The letters of another reading that hold a paragraph: the pair of a hit
 *  of its first letters and a hit of its last whose span is nearest its
 *  own length; a reading that ends before the paragraph would (a copy
 *  that lacks the page the paragraph runs on to) holds none of it. */
const span = (
  own: string,
  other: string,
): Option.Option<{ readonly first: number; readonly last: number }> => {
  const starts = hitsOf(own, other, OFFSETS, (offset) => -offset);
  const ends = hitsOf(
    own,
    other,
    OFFSETS.map((offset) => Math.max(0, own.length - WINDOW - offset)),
    (offset) => own.length - offset,
  );
  const slack = own.length * 0.3 + 20;
  const pairs = starts.flatMap((first) =>
    ends
      .filter((last) => last > first && Math.abs(last - first - own.length) <= slack)
      .map((last) => ({ first, last, off: Math.abs(last - first - own.length) })),
  );
  const best = pairs.toSorted((left, right) => left.off - right.off)[0];
  if (best) return Option.some({ first: Math.max(0, best.first), last: best.last });
  if (starts.length === 1 && (starts[0] ?? 0) + own.length <= other.length + slack)
    return Option.some({
      first: Math.max(0, starts[0] ?? 0),
      last: Math.min(other.length, (starts[0] ?? 0) + own.length),
    });
  if (ends.length === 1)
    return Option.some({ first: Math.max(0, (ends[0] ?? 0) - own.length), last: ends[0] ?? 0 });
  return Option.none();
};

/** The stretch of another reading that holds a paragraph: from its first
 *  letters to the line its last letters end on, and the next line too when
 *  that line is only a citation's numbers (after a colon, or after a comma
 *  that carries a list of verses over the line). */
export const locate = (mine: string, other: string): Option.Option<string> => {
  const own = fold(mine).letters;
  const theirs = fold(other);
  return Option.map(span(own, theirs.letters), ({ first, last }) => {
    const from = theirs.at[first] ?? 0;
    const to = theirs.at[Math.max(first, last - 1)] ?? from;
    const lineEnd = other.indexOf('\n', to);
    const end = Math.max(
      to + 1,
      Math.min(other.length, lineEnd + other.length * Number(lineEnd < 0)),
    );
    const next = other.slice(end + 1).split('\n')[0] ?? '';
    const carry =
      (/^\s*(?:(?:[1-3I]\s+)?[A-Z][a-z]{1,6}[.,]?\s*)?[\w§$&|]{1,4}\s*[:;]/.test(next) &&
        next.length < 40) ||
      (/\d\s*[:;,]\s*$/.test(other.slice(from, end)) &&
        /^\s*[\w§$&|]{1,3}(?:\s*[,–-]\s*[\w§$&|]{1,3})*\s*[.;?]?\s*$/.test(next));
    return other.slice(from, end + Number(carry) * (1 + next.length));
  });
};

/** Another reading's citations in its stretch of the paragraph, each placed
 *  in the transcription's letters; none when the stretch cannot be found or
 *  a citation in it cannot be placed. */
export const otherCitations = (
  mine: string,
  other: string,
  place: Option.Option<CitationPlace>,
): Option.Option<readonly Placed[]> =>
  Option.flatMap(locate(mine, other), (stretch) => {
    const text = cleanCitations(
      cleanText(joinLines(stretch.split('\n').map((line) => line.trim()))),
    );
    const own = fold(mine).letters;
    const folded = fold(text);
    const placed: Placed[] = [];
    for (const citation of readAll(text, place).citations) {
      const before = folded.at.filter((at) => at < startOf(citation)).length;
      const context = folded.letters.slice(Math.max(0, before - 14), before);
      const share = before / Math.max(1, folded.letters.length);
      if (before < 6) {
        placed.push({
          letters: before,
          printed: citation.printed,
          key: keyOf(citation),
          citation: Option.some(citation),
          start: -1,
          end: -1,
        });
        continue;
      }
      const found = nearest(own, context, Math.round(share * own.length));
      if (Option.isNone(found)) return Option.none();
      placed.push({
        letters: found.value,
        printed: citation.printed,
        key: keyOf(citation),
        citation: Option.some(citation),
        start: 0,
        end: 0,
      });
    }
    return Option.some(placed);
  });

/** Where `context` ends in `own`, the hit nearest `expected`. */
const nearest = (own: string, context: string, expected: number): Option.Option<number> => {
  const hits: number[] = [];
  for (let at = own.indexOf(context); at >= 0; at = own.indexOf(context, at + 1))
    hits.push(at + context.length);
  return Option.fromUndefinedOr(
    hits.toSorted((left, right) => Math.abs(left - expected) - Math.abs(right - expected))[0],
  );
};

const wordsOf = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]{4,}/g) ?? [];

/** How many of a quoted passage's last words the verses hold, 0 to 1. */
export const quoteScore = (
  quote: string,
  verses: readonly { readonly book: number; readonly chapter: number; readonly verse: number }[],
  verseText: VerseText,
): number => {
  const words = wordsOf(quote).slice(-25);
  if (words.length < 4) return 0;
  const held = new Set(
    wordsOf(verses.map((at) => verseText(at.book, at.chapter, at.verse)).join(' ')),
  );
  return words.filter((word) => held.has(word)).length / words.length;
};

const versesOf = (placed: Option.Option<Placed>) =>
  Option.match(
    Option.flatMap(placed, (found) => found.citation),
    {
      onNone: () => [],
      onSome: (citation) => citation.verses.map((verse) => ({ book: citation.book, ...verse })),
    },
  );

/** One place a citation stands in any reading, with each reading's value. */
interface Slot {
  readonly letters: number;
  readonly mine: Option.Option<Placed>;
  readonly others: readonly {
    readonly name: string;
    readonly value: Option.Option<Option.Option<Placed>>;
  }[];
}

const NEAR = 2;

/** Each place a citation stands in any reading: the transcription's own,
 *  then each other reading's citation at the nearest free one, or a new
 *  place where none is near. */
const slotsOf = (
  mine: readonly Placed[],
  others: readonly { readonly name: string; readonly placed: Option.Option<readonly Placed[]> }[],
): readonly Slot[] => {
  const spots = mine.map((placed) => ({
    letters: placed.letters,
    mine: Option.some(placed),
    values: new Map<string, Placed>(),
  }));
  for (const other of others)
    for (const placed of Option.getOrElse(other.placed, () => [])) {
      const free = spots
        .filter(
          (spot) => !spot.values.has(other.name) && Math.abs(spot.letters - placed.letters) <= NEAR,
        )
        .toSorted(
          (left, right) =>
            Math.abs(left.letters - placed.letters) - Math.abs(right.letters - placed.letters),
        )[0];
      if (free) free.values.set(other.name, placed);
      else if (placed.start >= 0)
        spots.push({
          letters: placed.letters,
          mine: Option.none(),
          values: new Map([[other.name, placed]]),
        });
    }
  return spots
    .toSorted((left, right) => left.letters - right.letters)
    .map((spot) => ({
      letters: spot.letters,
      mine: spot.mine,
      others: others.map((other) => ({
        name: other.name,
        value: Option.map(other.placed, () => Option.fromUndefinedOr(spot.values.get(other.name))),
      })),
    }));
};

const valueKey = (value: Option.Option<Placed>): string =>
  Option.match(value, { onNone: () => '', onSome: (placed) => placed.key });
const valuePrinted = (value: Option.Option<Placed>): string =>
  Option.match(value, { onNone: () => '', onSome: (placed) => placed.printed });

/** The input one paragraph is settled from. */
export interface ParagraphInput {
  readonly page: number;
  readonly text: string;
  readonly place: Option.Option<CitationPlace>;
  readonly others: readonly OtherReading[];
  readonly verseText: VerseText;
  readonly looks: readonly Look[];
  /** The chapters cited last before this paragraph, latest first. */
  readonly recent: readonly CitationPlace[];
}

/** A paragraph settled: its text with each disputed citation set to the
 *  settled one, and the settlements and mismatches it took. */
export interface SettledParagraph {
  readonly text: string;
  /** The chapter its relative citations read from when the book means
   *  another than the one cited last, as `LocalParagraph.place` prints it. */
  readonly hint: Option.Option<string>;
  readonly place: Option.Option<CitationPlace>;
  /** Every chapter the settled text cites, latest first. */
  readonly cited: readonly CitationPlace[];
  readonly settlements: readonly Settlement[];
  readonly mismatches: readonly Mismatch[];
}

interface Edit {
  readonly from: number;
  readonly to: number;
  readonly text: string;
}

/** A character of a citation's numbers as OCR reads them: punctuation, a
 *  digit, or a letter it reads for one ("t0", "ro, 11", "13 i 39"). */
const NUMERAL = String.raw`(?:[^A-Za-z“"‘(\n]|(?<=[\d\s:tiloOIrgz])[tiloOIrgz](?=[\d\s.,;:tiloOIrgz]))`;

/** A citation as OCR garbled it, up to the next citation, a word, or the end:
 *  its book's name with a letter misread or a speck before it ("Web.",
 *  "WLuke", "1sa.", "TEX."), then its numbers. */
const GARBLED = new RegExp(
  String.raw`^\s*(?:[1-3I]\s*)?[A-Za-z]?[A-Za-z][a-zA-Z]{0,6}[.,]?(?:\s*${NUMERAL}{0,30}?[\dtiloOIrgz]${NUMERAL}{0,4}?)?\.?(?=\s+(?:[1-3]\s+)?(?![Il]{1,2}[.,;]?(?:\s|$))[A-Z“"‘(]|\s+(?:[a-z]{3,}|by|of|in)\b|\s*$|[A-Z])`,
);

/** A citation settled in front of the garbled one it replaced, which an
 *  edit left behind ("Ps. 101:5 Ps. ror: 5."). */
const DOUBLED =
  /((?:[1-3] )?([A-Z][a-z]+\.) \d{1,3}:\d{1,3}(?:[-,] ?\d{1,3})*) (?:[1-3I] )?\2[‘’'"]?\s?[\dtiloOIrgzs]{1,4}\.?:?\s?[\dtiloOIrgzs]{0,4}\.(?=\s|$)/g;

/** Text that opens with a citation with its book (" 1 Thess. 5:16"). */
const NEXT_CITATION = /^\s+(?:[1-3]\s+)?[A-Z][a-z]+\.?\s*\d/;

/** A citation's numbers as digits, a letter OCR reads for a digit read back. */
const digitsOf = (printed: string): string =>
  printed
    .replace(/^\s*(?:[1-3I]\s*)?[A-Za-z]+\.?/, '')
    .replace(/[IlitrT|]/g, '1')
    .replace(/[oO]/g, '0')
    .replace(/[zZ]/g, '2')
    .replace(/[sS§$]/g, '5')
    .replace(/g/g, '9')
    .replace(/[^\d]/g, '');

/** Whether one letter added, dropped or changed turns `left` into `right`. */
const oneEdit = (left: string, right: string): boolean => {
  if (Math.abs(left.length - right.length) > 1) return false;
  const head = [...left].findIndex((char, index) => char !== right[index]);
  if (head < 0) return true;
  return [
    left.slice(head + 1) === right.slice(head + 1),
    left.slice(head + 1) === right.slice(head),
    left.slice(head) === right.slice(head + 1),
  ].some(Boolean);
};

/** The book word of a printed citation, lower-cased ("heb" of "Heb. 11:8"). */
const bookWord = (printed: string): string =>
  (printed.replace(/^\s*(?:[1-3]|I{1,3})\s*/, '').match(/[A-Za-z]{2,}/)?.[0] ?? '').toLowerCase();

/** Whether OCR's `found` is a garbled print of `printed`: the same numbers,
 *  or a book word one letter from its own. */
const garbles = (found: string, printed: string): boolean =>
  found.length > 0 &&
  (digitsOf(found) === digitsOf(printed) || oneEdit(bookWord(found), bookWord(printed)));

/** The rest of a list OCR misread after the citation the transcription read
 *  (", I1, 19; 22:18, 19" after "Rev. 1:4"): the numbers `chosen` adds,
 *  perhaps with a semicolon read as a last 3 or 5; empty when it is not. */
const leftOver = (text: string, mine: Placed, chosen: string): string => {
  const rest = text.slice(mine.end).match(/^(?:\s*[,;:–-]\s*[\dIl|tiloOrgzsS§]{1,4})+/)?.[0] ?? '';
  const added = digitsOf(chosen).slice(digitsOf(mine.printed).length);
  const read = digitsOf(rest);
  const same =
    chosen.startsWith(mine.printed) &&
    added.length > 0 &&
    (read === added || read === `${added}3` || read === `${added}5`);
  return rest.slice(0, rest.length * Number(same));
};

/** The list items OCR garbled after a citation the settling replaces
 *  (", ZI" after "Eze. 18:39" set to "Eze. 18:30, 31"): items of a digit or
 *  two of the letters OCR reads for digits, to a stop or the end, at least
 *  one with a letter; empty when there are none or the citation stays. */
const garbledTail = (text: string, mine: Placed, chosen: string): string => {
  const rest =
    /^(?:\s*[,;–-]\s*(?:\d{1,3}|[oOIlirtzZS§]{1,2}|\d[oOIlirtzZS§]|[oOIlirtzZS§]\d))+(?=\s*[.;,)]|\s*$)/.exec(
      text.slice(mine.end),
    )?.[0] ?? '';
  if (chosen === mine.printed || chosen.length === 0 || !/[A-Za-z§]/.test(rest)) return '';
  return rest;
};

/** The edit that makes the transcription print `chosen` at a slot. A
 *  citation the transcription already prints near the slot is left as it
 *  is; one it lost is put in, over its garbled print when one is there. */
const editFor = (
  text: string,
  slot: Slot,
  chosen: Option.Option<Placed>,
  mines: readonly Placed[],
): Option.Option<Edit> =>
  Option.match(slot.mine, {
    onSome: (mine) => {
      const printed = valuePrinted(chosen);
      const to =
        mine.end + (leftOver(text, mine, printed) || garbledTail(text, mine, printed)).length;
      const close = ';'.repeat(Number(printed.length > 0 && NEXT_CITATION.test(text.slice(to))));
      return Option.some({ from: mine.start, to, text: `${printed}${close}` });
    },
    onNone: () =>
      Option.map(
        Option.filter(
          chosen,
          (placed) =>
            !mines.some(
              (own) => own.key === placed.key && Math.abs(own.letters - slot.letters) <= 40,
            ),
        ),
        (placed) => {
          const folded = fold(text);
          const after = (folded.at[slot.letters - 1] ?? -1) + 1;
          const gap = text.slice(after).match(/^[^A-Za-z0-9]*/)?.[0] ?? '';
          const from = after + gap.trimEnd().length;
          const found = text.slice(from).match(GARBLED)?.[0] ?? '';
          const garbled = found.slice(0, found.length * Number(garbles(found, placed.printed)));
          const to = from + garbled.length;
          let close = '';
          if (garbled.endsWith('.')) close = '.';
          if (garbled.endsWith(';') || NEXT_CITATION.test(text.slice(to))) close = ';';
          return { from, to, text: ` ${placed.printed}${close}` };
        },
      ),
  });

/** The words a citation quotes: the quotation that closes just before it
 *  ("“…” Heb. 11:26"); none when the citation follows prose ("see Rev.
 *  20:4", "— Barnes, on Dan. 2:39"). */
const quoteBefore = (text: string, start: number, from: number): string => {
  const before = text.slice(from, start);
  const close = before.match(/[”’"]['’”"?.!,;:\s\\|/]*$/)?.[0];
  if (!close) return '';
  const body = before.slice(0, before.length - close.length);
  const open = Math.max(body.lastIndexOf('“'), body.lastIndexOf('"'), body.lastIndexOf('‘'));
  return body.slice(Math.max(0, open + 1));
};

/** A slot's settled value, the rule that chose it and what showed it. */
interface Decision {
  readonly rule: Rule;
  readonly chosen: Option.Option<Placed>;
  readonly evidence: string;
}

/** The readings that, with tesseract's, are the four the book settles on:
 *  each copy read by tesseract and by Vision. When all four print one
 *  citation, an extra reading (OmniPage, ABBYY, aligned over the whole
 *  page) cannot outweigh them, nor can quoted words. */
const FOUR = ['A-vision', 'B-tesseract', 'B-vision'] as const;

/** One slot decided by the rules in order. */
const decide = (
  input: ParagraphInput,
  slot: Slot,
  before: string,
  quote: string,
  group: readonly { readonly book: number; readonly chapter: number; readonly verse: number }[],
): Decision => {
  const values = [slot.mine, ...slot.others.flatMap((other) => Option.toArray(other.value))];
  const keys = values.map(valueKey);
  const agreed = keys.every((key) => key === keys[0]);
  if (agreed && !keys.some((key) => key.startsWith('unread:')))
    return { rule: 'agreed', chosen: slot.mine, evidence: '' };
  const fourKeys = [
    valueKey(slot.mine),
    ...FOUR.map((name) =>
      Option.match(
        Option.flatten(
          Option.fromUndefinedOr(slot.others.find((other) => other.name === name)?.value),
        ),
        { onNone: () => '', onSome: valueKey },
      ),
    ),
  ];
  if (fourKeys.every((key) => key === fourKeys[0] && key !== '' && !key.startsWith('unread:')))
    return { rule: 'vote', chosen: slot.mine, evidence: 'the four readings agree' };
  const candidates = [...new Map(values.map((value) => [valueKey(value), value])).values()].filter(
    (value) => !valueKey(value).startsWith('unread:'),
  );
  if (quote.length > 0) {
    const scored = candidates
      .filter((value) => Option.isSome(value) || Option.isNone(slot.mine))
      .map((value) => ({
        value,
        score: quoteScore(
          quote,
          Option.match(value, { onNone: () => group, onSome: () => versesOf(value) }),
          input.verseText,
        ),
      }))
      .toSorted((left, right) => right.score - left.score);
    const best = scored[0];
    const second = scored[1]?.score ?? 0;
    if (best && best.score >= 0.5 && best.score - second >= 0.15)
      return {
        rule: 'words',
        chosen: best.value,
        evidence: `quote matches ${valuePrinted(best.value) || 'no citation'} (${best.score.toFixed(2)} vs ${second.toFixed(2)})`,
      };
  }
  const counts = candidates.map((value) => ({
    value,
    count: keys.filter((key) => key === valueKey(value)).length,
  }));
  const cited = counts.filter((entry) => valueKey(entry.value) !== '');
  const won = counts.find(
    (entry) =>
      entry.count >= 3 &&
      cited.every((other) => other === entry || other.count + 2 <= entry.count) &&
      (valueKey(entry.value) !== '' || Option.isNone(slot.mine)),
  );
  if (won)
    return {
      rule: 'vote',
      chosen: won.value,
      evidence: `${String(won.count)} of ${String(keys.length)} readings`,
    };
  const read = valuePrinted(slot.mine);
  const head = (printed: string) =>
    printed
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 5);
  const squeezed = before.toLowerCase().replace(/[^a-z0-9]/g, '');
  const look = input.looks.find(
    (entry) =>
      entry.page === input.page &&
      entry.read === read &&
      squeezed.includes((entry.near ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')) &&
      (read.length > 0 ||
        candidates.some(
          (value) =>
            valuePrinted(value).length > 0 &&
            head(valuePrinted(value)) === head(entry.about ?? entry.chosen),
        )),
  );
  if (look) {
    if (look.chosen === read && read.length > 0)
      return { rule: 'look', chosen: slot.mine, evidence: look.saw };
    const named = candidates.find((value) => valuePrinted(value) === look.chosen);
    const chosen = named ?? Option.fromUndefinedOr(ownCitations(look.chosen, input.place)[0]);
    return { rule: 'look', chosen, evidence: look.saw };
  }
  return {
    rule: 'open',
    chosen: slot.mine,
    evidence: `quote ${String(quote.length)}: ${quote.slice(-60)} | ${candidates.map((value) => `${valuePrinted(value) || '-'}=${quoteScore(quote, [...group, ...versesOf(value)], input.verseText).toFixed(2)}`).join(' ')}`,
  };
};

/** A relative citation's score against the words it quotes, and its title. */
interface RelativeScore {
  readonly score: number;
  readonly title: string;
}

/** How well the words before a paragraph's first citation match it when
 *  that citation is relative and read from `place`; -1 when it is not. */
const relativeScore = (text: string, place: CitationPlace, verseText: VerseText): RelativeScore => {
  const first = readAll(text, Option.some(place)).citations[0];
  if (!first?.relative) return { score: -1, title: '' };
  const quote = quoteBefore(text, startOf(first), 0);
  return {
    score: quoteScore(
      quote,
      first.verses.map((verse) => ({ book: first.book, ...verse })),
      verseText,
    ),
    title: first.title,
  };
};

/** The place relative citations read from, its chapter's name and the
 *  settlement that moved it. */
interface PlaceChoice {
  readonly place: Option.Option<CitationPlace>;
  readonly hint: Option.Option<string>;
  readonly settlement: Option.Option<Settlement>;
}

/** The place a paragraph's first relative citation reads from: the chapter
 *  cited last, unless the words it quotes are from an earlier one ("Verse
 *  27" after an aside cited Gen. 2:3). */
const placeFor = (input: ParagraphInput): PlaceChoice => {
  const kept = {
    place: input.place,
    hint: Option.none<string>(),
    settlement: Option.none<Settlement>(),
  };
  const base = Option.match(input.place, {
    onNone: () => 0,
    onSome: (place) => Math.max(0, relativeScore(input.text, place, input.verseText).score),
  });
  const best = input.recent
    .map((place) => ({ place, ...relativeScore(input.text, place, input.verseText) }))
    .toSorted((left, right) => right.score - left.score)[0];
  if (!best || best.score < 0.5 || best.score - base < 0.25) return kept;
  const chapter = best.title.slice(0, best.title.lastIndexOf(':'));
  return {
    place: Option.some(best.place),
    hint: Option.some(chapter),
    settlement: Option.some({
      page: input.page,
      rule: 'words',
      read: 'place',
      chosen: chapter,
      readings: [],
      evidence: `the quote is from ${best.title} (${best.score.toFixed(2)} vs ${base.toFixed(2)})`,
      quoted: true,
    }),
  };
};

/** A citation's last verse with the ";" after it read as a 3 ("Ps. 110:1,
 *  43 Heb."), before the next citation: the 3 goes back to ";" when the
 *  number with it names no verse of that chapter and the number without it
 *  does. */
const GLUED =
  /((?:[1-3] )?[A-Z][a-z]+\.?) (\d{1,3}):((?:\d{1,3}(?:, |-))*)(\d{1,2})3(?= (?:[1-3] )?[A-Z][a-z]+\.? \d{1,3}:)/g;

export const unglue = (text: string, verseText: VerseText): string =>
  text.replace(GLUED, (whole, book: string, chapter: string, list: string, verse: string) =>
    Option.match(placeOf(`${book} ${chapter}`), {
      onNone: () => whole,
      onSome: (at) => {
        const glued =
          verseText(at.book, at.chapter, Number(`${verse}3`)).length === 0 &&
          verseText(at.book, at.chapter, Number(verse)).length > 0;
        if (glued) return `${book} ${chapter}:${list}${verse};`;
        return whole;
      },
    }),
  );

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

export const settleParagraph = (given: ParagraphInput): SettledParagraph => {
  const input = { ...given, text: unglue(given.text, given.verseText) };
  const placed = placeFor(input);
  const place = placed.place;
  const mine = ownCitations(input.text, place);
  const own = input.text;
  const others = input.others.map((other) => ({
    name: other.name,
    placed: otherCitations(own, other.text, place),
  }));
  const slots = slotsOf(mine, others);
  const settlements: Settlement[] = [...Option.toArray(placed.settlement)];
  const mismatches: Mismatch[] = [];
  const edits: Edit[] = [];
  let groupFrom = 0;
  let groupQuote = '';
  let group: { readonly book: number; readonly chapter: number; readonly verse: number }[] = [];
  let groupPrinted: string[] = [];
  const closeGroup = () => {
    if (groupQuote.length > 0 && group.length > 0) {
      const score = quoteScore(groupQuote, group, input.verseText);
      if (score < 0.35 && wordsOf(groupQuote).length >= 4)
        mismatches.push({
          page: input.page,
          cited: groupPrinted.join('; '),
          score,
          quote: groupQuote.slice(-120),
        });
    }
    group = [];
    groupPrinted = [];
  };
  for (const slot of slots) {
    const folded = fold(own);
    const start = Option.match(slot.mine, {
      onNone: () => {
        const after = (folded.at[slot.letters - 1] ?? 0) + 1;
        return after + (own.slice(after).match(/^[^A-Za-z0-9]*/)?.[0] ?? '').trimEnd().length;
      },
      onSome: (placed) => placed.start,
    });
    const between = own.slice(groupFrom, start);
    if (between.replace(/[^A-Za-z]/g, '').replace(/and|also|see|compare|with/gi, '').length > 3) {
      closeGroup();
      groupQuote = quoteBefore(own, start, groupFrom);
    }
    const decision = decide(
      input,
      slot,
      own.slice(Math.max(0, start - 60), start),
      groupQuote,
      group,
    );
    const readings = [
      `tesseract: ${valuePrinted(slot.mine) || '-'}`,
      ...slot.others.map(
        (other) =>
          `${other.name}: ${Option.match(other.value, { onNone: () => '?', onSome: (value) => valuePrinted(value) || '-' })}`,
      ),
    ];
    if (decision.rule !== 'agreed' || Option.isSome(slot.mine))
      settlements.push({
        page: input.page,
        rule: decision.rule,
        read: valuePrinted(slot.mine),
        chosen: valuePrinted(decision.chosen),
        readings,
        evidence: decision.evidence,
        quoted: wordsOf(groupQuote).length >= 4,
      });
    if (valueKey(decision.chosen) !== valueKey(slot.mine))
      Option.map(editFor(own, slot, decision.chosen, mine), (edit) => edits.push(edit));
    group = [...group, ...versesOf(decision.chosen)];
    if (Option.isSome(decision.chosen)) groupPrinted.push(valuePrinted(decision.chosen));
    groupFrom = Option.match(slot.mine, { onNone: () => start, onSome: (placed) => placed.end });
  }
  closeGroup();
  const text = edits
    .toSorted((left, right) => right.from - left.from)
    .reduce((acc, edit) => `${acc.slice(0, edit.from)}${edit.text}${acc.slice(edit.to)}`, own)
    .replace(/\s{2,}/g, ' ')
    .replace(/(\d)\s*:\s+(?=\d)/g, '$1:')
    .replace(DOUBLED, '$1.')
    .replace(
      /(:\d{1,3}(?:[-,] ?\d{1,3})*)(?: [35])? (?=(?:[1-3] )?[A-Z][a-z]+\.? \d{1,3}:\d)/g,
      '$1; ',
    )
    .trim();
  const once = onceEach(text, place);
  const reading = readAll(once, place);
  const cited = reading.citations
    .map((citation) => ({ book: citation.book, chapter: citation.verses.at(-1)?.chapter ?? 0 }))
    .toReversed();
  return { text: once, hint: placed.hint, place: reading.place, cited, settlements, mismatches };
};
