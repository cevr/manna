import { Option } from 'effect';

import type { Quote, Reply } from './schema.ts';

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

const SIDE_WORDS = {
  claimed: ', with the claim',
  computed: ', with the tables',
  neither: ', with neither',
};

const having = <A>(value: Option.Option<A>, says: (value: A) => string): string =>
  Option.match(value, { onNone: () => '', onSome: says });

/** How an answer stands: its side, whether it is from the one who makes the claim, whose figure it hands on and whether he writes against it, a year given bare, and the words it is read on from. */
export const standing = (reply: Reply, claimant: boolean): string =>
  [
    ['Answered', 'Handed on'][Number('reports' in reply)],
    SIDE_WORDS[reply.side],
    having(Option.fromUndefinedOr(reply.bare), () => ', a bare year that names no reckoning'),
    [', by the one whose claim it is'].filter(() => claimant).join(''),
    having(
      Option.fromUndefinedOr(reply.reports),
      (names) => `, the figure not the writer’s own but as he has it from “${names.join('”, “')}”`,
    ),
    having(
      Option.fromUndefinedOr(reply.against),
      ({ text }) => `, and he writes against it: “${text}”`,
    ),
    having(Option.fromUndefinedOr(reply.after), ({ text }) => `, read on from “${text}”`),
  ].join('');
