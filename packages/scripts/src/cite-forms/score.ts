import type { Citation, CitationReading } from '@manna/core/local-book';
import { Option } from 'effect';

import type { Verse } from './spans.ts';

/** A link the truth holds for a paragraph: its span and the verse it names, none when the
 *  truth's title does not read as a verse. */
export interface TrueLink {
  readonly start: number;
  readonly end: number;
  readonly printed: string;
  readonly verse: Option.Option<Verse>;
}

/** One finding, kept for the item lists: what kind, the printed text, and what each side read. */
export interface Finding {
  readonly kind: 'wrong' | 'extra' | 'missed' | 'silent' | 'noise' | 'unparsed';
  /** Whether the citation prints its book ('explicit') or reads it from elsewhere. */
  readonly kind2: CitationClass;
  readonly printed: string;
  readonly truth: string;
  readonly reader: string;
  /** The verse the reader's link names first, for a wrong or extra link. */
  readonly readerVerse: Option.Option<Verse>;
  /** The truth link's verse, for a wrong, missed or silent link. */
  readonly truthVerse: Option.Option<Verse>;
}

/** A citation that prints its book, or continues a list or range that does ("Rom. 8:1, 4;
 *  9:3"), is explicit; a verse, a chapter or a bare chapter and verse with no book is
 *  relative. */
export type CitationClass = 'explicit' | 'relative';

/** The words a relative citation starts with: what names a verse or a chapter, not a book. */
const RELATIVE_WORDS = /^(?:verses?|vers?|vs|v|chap(?:ter)?s?|ch|ver)$/i;

/** Only a list's separators between a citation and the one before it ("; ", ", ", " and "). */
const LIST_GAP = /^[\s,;]*(?:and\s*)?$/;

/** Each span's class, in the order given: explicit when its printed text starts with a
 *  book's word (an optional ordinal, then a capitalised word that names no verse or chapter),
 *  or when only a list's separators lie between it and an explicit one before it. The truth's
 *  links and the reader's citations are classed by this one rule, from the text alone. */
export const classesOf = (
  text: string,
  spans: readonly { readonly start: number; readonly end: number; readonly printed: string }[],
): readonly CitationClass[] => {
  const order = spans
    .map((span, index) => ({ span, index }))
    .toSorted((a, b) => a.span.start - b.span.start);
  const out: CitationClass[] = spans.map(() => 'relative');
  let previous: Option.Option<{ readonly end: number; readonly explicit: boolean }> = Option.none();
  for (const { span, index } of order) {
    const word = /^(?:[1-3]|I{1,3})?\.?\s*([A-Za-z]+)/.exec(span.printed.trim())?.[1] ?? '';
    const relativeWord = RELATIVE_WORDS.test(word);
    const own = /^[A-Z]/.test(word) && !relativeWord;
    const listed = Option.exists(
      previous,
      (before) =>
        before.explicit &&
        !relativeWord &&
        before.end <= span.start &&
        LIST_GAP.test(text.slice(before.end, span.start)),
    );
    const explicit = own || listed;
    if (explicit) out[index] = 'explicit';
    previous = Option.some({ end: span.end, explicit });
  }
  return out;
};

/** One class's counts: the truth's links of that class and how the reader met them, and the
 *  reader's links of that class. */
export interface ClassTally {
  readonly truth: number;
  readonly made: number;
  readonly right: number;
  readonly wrong: number;
  readonly extra: number;
  readonly missed: number;
  readonly silent: number;
}

const NO_CLASS: ClassTally = {
  truth: 0,
  made: 0,
  right: 0,
  wrong: 0,
  extra: 0,
  missed: 0,
  silent: 0,
};

const addClass = (left: ClassTally, right: ClassTally): ClassTally => ({
  truth: left.truth + right.truth,
  made: left.made + right.made,
  right: left.right + right.right,
  wrong: left.wrong + right.wrong,
  extra: left.extra + right.extra,
  missed: left.missed + right.missed,
  silent: left.silent + right.silent,
});

/** The counts one paragraph or a whole half adds up to. */
export interface Tally {
  readonly explicit: ClassTally;
  readonly relative: ClassTally;
  /** The relative citations the reader left unlinked and reported as such. */
  readonly unlinked: number;
  /** Of those, how many the platform links. */
  readonly unlinkedLinked: number;
  readonly paragraphs: number;
  readonly truth: number;
  readonly unparsed: number;
  readonly made: number;
  readonly right: number;
  readonly wrong: number;
  readonly extra: number;
  readonly missed: number;
  readonly silent: number;
  readonly unread: number;
  readonly noise: number;
  readonly convertedRight: number;
  readonly convertedWrong: number;
}

