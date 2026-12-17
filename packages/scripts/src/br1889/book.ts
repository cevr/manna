/**
 * The whole book built from its OCR readings: every page placed, each
 * reading of the contents transcribed from tesseract's text, its question
 * numbers checked against the run and the other readings, and every
 * Scripture citation settled (`settle.ts`). The result is a local book
 * (`@manna/core/local-book`) and the report the check prints.
 */

import { settleAlphabet, settleWords, type SettledWord } from './alphabet.ts';
import {
  continuationOf,
  inkLinesOf,
  insideLines,
  placeLines,
  runOnsOf,
  splitAtIndent,
  type InkLine,
} from './indent.ts';
import { byStanzas, markVerse, verseBlocksOf } from './stanzas.ts';
import { inPrintOrder, turnOf, type PlacedLine } from './turns.ts';
import type { ReadingsOf } from './cite-check.ts';
import {
  placeOf,
  type Bible,
  type CitationPlace,
  type LocalBookMeta,
  type LocalParagraph,
} from '@manna/core/local-book';
import { Option } from 'effect';

import { CONTENTS, type ContentsEntry } from './contents.ts';
import { correctQuotes, type QuoteFix } from './quotes.ts';
import { declarePlaces, type Declared, type Unplaced } from './places.ts';
import { prefaceOf, TITLE_PAGES } from './front.ts';
import {
  bodyLines,
  bookPages,
  numberPages,
  type BookPage,
  type PageSource,
  type ScanPage,
} from './layout.ts';
import {
  settleParagraph,
  type Look,
  type Mismatch,
  type OtherReading,
  type Settlement,
  type VerseText,
} from './settle.ts';
import { dropCaptions, dropHeadpieces, type DroppedCaption } from './captions.ts';
import { mendOpening, wordCountsOf, type WordCounts } from './opening.ts';
import { said } from './check.ts';
import {
  BREAK_LOOKS,
  CITATION_LOOKS,
  INDENT_KEYS,
  LINE_FIXES,
  MISMATCH_LOOKS,
  PLACE_LOOKS,
  PAGE_FIXES,
  PAGE_READS,
  TEXT_FIXES,
  type LineFix,
  type PageRead,
  type TextFix,
} from './settled.ts';
import {
  cleanCitations,
  cleanText,
  firstQuestionFrom,
  joinLines,
  likeness,
  linesOf,
  questionHints,
  titleLine,
  titleLineFrom,
  transcribeProse,
  transcribeReading,
  vocabularyOf,
  type NumberFix,
  type PageLine,
  type QuestionBreak,
} from './transcribe.ts';

/** One scanned page with every reading of it: tesseract's (the text the
 *  transcription is made from), macOS Vision's, and for copy A the scan's
 *  own OmniPage text layer. */
export interface OcrPage extends ScanPage {
  readonly vision: string;
  readonly omnipage: string;
}

/** What the book is built from. `abbyyB` is archive.org's ABBYY text of
 *  copy B's images, one text for the whole scan. */
export interface BookInput {
  readonly meta: LocalBookMeta;
  readonly A: readonly OcrPage[];
  readonly B: readonly OcrPage[];
  readonly abbyyB: string;
  /** Each printed page's lines as tesseract's TSV places them: where the
   *  page sets its first line off or runs it on. */
  readonly placed: ReadonlyMap<number, readonly PlacedLine[]>;
  readonly verseText: VerseText;
  /** The KJV as the tool's reader asks it, so places are declared only for
   *  the relative citations `manna egw add` would leave unlinked. */
  readonly bible: Bible;
  /** Every word of the KJV, lower-cased: the words a Scripture quotation's
   *  misread word is corrected to only when it is none of them. */
  readonly kjvWords: ReadonlySet<string>;
  /** Each copy's tesseract and Vision text of a printed page and the next:
   *  a misread word left in the finished text is settled by them, as the
   *  check holds it (the other readings of the page settle it first). */
  readonly readings: ReadingsOf;
}

/** A reading of the contents as built: how many questions it has. */
export interface ReadingReport {
  readonly title: string;
  readonly page: number;
  readonly questions: number;
  readonly titleFound: boolean;
}

/** A break in a reading's question numbers and what explains it. */
export interface ExplainedBreak extends QuestionBreak {
  readonly explanation: string;
  readonly by: 'not-a-question' | 'look' | 'open';
}

/** The book and everything the check reports about how it was made. */
export interface BuiltBook {
  readonly paragraphs: readonly LocalParagraph[];
  readonly sources: readonly PageSource[];
  readonly readings: readonly ReadingReport[];
  readonly breaks: readonly ExplainedBreak[];
  readonly fixes: readonly NumberFix[];
  /** Misread words of Scripture quotations set to the verse's word. */
  readonly quoteFixes: readonly QuoteFix[];
  /** Words no English the book knows holds, set to the word most of the
   *  page's other readings print, each with its page: those the finished
   *  book prints (a paragraph later dropped, or a word a later pass reset,
   *  is not one). */
  readonly settledWords: readonly (SettledWord & { readonly page: number })[];
  /** Text fixes whose wrong text no paragraph on their page holds. */
  readonly unusedFixes: readonly TextFix[];
  /** Line fixes whose wrong line no page holds. */
  readonly unusedLines: readonly LineFix[];
  /** Looks (citation, break, quotation) nothing in the book matched. */
  readonly unusedLooks: readonly string[];
  /** Paragraphs OCR read from the page's art and margins, left out. */
  readonly dropped: readonly DroppedCaption[];
  readonly settlements: readonly Settlement[];
  readonly mismatches: readonly ExplainedMismatch[];
  /** Each relative citation's declared place, and those none could be given. */
  readonly declared: readonly Declared[];
  readonly unplaced: readonly Unplaced[];
}

/** A quotation whose words do not match its verse, and what the page shows
 *  ('' when nothing explains it yet). */
export interface ExplainedMismatch extends Mismatch {
  readonly explanation: string;
}

const FIRST_READING_PAGE = 11;
const LAST_PAGE = 599;
const MIN_LETTERS = 200;

