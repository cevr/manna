/**
 * The page's indent as the law of a paragraph break. The book sets a
 * paragraph's first line apart from its other lines (an answer's quotation
 * hangs out, a note's or a reader's paragraph opens at its own edge) and
 * runs every other line of the prose column at one left edge, the page's
 * continuation indent. A line at that edge goes on the paragraph above it;
 * a line elsewhere opens one, save a note (NOTE. opens at the continuation
 * edge) and the verse column and centred lines (past the prose column).
 */

import { Option } from 'effect';

/** A line as tesseract's TSV places it: its text, its left edge read at
 *  its first word that is not a speck, and its top. */
export interface InkLine {
  readonly text: string;
  readonly left: number;
  readonly top: number;
  /** How far right of the line's first mark its text starts: wide where
   *  a drop capital's ornament stands before it. */
  readonly apart: number;
  /** Whether the line is one of a block of verse (`stanzas.ts`). */
  readonly verse?: boolean;
}

/** Where a line sits on its page. */
export interface At {
  readonly left: number;
  readonly top: number;
  readonly apart: number;
  readonly verse?: boolean;
}

/** Whether a line stands in the verse column or is centred: a line of a
 *  block of verse, or one past the prose column. */
export const inVerseColumn = (at: At): boolean => at.verse === true || at.left >= VERSE_EDGE;

/** A word OCR read from a speck, not ink of a word: a mark alone. */
export const SPECK = /^[_&»*•,|~;:+=°-]+$/u;

/** The left edge, in the scan's pixels, past which a line stands in the
 *  verse column or is centred; the prose column's lines lie left of it. */
export const VERSE_EDGE = 420;

/** How far, in the scan's pixels, a line may lie from an edge and still
 *  stand at it. */
const AT_EDGE = 20;

/** How far left of the continuation edge a line's first mark may hang (an
 *  opening quotation mark set in the margin) and the line still stand at
 *  it. */
const HANG = 25;

/** How far right of an ornament, in the scan's pixels, the text of a line
 *  beside a drop capital starts. */
const BESIDE = 60;

/** A text ending where a citation cannot end: a book's, a volume's, a
 *  page's or a month's short name, its numbers on the next line ("1 Cor."
 *  over "15. One", "vol." over "4, art.", "Aug." over "11, 1840"). */
const BROKEN_END = /(?:^|\s)(?:[1-3]\s)?[A-Z][a-z]{1,5}\.$|(?:^|\s)(?:pp?|vol|art|chap|sec)\.$/u;

const lettersLow = (text: string): string => text.replace(/[^A-Za-z]/g, '').toLowerCase();

/** The pieces of five letters of a key. */
const grams = (key: string): readonly string[] =>
  Array.from({ length: Math.max(0, key.length - 4) }, (_, index) => key.slice(index, index + 5));

/** The line, at or after `from`, whose letters (as `part` gives them)
 *  hold most of the key's pieces of five letters: three in five at least,
 *  and no line two or more away close behind. */
export const placeOf = (
  count: number,
  from: number,
  key: string,
  part: (index: number) => string,
): Option.Option<number> => {
  const pieces = grams(key);
  if (pieces.length < 6) return Option.none();
  const scored = Array.from({ length: Math.max(0, count - from) }, (_, offset) => from + offset)
    .map((index) => {
      const letters = part(index);
      return {
        index,
        share: pieces.filter((piece) => letters.includes(piece)).length / pieces.length,
      };
    })
    .toSorted((left, right) => right.share - left.share);
  const [best] = scored;
  if (!best || best.share < 0.6) return Option.none();
  const rival = scored.find((entry) => Math.abs(entry.index - best.index) > 1);
  if (rival && rival.share > best.share - 0.2) return Option.none();
  return Option.some(best.index);
};

/** A page's lines from its TSV, top down, each at its first inked word;
 *  lines of under three letters (specks, folios) left out. */
export const inkLinesOf = (
  lines: readonly {
    readonly text: string;
    readonly lead?: number;
    readonly left: number;
    readonly top: number;
  }[],
): readonly InkLine[] =>
  lines
    .map((line) => ({
      text: line.text.trim(),
      left: line.lead ?? line.left,
      top: line.top,
      apart: (line.lead ?? line.left) - line.left,
    }))
    .filter((line) => lettersLow(line.text).length >= 3)
    .toSorted((left, right) => left.top - right.top);

/** The left edge most lines stand at, give or take eight pixels: the
 *  page's continuation indent, read from its long lines that open no
 *  paragraph and stand in the prose column; of two edges as common, the
 *  left one (lines beside a drop capital or a centred line stand right). */