/** A tally of nothing. */
export const EMPTY: Tally = {
  explicit: NO_CLASS,
  relative: NO_CLASS,
  unlinked: 0,
  unlinkedLinked: 0,
  paragraphs: 0,
  truth: 0,
  unparsed: 0,
  made: 0,
  right: 0,
  wrong: 0,
  extra: 0,
  missed: 0,
  silent: 0,
  unread: 0,
  noise: 0,
  convertedRight: 0,
  convertedWrong: 0,
};

/** Two tallies added. */
export const add = (left: Tally, right: Tally): Tally => ({
  explicit: addClass(left.explicit, right.explicit),
  relative: addClass(left.relative, right.relative),
  unlinked: left.unlinked + right.unlinked,
  unlinkedLinked: left.unlinkedLinked + right.unlinkedLinked,
  paragraphs: left.paragraphs + right.paragraphs,
  truth: left.truth + right.truth,
  unparsed: left.unparsed + right.unparsed,
  made: left.made + right.made,
  right: left.right + right.right,
  wrong: left.wrong + right.wrong,
  extra: left.extra + right.extra,
  missed: left.missed + right.missed,
  silent: left.silent + right.silent,
  unread: left.unread + right.unread,
  noise: left.noise + right.noise,
  convertedRight: left.convertedRight + right.convertedRight,
  convertedWrong: left.convertedWrong + right.convertedWrong,
});

const overlaps = (a: { start: number; end: number }, b: { start: number; end: number }) =>
  a.start < b.end && b.start < a.end;

/** Whether a reader citation names a verse: its book, and the verse among its verses or the
 *  first verse of a chapter it cites whole. */
export const names = (citation: Citation, verse: Verse): boolean =>
  citation.book === verse.book &&
  (citation.verses.some((at) => at.chapter === verse.chapter && at.verse === verse.verse) ||
    (verse.verse === 1 && citation.chapters.includes(verse.chapter)));

const named = (citation: Citation): string => `${citation.title} "${citation.printed}"`;

/** The verse a citation names first: its first verse, or a whole chapter's first. */
export const firstVerse = (citation: Citation): Option.Option<Verse> =>
  Option.orElse(
    Option.map(Option.fromUndefinedOr(citation.verses[0]), (at) => ({
      book: citation.book,
      ...at,
    })),
    () =>
      Option.map(Option.fromUndefinedOr(citation.chapters[0]), (chapter) => ({
        book: citation.book,
        chapter,
        verse: 1,
      })),
  );

/** Where each unread report line lies in the text: every place it is printed. */
const unreadSpans = (text: string, unread: readonly string[]) =>
  [...new Set(unread)].flatMap((printed) => {
    const spans: { start: number; end: number; printed: string }[] = [];
    let from = text.indexOf(printed);
    while (from >= 0) {
      spans.push({ start: from, end: from + printed.length, printed });
      from = text.indexOf(printed, from + 1);
    }
    return spans;
  });

const verseText = (verse: Option.Option<Verse>): string =>
  Option.match(verse, {
    onNone: () => 'unparsed',
    onSome: (at) => `${String(at.book)}|${String(at.chapter)}|${String(at.verse)}`,
  });

/** One paragraph's tally and its findings. */
export interface ParagraphScore {
  readonly tally: Tally;
  readonly findings: readonly Finding[];
}

/** The Roman chapters the reader wrote in Arabic: right when the converted link names a
 *  truth link's verse and prints no Roman numeral, wrong when it names none it lies over. */
const conversions = (truth: readonly TrueLink[], reading: CitationReading) => {
  const converted = reading.citations.filter((citation) => citation.converted);
  const named = (citation: Citation) =>
    truth.filter(
      (link) =>
        overlaps(citation, link) && Option.exists(link.verse, (verse) => names(citation, verse)),
    );
  return {
    convertedRight: converted
      .filter((citation) => !/(?<![A-Za-z])[ivxlc]+\./.test(citation.linked))
      .reduce((total, citation) => total + named(citation).length, 0),
    convertedWrong: converted.filter((citation) => named(citation).length === 0).length,
  };
};

/** One paragraph's reading scored against its truth: a truth link is right when a citation
 *  over its span names its verse, wrong when the citations over it name another, missed
 *  (and silent when no unread line covers it either) when none lies over it; a citation
 *  over no truth link is extra; an unread line over no truth link is noise. */
