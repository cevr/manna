import type { Quote, Work } from '../schema.ts';
import type { Signed } from './to-come/signed.ts';
import { isNameOf, isPerson } from './to-come/writers.ts';

/** Where the corpus names a work's author, or a periodical's editor, that its record of the book does not: the paragraph and the name as printed there. */
export interface AuthorSign {
  readonly work: string;
  readonly author: string;
  readonly id: string;
  readonly printed: string;
}

const JAMES_WHITE = 'James White';

/** The paragraphs that name an author or editor the corpus' record of the book leaves out. */
export const authorSigns: ReadonlyArray<AuthorSign> = [
  { work: 'trmc', author: 'Samuel S. Snow', id: '1086.1220', printed: 'S.S.Snow' },
  { work: 'awlf', author: 'Ellen G. White', id: '1998.8', printed: 'Ellen G. White' },
  { work: 'awlf', author: 'Joseph Bates', id: '1998.8', printed: 'Joseph Bates' },
  { work: 'review-1850', author: JAMES_WHITE, id: '926.219', printed: 'James White' },
  { work: 'review-1852', author: JAMES_WHITE, id: '1645.12', printed: 'JAMES WHITE' },
  { work: 'review-1854', author: JAMES_WHITE, id: '1642.12', printed: 'JAMES WHITE' },
  { work: 'review-1854-winter', author: JAMES_WHITE, id: '1644.292', printed: 'JAMES WHITE' },
  { work: 'review-1854-spring', author: JAMES_WHITE, id: '1643.354', printed: 'JAMES WHITE' },
  { work: 'review-1864', author: JAMES_WHITE, id: '1680.125', printed: 'JAMES WHITE' },
  {
    work: 'advent-review-1850-september',
    author: 'Hiram Edson',
    id: '1640.756',
    printed: 'HIRAM EDSON',
  },
  { work: 'jubilee-standard', author: 'S. S. Snow', id: '1637.251', printed: 'S. S. Snow' },
  { work: 'jubilee-standard', author: 'B. Matthias', id: '1637.251', printed: 'B. Matthias' },
  { work: 'review-1860', author: 'Uriah Smith', id: '1687.13', printed: 'Uriah Smith' },
];

/** What the corpus itself holds of the works: each book's author and title by its number, and each sign's paragraph by its own. */
export interface CorpusRecord {
  readonly books: ReadonlyMap<string, { readonly author: string; readonly title: string }>;
  readonly signs: ReadonlyMap<string, string>;
}

const OFFICE = /\beditors?$/i;
const EDITED_BY = /\bBy (.+), Editors?\b/;

/** The authors, editors and periodicals an author's line names, without the office and the volume. */
export const namedIn = (author: string): ReadonlyArray<string> =>
  author
    .split(/, with |, | and (?=\p{Lu}\p{L}*\.? (?:\p{Lu}|and))/u)
    .filter((part) => !OFFICE.test(part) && !/^vol\. \d+$/.test(part));

const initialsOf = (name: string) => name.replaceAll(/(\p{Lu})\p{L}+/gu, '$1.');

/**
 * The quotations given to someone who did not write them: one the author's line of their work does not name, nor, where that
 * line names no person, its basis, by his name or his initials.
 */
export const bylineProblems = (
  quotes: ReadonlyArray<Quote>,
  works: ReadonlyArray<Work>,
): ReadonlyArray<string> => {
  const workOf = new Map(works.map((work) => [work.id, work]));
  return quotes.flatMap(({ work: id, ref, by }) => {
    const work = workOf.get(id);
    if (!work) return [`${ref}: no work ${id}`];
    const named = namedIn(work.author);
    const isShown =
      !named.some(isPerson) && [by, initialsOf(by)].some((name) => work.yearBasis.includes(name));
    if (named.includes(by) || isShown) return [];
    return [`${ref} is of ${work.author}, not ${by}`];
  });
};

const lettersOf = (text: string) => text.toLowerCase().match(/\p{L}+/gu) ?? [];

/**
 * What is wrong with who a work is said to be by: a person the corpus' record of the book does not name, whom no
 * signature and no paragraph of the corpus names either; a periodical or body that is not the book's; one who
 * signs it, by either, or edits it by that paragraph, left out; or an editor whose paragraph does not call him one.
 */
export const authorProblems = (
  works: ReadonlyArray<Work>,
  record: CorpusRecord,
  signs: ReadonlyArray<AuthorSign>,
  pieces: ReadonlyArray<Signed>,
): ReadonlyArray<string> =>
  works.flatMap((work) => {
    if ('archive' in work) return [];
    const book = record.books.get(String(work.bookId));
    if (!book) return [`${work.id}: no record of book ${work.bookId}`];
    const isHeld = (author: string) => {
      if (pieces.some((piece) => piece.work === work.id && piece.by === author)) return true;
      if (!isPerson(author)) {
        const own = new Set(lettersOf(`${book.author} ${book.title}`));
        return lettersOf(author).every((word) => word === 'the' || own.has(word));
      }
      return (
        book.author.split(/[[\]]/).some((name) => isNameOf(author, name.trim())) ||
        signs.some(
          (sign) =>
            sign.work === work.id &&
            sign.author === author &&
            isNameOf(sign.printed, author) &&
            (record.signs.get(sign.id) ?? '').includes(sign.printed),
        )
      );
    };
    const named = namedIn(work.author);
    if (named.length === 0) return [`${work.id}: by no one`];
    const own = signs.filter((sign) => sign.work === work.id);
    const paragraphs = own.map((sign) => record.signs.get(sign.id) ?? '');
    const editors = paragraphs.flatMap((text) => EDITED_BY.exec(text)?.[1]?.split(' and ') ?? []);
    const signers = [
      ...own.map((sign) => sign.author),
      ...pieces.filter((piece) => piece.work === work.id).map((piece) => piece.by),
    ];
    return [
      ...named
        .filter((author) => !isHeld(author))
        .map((author) => `${work.id}: the corpus has ${book.author}, not ${author}`),
      ...[...new Set(signers)]
        .filter((signer) => !named.includes(signer))
        .map((signer) => `${work.id}: signed by ${signer}, who is not named`),
      ...[...new Set(editors)]
        .filter((editor) => !named.some((author) => isNameOf(editor, author)))
        .map((editor) => `${work.id}: edited by ${editor}, who is not named`),
      ...own
        .filter(
          (_, index) => OFFICE.test(work.author) && !/\beditors?\b/i.test(paragraphs[index] ?? ''),
        )
        .map((sign) => `${work.id}: ${sign.id} does not call ${sign.author} editor`),
    ];
  });
