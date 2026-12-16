/**
 * The lines OCR read from a page's art and margins as paragraphs: the
 * lettering of a reading's headpiece, the running head, and specks read as
 * capitals. Each is a paragraph set mostly in capitals; it goes, named with
 * why. A line in capitals that is the book's own (a section head, a hymn's
 * author) stays, as a paragraph.
 */

import type { LocalParagraph } from '@manna/core/local-book';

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

/** A name as a hymn's author is signed: up to four words, ending in a stop. */
const AUTHOR = /^[\\“"]?[A-Z][A-Za-z.]*(?:\s+[A-Za-z][A-Za-z.]*){0,3}\.?$/;

/** How many of the paragraph's words of three letters or more the book
 *  prints often elsewhere, of all of them. */
const knownShare = (text: string, vocabulary: ReadonlyMap<string, number>): number => {
  const words = text.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  if (words.length === 0) return 0;
  return words.filter((word) => (vocabulary.get(word) ?? 0) >= 5).length / words.length;
};

/** A hymn's author signed before a headpiece's lettering that OCR joined to
 *  it ("JAMES MONTGOMERY. a Ss Oe “WE RECEIVED HIS SIGHT"): the name, else
 *  nothing. */
const authorBefore = (text: string): string => {
  const quote = text.search(/[“"](?=\s*[A-Za-z])/);
  if (quote <= 0) return '';
  const words = text.slice(0, quote).trim().split(/\s+/);
  while (words.length > 0 && (words.at(-1)?.replace(/[^A-Za-z]/g, '').length ?? 0) <= 2)
    words.pop();
  const name = words.join(' ');
  if (name.length > 0 && AUTHOR.test(name) && /[A-Z]{3}/.test(name)) return name;
  return '';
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
 *  capitals that stay set as paragraphs, and what went. */
export const dropCaptions = <P extends LocalParagraph>(
  paragraphs: readonly P[],
  vocabulary: ReadonlyMap<string, number>,
) => {
  const kept: P[] = [];
  const dropped: DroppedCaption[] = [];
  paragraphs.forEach((paragraph, at) => {
    if (!inCapitals(paragraph)) {
      kept.push(paragraph);
      return;
    }
    const kind = kindOf(paragraphs, paragraph, at, vocabulary);
    if (kind === 'kept') {
      kept.push({ ...paragraph, kind: 'paragraph' });
      return;
    }
    const author = authorBefore(paragraph.text);
    if (author.length > 0) kept.push({ ...paragraph, kind: 'paragraph', text: author });
    dropped.push({ page: paragraph.page, text: paragraph.text.slice(author.length).trim(), kind });
  });
  return { paragraphs: kept, dropped };
};