export const scoreParagraph = (
  text: string,
  truth: readonly TrueLink[],
  reading: CitationReading,
  unlinked: readonly {
    readonly start: number;
    readonly end: number;
    readonly printed: string;
  }[] = [],
): ParagraphScore => {
  const findings: Finding[] = [];
  const reported = unreadSpans(text, reading.unread);
  const unread = [...reported, ...unlinked];
  const truthClass = classesOf(text, truth);
  const readerClass = classesOf(text, reading.citations);
  const counts = { explicit: { ...NO_CLASS }, relative: { ...NO_CLASS } };
  for (const cls of readerClass) counts[cls].made += 1;
  let right = 0;
  let wrong = 0;
  let missed = 0;
  let silent = 0;
  let unparsed = 0;
  for (const [index, link] of truth.entries()) {
    const over = reading.citations.filter((citation) => overlaps(citation, link));
    const kind2 = truthClass[index] ?? 'relative';
    const tally = counts[kind2];
    if (Option.isNone(link.verse)) {
      unparsed += 1;
      findings.push({
        kind2,
        kind: 'unparsed',
        printed: link.printed,
        truth: 'unparsed',
        reader: over.map(named).join('; '),
        readerVerse: Option.none(),
        truthVerse: Option.none(),
      });
      continue;
    }
    const verse = link.verse.value;
    tally.truth += 1;
    if (over.some((citation) => names(citation, verse))) {
      right += 1;
      tally.right += 1;
    } else if (over.length > 0) {
      wrong += 1;
      tally.wrong += 1;
      findings.push({
        kind2,
        kind: 'wrong',
        printed: link.printed,
        truth: verseText(link.verse),
        reader: over.map(named).join('; '),
        readerVerse: Option.flatMap(Option.fromUndefinedOr(over[0]), firstVerse),
        truthVerse: link.verse,
      });
    } else {
      missed += 1;
      tally.missed += 1;
      const covered = unread.some((span) => overlaps(span, link));
      if (!covered) {
        silent += 1;
        tally.silent += 1;
      }
      let kind: Finding['kind'] = 'missed';
      if (!covered) kind = 'silent';
      findings.push({
        kind2,
        kind,
        printed: link.printed,
        truth: verseText(link.verse),
        reader: '',
        readerVerse: Option.none(),
        truthVerse: link.verse,
      });
    }
  }
  const extras = reading.citations.flatMap((citation, index) => {
    if (truth.some((link) => overlaps(citation, link))) return [];
    return [{ citation, kind2: readerClass[index] ?? 'relative' }];
  });
  for (const { citation, kind2 } of extras) {
    counts[kind2].extra += 1;
    findings.push({
      kind2,
      kind: 'extra',
      printed: citation.printed,
      truth: '',
      reader: named(citation),
      readerVerse: firstVerse(citation),
      truthVerse: Option.none(),
    });
  }
  const noise = reported.filter((span) => !truth.some((link) => overlaps(span, link)));
  for (const span of noise)
    findings.push({
      kind2: 'relative',
      kind: 'noise',
      printed: span.printed,
      truth: '',
      reader: '',
      readerVerse: Option.none(),
      truthVerse: Option.none(),
    });
  return {
    tally: {
      explicit: counts.explicit,
      relative: counts.relative,
      unlinked: unlinked.length,
      unlinkedLinked: unlinked.filter((span) => truth.some((link) => overlaps(span, link))).length,
      paragraphs: 1,
      truth: truth.length,
      unparsed,
      made: reading.citations.length,
      right,
      wrong,
      extra: extras.length,
      missed,
      silent,
      unread: reading.unread.length,
      noise: noise.length,
      ...conversions(truth, reading),
    },
    findings,
  };
};

const percent = (part: number, whole: number): string => {
  if (whole === 0) return '-';
  return `${((100 * part) / whole).toFixed(2)}%`;
};

/** The Roman conversions as a row: right, wrong, and the truth's links left unconverted. */
export const conversionRow = (name: string, tally: Tally): string =>
  `${name}: converted-right ${String(tally.convertedRight)}  converted-wrong ${String(tally.convertedWrong)}  left ${String(tally.truth - tally.convertedRight)}`;

/** A tally as table rows: the counts, wrong (with extra) as a share of links made and
 *  missed as a share of the truth's links. */
export const tallyRows = (name: string, tally: Tally): string =>
  [
    `## ${name}`,
    `paragraphs ${String(tally.paragraphs)}  truth links ${String(tally.truth)}  unparsed titles ${String(tally.unparsed)}`,
    `made ${String(tally.made)}  right ${String(tally.right)}  wrong ${String(tally.wrong)}  extra ${String(tally.extra)}  missed ${String(tally.missed)} (silent ${String(tally.silent)})`,
    `unread lines ${String(tally.unread)}  of them not a citation ${String(tally.noise)}`,
    `wrong+extra / made ${percent(tally.wrong + tally.extra, tally.made)}  missed / truth ${percent(tally.missed, tally.truth)}`,
  ].join('\n');