export const continuationOf = (all: readonly number[]): Option.Option<number> => {
  const lefts = all.filter((left) => left < VERSE_EDGE);
  let best = Option.none<number>();
  let most = 2;
  for (const left of lefts) {
    const near = lefts.filter((other) => Math.abs(other - left) <= 8).length;
    if (near > most || (near === most && Option.exists(best, (edge) => left < edge))) {
      most = near;
      best = Option.some(left);
    }
  }
  return best;
};

/** Why the page's indent joins a block to the paragraph above it on the
 *  same page. */
export type Seam =
  | 'one printed line'
  | 'at the continuation indent'
  | 'a citation broken over the line'
  | 'beside the drop capital'
  | "at the paragraph's continuation"
  | 'opens with an ellipsis'
  | 'opens with the number the paragraph before ends with';

/** Two neighbouring pieces of text on one page: the end of the one above
 *  (its last line, its first line where the page holds it, its text) and
 *  the start of the one below. */
export interface Meeting {
  readonly before: string;
  readonly after: string;
  readonly last: At;
  readonly first: Option.Option<At>;
  readonly next: At;
  readonly continuation: Option.Option<number>;
}

/** The run of numbers a text opens with, before its first letter, when
 *  its numbers are the last the text before ends with: a number the split
 *  printed twice ("Verse 7." over "7. .More", "Eph. 1:12." over "1; 12,
 *  They"). */
