import { Array as Arr, Option } from 'effect';

import type { Quote } from '../../schema.ts';
import { ancient } from './ancient.ts';
import { empire } from './empire.ts';
import { hellenistic } from './hellenistic.ts';
import { middleAges } from './middle-ages.ts';
import { modern } from './modern.ts';
import { passages } from './passages.ts';
import { reformation } from './reformation.ts';
import type { HistoryRecord, NamedMention, NamedRecord, Prophecy } from './schema.ts';

export { coverage, namedWriters, trumpetWritings } from './coverage.ts';
export { historyWorks } from './works.ts';

/** The works quoted and their writers, by the refs that belong to each. */
const quoted: ReadonlyArray<{
  readonly refs: RegExp;
  readonly work: string;
  readonly by: string;
}> = [
  { refs: /^DAR /, work: 'dar', by: 'Uriah Smith' },
  { refs: /^SDP /, work: 'sdp', by: 'S. N. Haskell' },
  { refs: /^SSP /, work: 'ssp', by: 'S. N. Haskell' },
  { refs: /^SSTR /, work: 'sstr', by: 'James White' },
  { refs: /^PREX2 /, work: 'prex2', by: 'Josiah Litch' },
  { refs: /^PSC /, work: 'psc', by: 'Josiah Litch' },
  { refs: /^APEC /, work: 'apec', by: 'Josiah Litch' },
  { refs: /^HST /, work: 'signs-1840', by: 'Josiah Litch' },
  { refs: /^MWV2 /, work: 'mwv2', by: 'William Miller' },
  { refs: /^SOT1 /, work: 'keith-signs', by: 'Alexander Keith' },
  { refs: /^(?:ARSH May 29, {2}1860|1687\.)/, work: 'review-1860', by: 'Uriah Smith' },
  { refs: /^ARSH February 9, {2}1864/, work: 'review-1864', by: 'James White' },
];

const prophecies = new Map<string, Prophecy>(
  passages.flatMap(({ refs, ...prophecy }) => refs.map((ref) => [ref, prophecy] as const)),
);

/** A mention with the work and the writer its ref belongs to, and the prophecy its paragraph expounds. */
const joined = ({ ref, text, ...named }: NamedMention) => {
  const { work, by } = Option.getOrThrow(Arr.findFirst(quoted, ({ refs }) => refs.test(ref)));
  const prophecy = Option.fromUndefinedOr(prophecies.get(ref));
  return {
    ...named,
    quote: { work, ref, by, text },
    ...Option.match(prophecy, { onNone: () => ({}), onSome: (found) => ({ prophecy: found }) }),
  };
};

const named: ReadonlyArray<NamedRecord> = [
  ...ancient,
  ...hellenistic,
  ...empire,
  ...middleAges,
  ...reformation,
  ...modern,
];

/** Every record of history the pioneers name, oldest first by era. */
export const history: ReadonlyArray<HistoryRecord> = named.map((record) => ({
  ...record,
  mentions: record.mentions.map(joined),
}));

/** Every quotation the records of history cite. */
export const historyQuotes: ReadonlyArray<Quote> = history.flatMap((record) =>
  record.mentions.map((mention) => mention.quote),
);
