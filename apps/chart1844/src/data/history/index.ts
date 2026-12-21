import type { Quote } from '../../schema.ts';
import { ancient } from './ancient.ts';
import { empire } from './empire.ts';
import { hellenistic } from './hellenistic.ts';
import { middleAges } from './middle-ages.ts';
import { modern } from './modern.ts';
import { reformation } from './reformation.ts';
import type { HistoryRecord } from './schema.ts';

export { coverage, namedWriters, trumpetWritings } from './coverage.ts';
export { historyWorks } from './works.ts';

/** Every record of history the pioneers name, oldest first by era. */
export const history: ReadonlyArray<HistoryRecord> = [
  ...ancient,
  ...hellenistic,
  ...empire,
  ...middleAges,
  ...reformation,
  ...modern,
];

/** Every quotation the records of history cite. */
export const historyQuotes: ReadonlyArray<Quote> = history.flatMap((record) =>
  record.mentions.map((mention) => mention.quote),
);
