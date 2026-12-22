import type { Quote } from './schema.ts';

const PAGE = /(\d+)\.\d+$/;

/**
 * A quotation as the page prints it. The corpus leaves the page numbers of the printed book inside its paragraphs. A
 * number that is the page after the one its refcode names, standing between the words of a sentence with no weeks, days
 * or years after it to count, is marked as a page and not read as the writer's. The quotation in the data keeps the
 * corpus' own letters.
 */
export const printed = (quote: Pick<Quote, 'ref' | 'text'>): string => {
  const [, page = '0'] = PAGE.exec(quote.ref) ?? [];
  const next = String(Number(page) + 1);
  return quote.text.replace(
    /(?<=\p{Ll}[,;]? )(\d+)(?= (?!weeks|days|years)\p{Ll})/gu,
    (number) => ({ [next]: `[page ${next}]` })[number] ?? number,
  );
};
