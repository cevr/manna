/**
 * Verse as the page sets it: a hymn after a reading, or a poem quoted in a
 * note, stands in its own column right of the prose, each stanza set apart
 * from the next by a line's space. Within a block of verse a paragraph is a
 * stanza: the stanza gap on the page's TSV lines decides each break and
 * nothing else does. The hymn's first stanza opens its own paragraph, never
 * run on the answer or note above it, and the author or source signed under
 * it, set far right, is a paragraph of its own. Lines within a stanza are
 * joined with a space, as the book joins every printed line.
 */

import type { LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';

import type { Held } from './indent.ts';

/** A line as tesseract's TSV places it, with its box. */
export interface VerseInk {
  readonly text: string;
  readonly left: number;
  readonly top: number;
  readonly lead?: number;
  readonly right?: number;
  readonly bottom?: number;
  /** Where the TSV reads the line, in its reading order. */
  readonly order?: number;
}

/** Where a line of verse starts in the book: its paragraph's index and the
 *  character its text starts at. */
export interface VerseAt {
  readonly index: number;
  readonly offset: number;
}

/** A line of a verse block: its text and box, and where the book holds it. */
export interface VerseLine {
  readonly text: string;
  readonly top: number;
  readonly bottom: number;
  readonly lead: number;
  readonly at: Option.Option<VerseAt>;
}

/** A block of verse on a page: its lines top down, the line each stanza
 *  opens with, and the author or source signed under it. */
export interface VerseBlock {
  readonly page: number;
  readonly lines: readonly VerseLine[];
  /** The index in `lines` of each stanza's first line, the first 0. */
  readonly stanzas: readonly number[];
  readonly author: Option.Option<VerseLine>;
  /** The block's line pitch, in the scan's pixels. */
  readonly pitch: number;
}

/** The fewest lines of the book's text a block of verse holds: three or
 *  fewer such lines in a row are the tails of prose lines. */
const LEAST_LINES = 4;

/** How far right of the page's continuation edge, in the scan's pixels, a
 *  line of verse stands at least. */
const RIGHT_OF_PROSE = 25;

/** How far short of the right margin, in the scan's pixels, a line of
 *  verse ends at least: a justified line of prose reaches it. */
const SHORT_OF_MARGIN = 80;

/** A gap between two lines of verse wider than this share of the block's
 *  pitch is a stanza gap; lines within a stanza stand at one pitch, give or
 *  take a sixth, and stanzas a third to nine tenths more apart. */
const STANZA_GAP = 1.25;

/** How far right of the block's lines, in the scan's pixels, the author's
 *  signature stands at least. */
const SIGNED_RIGHT = 200;

/** The edge where the page's verse column starts when it has too few
 *  prose lines to read a continuation edge from. */
const NO_PROSE_EDGE = 420;

const lettersLow = (text: string): string => text.replace(/[^A-Za-z]/g, '').toLowerCase();

const median = (values: readonly number[]): number =>
  values.toSorted((left, right) => left - right)[Math.floor(values.length / 2)] ?? 0;

/** A line in capitals: a heading or a plate's lettering, not verse. */
const capitals = (text: string): boolean => {
  const letters = text.replace(/[^A-Za-z]/g, '');
  return letters.length > 0 && text.replace(/[^A-Z]/g, '').length > 0.7 * letters.length;
};

const leadOf = (line: VerseInk): number => line.lead ?? line.left;
const orderOf = (line: VerseInk): number => line.order ?? line.top;
const rightOf = (line: VerseInk): number => line.right ?? Number.POSITIVE_INFINITY;
const bottomOf = (line: VerseInk): number => line.bottom ?? line.top;

/** The page's right margin, where its long lines end, and its continuation
 *  edge: the commonest left edge of a line under a line that reaches the
 *  margin, one pitch down (the second and later lines of prose). */
const pageEdges = (lines: readonly VerseInk[]) => {
  const rights = lines
    .filter((line) => lettersLow(line.text).length >= 30)
    .map(rightOf)
    .toSorted((left, right) => left - right);
  const margin = rights[Math.floor(rights.length * 0.8)] ?? Number.POSITIVE_INFINITY;
  const pitch = median(lines.slice(1).map((line, index) => line.top - (lines[index]?.top ?? 0)));
  const under = lines.flatMap((line, index) => {
    const above = lines[index - 1];
    if (!above || rightOf(above) < margin - 30 || line.top - above.top > 1.3 * pitch) return [];
    if (lettersLow(line.text).length < 3) return [];
    return [leadOf(line)];
  });
  const edge = under.reduce<Option.Option<readonly [number, number]>>((best, left) => {
    const near = under.filter((other) => Math.abs(other - left) <= 8).length;
    return Option.match(best, {
      onNone: () => Option.some([left, near] as const),
      onSome: ([at, most]) => {
        if (near > most || (near === most && left < at)) return Option.some([left, near] as const);
        return best;
      },
    });
  }, Option.none());
  return {
    margin,
    verseEdge: Option.match(edge, {
      onNone: () => NO_PROSE_EDGE,
      onSome: ([at, most]) => {
        if (most >= 2) return at + RIGHT_OF_PROSE;
        return NO_PROSE_EDGE;
      },
    }),
  };
};

/** The pieces of five letters of a line's opening. */
const openingGrams = (letters: string): readonly (readonly [string, number])[] =>
  Array.from(
    { length: Math.max(0, Math.min(letters.length, 24) - 4) },
    (_, at) => [letters.slice(at, at + 5), at] as const,
  );

/** A text's letters, lower-cased, each with the character it stands at. */
const lettersAt = (text: string) => {
  const letters: string[] = [];
  const at: number[] = [];
  [...text].reduce((index, char) => {
    if (/[A-Za-z]/.test(char)) {
      letters.push(char.toLowerCase());
      at.push(index);
    }
    return index + char.length;
  }, 0);
  return { letters: letters.join(''), at };
};

/** Where in a paragraph's text, at or after character `from`, a printed
 *  line starts: three in five of the pieces of five letters of the line's
 *  opening found in their order and spacing, the start set back to the word it falls in, or
 *  on to the next word where that is nearer. */
export const lineStart = (text: string, line: string, from = 0): Option.Option<number> => {
  const { letters, at } = lettersAt(text);
  const first = at.findIndex((index) => index >= from);
  if (first < 0) return Option.none();
  const grams = openingGrams(lettersLow(line));
  for (const [gram, offset] of grams) {
    let found = letters.indexOf(gram, first + offset - Math.min(offset, 3));
    while (found >= 0) {
      const start = found - offset;
      const confirmed =
        grams.filter(([other, at2]) =>
          letters.slice(start + at2 - 1, start + at2 + 6).includes(other),
        ).length >= Math.max(2, 0.6 * grams.length);
      if (confirmed && start >= first - 2)
        return Option.some(
          wordStart(text, at[pastStop(text, at, Math.max(start, first), found)] ?? 0, from),
        );
      found = letters.indexOf(gram, found + 1);
    }
  }
  return Option.none();
};

/** A line's first letter, moved past a stop that ends a sentence among its
 *  first three letters: a drop capital's specks read as more letters than
 *  the book holds put the line's start that far back, into the sentence
 *  before ("Heb. 4:15, 16. BEFORE" for "on EFORE"). */
const pastStop = (text: string, at: readonly number[], start: number, found: number): number => {
  let first = start;
  for (let letter = start; letter < Math.min(start + 3, found); letter += 1)
    if (/[.?!][”’"']*\s/u.test(text.slice(at[letter], at[letter + 1]))) first = letter + 1;
  return first;
};

/** The start of the word a character falls in, or of the next word where
 *  that is nearer; never before `from`. */
const wordStart = (text: string, index: number, from: number): number => {
  const back = text.slice(0, index).search(/\S*$/u);
  const ahead = text.slice(index).search(/\s\S/u);
  if (ahead < 0 || index - back <= ahead + 1) return Math.max(back, from);
  return Math.max(index + ahead + 1, from);
};

/** The paragraph, among the candidates, that holds most of a line's pieces
 *  of five letters: three in five at least. */
const holderOf = (
  line: string,
  candidates: readonly number[],
  letters: (index: number) => string,
): Option.Option<number> => {
  const grams = openingGrams(lettersLow(line)).map(([gram]) => gram);
  if (grams.length < 2) return Option.none();
  const scored = candidates
    .map((index) => ({
      index,
      share: grams.filter((gram) => letters(index).includes(gram)).length / grams.length,
    }))
    .toSorted((left, right) => right.share - left.share);
  return Option.filter(Option.fromUndefinedOr(scored[0]), (best) => best.share >= 0.5).pipe(
    Option.map((best) => best.index),
  );
};

/** The kinds of paragraph verse is set in. */
const VERSE_KINDS: ReadonlySet<string> = new Set(['answer', 'note', 'paragraph']);

/** A run of the page's lines set as verse, and the line under it. */
interface Run {
  readonly lines: readonly VerseInk[];
  readonly after: Option.Option<VerseInk>;
}

/** How near, in the scan's pixels, the justifier sets two lines' right
 *  ends: a line of prose ends where the line above or below it ends. */
const JUSTIFIED = 4;

/** A line opening on a capital, after any quote, bracket or dash: each
 *  line of verse does; most lines of prose run on from the line above. */
const OPENS_CAPITAL = /^[\s‘’“”"'(—–-]*[A-Z]/u;

/** The page's runs of ragged lines, verse set at any lead, the page's own
 *  edge included (blank verse on a page of nothing else, 593): each line
 *  opening on a capital, not in capitals, and ending more than JUSTIFIED
 *  px from where each line within 1.6 pitch above and below it ends, its
 *  break the poet's and not the justifier's; each line within the stanza
 *  gap of the one above, as lines of verse stand at the page's pitch where
 *  a run of one-line questions and answers stands apart. A line of fewer
 *  than three letters neither joins nor ends a run. */
const raggedRunsOf = (lines: readonly VerseInk[]): readonly Run[] => {
  const read = lines.filter((line) => lettersLow(line.text).length >= 3);
  const pitch = median(read.slice(1).map((line, index) => line.top - (read[index]?.top ?? 0)));
  const set = (line: VerseInk, near: number) =>
    Option.exists(
      Option.fromUndefinedOr(read[near]),
      (other) =>
        Math.abs(other.top - line.top) <= 1.6 * pitch &&
        Math.abs(rightOf(other) - rightOf(line)) <= JUSTIFIED,
    );
  const runs: { lines: VerseInk[]; after: Option.Option<VerseInk> }[] = [];
  let open = false;
  read.forEach((line, index) => {
    const verse =
      OPENS_CAPITAL.test(line.text) &&
      !capitals(line.text) &&
      !set(line, index - 1) &&
      !set(line, index + 1);
    const last = runs.at(-1);
    if (!verse) {
      if (open && last) last.after = Option.some(line);
      open = false;
      return;
    }
    const above = last?.lines.at(-1);
    if (open && last && above && line.top - above.top <= STANZA_GAP * pitch) last.lines.push(line);
    else runs.push({ lines: [line], after: Option.none() });
    open = true;
  });
  return runs;
};

/** The page's runs of lines in the verse column: lines right of the
 *  continuation edge, ending short of the margin, not in capitals; a line
 *  of fewer than three letters (a speck, a folio) neither joins nor ends
 *  a run. */
const runsOf = (lines: readonly VerseInk[]): readonly Run[] => {
  const { margin, verseEdge } = pageEdges(lines);
  const runs: { lines: VerseInk[]; after: Option.Option<VerseInk> }[] = [];
  let open = false;
  for (const line of lines) {
    if (lettersLow(line.text).length < 3) continue;
    const verse =
      leadOf(line) >= verseEdge && rightOf(line) < margin - SHORT_OF_MARGIN && !capitals(line.text);
    const last = runs.at(-1);
    if (!verse) {
      if (open && last) last.after = Option.some(line);
      open = false;
      continue;
    }
    if (open && last) last.lines.push(line);
    else runs.push({ lines: [line], after: Option.none() });
    open = true;
  }
  return runs;
};

/** The author's signature under a block's lines: the line after its
 *  last, within a pitch and a half, standing far right of its lines and
 *  short. */
const signatureOf = (verse: readonly VerseInk[], after: Option.Option<VerseInk>, pitch: number) => {
  const lead = median(verse.map(leadOf));
  const last = Option.fromUndefinedOr(verse.at(-1));
  return Option.filter(
    after,
    (line) =>
      Option.isSome(last) &&
      leadOf(line) >= lead + SIGNED_RIGHT &&
      lettersLow(line.text).length <= 30 &&
      bottomOf(line) - bottomOf(last.value) <= 1.6 * pitch,
  );
};

/** The line index of each stanza's first line: a gap between two lines (the
 *  smaller of their tops' and their bottoms' distance) wider than the
 *  stanza gap; never between the first two, whose drop capital moves the
 *  first line's box. */
export const stanzasOf = (lines: readonly { readonly top: number; readonly bottom: number }[]) => {
  const pitch = median(lines.slice(1).map((line, index) => line.top - (lines[index]?.top ?? 0)));
  const starts = lines.flatMap((line, index) => {
    const above = lines[index - 1];
    if (index === 0) return [0];
    if (!above || index < 2) return [];
    const gap = Math.min(line.top - above.top, line.bottom - above.bottom);
    if (gap > STANZA_GAP * pitch) return [index];
    return [];
  });
  return { starts, pitch };
};

/** Every block of verse in the book: each run of the page's lines in the
 *  verse column of which four or more are the book's text (an answer, a
 *  note or a paragraph on that page or the page before), its lines placed
 *  in the paragraphs in order, its stanzas and its author. */
export const verseBlocksOf = (
  paragraphs: readonly Held[],
  placedOf: (page: number) => readonly VerseInk[],
): readonly VerseBlock[] => {
  const byPage = new Map<number, number[]>();
  paragraphs.forEach((paragraph, index) => {
    if (VERSE_KINDS.has(paragraph.kind))
      byPage.set(paragraph.page, [...(byPage.get(paragraph.page) ?? []), index]);
  });
  const lettersCache = new Map<number, string>();
  const letters = (index: number) => {
    if (lettersCache.has(index)) return lettersCache.get(index) ?? '';
    const found = lettersLow(paragraphs[index]?.text ?? '');
    lettersCache.set(index, found);
    return found;
  };
  return [...byPage.keys()].flatMap((page) => {
    const lines = placedOf(page)
      .map((line, order) => ({ ...line, order }))
      .toSorted((left, right) => left.top - right.top);
    const candidates = [...(byPage.get(page - 1) ?? []).slice(-1), ...(byPage.get(page) ?? [])];
    const blockOf = (run: Run): readonly VerseBlock[] => {
      const lines = run.lines.toSorted((left, right) => orderOf(left) - orderOf(right));
      const holds = lines.map((line) => Option.isSome(holderOf(line.text, candidates, letters)));
      const verse = lines.slice(holds.indexOf(true), holds.lastIndexOf(true) + 1);
      const pitchOfRun = median(
        verse.slice(1).map((line, index) => line.top - (verse[index]?.top ?? line.top)),
      );
      const ownLast = signatureOf(
        verse.slice(0, -1),
        Option.fromUndefinedOr(verse.at(-1)),
        pitchOfRun,
      );
      const signed = Option.match(ownLast, {
        onSome: (line) => ({ verse: verse.slice(0, -1), author: Option.some(line) }),
        onNone: () => ({
          verse,
          author: signatureOf(
            verse,
            Option.orElse(
              Option.fromUndefinedOr(lines[holds.lastIndexOf(true) + 1]),
              () => run.after,
            ),
            pitchOfRun,
          ),
        }),
      });
      const heldVerse = signed.verse.filter((line) =>
        Option.isSome(holderOf(line.text, candidates, letters)),
      );
      if (heldVerse.length < LEAST_LINES) return [];
      const boxes = signed.verse.map((line) => ({ top: line.top, bottom: bottomOf(line) }));
      const { starts, pitch } = stanzasOf(boxes);
      const placed = placeInOrder(signed.verse, candidates, paragraphs, letters);
      return [
        {
          page,
          lines: signed.verse.map((line, index) => ({
            text: line.text.trim(),
            top: line.top,
            bottom: bottomOf(line),
            lead: leadOf(line),
            at: placed[index] ?? Option.none(),
          })),
          stanzas: starts,
          author: Option.map(signed.author, (line) => ({
            text: line.text.trim(),
            top: line.top,
            bottom: bottomOf(line),
            lead: leadOf(line),
            at: authorAt(line, placed, paragraphs),
          })),
          pitch,
        },
      ];
    };
    const set = runsOf(lines).flatMap(blockOf);
    const taken = new Set(set.flatMap((block) => block.lines.map((line) => line.top)));
    const ragged = raggedRunsOf(lines)
      .flatMap(blockOf)
      .filter((block) => !block.lines.some((line) => taken.has(line.top)));
    return [...set, ...ragged].toSorted(
      (left, right) => (left.lines[0]?.top ?? 0) - (right.lines[0]?.top ?? 0),
    );
  });
};

/** Each line's start in the paragraphs, found in reading order: a line is
 *  looked for in the paragraph that holds it, after the line before. */
const placeInOrder = (
  lines: readonly VerseInk[],
  candidates: readonly number[],
  paragraphs: readonly Held[],
  letters: (index: number) => string,
): readonly Option.Option<VerseAt>[] => {
  let cursor: VerseAt = { index: candidates[0] ?? 0, offset: 0 };
  return lines.map((line) => {
    const found = Option.firstSomeOf(
      candidates
        .filter((index) => index >= cursor.index)
        .filter((index) => Option.isSome(holderOf(line.text, [index], letters)))
        .map((index) =>
          Option.map(
            lineStart(
              paragraphs[index]?.text ?? '',
              line.text,
              Number(index === cursor.index) * cursor.offset,
            ),
            (offset): VerseAt => ({ index, offset }),
          ),
        ),
    );
    Option.map(found, (at) => {
      cursor = { index: at.index, offset: at.offset + 1 };
    });
    return found;
  });
};

/** Where the signed author starts in the book: the paragraph after the last
 *  line's that opens with a signature, or the signature that ends the last
 *  line's paragraph. */
const authorAt = (
  line: VerseInk,
  placed: readonly Option.Option<VerseAt>[],
  paragraphs: readonly Held[],
): Option.Option<VerseAt> =>
  Option.flatMap(Option.firstSomeOf([...placed].toReversed()), (last) => {
    const own = paragraphs[last.index]?.text ?? '';
    const tail = SIGNED_TAIL.exec(own.slice(last.offset + 1));
    if (
      tail &&
      /[A-Z]{3}/.test(tail[0]) &&
      lettersLow(tail[0]).length >= Math.min(4, lettersLow(line.text).length)
    )
      return Option.some({ index: last.index, offset: own.length - tail[0].length });
    const next = paragraphs[last.index + 1];
    if (
      next &&
      VERSE_KINDS.has(next.kind) &&
      next.page === paragraphs[last.index]?.page &&
      SIGNATURE.test(next.text.trim())
    )
      return Option.some({ index: last.index + 1, offset: 0 });
    return Option.none();
  });

/** A signature as the book prints one under a hymn: up to five words of
 *  capitals and initials, ending in a stop or a comma ("SIDNEY DYER.",
 *  "W. H. BELLAMY.", "Annie R. SMITH."). */
const SIGNATURE = /^[\\“"—–-]?\s*(?:[A-ZŒÆ][A-Za-zŒÆœæ'’]*[.,]{0,2}\s*){1,5}$/u;

/** A signature ending a paragraph, after a line's stop, a mark OCR read
 *  for its first letter's swash kept with it ("\SAKG WATTS."). */
const SIGNED_TAIL =
  /(?<=[.!?;,:’”'"—–-]\s)[\\“"]?(?:[A-ZŒÆ][A-Za-zŒÆœæ'’]*\.?\s*){1,5}(?:,\.|[.,])?$/u;

/** A text before a block's first line in its paragraph that is prose run
 *  on above the verse, not a drop capital's specks: fifteen letters or more. */
const PROSE_BEFORE = 15;

/** Where a block's paragraphs are cut: at each stanza's first line (the
 *  first at its opening word) and at the signature; `proseTo` is where the
 *  text run on above the hymn ends, and `prose` whether it holds letters. */
const cutsOf = (block: VerseBlock, paragraphs: readonly Held[]) => {
  const placed = Option.all(block.lines.map((line) => line.at));
  return Option.map(placed, (at) => {
    const first = at[0] ?? { index: 0, offset: 0 };
    const text = paragraphs[first.index]?.text ?? '';
    const start = openingStart(text, first.offset);
    const proseTo = proseEnd(text, start);
    const stanzaCuts = block.stanzas.flatMap((line, order) => {
      const where = at[line];
      if (!where) return [];
      if (order > 0) return [where];
      return [{ index: where.index, offset: start }];
    });
    return {
      prose: /[A-Za-z]/.test(text.slice(0, proseTo)),
      proseTo,
      lines: at,
      stanzas: stanzaCuts,
      author: Option.flatMap(block.author, (line) => line.at),
    };
  });
};

/** Where a hymn's first line opens in its paragraph: at the line, or at
 *  the drawn initial's word right before it that the scan's line lost (a
 *  lone "O", "I" or "A", or a word in capitals: "O FOR", "CHEWING in"). */
const openingStart = (text: string, offset: number): number => {
  const before = text.slice(0, offset);
  const word = /(\S+)\s+$/u.exec(before);
  if (word && /^(?:[OIA]|[A-Z’'][A-Z’']+[,.]?)$/u.test(word[1] ?? '')) return word.index;
  return offset;
};

/** Where the text above a hymn's first line ends: after its last stop
 *  where only the drop capital's specks (fewer than five letters or
 *  figures) stand between it and the hymn, which go; at the paragraph's
 *  start where specks alone (fewer than fifteen letters) stand before it;
 *  else at the hymn. */
const proseEnd = (text: string, start: number): number => {
  const before = text.slice(0, start);
  const last = [...before.matchAll(/[.?!][”’"']*\s/gu)].at(-1);
  if (
    last &&
    before.slice(last.index + last[0].length).replace(/[^A-Za-z0-9]/g, '').length < SPECKS
  )
    return last.index + last[0].length;
  if (lettersLow(before).length < PROSE_BEFORE) return 0;
  return start;
};

/** The most letters or figures a drop capital's specks hold. */
const SPECKS = 5;

/** A cut's place as one number along the book's text, for ordering. */
const along = (at: VerseAt): number => at.index * 1e7 + at.offset;

/** The book's paragraphs with each block of verse set as its page sets it:
 *  prose run on above the hymn's first line cut off, every stanza one
 *  paragraph (the paragraphs it was cut into joined with a space), the
 *  signature a paragraph of its own. A stanza takes the kind of the
 *  paragraph its first line stood in and the block's page; the signature
 *  is a paragraph; a citation's place stays with the prose. A block some
 *  line of which the book does not hold is left as it is. */
export const byStanzas = (
  paragraphs: readonly LocalParagraph[],
  blocks: readonly VerseBlock[],
): readonly LocalParagraph[] => {
  const spans = blocks.flatMap((block) =>
    Option.match(cutsOf(block, paragraphs), {
      onNone: () => [],
      onSome: (cuts) => {
        const ends = [...cuts.lines, ...Option.toArray(cuts.author)];
        const from = Math.min(...ends.map((at) => at.index));
        const to = Math.max(...ends.map((at) => at.index));
        return [{ block, cuts, from, to }];
      },
    }),
  );
  const out: LocalParagraph[] = [];
  let next = 0;
  for (const span of spans.toSorted((left, right) => left.from - right.from)) {
    if (span.from < next) continue;
    out.push(...paragraphs.slice(next, span.from));
    const starts = [
      ...span.cuts.stanzas.map((at) => ({ at, role: 'stanza' as const })),
      ...Option.toArray(span.cuts.author).map((at) => ({ at, role: 'author' as const })),
    ].toSorted((left, right) => along(left.at) - along(right.at));
    const textBetween = (start: VerseAt, end: Option.Option<VerseAt>) => {
      const stop = Option.getOrElse(end, () => ({
        index: span.to,
        offset: paragraphs[span.to]?.text.length ?? 0,
      }));
      const parts: string[] = [];
      for (let index = start.index; index <= stop.index; index += 1) {
        const text = paragraphs[index]?.text ?? '';
        let first = 0;
        if (index === start.index) first = start.offset;
        let last = text.length;
        if (index === stop.index) last = stop.offset;
        parts.push(text.slice(first, last));
      }
      return parts
        .map((part) => part.trim())
        .filter((part) => part.length > 0)
        .join(' ')
        .replace(/^[,;:.\s]+/u, '');
    };
    const head = paragraphs[span.from];
    const firstStart = starts[0];
    if (head && firstStart && span.cuts.proseTo > 0 && firstStart.at.index === span.from) {
      const before = head.text.slice(0, span.cuts.proseTo).trim().replace(TRAILING_MARK, '');
      if (before.length > 0) out.push({ ...head, text: before });
    }
    starts.forEach((start, order) => {
      const text = textBetween(
        start.at,
        Option.map(Option.fromUndefinedOr(starts[order + 1]), (after) => after.at),
      );
      if (text.length === 0) return;
      const holder = paragraphs[start.at.index] ?? head;
      if (!holder) return;
      out.push({ page: span.block.page, kind: pieceKind(start.role, holder), text });
    });
    next = span.to + 1;
  }
  out.push(...paragraphs.slice(next));
  return out;
};

/** A stanza's kind, its first line's paragraph's; a signature's, a
 *  paragraph. */
const pieceKind = (role: 'stanza' | 'author', holder: LocalParagraph): LocalParagraph['kind'] => {
  if (role === 'author') return 'paragraph';
  return holder.kind;
};

/** A mark left at the end of the prose a cut took the verse from (" ,"). */
const TRAILING_MARK = /\s[^\p{L}\d\s“”‘’"'()[\].?!,;:—–-]{1,2}$|\s[,;]$/u;

/** What the check names in a block of verse: a stanza gap inside a
 *  paragraph, a paragraph break inside a stanza, the hymn's opening run on
 *  prose or opening on no word, the signature run on its last stanza,
 *  missing from the book or not as the pages print one. */
export type VerseFault =
  | 'a stanza gap inside a paragraph'
  | 'a paragraph break inside a stanza'
  | 'a hymn opening joined to prose'
  | 'a hymn opening on no word'
  | 'an author joined to a stanza'
  | 'an author missing from the book'
  | 'a signature the pages do not print';

/** What a hymn's opening and signature are read against: a word the
 *  book's text uses often, the first word a look at the page set a hymn on
 *  that page to open with, and every signature the pages print. */
export interface VerseWords {
  readonly isWord: (word: string) => boolean;
  readonly looked: (page: number, word: string) => boolean;
  readonly signatures: ReadonlySet<string>;
}

/** The lower-case letters of a text's first word ("’TIS" → "tis"). */
export const firstWordOf = (text: string): string => lettersLow(text.trim().split(/\s+/u)[0] ?? '');

/** Whether a hymn opens on a word: a lone "O", "I" or "A" before its next
 *  word, a word the book uses often, a word another line of the block
 *  prints ("’Tis" under "’TIS"), or the word a look set it to open with. */
const opensOnWord = (block: VerseBlock, opening: string, words: VerseWords): boolean => {
  const token = opening.trim().split(/\s+/u)[0] ?? '';
  const word = firstWordOf(opening);
  if (/^[OIA]$/u.test(token)) return true;
  if (word.length < 2) return false;
  const others = new Set(
    block.lines.slice(1).flatMap((line) => line.text.split(/\s+/u).map(lettersLow)),
  );
  return words.isWord(word) || others.has(word) || words.looked(block.page, word);
};

/** One fault the check names, at a line of a block. */
export interface VerseFinding {
  readonly page: number;
  readonly fault: VerseFault;
  readonly line: string;
  readonly ref: string;
}

/** Every fault in the book's blocks of verse, read against the page: each
 *  stanza's first line opens a paragraph and no other line of it does, the
 *  first stanza stands apart from prose above, the signature apart from the
 *  last stanza. A block some line of which the book does not hold is not
 *  read, and counted. */
export const verseFindings = (
  paragraphs: readonly Held[],
  blocks: readonly VerseBlock[],
  words: VerseWords,
) => {
  const refs = refsOf(paragraphs);
  const findings: VerseFinding[] = [];
  let unread = 0;
  for (const block of blocks)
    Option.match(cutsOf(block, paragraphs), {
      onNone: () => {
        unread += 1;
      },
      onSome: (cuts) => {
        const name = (fault: VerseFault, line: string, at: VerseAt) =>
          findings.push({
            page: block.page,
            fault,
            line,
            ref: refs[at.index] ?? '',
          });
        cuts.lines.forEach((at, line) => {
          const text = block.lines[line]?.text ?? '';
          const opens = at.offset === 0 || (line === 0 && !cuts.prose);
          const starts = block.stanzas.includes(line);
          if (line === 0 && cuts.prose) name('a hymn opening joined to prose', text, at);
          else if (starts && !opens) name('a stanza gap inside a paragraph', text, at);
          else if (!starts && opens) name('a paragraph break inside a stanza', text, at);
        });
        const opening = cuts.stanzas[0] ?? { index: 0, offset: 0 };
        const openingText = (paragraphs[opening.index]?.text ?? '').slice(opening.offset);
        if (!opensOnWord(block, openingText, words))
          name('a hymn opening on no word', openingText.slice(0, 40), opening);
        Option.map(block.author, (line) => {
          Option.match(cuts.author, {
            onNone: () => name('an author missing from the book', line.text, opening),
            onSome: (at) => {
              if (at.offset > 0) name('an author joined to a stanza', line.text, at);
              const signed = (paragraphs[at.index]?.text ?? '').slice(at.offset).trim();
              if (!words.signatures.has(signed))
                name('a signature the pages do not print', signed, at);
            },
          });
        });
      },
    });
  return { findings, unread };
};

/** Each paragraph's short ref, page and place on it ("549.11"). */
const refsOf = (paragraphs: readonly Held[]): readonly string[] => {
  const counts = new Map<number, number>();
  return paragraphs.map((paragraph) => {
    const count = (counts.get(paragraph.page) ?? 0) + 1;
    counts.set(paragraph.page, count);
    return `${String(paragraph.page)}.${String(count)}`;
  });
};

/** The page's lines with each line of a block of verse marked, so the
 *  indent's rules pass it as the verse it is. */
export const markVerse = <L extends { readonly top: number }>(
  blocks: readonly VerseBlock[],
): ((page: number, lines: readonly L[]) => readonly (L & { readonly verse: boolean })[]) => {
  const tops = new Map<number, Set<number>>();
  for (const block of blocks)
    for (const line of [...block.lines, ...Option.toArray(block.author)])
      tops.set(block.page, (tops.get(block.page) ?? new Set<number>()).add(line.top));
  return (page, lines) =>
    lines.map((line) => ({ ...line, verse: tops.get(page)?.has(line.top) ?? false }));
};
