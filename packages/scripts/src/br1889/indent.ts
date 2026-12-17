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
}

/** Where a line sits on its page. */
export interface At {
  readonly left: number;
  readonly top: number;
  readonly apart: number;
}

/** A word OCR read from a speck, not ink of a word: a mark alone. */
export const SPECK = /^[_&»*•,|~;:-]+$/u;

/** The left edge, in the scan's pixels, past which a line stands in the
 *  verse column or is centred; the prose column's lines lie left of it. */
export const VERSE_EDGE = 420;

/** How far, in the scan's pixels, a line may lie from an edge and still
 *  stand at it. */
const AT_EDGE = 10;

/** How far left of the continuation edge a line's first mark may hang (an
 *  opening quotation mark set in the margin) and the line still stand at
 *  it. */
const HANG = 15;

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
 *  paragraph. */
export const continuationOf = (lefts: readonly number[]): Option.Option<number> => {
  let best = Option.none<number>();
  let most = 2;
  for (const left of lefts) {
    const near = lefts.filter((other) => Math.abs(other - left) <= 8).length;
    if (near > most) {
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
  if (Math.abs(last.top - next.top) < 12 && last.left < VERSE_EDGE)
    return Option.some('one printed line');
  if (next.apart > BESIDE && next.left - last.left >= 15 && next.top - last.top < 60)
    return Option.some('beside the drop capital');
  if (last.left >= VERSE_EDGE || next.left >= VERSE_EDGE) return Option.none();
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
  if (
    Option.isSome(meeting.first) &&
    last.left - meeting.first.value.left >= 15 &&
    Math.abs(next.left - last.left) <= AT_EDGE
  )
    return Option.some("at the paragraph's continuation");
  if (/^\.[.\s]*[A-Z]/u.test(meeting.after.trim())) return Option.some('opens with an ellipsis');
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
    at.set(index, { left: line.left, top: line.top, apart: line.apart });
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
 *  line, where its letters place them; its last line, failing that, one
 *  that holds its last eight letters, read up to them, for a paragraph
 *  that ends mid-line. */
const placesOf = (lines: readonly Lettered[], texts: ReadonlyMap<number, string>) => {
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
  for (const [index, text] of texts) {
    const first = placeOf(lines.length, 0, openingOf(text), head);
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
  if (meeting.last.left >= VERSE_EDGE || meeting.next.left >= VERSE_EDGE)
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
      .filter((line, at) => !firsts.has(at) && line.letters.length >= 25)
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