const GAME_OF_LIFE = 'The Game of Life';

/** The contents entries that are not readings: the chart and the Game of
 *  Life, which the title page's "one hundred and sixty-two readings" leaves
 *  out. */
export const NOT_READINGS: ReadonlySet<string> = new Set([
  'Eight Prominent Lines of Prophecy',
  GAME_OF_LIFE,
]);

/** Readings the book prints as prose, with no questions, and what the page
 *  shows. */
export const PROSE_READINGS: ReadonlyMap<string, string> = new Map([
  [
    "The World's Curse",
    'pp. 305-306 print the reading as an essay on strong drink, with no numbered questions',
  ],
]);

const pageTextOf = (
  pages: ReadonlyMap<number, OcrPage>,
  pdfPage: number,
  kind: 'text' | 'vision' | 'omnipage',
): string =>
  Option.match(Option.fromUndefinedOr(pages.get(pdfPage)), {
    onNone: () => '',
    onSome: (page) => page[kind],
  });

/** The OCR pages of the copy a printed page was taken from. */
const copyText = (places: Places, copy: BookPage['copy']): ReadonlyMap<number, OcrPage> => {
  if (copy === 'A') return places.a;
  return places.b;
};

/** The other readings of the printed page `page` and the one after it,
 *  each page without its running head and folio, so a paragraph carried
 *  over the turn reads on in them as in the book. */
const othersFor = (input: BookInput, places: Places, page: number): readonly OtherReading[] => {
  const textOf = (
    pages: ReadonlyMap<number, OcrPage>,
    pdfPage: number,
    kind: 'text' | 'vision' | 'omnipage',
  ) => bodyLines(pageTextOf(pages, pdfPage, kind)).join('\n');
  const here = [page, page + 1].flatMap((number) =>
    Option.toArray(Option.fromUndefinedOr(places.byPage.get(number))),
  );
  const first = here[0];
  if (!first) return [];
  const join = (pick: (at: BookPage) => string) => here.map(pick).join('\n');
  const inB = here.flatMap((at) => Option.toArray(Option.fromUndefinedOr(places.bOf.get(at.page))));
  const abbyy = (pdfPage: number): OtherReading => {
    const centre = Math.round((pdfPage / Math.max(1, input.B.length)) * input.abbyyB.length);
    return {
      name: 'B-abbyy',
      text: input.abbyyB.slice(Math.max(0, centre - 30_000), centre + 30_000),
    };
  };
  if (first.copy === 'B')
    return [
      { name: 'B-vision', text: join((at) => textOf(places.b, at.pdfPage, 'vision')) },
      abbyy(first.pdfPage),
    ];
  const out: OtherReading[] = [
    {
      name: 'A-vision',
      text: join((at) => said(at.copy === 'A', textOf(places.a, at.pdfPage, 'vision'), '')),
    },
    {
      name: 'A-omnipage',
      text: join((at) => said(at.copy === 'A', textOf(places.a, at.pdfPage, 'omnipage'), '')),
    },
  ];
  const ownB = inB[0];
  if (!ownB || !places.bOf.has(page)) return out;
  return [
    ...out,
    {
      name: 'B-tesseract',
      text: inB.map((pdfPage) => textOf(places.b, pdfPage, 'text')).join('\n'),
    },
    {
      name: 'B-vision',
      text: inB.map((pdfPage) => textOf(places.b, pdfPage, 'vision')).join('\n'),
    },
    abbyy(ownB),
  ];
};

interface Places {
  readonly byPage: ReadonlyMap<number, BookPage>;
  readonly bOf: ReadonlyMap<number, number>;
  readonly a: ReadonlyMap<number, OcrPage>;
  readonly b: ReadonlyMap<number, OcrPage>;
}

const visionOf = (places: Places, page: number): string =>
  Option.match(Option.fromUndefinedOr(places.byPage.get(page)), {
    onNone: () => '',
    onSome: (at) => pageTextOf(copyText(places, at.copy), at.pdfPage, 'vision'),
  });

/** Where each reading starts among the lines: after its title, found in a
 *  second reading of its first page, else in tesseract's own lines, else
 *  at its page's first line. */
const startsOf = (lines: readonly PageLine[], readings: readonly ContentsEntry[], places: Places) =>
  readings.map((reading) => {
    const found = Option.firstSomeOf([
      Option.liftPredicate(
        titleLineFrom(lines, reading, visionOf(places, reading.page)),
        (at) => at >= 0,
      ),
      Option.liftPredicate(titleLine(lines, reading), (at) => at >= 0),
    ]);
    return Option.match(found, {
      onNone: () => ({
        start: Math.max(
          0,
          lines.findIndex((line) => line.page >= reading.page),
        ),
        titled: false,
      }),
      onSome: (at) => ({ start: at + 1, titled: true }),
    });
  });

const explainBreak = (found: QuestionBreak): ExplainedBreak => {
  const look = BREAK_LOOKS.find(
    (entry) => entry.page === found.page && entry.printed === found.printed,
  );
  if (look) return { ...found, explanation: look.saw, by: 'look' };
  if (!found.text.includes('?') && found.kind === 'stray')
    return {
      ...found,
      explanation:
        'a line of prose or verse that opens with a number or a word read as one; it asks nothing',
      by: 'not-a-question',
    };
  return { ...found, explanation: '', by: 'open' };
};

/** The transcription with each page read again in its place; a read no
 *  paragraph's page takes is returned. A page with no paragraph of its own
 *  whose print OCR ran into the paragraph before (`from`) cuts that
 *  paragraph there and follows it. */
