import { Option } from 'effect';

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
