/**
 * The lines OCR read from a page's art and margins as paragraphs: the
 * lettering of a reading's headpiece, the running head, and specks read as
 * capitals. Each is a paragraph set mostly in capitals; it goes, named with
 * why. A line in capitals that is the book's own (a section head, a hymn's
 * author) stays, as a paragraph.
 */

import { placeOf, type LocalParagraph } from '@manna/core/local-book';
import { Option } from 'effect';

import { likeness } from './transcribe.ts';

/** Why a paragraph in capitals was left out. */
export type CaptionKind = 'headpiece' | 'running head' | 'speckle';

/** A paragraph left out, with its page and why. */
export interface DroppedCaption {
  readonly page: number;
  readonly text: string;
  readonly kind: CaptionKind;
}

const lettersOf = (text: string): string => text.replace(/[^A-Za-z]/g, '');

/** Set mostly in capitals: at least four letters, seven in ten of them capitals. */
export const inCapitals = (paragraph: LocalParagraph): boolean => {
  if (paragraph.kind === 'heading' || paragraph.kind === 'table') return false;
  const letters = lettersOf(paragraph.text);
  return letters.length >= 4 && letters.replace(/[^A-Z]/g, '').length / letters.length > 0.7;
};

const RUNNING_HEAD = /B[IA]BLE READINGS|\d{2,4}\.?$|^\d{3}[°.]?\s/;

/** A name as a hymn's author is signed: up to four words, ending in a stop
 *  or a comma. */