const readPages = <P extends LocalParagraph & { readonly reading: string }>(
  paragraphs: readonly P[],
  reads: readonly PageRead[],
) => {
  let out: (LocalParagraph & { readonly reading: string })[] = [...paragraphs];
  const unused: PageRead[] = [];
  for (const read of reads) {
    const own = out.findIndex((paragraph) => paragraph.page === read.page);
    const cut = Option.match(Option.fromUndefinedOr(read.from), {
      onNone: () => -1,
      onSome: (from) =>
        out.findLastIndex(
          (paragraph) => paragraph.page < read.page && paragraph.text.includes(from),
        ),
    });
    const at = Math.max(own, cut + 1);
    const first = out[own] ?? out[cut];
    if (!first || (own < 0 && cut < 0)) {
      unused.push(read);
      continue;
    }
    const fresh = read.paragraphs.map((paragraph) => ({
      page: paragraph.page ?? read.page,
      kind: paragraph.kind,
      text: paragraph.text,
      reading: first.reading,
    }));
    const before = out.slice(0, at);
    const held = out[cut];
    if (own < 0 && held && read.from)
      before[cut] = { ...held, text: held.text.slice(0, held.text.indexOf(read.from)).trimEnd() };
    out = [
      ...before,
      ...fresh,
      ...out.slice(at).filter((paragraph) => paragraph.page !== read.page),
    ];
  }
  return { paragraphs: out, unused };
};

/** The pages with each line fix made; a fix no line takes is returned. */
const fixLines = (pages: readonly BookPage[], fixes: readonly LineFix[]) => {
  const unused: LineFix[] = [];
  const out = pages.map((page) => {
    let lines = [...page.lines];
    for (const fix of fixes.filter((entry) => entry.page === page.page)) {
      const at = lines.findIndex((line) => line.startsWith(fix.wrong));
      if (at < 0) {
        unused.push(fix);
        continue;
      }
      lines = [
        ...lines.slice(0, at),
        ...fix.right.split('\n').filter((line) => line.length > 0),
        ...lines.slice(at + 1),
      ];
    }
    return { ...page, lines };
  });
  return { pages: out, unused };
};

/** The transcription with each text fix made: the first paragraph on the
 *  fix's page holding its wrong text; a fix none holds is returned unused. */
const applyFixes = <P extends LocalParagraph>(
  paragraphs: readonly P[],
  fixes: readonly TextFix[],
) => {
  const out = [...paragraphs];
  const unused: TextFix[] = [];
  for (const fix of fixes) {
    const whole =
      fix.right.length === 0 &&
      out.some((paragraph) => paragraph.page === fix.page && paragraph.text === fix.wrong);
    const at = out.findIndex(
      (paragraph) =>
        paragraph.page === fix.page &&
        (paragraph.text === fix.wrong || (!whole && paragraph.text.includes(fix.wrong))),
    );
    const found = out[at];
    if (!found) {
      unused.push(fix);
      continue;
    }
    if (fix.before) out.splice(at, 0, { ...found, ...fix.before });
    const here = at + Number(Boolean(fix.before));
    if (fix.whole) {
      out[here] = { ...found, kind: fix.whole, text: fix.right };
      continue;
    }
    if (fix.right.length === 0 && fix.wrong === found.text) {
      out.splice(here, 1);
      continue;
    }
    const text = found.text.replace(fix.wrong, () => fix.right);
    const placed = Option.match(Option.fromUndefinedOr(fix.placed), {
      onNone: () => ({}),
      onSome: (entry) => ({ placed: [...(found.placed ?? []), entry] }),
    });
    const place = Option.match(Option.fromUndefinedOr(fix.place), {
      onNone: () => ({}),
      onSome: (named) => ({ place: named }),
    });
    out[here] = { ...found, ...placed, ...place, text };
  }
  return { paragraphs: out, unused };
};

/** A reading's lines with the next reading's headpiece taken off: every
 *  line on the page the next reading's title stands on, before the title
 *  (the plate's lettering, picture and verse, the next reading's first
 *  page opening under its plate), save a quotation and its citation OCR
 *  read above the title (`carried`), which the next reading prints under
 *  its first question. */