export const twiceOf = (before: string, after: string): Option.Option<string> => {
  const run = /^[^\p{L}\d(]{0,2}\d[\d\s.,:;]*/u.exec(after)?.[0] ?? '';
  const ending = /\d[\d\s.,:;-]*\.?\s*$/u.exec(before)?.[0] ?? '';
  const numbers = run.match(/\d+/g) ?? [];
  const ends = ending.match(/\d+/g) ?? [];
  return Option.liftPredicate(
    run,
    () =>
      numbers.length > 0 &&
      ends.length >= numbers.length &&
      ends.slice(-numbers.length).join(' ') === numbers.join(' '),
  );
};

/** A row of a list the page sets line by line, each at the list's own
 *  hanging edge: it opens with a number in brackets ("(5.) He shall"). */
export const LIST_ROW = /^\(\s?\d{1,2}\s?\.?\s?\)/u;

/** Whether a text opens a note, which the page sets at the continuation
 *  edge yet as a paragraph of its own. */
export const opensNote = (text: string): boolean => /^No[a-zA-Z]{1,4}\s*[.,]/u.test(text.trim());

/** Why the page's indent joins the text below to the paragraph above: one
 *  printed line OCR read in two; a line at the page's continuation indent,
 *  or at the paragraph's own continuation edge; an opening ellipsis; or a
 *  number the split printed twice, or a citation broken over the line.
 *  Beside a drop capital, whose ornament stands before a line, a line
 *  indented right of the line above goes on its paragraph.
 *  A line indented right of the continuation edge opens a paragraph of a
 *  note's quotations, as one hung left of it opens an answer or a note. None where a line stands in the verse
 *  column or centred, a row of a bracket-numbered list, or the page's
 *  edges do not tell. A number printed
 *  twice stands at the continuation edge or right of it, never at the
 *  question's edge left of it. */
export const seamOf = (meeting: Meeting): Option.Option<Seam> => {
  const { last, next } = meeting;
  if (last.verse === true || next.verse === true) return Option.none();
  if (Math.abs(last.top - next.top) < 12 && last.left < VERSE_EDGE)
    return Option.some('one printed line');
  if (next.apart > BESIDE && next.left - last.left >= 15 && next.top - last.top < 60)
    return Option.some('beside the drop capital');
  if (inVerseColumn(last) || inVerseColumn(next)) return Option.none();
  if (LIST_ROW.test(meeting.after.trim())) return Option.none();
  const inside = Option.exists(meeting.continuation, (edge) => next.left >= edge - HANG);
  if (inside && Option.isSome(twiceOf(meeting.before, meeting.after)))
    return Option.some('opens with the number the paragraph before ends with');
  if (
    inside &&
    BROKEN_END.test(meeting.before.trim()) &&
    /^[\dIilo][\dIilo]?[\d\s.,:;]/u.test(meeting.after.trim())
  )
    return Option.some('a citation broken over the line');
  if (
    Option.exists(
      meeting.continuation,
      (edge) => next.left >= edge - HANG && next.left <= edge + AT_EDGE,
    )
  )
    return Option.some('at the continuation indent');
  if (Option.isSome(meeting.first) && Math.abs(next.left - last.left) <= AT_EDGE)
    return Option.some("at the paragraph's continuation");
  if (/^\.[.\s]*[A-Za-z]/u.test(meeting.after.trim())) return Option.some('opens with an ellipsis');
  return Option.none();
};

/** Each text line of a page with the TSV line it is, matched in order by
 *  its letters; a line too short to match, or matched nowhere, is not
 *  placed. */
export const placeLines = (
  texts: readonly string[],
  lines: readonly InkLine[],
): ReadonlyMap<number, At> => {
  const letters = lines.map((line) => lettersLow(line.text));
  const at = new Map<number, At>();
  let cursor = 0;
  texts.forEach((text, index) => {
    const key = lettersLow(text).slice(0, 24);
    if (key.length < 10) return;
    const near = placeOf(Math.min(lines.length, cursor + 6), cursor, key, (line) =>
      (letters[line] ?? '').slice(0, 30),
    );
    const found = Option.orElse(near, () =>
      placeOf(lines.length, 0, key, (line) => (letters[line] ?? '').slice(0, 30)),
    );
    if (Option.isNone(found)) return;
    const line = lines[found.value];
    if (!line) return;
    at.set(index, { left: line.left, top: line.top, apart: line.apart, verse: line.verse });
    cursor = found.value + 1;
  });
  return at;
};

/** A paragraph as the book holds it. */
export interface Held {
  readonly page: number;
  readonly kind: string;
  readonly text: string;
  /** A heading's level: 2 opens a reading. */
  readonly level?: number;
}

/** Two paragraphs on one page the page's indent shows as one, or a pair
 *  the audit passes or cannot place. */
export interface Pair {
  /** The two paragraphs' refs on their page, "227.13/227.14". */
  readonly refs: string;
  readonly page: number;
  readonly before: string;
  readonly after: string;
  /** Why the indent joins them, why it passes them, or why the pair
   *  cannot be placed. */
  readonly why: string;
}

/** What the indent audit found over a book's same-page pairs of answers,
 *  notes and paragraphs of prose. */
export interface IndentAudit {
  readonly audited: number;
  readonly named: readonly Pair[];
  /** Pairs the indent would join that a stated exception passes: a note
   *  opens at the continuation edge, a line in the verse column. */
  readonly passed: readonly Pair[];
  readonly unplaced: readonly Pair[];
}

const PROSE_KINDS: ReadonlySet<string> = new Set(['answer', 'note', 'paragraph']);

/** Each paragraph's ref on its page: its page and its place among the
 *  page's paragraphs that are not headings. */
const refsOf = (paragraphs: readonly Held[]): readonly string[] => {
  const counts = new Map<number, number>();
  return paragraphs.map((paragraph) => {
    const count = (counts.get(paragraph.page) ?? 0) + Number(paragraph.kind !== 'heading');
    counts.set(paragraph.page, count);
    return `${String(paragraph.page)}.${String(count)}`;
  });
};

/** A page's TSV lines, each with its letters. */
interface Lettered extends InkLine {
  readonly letters: string;
}

/** A pair's outcome: named, passed by an exception, not placed, or apart
 *  (the page prints two paragraphs). */
type Outcome = readonly ['named' | 'passed' | 'unplaced' | 'apart', string];

/** The letters of a paragraph's opening, its question number left out. */
const openingOf = (text: string): string =>
  lettersLow(text.replace(/^\d{1,3}\.\s*/u, '')).slice(0, 30);

/** Where a page's paragraphs stand on its lines: each one's first and last
 *  line, where its letters place them (its first line holds its first
 *  eight letters where one does); its last line, failing that, one
 *  that holds its last eight letters, read up to them, for a paragraph
 *  that ends mid-line; each searched from its floor (below a reading's
 *  title for the paragraphs under it). */
const placesOf = (
  lines: readonly Lettered[],
  texts: ReadonlyMap<number, string>,
  floorOf: (index: number) => number = () => 0,
) => {
  const head = (line: number) =>
    `${lines[line]?.letters ?? ''}${lines[line + 1]?.letters ?? ''}`.slice(0, 45);
  const tail = (line: number) =>
    `${lines[line - 1]?.letters ?? ''}${lines[line]?.letters ?? ''}`.slice(-45);
  const within = (ending: string) => (line: number) => {
    const letters = lines[line]?.letters ?? '';
    const end = letters.lastIndexOf(ending);
    if (end < 0) return '';
    return `${lines[line - 1]?.letters ?? ''}${letters.slice(0, end + ending.length)}`.slice(-45);
  };
  const firstAt = new Map<number, number>();
  const lastAt = new Map<number, number>();
  const opens = (key: string) => (line: number) => {
    if (!(lines[line]?.letters ?? '').includes(key.slice(0, 8))) return '';
    return head(line);
  };
  for (const [index, text] of texts) {
    const first = Option.orElse(
      placeOf(lines.length, floorOf(index), openingOf(text), opens(openingOf(text))),
      () => placeOf(lines.length, floorOf(index), openingOf(text), head),
    );
    const from = Option.getOrElse(first, () => 0);
    Option.map(first, (line) => firstAt.set(index, line));
    const ending = lettersLow(text).slice(-30);
    const last = Option.orElse(placeOf(lines.length, from, ending, tail), () =>
      placeOf(lines.length, from, ending, within(ending.slice(-8))),
    );
    Option.map(last, (line) => lastAt.set(index, line));
  }
  return { head, firstAt, lastAt };
};

/** The line a paragraph opens on below the paragraph before, which ends on
 *  `lastLine`: found by its letters below it, or on the same line where
 *  that line runs on into its opening. */
const openingLine = (
  lines: readonly Lettered[],
  head: (line: number) => string,
  lastLine: number,
  above: string,
  below: string,
): Option.Option<number> => {
  const key = openingOf(below);
  return Option.orElse(placeOf(lines.length, lastLine + 1, key, head), () => {
    const ending = lettersLow(above).slice(-12);
    const line = lines[lastLine]?.letters ?? '';
    const at = line.lastIndexOf(ending);
    return Option.liftPredicate(
      lastLine,
      () => at >= 0 && line.slice(at + ending.length).startsWith(key.slice(0, 10)),
    );
  });
};

/** A pair the page's indent leaves apart: passed by the exception that
 *  decides it (a row of a bracket-numbered list, a line in the verse
 *  column or centred), or apart. */
const exceptionOf = (meeting: Meeting, below: string): Outcome => {
  if (LIST_ROW.test(below.trim())) return ['passed', 'a list row'];
  if (inVerseColumn(meeting.last) || inVerseColumn(meeting.next))
    return ['passed', 'the verse column or a centred line'];
  return ['apart', ''];
};

/** The outcome of one pair whose lines the page places. */
const judged = (meeting: Meeting, sameLine: boolean, below: string): Outcome => {
  const seam = Option.orElse(
    Option.liftPredicate(`one printed line` satisfies Seam, () => sameLine),
    () => seamOf(meeting),
  );
  return Option.match(seam, {
    onNone: (): Outcome => exceptionOf(meeting, below),
    onSome: (why): Outcome => {
      if (opensNote(below)) return ['passed', `a note: ${why}`];
      return ['named', why];
    },
  });
};

/** Each same-page pair of a page with its outcome. */
const pageOutcomes = (
  paragraphs: readonly Held[],
  indexes: readonly number[],
  lines: readonly Lettered[],
): readonly (readonly [number, Outcome])[] => {
  const pairs = indexes.filter((index) => {
    const above = paragraphs[index - 1];
    const below = paragraphs[index];
    return (
      above?.page === below?.page &&
      PROSE_KINDS.has(above?.kind ?? '') &&
      PROSE_KINDS.has(below?.kind ?? '')
    );
  });
  if (lines.length === 0)
    return pairs.map((index) => [index, ['unplaced', 'no TSV lines for the page']] as const);
  const { head, firstAt, lastAt } = placesOf(
    lines,
    new Map(indexes.map((index) => [index, paragraphs[index]?.text ?? ''])),
  );
  const firsts = new Set(firstAt.values());
  const continuation = continuationOf(
    lines
      .filter((line, at) => !firsts.has(at) && line.letters.length >= 12)
      .map((line) => line.left),
  );
  return pairs.map((index) => {
    const above = paragraphs[index - 1]?.text ?? '';
    const below = paragraphs[index]?.text ?? '';
    const placedLast = Option.fromUndefinedOr(lastAt.get(index - 1));
    if (Option.isNone(placedLast))
      return [index, ['unplaced', "the first paragraph's last line is not found on the page"]];
    const lastLine = placedLast.value;
    const found = openingLine(lines, head, lastLine, above, below);
    const last = lines[lastLine];
    const next = Option.flatMap(found, (line) => Option.fromUndefinedOr(lines[line]));
    if (!last || Option.isNone(next))
      return [
        index,
        ['unplaced', "the second paragraph's first line is not found below the first's last"],
      ];
    const first = Option.filter(
      Option.flatMap(Option.fromUndefinedOr(firstAt.get(index - 1)), (line) =>
        Option.fromUndefinedOr(lines[line]),
      ),
      (line) => line !== last,
    );
    const meeting = { before: above, after: below, last, first, next: next.value, continuation };
    return [index, judged(meeting, Option.contains(found, lastLine), below)];
  });
};

/** The indent audit: every pair of answers, notes and paragraphs of prose
 *  that meet on one page whose TSV lines place them (the first's last
 *  line, the second's first line), judged by `seamOf`. A pair whose lines
 *  the page's TSV cannot place is listed with why. */
export const indentAudit = (
  paragraphs: readonly Held[],
  placedOf: (page: number) => readonly InkLine[],
): IndentAudit => {
  const refs = refsOf(paragraphs);
  const byPage = new Map<number, number[]>();
  paragraphs.forEach((paragraph, index) => {
    if (paragraph.kind !== 'heading')
      byPage.set(paragraph.page, [...(byPage.get(paragraph.page) ?? []), index]);
  });
  const outcomes = [...byPage].flatMap(([page, indexes]) =>
    pageOutcomes(
      paragraphs,
      indexes,
      placedOf(page).map((line) => ({ ...line, letters: lettersLow(line.text) })),
    ).map(([index, [kind, why]]) => ({
      kind,
      pair: {
        refs: `${refs[index - 1] ?? ''}/${refs[index] ?? ''}`,
        page,
        before: paragraphs[index - 1]?.text ?? '',
        after: paragraphs[index]?.text ?? '',
        why,
      },
    })),
  );
  const of = (kind: Outcome[0]) =>
    outcomes.filter((outcome) => outcome.kind === kind).map((outcome) => outcome.pair);
  return {
    audited: outcomes.filter((outcome) => outcome.kind !== 'unplaced').length,
    named: of('named'),
    passed: of('passed'),
    unplaced: of('unplaced'),
  };
};

/** Marks that open a quotation, as OCR reads them. */
const QUOTE_RUN = /^[“‘"«»'*¢°’]+$/u;

/** Whether a token of a first answer's line starts its text: a word opened
 *  by a quotation mark, a quotation mark alone before a capital, a
 *  capitalised word the book uses, or "I", "O" or "A" before a word. */
const opensText = (token: string, next: string, isWord: (word: string) => boolean): boolean => {
  if (/^[“‘"«*¢°']+[A-Za-z]/u.test(token)) return true;
  if (QUOTE_RUN.test(token)) return /^[A-Z]/u.test(next);
  const word = token.replace(/[.,;:!?]+$/u, '');
  if (/^[AIO]$/u.test(word)) return /^[a-z]/u.test(next);
  return /^[A-Z][a-z]+$/u.test(word) && isWord(word.toLowerCase());
};

/** What a first answer beside the drop capital carries before its text:
 *  the art of the capital, read as marks or letters ("CA7", "Ke", "~.",
 *  "| ’", "5,"), up to four short tokens, none a word the book uses, none
 *  starting the text. Empty where the line opens with its text, or with
 *  the dash of an answer run on after its question ("? — Between"). */
export const ornamentOf = (text: string, isWord: (word: string) => boolean): string => {
  const tokens = text.trim().split(/\s+/u);
  const start = tokens.findIndex((token, index) =>
    opensText(token, tokens[index + 1] ?? '', isWord),
  );
  const lead = tokens.slice(0, start);
  if (start < 1 || start > 4) return '';
  if (lead.every((token) => /^[-—–]+$/u.test(token))) return '';
  if (
    lead.some(
      (token) => token.length > 5 || (/^[A-Za-z]{3,}$/u.test(token) && isWord(token.toLowerCase())),
    )
  )
    return '';
  return lead.join(' ');
};

/** Where in a paragraph's text a placed line starts: the start of the word
 *  holding the line's first twelve letters, searched from `from`; none
 *  where the text does not hold them. */
const lineStartIn = (text: string, letters: string, from: number): Option.Option<number> => {
  const key = letters.slice(0, 12);
  if (key.length < 6) return Option.none();
  let seen = 0;
  const wanted = lettersLow(text).indexOf(key, from);
  if (wanted < 0) return Option.none();
  const at = [...text].findIndex((char) => {
    if (!/[A-Za-z]/u.test(char)) return false;
    seen += 1;
    return seen === wanted + 1;
  });
  if (at < 0) return Option.none();
  return Option.some(text.lastIndexOf(' ', at) + 1);
};

/** How many tokens holding a number and no letter a line opens with
 *  ("15." of "15. One should"); a mark read before a word ("‘*") is
 *  not the text's. */
const leadingMarks = (text: string): number => {
  const tokens = text.trim().split(/\s+/u);
  const first = Math.max(
    0,
    tokens.findIndex((token) => /[A-Za-z]/u.test(token)),
  );
  return tokens.slice(0, first).filter((token) => /\d/u.test(token)).length;
};

/** A text position moved back over `count` tokens. */
const backBy = (text: string, at: number, count: number): number => {
  let begin = at;
  for (let step = 0; step < count; step += 1) {
    const before = text.slice(0, begin).trimEnd();
    begin = before.lastIndexOf(' ') + 1;
  }
  return begin;
};

/** The dot a line opens with in the TSV, where the text lost it: the
 *  last dot of an ellipsis the page sets at the line's start. */
const dotsOf = (line: string): string => {
  if (!/^\.\s/u.test(line.trim())) return '';
  return '. ';
};

/** A line's start moved back over the ellipsis the build printed at a
 *  seam for the dots the TSV drops ("night. ... Because"), or the
 *  page's own dots before the line ("commandments... And"). */
const overEllipsis = (text: string, at: number): number => {
  const before = text.slice(0, at).trimEnd();
  if (!before.endsWith('...')) return at;
  return before.length - 3;
};

/** A line inside a paragraph, where the page places it: the line above
 *  it and the paragraph's text before and from it. */
export interface Inside {
  readonly page: number;
  readonly ref: string;
  /** The paragraph's index in the book. */
  readonly index: number;
  readonly meeting: Meeting;
  /** The paragraph's text from the line's start. */
  readonly from: string;
}

/** What the audit of the lines inside paragraphs read. */
export interface InsideAudit {
  /** Paragraphs of more than one line placed on their page. */
  readonly placed: number;
  /** Paragraphs whose first or last line the page's TSV cannot place. */
  readonly unplaced: number;
  readonly lines: readonly Inside[];
}

/** Whether a paragraph opens its reading on the reading's first page,
 *  beside the drop capital, whose lines the capital pushes right. */
const besideCapital = (paragraphs: readonly Held[], index: number): boolean =>
  [1, 2].some((back) => {
    const heading = paragraphs[index - back];
    return (
      heading?.kind === 'heading' && heading.level === 2 && heading.page === paragraphs[index]?.page
    );
  });

/** The lines of one placed paragraph below its first, each with the
 *  paragraph's text from it and the line above it. */
const linesInside = (
  text: string,
  lines: readonly Lettered[],
  span: { readonly first: number; readonly last: number; readonly edge: Option.Option<number> },
): readonly Omit<Inside, 'page' | 'ref' | 'index'>[] => {
  const found: Omit<Inside, 'page' | 'ref' | 'index'>[] = [];
  let cursor = 0;
  for (let at = span.first + 1; at <= span.last; at += 1) {
    const line = lines[at];
    const above = lines[at - 1];
    const start = lineStartIn(text, line?.letters ?? '', cursor);
    if (!line || !above || Option.isNone(start) || start.value === 0) continue;
    const begin = overEllipsis(text, backBy(text, start.value, leadingMarks(line.text)));
    if (lettersLow(text.slice(0, begin)).length < 3) continue;
    cursor = lettersLow(text.slice(0, start.value)).length;
    const from = text.slice(begin);
    found.push({
      from,
      meeting: {
        before: text.slice(0, begin).trim(),
        after: `${dotsOf(line.text)}${from}`,
        last: above,
        first: Option.filter(Option.fromUndefinedOr(lines[span.first]), () => at - 1 > span.first),
        next: line,
        continuation: span.edge,
      },
    });
  }
  return found;
};

/** The band of a reading's first page the drop capital stands beside:
 *  from the title's line (six of its first letters) down to the first
 *  numbered question (art read before its number aside) set at the
 *  page's question edge (the questions beside the capital stand right of
 *  it). */
const titleIndexOf = (lines: readonly Lettered[], title: string): number => {
  const opening = lettersLow(title).slice(0, 14);
  const keys = [0, 4, 8].map((at) => opening.slice(at, at + 6)).filter((key) => key.length === 6);
  return lines.findIndex((line) => keys.some((key) => line.letters.includes(key)));
};

const capitalBand = (
  lines: readonly Lettered[],
  title: string,
): Option.Option<readonly [number, number]> => {
  const titleAt = lines[titleIndexOf(lines, title)];
  if (!titleAt) return Option.none();
  const questions = lines.filter(
    (line) => line.top > titleAt.top && /^(?:\S{1,4}\s){0,2}\d{1,2}\s?[.,]\s+\S/u.test(line.text),
  );
  const edge = Math.min(...questions.map((line) => line.left));
  const foot = questions.find((line) => line.left <= edge + 15);
  return Option.some([titleAt.top, foot?.top ?? Number.POSITIVE_INFINITY] as const);
};

/** A page's prose paragraphs' inside lines, against the continuation
 *  edge of those paragraphs' own lines below their first (a question's
 *  hang and a plate's lettering aside): each paragraph placed from
 *  its first line to its last, or to the page's foot where it is the
 *  page's last and runs over the page. */
const pageInside = (
  paragraphs: readonly Held[],
  indexes: readonly number[],
  lines: readonly Lettered[],
  title: Option.Option<readonly [number, string]>,
) => {
  const band = Option.flatMap(title, ([, text]) => capitalBand(lines, text));
  const floor = Option.match(title, {
    onNone: () => () => 0,
    onSome:
      ([heading, text]) =>
      (index: number) =>
        Number(index > heading) * Math.max(0, titleIndexOf(lines, text)),
  });
  const { firstAt, lastAt } = placesOf(
    lines,
    new Map(indexes.map((index) => [index, paragraphs[index]?.text ?? ''])),
    floor,
  );
  const spans = indexes
    .filter((index) => PROSE_KINDS.has(paragraphs[index]?.kind ?? ''))
    .flatMap((index) => {
      const first = firstAt.get(index) ?? lines.length;
      const last = lastAt.get(index) ?? first;
      return lines.slice(first + 1, last + 1);
    });
  const continuation = continuationOf(
    spans.filter((line) => line.letters.length >= 12).map((line) => line.left),
  );
  const finalIndex = indexes.at(-1);
  let placed = 0;
  let unplaced = 0;
  const found: (readonly [number, Omit<Inside, 'page' | 'ref' | 'index'>])[] = [];
  for (const index of indexes) {
    const paragraph = paragraphs[index];
    if (!paragraph || !PROSE_KINDS.has(paragraph.kind) || besideCapital(paragraphs, index))
      continue;
    const first = Option.fromUndefinedOr(firstAt.get(index));
    const last = Option.orElse(Option.fromUndefinedOr(lastAt.get(index)), () =>
      Option.liftPredicate(lines.length - 1, () => index === finalIndex),
    );
    if (Option.isNone(first) || Option.isNone(last)) {
      unplaced += Number(lettersLow(paragraph.text).length > 80);
      continue;
    }
    if (last.value <= first.value) continue;
    placed += 1;
    const edge = Option.orElse(
      continuationOf(lines.slice(first.value + 1, last.value + 1).map((line) => line.left)),
      () => continuation,
    );
    const beside = (top: number) => Option.exists(band, ([from, to]) => top > from && top < to);
    for (const inside of linesInside(paragraph.text, lines, {
      first: first.value,
      last: last.value,
      edge,
    }))
      if (!beside(inside.meeting.next.top)) found.push([index, inside]);
  }
  return { placed, unplaced, found };
};

/** Every line inside an answer, note or paragraph of prose, below its
 *  first, where the page's TSV places the paragraph's first and last
 *  lines and the text holds the line's opening letters; not a reading's
 *  opening paragraphs, nor a line, beside its drop capital. */
export const insideLines = (
  paragraphs: readonly Held[],
  placedOf: (page: number) => readonly InkLine[],
): InsideAudit => {
  const refs = refsOf(paragraphs);
  const byPage = new Map<number, number[]>();
  paragraphs.forEach((paragraph, index) => {
    if (paragraph.kind !== 'heading')
      byPage.set(paragraph.page, [...(byPage.get(paragraph.page) ?? []), index]);
  });
  let placed = 0;
  let unplaced = 0;
  const found: Inside[] = [];
  const titles = new Map(
    paragraphs.flatMap((paragraph, index) => {
      if (paragraph.kind !== 'heading' || paragraph.level !== 2) return [];
      return [[paragraph.page, [index, paragraph.text] as const] as const];
    }),
  );
  for (const [page, indexes] of byPage) {
    const lines = placedOf(page).map((line) => ({ ...line, letters: lettersLow(line.text) }));
    const read = pageInside(paragraphs, indexes, lines, Option.fromUndefinedOr(titles.get(page)));
    placed += read.placed;
    unplaced += read.unplaced;
    for (const [index, inside] of read.found)
      found.push({ ...inside, page, index, ref: refs[index] ?? '' });
  }
  return { placed, unplaced, lines: found };
};

/** A note's opening ("Note. —", "Notes. —") inside a prose paragraph,
 *  after its first words: a note always opens its own paragraph, by the
 *  text that keeps a note apart in the break rule. */
export const noteInside = (text: string): Option.Option<string> =>
  Option.map(
    Option.fromNullishOr(/(?<=\S\s+)N[oO][a-zA-Z]{1,4}\s*[.,]?\s*[—–-].*$/u.exec(text)),
    (found) => found[0],
  );

/** Whether the page sets a line off as a paragraph's first line, by the
 *  test that decides a break: no seam runs it on, it is no bracket-numbered
 *  list row and stands in no verse column or centred, and the page's
 *  continuation indent is read. */
export const setOff = (meeting: Meeting): boolean =>
  Option.isSome(meeting.continuation) &&
  Option.isNone(seamOf(meeting)) &&
  !LIST_ROW.test(meeting.after.trim()) &&
  !inVerseColumn(meeting.last) &&
  !inVerseColumn(meeting.next);

/** A paragraph's opening marks as one opening quotation mark: the marks OCR
 *  reads for “ before its first word ("‘¢ Therefore", "'“ Some", "“ Blessed")
 *  or a stray comma. The one rule for a paragraph's opening and for the
 *  first line of a piece run on or split off at the indent. */
export const openingMarks = (text: string): string =>
  text.replace(/^[«©*¢‘'“"\s,]+(?=[A-Za-z])/u, '“');

/** A line or a note's opening inside a prose paragraph where the page opens
 *  a paragraph: the line the indent sets off, or the note's opening. */
export interface RunOn {
  readonly index: number;
  readonly page: number;
  readonly ref: string;
  /** Where in the paragraph's text the new paragraph starts. */
  readonly at: number;
  readonly why: 'set off at the indent' | 'a note opens inside';
  readonly inside: Option.Option<Inside>;
}

/** A line the indent reads as set off that the page sets as the
 *  paragraph's own, each seen on its crop: its page and opening. */
export interface IndentKey {
  readonly page: number;
  readonly opening: string;
  readonly saw: string;
}

/** A cut moved back over the opening quotation marks the line opens with
 *  ("Christ. ‘“ There"), so they open the new paragraph. */
const overOpening = (text: string, at: number): number => {
  const before = text.slice(0, at).trimEnd();
  const mark = /\s([^\p{L}\d\s]*[“‘'"«¢*][^\p{L}\d\s]*)$/u.exec(before);
  if (!mark?.[1]) return at;
  return before.length - mark[1].length;
};

/** Every place inside a book's prose paragraphs where the page opens a
 *  paragraph, by the rule that decides a break (`setOff`) or a note's
 *  opening, save the lines a key keeps in their paragraph. */
export const runOnsOf = (
  paragraphs: readonly Held[],
  audit: InsideAudit,
  keys: readonly IndentKey[],
): readonly RunOn[] => {
  const refs = refsOf(paragraphs);
  const set = audit.lines
    .filter(
      (line) =>
        setOff(line.meeting) &&
        !keys.some((key) => key.page === line.page && line.from.startsWith(key.opening)),
    )
    .map((line): RunOn => ({
      index: line.index,
      page: line.page,
      ref: line.ref,
      at: overOpening(
        paragraphs[line.index]?.text ?? '',
        (paragraphs[line.index]?.text.length ?? 0) - line.from.length,
      ),
      why: 'set off at the indent',
      inside: Option.some(line),
    }));
  const notes = paragraphs.flatMap((paragraph, index) => {
    if (!PROSE_KINDS.has(paragraph.kind)) return [];
    return Option.match(noteInside(paragraph.text), {
      onNone: (): RunOn[] => [],
      onSome: (note): RunOn[] => [
        {
          index,
          page: paragraph.page,
          ref: refs[index] ?? '',
          at: paragraph.text.length - note.length,
          why: 'a note opens inside',
          inside: Option.none(),
        },
      ],
    });
  });
  return [...set, ...notes];
};

/** The book's paragraphs with each run-on cut where the page opens a
 *  paragraph, a mark left at the cut ("Verse 57. °") dropped: each piece
 *  after the first opens by `openingMarks` and is a
 *  note where it opens one, else the paragraph's kind. */
export const splitAtIndent = <T extends Held>(
  paragraphs: readonly T[],
  runOns: readonly RunOn[],
  noteKind: T['kind'],
): readonly T[] =>
  paragraphs.flatMap((paragraph, index) => {
    const cuts = [
      ...new Set(runOns.filter((runOn) => runOn.index === index).map((runOn) => runOn.at)),
    ].toSorted((left, right) => left - right);
    if (cuts.length === 0) return [paragraph];
    return [0, ...cuts].map((from, at) => {
      const piece = paragraph.text
        .slice(from, cuts[at] ?? paragraph.text.length)
        .trim()
        .replace(/\s[^\p{L}\d\s“”‘’"'()[\].?!,;:—–-]{1,2}$/u, '');
      if (at === 0) return { ...paragraph, text: piece };
      const text = openingMarks(piece);
      return { ...paragraph, text, kind: kindOfPiece(text, paragraph.kind, noteKind) };
    });
  });

/** A piece split off a paragraph: a note where it opens one. */
const kindOfPiece = <K extends string>(text: string, kind: K, noteKind: K): K => {
  if (opensNote(text)) return noteKind;
  return kind;
};