const AUTHOR = /^[\\“"]?[A-ZŒÆ][A-Za-zŒÆœæ.]*(?:\s+[A-Za-zŒÆœæ][A-Za-zŒÆœæ.]*){0,3}(?:,\.|[.,])?$/;

/** How many of the paragraph's words of three letters or more the book
 *  prints often elsewhere, of all of them. */
const knownShare = (text: string, vocabulary: ReadonlyMap<string, number>): number => {
  const words = text.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  if (words.length === 0) return 0;
  return words.filter((word) => (vocabulary.get(word) ?? 0) >= 5).length / words.length;
};

/** A hymn's author signed before a headpiece's lettering or specks that OCR
 *  joined to it ("JAMES MONTGOMERY. a Ss Oe “WE RECEIVED HIS SIGHT"): the
 *  name, else nothing. */
const authorBefore = (text: string): string => {
  const quote = text.search(/[“"](?=\s*[A-Za-z])/);
  if (quote === 0) return '';
  const words = text
    .slice(0, Math.max(quote, 0) || text.length)
    .trim()
    .split(/\s+/);
  while (words.length > 0 && (words.at(-1)?.replace(/[^A-Za-z]/g, '').length ?? 0) <= 2)
    words.pop();
  const name = words.join(' ');
  if (name.length > 0 && AUTHOR.test(name) && /[A-Z]{3}/.test(name)) return name;
  return '';
};

/** A paragraph's pieces: cut after each stop and before each opening
 *  quotation mark, a citation's numbers kept with its name ("Ps. 37:7."). */
const piecesOf = (text: string): readonly string[] =>
  text.split(/(?<=[.?!][”’"'*]*)\s+(?!\d)|\s+(?=[“"])/).filter((piece) => piece.length > 0);

/** A hymn's author as signed, every word capitalised: "ISAAC WATTS.",
 *  "Annie R. SMITH.", "Tsauc Watts." (OCR's), ending in a stop or comma,
 *  or both as OCR reads a stop with a speck ("PHILIP DODDRIDGE,."). */
const SIGNED = /^[\\“"]?(?:[A-ZŒÆ][A-Za-zŒÆœæ]*\.?\s*){1,4}(?:,\.|[.,])$/;

/** A quotation's source: a dash before it ("— Thoughts on Daniel"), or a
 *  page cited ("p. 172"). */
const SOURCE = /^[—–-]+\s*[A-Z]/;
const PAGES = /\bpp?\.\s?\d/;

/** How many of a text's words the book prints often (a, I and O of the
 *  single letters), of all of them, and of its words of three letters or
 *  more: the lower share. */
const shareOf = (text: string, vocabulary: ReadonlyMap<string, number>): number => {
  const words = text.match(/[A-Za-z]+/g) ?? [];
  if (words.length === 0) return 0;
  const known = (word: string) =>
    /^[aIO]$/.test(word) || (word.length > 1 && (vocabulary.get(word.toLowerCase()) ?? 0) >= 5);
  const long = words.filter((word) => word.length >= 3);
  const all = words.filter(known).length / words.length;
  if (long.length === 0) return all;
  return Math.min(all, long.filter(known).length / long.length);
};

/** A paragraph mostly specks, citing nothing: a plate read as text; a
 *  hymn's author signed before the specks stays. */
const speckled = (
  text: string,
  pieces: readonly string[],
  vocabulary: ReadonlyMap<string, number>,
): boolean =>
  shareOf(text, vocabulary) < 0.6 &&
  !pieces.every((piece) => SIGNED.test(piece)) &&
  !pieces.some((piece) => CITATION.test(piece) || PAGES.test(piece) || cites(piece));

/** Whether a piece cites a chapter by a book's name ("Exodus 15."). */
const cites = (piece: string): boolean =>
  [...piece.matchAll(/((?:[1-3] )?[A-Z][a-z]+)\.?\s\d{1,3}\b/g)].some((found) =>
    Option.isSome(placeOf(`${found[1] ?? ''} 1`)),
  );

const CITATION = /\d{1,3}\s?:\s?\d{1,3}|^[Vv]erses?\s\d/;

/** A piece of a headpiece or tailpiece: lettering set in capitals (not a
 *  hymn's author), the reading's title in the plate's ornamental letters,
 *  specks (no word of three letters, or few words the book prints often),
 *  or a last piece run off with no stop and few of the book's words. */
const isArt = (
  piece: string,
  title: string,
  last: boolean,
  vocabulary: ReadonlyMap<string, number>,
): boolean => {
  const plain = piece.trim();
  const share = shareOf(plain, vocabulary);
  if (CITATION.test(plain) || PAGES.test(plain) || cites(plain)) return false;
  if (!/[A-Za-z]{3}/.test(plain)) return true;
  if (SOURCE.test(plain) && share >= 0.4) return false;
  if (likeness(plain, title) >= 0.5 && plain.length <= title.length * 2) return true;
  const letters = lettersOf(plain);
  const capitals = letters.replace(/[^A-Z]/g, '').length;
  if (SIGNED.test(plain) && /[A-Z][A-Za-zŒÆœæ]{2}/.test(plain)) return false;
  if (letters.length >= 4 && capitals / letters.length > 0.6) return true;
  if (share < 0.6) return true;
  return last && !/[.?!:;][”’"')]*$/.test(plain) && share < 0.8;
};

/** A piece that quotes and stops: a plate's verse set in type, when
 *  lettering stands before it. */
const quoted = (piece: string): boolean => /^[“"‘]/.test(piece) && /[”"’]$/.test(piece.trim());

/** One reading's last paragraphs with the plate before the next reading's
 *  title taken off: from the title back, every piece of lettering, specks,
 *  the title in ornamental letters and a verse set inside the plate, up to
 *  the reading's own last words (a stop, a citation, a hymn's author). A
 *  question, a heading, a table or a paragraph a look at the page set
 *  (`looked`: a hymn's author signed with no stop) ends the walk. */
export const dropHeadpieces = <P extends LocalParagraph>(
  paragraphs: readonly P[],
  vocabulary: ReadonlyMap<string, number>,
  looked: (paragraph: P) => boolean = () => false,
) => {
  const out: Option.Option<P>[] = paragraphs.map((paragraph) => Option.some(paragraph));
  const dropped: DroppedCaption[] = [];
  paragraphs.forEach((heading, at) => {
    if (heading.kind === 'heading' && (heading.level ?? 3) <= 2)
      dropped.push(...walkBack(out, at - 1, heading.text, vocabulary, looked));
  });
  return { paragraphs: out.flatMap((paragraph) => Option.toArray(paragraph)), dropped };
};

const WALKED: ReadonlySet<LocalParagraph['kind']> = new Set(['answer', 'note', 'paragraph']);

/** From the paragraph at `from` back, each one's art taken off its end, up
 *  to the first that keeps a piece, or a question, a heading or a table. */
const walkBack = <P extends LocalParagraph>(
  out: Option.Option<P>[],
  from: number,
  title: string,
  vocabulary: ReadonlyMap<string, number>,
  looked: (paragraph: P) => boolean,
): readonly DroppedCaption[] => {
  const dropped: DroppedCaption[] = [];
  let last = true;
  for (let index = from; index >= 0; index -= 1) {
    const found = Option.filter(
      out[index] ?? Option.none<P>(),
      (paragraph) => WALKED.has(paragraph.kind) && !looked(paragraph),
    );
    if (Option.isNone(found)) break;
    const paragraph = found.value;
    const trimmed: Trimmed = trimArt(paragraph.text, out, index, title, last, vocabulary);
    last = trimmed.last;
    if (trimmed.gone.length > 0)
      dropped.push({ page: paragraph.page, text: trimmed.gone.join(' '), kind: 'headpiece' });
    if (trimmed.kept.length === 0) {
      out[index] = Option.none();
      continue;
    }
    if (trimmed.gone.length > 0)
      out[index] = Option.some({ ...paragraph, text: trimmed.kept.join(' ') });
    break;
  }
  return dropped;
};

interface Trimmed {
  readonly kept: readonly string[];
  readonly gone: readonly string[];
  readonly last: boolean;
}

/** A paragraph's pieces cut into those it keeps and the art at its end:
 *  specks (a signed author before them stays), lettering, and a verse set
 *  inside the plate with lettering before it. */
const trimArt = <P extends LocalParagraph>(
  text: string,
  out: readonly Option.Option<P>[],
  index: number,
  title: string,
  last: boolean,
  vocabulary: ReadonlyMap<string, number>,
): Trimmed => {
  const pieces = [...piecesOf(text)];
  const gone: string[] = [];
  if (speckled(text, pieces, vocabulary))
    gone.push(...pieces.splice(pieces.findLastIndex((piece) => SIGNED.test(piece)) + 1));
  let first = last;
  while (pieces.length > 0) {
    const piece = pieces.at(-1) ?? '';
    const art =
      (pieces.length > 1 && lettersOf(piece).length < 3 && !/\d/.test(piece)) ||
      isArt(piece, title, first, vocabulary);
    if (!art && !(quoted(piece) && artBefore(pieces, out, index, title, vocabulary))) break;
    gone.unshift(piece);
    pieces.pop();
    first = false;
  }
  return { kept: pieces, gone, last: first };
};

/** Whether lettering stands right before the last piece left: the piece
 *  before it in its paragraph, else the last piece of the paragraph before. */
const artBefore = <P extends LocalParagraph>(
  pieces: readonly string[],
  paragraphs: readonly Option.Option<P>[],
  index: number,
  title: string,
  vocabulary: ReadonlyMap<string, number>,
): boolean => {
  const before =
    pieces.at(-2) ??
    piecesOf(
      Option.match(paragraphs[index - 1] ?? Option.none<P>(), {
        onNone: () => '',
        onSome: (paragraph) => paragraph.text,
      }),
    ).at(-1) ??
    '';
  return before.length > 0 && isArt(before, title, false, vocabulary);
};

const kindOf = <P extends LocalParagraph>(
  paragraphs: readonly P[],
  paragraph: P,
  at: number,
  vocabulary: ReadonlyMap<string, number>,
): CaptionKind | 'kept' => {
  const rest = paragraphs.slice(at + 1);
  const after = rest.find((next) => next.page !== paragraph.page || !inCapitals(next));
  if (after?.kind === 'heading' && after.page === paragraph.page) return 'headpiece';
  if (/[“"]/.test(paragraph.text)) return 'headpiece';
  if (RUNNING_HEAD.test(paragraph.text.trim())) return 'running head';
  if (AUTHOR.test(paragraph.text.trim())) return 'kept';
  if (knownShare(paragraph.text, vocabulary) < 0.6) return 'speckle';
  return 'kept';
};

/** The paragraphs without the lines OCR read from art and margins, those in
 *  capitals that stay set as paragraphs, and what went; a paragraph a look
 *  at the page set (`looked`) stays as it is. */
export const dropCaptions = <P extends LocalParagraph>(
  paragraphs: readonly P[],
  vocabulary: ReadonlyMap<string, number>,
  looked: (paragraph: P) => boolean = () => false,
) => {
  const kept: P[] = [];
  const dropped: DroppedCaption[] = [];
  paragraphs.forEach((paragraph, at) => {
    if (!inCapitals(paragraph) || looked(paragraph)) {
      kept.push(paragraph);
      return;
    }
    const kind = kindOf(paragraphs, paragraph, at, vocabulary);
    if (kind === 'kept') {
      kept.push({ ...paragraph, kind: 'paragraph' });
      return;
    }
    const author = authorBefore(paragraph.text).slice(
      0,
      Number(kind !== 'running head') * paragraph.text.length,
    );
    if (author.length > 0) kept.push({ ...paragraph, kind: 'paragraph', text: author });
    dropped.push({ page: paragraph.page, text: paragraph.text.slice(author.length).trim(), kind });
  });
  return { paragraphs: kept, dropped };
};