export const headpieceOf = (own: readonly PageLine[], titlePage: number, page: number) => {
  const at = own.findIndex((line) => line.page === titlePage && line.page > page);
  if (at < 0) return { kept: own, plate: [], carried: [] };
  const tail = own.slice(at);
  const open = tail.findIndex((line) => /^\W{0,3}[“"‘]{1,2}\s?[A-Z]/.test(line.text));
  const run = quotationFrom(tail, open);
  const carried = run.filter(() => run.some((line) => CITED.test(line.text)));
  return {
    kept: own.slice(0, at),
    plate: tail.filter((line) => !carried.includes(line) && line.text.trim().length > 0),
    carried,
  };
};

/** The lines from `open` to the blank line after it, none when `open`
 *  is -1. */
const quotationFrom = (lines: readonly PageLine[], open: number): readonly PageLine[] => {
  if (open < 0) return [];
  const blank = lines.findIndex((line, index) => index > open && line.text.trim().length === 0);
  if (blank < 0) return lines.slice(open);
  return lines.slice(open, blank);
};

/** A line that cites a chapter and verse ("joy.’? Eccl.2:10, …"). */
const CITED = /\b(?:[1-3I] )?[A-Z][a-z]+\.?\s?\d{1,3}\s?:\s?\d{1,3}/;

/** A reading's lines with the lines carried from before its title set
 *  after its first question. */
export const underFirstQuestion = (
  own: readonly PageLine[],
  carried: readonly PageLine[],
): readonly PageLine[] => {
  if (carried.length === 0) return own;
  const asked = own.findIndex((line) => /\?\s*$/.test(line.text));
  if (asked < 0) return [...carried, ...own];
  return [...own.slice(0, asked + 1), ...carried, ...own.slice(asked + 1)];
};

/** A reading's lines without the next reading's title at their end: the
 *  title stands just before the next reading's start, blank lines between. */
const trimTitle = (
  own: readonly PageLine[],
  following: Option.Option<ContentsEntry>,
): readonly PageLine[] => {
  if (Option.isNone(following)) return own;
  const next = following.value;
  let end = own.length;
  while (end > 0 && own.length - end < 4) {
    const text = own[end - 1]?.text ?? '';
    if (text.trim().length > 0 && likeness(text, next.title) <= 0.6) break;
    end -= 1;
  }
  const cut = own.slice(end).some((line) => likeness(line.text, next.title) > 0.6);
  if (cut) return own.slice(0, end);
  return own;
};

/** The paragraphs with each one OCR broke at a line that opens with a
 *  number joined again: a citation's chapter and colon end one line and its
 *  verses open the next ("(Rev. 20:" / "4, 5) during"), or a date or a
 *  page list runs on ("Sept." / "27, 1540"). */
export const joinBroken = <P extends LocalParagraph>(paragraphs: readonly P[]): readonly P[] =>
  paragraphs.reduce<P[]>((out, paragraph) => {
    const last = out.at(-1);
    if (!last) {
      out.push(paragraph);
      return out;
    }
    const runsOn =
      last.kind === paragraph.kind &&
      last.kind !== 'question' &&
      last.kind !== 'heading' &&
      last.kind !== 'table' &&
      /^\d/.test(paragraph.text) &&
      /(?:\d[a-z]?\s?:|\d,|\b(?:Jan|Feb|Mar|Apr|Aug|Sept?|Oct|Nov|Dec)\.)$/.test(last.text);
    if (!runsOn) {
      out.push(paragraph);
      return out;
    }
    out[out.length - 1] = { ...last, text: `${last.text} ${paragraph.text}` };
    return out;
  }, []);

/** A run of capitals with the page number and specks a running head prints
 *  beside it ("\\WPORTANCE OF PRAYER. 89% -", "FOUR GREAT MONARCHIES. QT"). */
const CAPITAL_RUN = /[A-Z\\][A-Z’'\\]+(?:\s+[A-Z’'.]{2,}){1,7}(?:\s+\d{1,3})?[^A-Za-z0-9“"‘(]*/g;

/** The paragraphs with each running head OCR ran into their text taken out:
 *  a run of capitals that is a reading's title, where a paragraph goes on
 *  over a page and the page's head was read as a line of it (the head with
 *  no number beside it is not page furniture to the layout). */
export const stripRunningHeads = <P extends LocalParagraph>(
  paragraphs: readonly P[],
): readonly P[] =>
  paragraphs.map((paragraph) => {
    if (paragraph.kind === 'heading') return paragraph;
    const text = paragraph.text.replace(CAPITAL_RUN, (run, at: number) => {
      const before = paragraph.text.slice(Math.max(0, at - 24), at);
      if (/reading|[“"‘]\s*$/i.test(before)) return run;
      const head = CONTENTS.some((entry) => likeness(run, entry.title) >= 0.8);
      if (!head) return run;
      return ' '.repeat(Number(at + run.length < paragraph.text.length));
    });
    if (text === paragraph.text || text.replace(/[^A-Za-z]/g, '').length < 8) return paragraph;
    return { ...paragraph, text: text.replace(/\s{2,}/g, ' ').trim() };
  });

/** The words the book prints with a capital inside a sentence (after a
 *  lower-case word), lower-cased: "the Sabbath", "of the Devil". */
const capitalisedIn = (paragraphs: readonly LocalParagraph[]): ReadonlySet<string> =>
  new Set(
    paragraphs.flatMap((paragraph) =>
      [...paragraph.text.matchAll(/(?<=\b[a-z]+,? )([A-Z][a-z]{2,})\b/g)].map((found) =>
        (found[1] ?? '').toLowerCase(),
      ),
    ),
  );

/** The paragraphs without a speck standing alone (".", no letter or
 *  digit), nor one that is only a book's name the paragraph before cites ("Prov." after "… troubles.” Prov. 21:23."): the name a
 *  misread copy of the citation left on its own line once the citation was
 *  settled. */
export const dropLoneNames = <P extends LocalParagraph>(paragraphs: readonly P[]): readonly P[] =>
  paragraphs.filter((paragraph, index) => {
    if (!/[A-Za-z0-9]/.test(paragraph.text)) return false;
    const name = /^((?:[1-3] )?[A-Z][a-z]{1,12})\.?$/.exec(paragraph.text.trim())?.[1] ?? '';
    if (paragraph.kind === 'heading' || name.length === 0) return true;
    if (Option.isNone(placeOf(`${name} 1`))) return true;
    return !(paragraphs[index - 1]?.text ?? '').includes(`${name}.`);
  });

/** A paragraph's opening citation and its stop ("Verse 17. The reader …"). */
const CITATION_OPENING =
  /^((?:(?:[1-3] )?[A-Z][a-z]+\.?\s+\d{1,3}(?::\d{1,3})?|[Vv]erses?\s+\d{1,3})(?:\s?[-–,]\s?\d{1,3})*)\.+(?=\s|$)/;

/** A citation standing alone as a paragraph ("Verse 3."). */
const LONE_CITATION =
  /^((?:(?:[1-3] )?[A-Z][a-z]+\.?\s+)?(?:[Vv]erses?\s+)?\d{1,3}(?::\d{1,3})?(?:\s?[-–,]\s?\d{1,3})*)\.?$/;

/** The paragraphs without a citation printed once that OCR read twice: a
 *  paragraph that is only a citation the paragraph before already ends
 *  with, specks and all ("… the Lamb.” Verse 3 y sing Ss S" / "Verse 3."),
 *  the specks after it in the paragraph before taken off. */
export const dropRepeatedCitations = <P extends LocalParagraph>(
  paragraphs: readonly P[],
): readonly P[] =>
  paragraphs.reduce<P[]>((out, paragraph) => {
    const cited = LONE_CITATION.exec(paragraph.text.trim())?.[1] ?? '';
    const last = out.at(-1);
    const at = (last?.text ?? '').lastIndexOf(cited);
    const rest = last?.text.slice(at + cited.length) ?? '';
    if (
      !last ||
      cited.length === 0 ||
      at < 0 ||
      paragraph.kind === 'heading' ||
      !/^\.?(?:\s+\S{1,4}){0,4}$/.test(rest)
    ) {
      out.push(paragraph);
      return out;
    }
    out[out.length - 1] = { ...last, text: `${last.text.slice(0, at + cited.length)}.` };
    return out;
  }, []);

/** The paragraphs with a citation OCR set apart joined to the quotation it
 *  closes: a paragraph that opens with a citation and its stop ("Verse 6.",
 *  "Verse 17. The reader will notice …") after one of its kind that ends on
 *  its quotation's closing mark with no citation; specks after a citation
 *  standing alone ("Verse 21... oan") go. */
export const joinCitationLines = <P extends LocalParagraph>(
  paragraphs: readonly P[],
): readonly P[] =>
  paragraphs.reduce<P[]>((out, paragraph) => {
    const last = out.at(-1);
    const opening = CITATION_OPENING.exec(paragraph.text);
    if (
      !last ||
      !opening ||
      last.kind !== paragraph.kind ||
      (last.kind !== 'answer' && last.kind !== 'note') ||
      !/[”’"]$/.test(last.text)
    ) {
      out.push(paragraph);
      return out;
    }
    const rest = paragraph.text.slice(opening[0].length).trim();
    const text = said(
      /^[^\sA-Za-z]*[a-z]{0,3}$/.test(rest),
      `${opening[1] ?? ''}.`,
      paragraph.text.trim(),
    );
    out[out.length - 1] = { ...last, text: `${last.text} ${text}` };
    return out;
  }, []);

/** Every reading's paragraphs settled against the other readings, in order. */
const settleAll = (
  input: BookInput,
  places: Places,
  paragraphs: readonly (LocalParagraph & { readonly reading: string })[],
) => {
  let place = Option.none<CitationPlace>();
  let recent: CitationPlace[] = [];
  let reading = '';
  const settlements: Settlement[] = [];
  const mismatches: Mismatch[] = [];
  const out = paragraphs.map((paragraph): LocalParagraph => {
    const { reading: title, ...plain } = paragraph;
    if (paragraph.kind === 'heading' || paragraph.kind === 'table') return plain;
    if (title !== reading) {
      recent = [];
      reading = title;
    }
    const settled = settleParagraph({
      page: paragraph.page,
      text: paragraph.text,
      place: Option.firstSomeOf([
        Option.flatMap(Option.fromUndefinedOr(paragraph.place), placeOf),
        place,
      ]),
      others: othersFor(input, places, paragraph.page),
      verseText: input.verseText,
      looks: CITATION_LOOKS,
      recent,
    });
    for (const cited of settled.cited.toReversed())
      recent = [
        cited,
        ...recent.filter((at) => at.book !== cited.book || at.chapter !== cited.chapter),
      ].slice(0, 6);
    place = settled.place;
    settlements.push(...settled.settlements);
    mismatches.push(...settled.mismatches);
    return Option.match(settled.hint, {
      onNone: () => ({ ...plain, text: settled.text }),
      onSome: (hint) => ({ ...plain, text: settled.text, place: hint }),
    });
  });
  return { paragraphs: out, settlements, mismatches };
};

/** A paragraph's text with the stray marks OCR leaves at a quotation's or a
 *  citation's end taken out: a question mark read after a closing quote
 *  ("far better.”? Verse 23"), a doubled stop or a stop and semicolon after
 *  a paragraph's last citation ("Dan. 1:6..;"), specks after it set to the
 *  stop the page prints ("Rom. 7:9.:", "Gal. 3:29, °"), the stop put back
 *  after it ("Dan. 7:9, 10"), a signature mark read after the last stop
 *  ("Verse 17. 28"), a comma after a question's mark; a book's number read as a Roman numeral (the face's old-style 1,
 *  "I Peter 1:5") set as the Arabic numeral, and the old-style 1 read as a
 *  letter or mark ("T John 3:12", the page's "1 John 3:12") set as 1, or
 *  dropped where the 1 was read too ("J 1 Peter 3:18"). */
const tidy = (text: string): string =>
  text
    .replace(/\?\s*[—–~*-]+[.,]?$/, '?')
    .replace(/(\d\.)\s+[a-z]$/, '$1')
    .replace(
      /([”’"'.?!:])\s+(?:[{}\\%+»_|]+|1[%'])\s*(?=(?:[1-3I]\s?)?[A-Z][a-z]+\.?\s?\d)/g,
      '$1 ',
    )
    .replace(/\s\?\*[’?](?=\s+(?:[1-3I]\s)?[A-Z][a-z]+\.?\s?\d)/g, '?”')
    .replace(/([”’][.,]?)\s+[“"‘]\s?(?=(?:[1-3I]\s)?[A-Z][a-z]+\.?\s?\d)/g, '$1 ')
    .replace(/(?<![A-Za-z])([A-Z][a-z]{1,6}\.)(?=\d{1,3}:\d)/g, '$1 ')
    .replace(/\s?\?\?\?(?=\s|$)/g, '?”')
    .replace(/\.[’”]?\?\?(?=\s)/g, '.”')
    .replace(/\s\?\?’(?=\s)/g, '?”')
    .replace(/”\?\?(?=\s)/g, '”')
    .replace(/([”’.?!])\s+[b-z]\s+(?=(?:[1-3I]\s?)?[A-Z][a-z]+\.?\s?\d)/g, '$1 ')
    .replace(/(\b\d{1,3}:\d{1,3})(?=[A-Z][a-z])/g, '$1 ')
    .replace(/(\d,\s?)(?:II|Il|lI|ll)(?=[.;,]?(?:\s|$))/g, '$111')
    .replace(/(?<=\b11) ?(?:II|Il|lI|ll)(?=[.;,]?(?:\s|$))/g, '')
    .replace(/([.,;!])”\?[)>’'*-]*(?=\s|$)/g, '$1”')
    .replace(/([.?!\]])[.,;:]*;$/, '$1')
    .replace(/(\d)[.,;:]*;[.,;:]*$/, '$1.')
    .replace(/(\d)\.\.(?=\s|$)/g, '$1.')
    .replace(
      /((?:\d{1,3}:\d{1,3}|[Vv]erses?\s\d{1,3})(?:\s?[-–,]\s?\d{1,3})*\)?)(?:\s?[.,:;°]){1,4}$/,
      '$1.',
    )
    .replace(/((?:\d{1,3}:\d{1,3}|[Vv]erses?\s\d{1,3})(?:\s?[-–,]\s?\d{1,3})*)$/, '$1.')
    .replace(/([.?!][”’]?)\s+\d{1,2}$/, '$1')
    .replace(/\?[,.]$/, '?')
    .replace(/(?<=\d)(,\s?|-)(\d{1,3})\1\2(?!\d)/g, '$1$2')
    .replace(
      /\b(I{1,3}) (?=(?:John|Cor\.|Peter|Pet\.|Tim\.|Kings|Sam\.|Chron\.|Thess\.) ?\d)/g,
      (_, numeral: string) => `${String(numeral.length)} `,
    )
    .replace(
      /(?<![A-Za-z\d,;:])[lTJti|\]] ?(?=(?:John|Cor\.|Peter|Pet\.|Tim\.|Kings|Sam\.|Chron\.|Thess\.) ?\d{1,3}:)/g,
      '1 ',
    )
    .replace(
      /(?<![A-Za-z\d,;:])[lTJti|\]] (?=[1-3] (?:John|Cor\.|Peter|Pet\.|Tim\.|Kings|Sam\.|Chron\.|Thess\.) ?\d{1,3}:)/g,
      '',
    );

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

const NAMED = /(?<![A-Za-z])([A-Z][a-z]{1,7})(?=\.?\s\d{1,3}:\d)/g;
const NAME_LIKE = /(?<![A-Za-z])([A-Za-z]{3,8})(?=\.?\s?(\d{1,3}:\d|\d))/g;

/** The paragraphs with each book name OCR misread by one letter in a
 *  citation ("Web. 11:4", "yames 5:10", "Nerse 40") printed as the book
 *  prints it elsewhere: the names it prints before a chapter and verse five
 *  times or more, and "Verse". */
const mendNames = <P extends LocalParagraph>(paragraphs: readonly P[]): readonly P[] => {
  const counts = new Map<string, number>();
  for (const paragraph of paragraphs)
    for (const found of paragraph.text.matchAll(NAMED))
      counts.set(found[1] ?? '', (counts.get(found[1] ?? '') ?? 0) + 1);
  const names = [...counts]
    .filter(([, count]) => count >= 5)
    .toSorted((left, right) => right[1] - left[1])
    .map(([name]) => name);
  const known = [...names, 'Verse', 'Verses'];
  const nameFor = (word: string, numbers: string): string => {
    const lower = word.toLowerCase();
    if (known.some((name) => name.toLowerCase() === lower)) return word;
    const match = known.find(
      (name) =>
        (numbers.includes(':') || name.startsWith('Verse')) && oneEdit(lower, name.toLowerCase()),
    );
    return match ?? word;
  };
  const colon = new RegExp(
    String.raw`(?<![A-Za-z])((?:${names.join('|')})\.? \d{1,3})\. ?(\d{1,3})(?=[.;,)]?(?:\s|$))`,
    'g',
  );
  return paragraphs.map((paragraph) => ({
    ...paragraph,
    text: paragraph.text
      .replace(colon, '$1:$2')
      .replace(NAME_LIKE, (word: string, _same: string, numbers: string) => nameFor(word, numbers)),
  }));
};

/** A question's last mark as printed, a question mark: OCR reads it with
 *  specks after it ("?P", "? ‘", "?.,") or as "°" or ">". */
const endAsking = (kind: LocalParagraph['kind'], text: string): string => {
  if (kind !== 'question') return text;
  return text
    .replace(/^(\d{1,3})\s?\.[^\s\w]?\s+(?:\S{1,4}\s+)?\1\s?\.[^\s\w]*\s*/, '$1. ')
    .replace(/(?<=\s)[|_}{#~<>@=+]+\s/g, '')
    .replace(/([a-z])[_‘“]([a-z])/g, '$1 $2')
    .replace(/\?(?:P|[^\w\s]|\s)+$/, (found) => {
      if (/^\?[”’]$/.test(found)) return found;
      return '?';
    })
    .replace(/\s?[>°|}]+\?$/, '?')
    .replace(/^([^?]*[a-z])P\.?$/, '$1?')
    .replace(/\s[>°]$/, '?');
};

/** A reading's paragraphs with question 1's opening mended. */
const mendFirst = (
  paragraphs: readonly LocalParagraph[],
  second: Option.Option<string>,
  counts: WordCounts,
): readonly LocalParagraph[] =>
  paragraphs
    .map((paragraph) => {
      if (paragraph.kind !== 'question' || !paragraph.text.startsWith('1.')) return paragraph;
      return {
        ...paragraph,
        text: cleanCitations(cleanText(mendOpening(paragraph.text, second, counts))),
      };
    })
    .reduce<LocalParagraph[]>((out, paragraph) => {
      const last = out.at(-1);
      const index = out.length - 1;
      const tail = /\?\s*[—–-]\s*([A-Za-z]+)$/.exec(last?.text ?? '')?.[1] ?? '';
      const runsOn = new RegExp(String.raw`^[—–-]\s*${tail}\b`);
      if (!last || last.kind !== 'question' || tail.length === 0 || !runsOn.test(paragraph.text)) {
        out.push(paragraph);
        return out;
      }
      const text = `${last.text.slice(0, last.text.length - tail.length).trimEnd()} ${paragraph.text.replace(/^[—–-]\s*/, '')}`;
      out[index] = { ...last, text };
      return out;
    }, []);

/** The pages each word of the book's paragraphs stands on, lower-cased: a
 *  word a misreading made stands on one page and is none of the KJV's; the
 *  word it is set to is printed elsewhere or is the KJV's. */
const wordPagesIn = (
  paragraphs: readonly LocalParagraph[],
): ReadonlyMap<string, ReadonlySet<number>> => {
  const pages = new Map<string, Set<number>>();
  for (const paragraph of paragraphs)
    for (const word of paragraph.text.toLowerCase().match(/[a-z]+/g) ?? [])
      pages.set(word, (pages.get(word) ?? new Set<number>()).add(paragraph.page));
  return pages;
};

/** Where each printed page's text comes from, as the build lays it out:
 *  a copy and its scanned page, or none. */
export const pageSources = (A: readonly ScanPage[], B: readonly ScanPage[]) =>
  bookPages({ A, B }, PAGE_FIXES, { first: 1, last: LAST_PAGE, minLetters: MIN_LETTERS }).sources;

/** Where a page's lines sit, and its continuation indent: read from the
 *  lines that open no block (none after a blank line) and hold a long
 *  run of letters. */
const placedPage = (lines: readonly string[], placed: readonly PlacedLine[]) => {
  const at = placeLines(lines, inkLinesOf(placed));
  const lefts = [...at]
    .filter(
      ([index]) =>
        index > 0 &&
        (lines[index - 1] ?? '').length > 0 &&
        (lines[index] ?? '').replace(/[^A-Za-z]/g, '').length >= 25,
    )
    .map(([, place]) => place.left);
  return Option.match(continuationOf(lefts), {
    onNone: () => ({ at }),
    onSome: (continuation) => ({ at, continuation }),
  });
};

/** The book from its readings. */
export const buildBook = (input: BookInput): BuiltBook => {
  const laid = bookPages({ A: input.A, B: input.B }, PAGE_FIXES, {
    first: 1,
    last: LAST_PAGE,
    minLetters: MIN_LETTERS,
  });
  const firsts = new Set(CONTENTS.map((entry) => entry.page));
  const lineFixed = fixLines(
    laid.pages.map((page) => ({
      ...page,
      lines: Option.match(
        Option.liftPredicate(page.page, (at) => firsts.has(at)),
        {
          onNone: () => page.lines,
          onSome: (at) => inPrintOrder(page.lines, input.placed.get(at) ?? []),
        },
      ),
    })),
    LINE_FIXES,
  );
  const lined = {
    ...lineFixed,
    pages: lineFixed.pages.map((page) => ({
      ...page,
      turn: turnOf(
        input.placed.get(page.page) ?? [],
        page.lines.find((line) => line.replace(/[^A-Za-z]/g, '').length >= 8) ?? '',
      ),
      ...placedPage(page.lines, input.placed.get(page.page) ?? []),
    })),
  };
  const bOf = new Map<number, number>();
  for (const [pdfPage, page] of numberPages(input.B, PAGE_FIXES.B))
    if (!bOf.has(page)) bOf.set(page, pdfPage);
  const places: Places = {
    byPage: new Map(lined.pages.map((page) => [page.page, page])),
    bOf,
    a: new Map(input.A.map((page) => [page.pdfPage, page])),
    b: new Map(input.B.map((page) => [page.pdfPage, page])),
  };
  const vocabulary = vocabularyOf(lined.pages);
  const counts = wordCountsOf(lined.pages);
  const readings = CONTENTS.toSorted((left, right) => left.page - right.page).filter(
    (entry) => entry.page < LAST_PAGE,
  );
  const body = readings.filter((entry) => entry.title !== GAME_OF_LIFE);
  const lines = linesOf(
    lined.pages.filter((page) => page.page >= FIRST_READING_PAGE && page.page < 585),
  );
  const starts = startsOf(lines, body, places);
  const split = body.map((reading, index) =>
    headpieceOf(
      trimTitle(
        lines.slice(starts[index]?.start ?? 0, starts[index + 1]?.start ?? lines.length),
        Option.fromUndefinedOr(body[index + 1]),
      ),
      Option.match(Option.fromUndefinedOr(starts[index + 1]), {
        onNone: () => 0,
        onSome: (next) => Number(next.titled) * (lines[next.start - 1]?.page ?? 0),
      }),
      reading.page,
    ),
  );
  const transcribed = body.map((reading, index) => {
    const own = underFirstQuestion(split[index]?.kept ?? [], split[index - 1]?.carried ?? []);
    const pages = [...new Set(own.map((line) => line.page))];
    const hints = questionHints(
      pages.flatMap((page) =>
        othersFor(input, places, page)
          .filter((other) => other.name !== 'B-abbyy')
          .map((other) => other.text),
      ),
    );
    const titled = starts[index]?.titled ?? false;
    const first = Option.filter(
      firstQuestionFrom(reading, visionOf(places, reading.page)),
      () => !titled,
    );
    if (NOT_READINGS.has(reading.title))
      return {
        reading,
        titled,
        text: {
          paragraphs: transcribeProse(reading.title, reading.page, own),
          breaks: [],
          questions: 0,
          fixes: [],
        },
      };
    const text = transcribeReading(reading, own, vocabulary, hints, first);
    return {
      reading,
      titled,
      text: {
        ...text,
        paragraphs: mendFirst(
          text.paragraphs,
          firstQuestionFrom(reading, visionOf(places, reading.page)),
          counts,
        ),
      },
    };
  });
  const game = transcribeProse(
    GAME_OF_LIFE,
    585,
    linesOf(lined.pages.filter((page) => page.page >= 585 && page.page <= 593)),
  );
  const paragraphs = [
    ...transcribed.flatMap(({ reading, text }) =>
      text.paragraphs.map((paragraph) => ({ ...paragraph, reading: reading.title })),
    ),
    ...game.map((paragraph) => ({ ...paragraph, reading: GAME_OF_LIFE })),
  ];
  const front = [
    ...TITLE_PAGES,
    ...prefaceOf(
      [3, 4].map((pdfPage) => pageTextOf(places.a, pdfPage, 'text')),
      vocabulary,
    ),
  ];
  const reread = readPages(paragraphs, PAGE_READS);
  const fixed = applyFixes(stripRunningHeads(reread.paragraphs), TEXT_FIXES);
  const looked = (paragraph: LocalParagraph) =>
    TEXT_FIXES.some(
      (fix) => Boolean(fix.whole) && fix.page === paragraph.page && fix.right === paragraph.text,
    );
  const captions = dropCaptions(fixed.paragraphs, vocabulary, looked);
  const plates = dropHeadpieces(captions.paragraphs, vocabulary, looked);
  const settled = settleAll(input, places, joinBroken(plates.paragraphs));
  const spelled = (paragraph: LocalParagraph): string => {
    if (paragraph.kind !== 'question') return paragraph.text;
    const readings = [paragraph.page, paragraph.page + 1].flatMap((page) =>
      othersFor(input, places, page).map((other) => other.text),
    );
    return settleAlphabet(paragraph.text, readings).text;
  };
  const breaks = transcribed
    .filter(({ reading }) => !NOT_READINGS.has(reading.title))
    .flatMap(({ text }) => text.breaks.map(explainBreak));
  const usesOf = (look: Look) =>
    settled.settlements.filter(
      (entry) => entry.rule === 'look' && entry.page === look.page && entry.evidence === look.saw,
    ).length;
  const unusedLooks = [
    ...CITATION_LOOKS.filter((look) => usesOf(look) === 0).map(
      (look) => `citation look p.${String(look.page)} "${look.read}"`,
    ),
    ...BREAK_LOOKS.filter(
      (look) =>
        !breaks.some(
          (found) =>
            found.by === 'look' && found.page === look.page && found.printed === look.printed,
        ),
    ).map((look) => `break look p.${String(look.page)} "${look.printed}"`),
    ...reread.unused.map((read) => `page read p.${String(read.page)}`),
    ...MISMATCH_LOOKS.filter(
      (look) =>
        !settled.mismatches.some(
          (mismatch) => mismatch.page === look.page && mismatch.cited === look.cited,
        ),
    ).map((look) => `quotation look p.${String(look.page)} ${look.cited}`),
  ];
  const pagesOf = wordPagesIn(settled.paragraphs);
  const kjv = (word: string) => input.kjvWords.has(word.toLowerCase());
  const misread = (word: string) => !kjv(word) && pagesOf.get(word.toLowerCase())?.size === 1;
  const known = (word: string) => kjv(word) || pagesOf.has(word.toLowerCase());
  const words: (SettledWord & { readonly page: number })[] = [];
  const worded = (paragraph: LocalParagraph): string => {
    const text = spelled(paragraph);
    if (paragraph.kind === 'table' || paragraph.kind === 'heading') return text;
    const result = settleWords(
      text,
      othersFor(input, places, paragraph.page).map((other) => other.text),
      misread,
      known,
    );
    words.push(...result.settled.map((word) => ({ ...word, page: paragraph.page })));
    return result.text;
  };
  const after = applyFixes(
    mendNames(
      settled.paragraphs.map((paragraph) => ({
        ...paragraph,
        text: endAsking(paragraph.kind, tidy(worded(paragraph))),
      })),
    ),
    fixed.unused,
  );
  const placedOn = (page: number) => input.placed.get(page) ?? [];
  const versed = byStanzas(after.paragraphs, verseBlocksOf(after.paragraphs, placedOn));
  const marked = markVerse<InkLine>(verseBlocksOf(versed, placedOn));
  const inkOf = (page: number) => marked(page, inkLinesOf(placedOn(page)));
  const parted = splitAtIndent(
    versed,
    runOnsOf(versed, insideLines(versed, inkOf), INDENT_KEYS),
    'note',
  );
  const placed = declarePlaces(
    [...front, ...joinCitationLines(dropRepeatedCitations(dropLoneNames(parted)))],
    input.bible,
    input.verseText,
    PLACE_LOOKS,
  );
  const sources = { ...input, capitalised: capitalisedIn(placed.paragraphs) };
  const quoted = placed.paragraphs.map((paragraph) =>
    correctQuotes(
      paragraph,
      othersFor(input, places, paragraph.page).map((other) => other.text),
      sources,
    ),
  );
  const quotedParagraphs = quoted.map((entry) => entry.paragraph);
  const finalPages = wordPagesIn(quotedParagraphs);
  const settledLast = quotedParagraphs.map((paragraph) => {
    if (paragraph.kind === 'table' || paragraph.kind === 'heading') return paragraph;
    const result = settleWords(
      paragraph.text,
      input.readings(paragraph.page).map((reading) => `${reading.text}\n${reading.next}`),
      (word) => !kjv(word) && finalPages.get(word.toLowerCase())?.size === 1,
      (word) => kjv(word) || finalPages.has(word.toLowerCase()),
    );
    words.push(...result.settled.map((word) => ({ ...word, page: paragraph.page })));
    return { ...paragraph, text: result.text };
  });
  return {
    paragraphs: settledLast,
    quoteFixes: quoted.flatMap((entry) => entry.fixes),
    settledWords: words.filter((word) =>
      settledLast.some(
        (paragraph) =>
          paragraph.page === word.page &&
          new RegExp(String.raw`(?<![A-Za-z])${word.to}(?![A-Za-z])`).test(paragraph.text),
      ),
    ),
    declared: placed.declared,
    unplaced: placed.unplaced,
    sources: laid.sources,
    readings: transcribed.map(({ reading, titled, text }) => ({
      title: reading.title,
      page: reading.page,
      questions: text.questions,
      titleFound: titled,
    })),
    breaks,
    fixes: transcribed.flatMap(({ text }) => text.fixes),
    unusedFixes: after.unused,
    unusedLines: lined.unused,
    unusedLooks,
    dropped: [
      ...split.flatMap((entry) =>
        Option.toArray(
          Option.map(Option.fromUndefinedOr(entry.plate[0]), (first) => ({
            page: first.page,
            text: entry.plate.map((line) => line.text.trim()).join(' '),
            kind: 'headpiece' as const,
          })),
        ),
      ),
      ...captions.dropped,
      ...plates.dropped,
    ],
    settlements: settled.settlements,
    mismatches: settled.mismatches.map((mismatch) => ({
      ...mismatch,
      explanation:
        MISMATCH_LOOKS.find((look) => look.page === mismatch.page && look.cited === mismatch.cited)
          ?.saw ?? '',
    })),
  };
};

export { cleanCitations, cleanText, joinLines };
