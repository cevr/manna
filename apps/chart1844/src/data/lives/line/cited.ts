import { Option } from 'effect';

import type { Quote, Scripture } from '../../../schema.ts';
import type { Reading } from '../schema.ts';
import {
  birth,
  genealogies,
  israel,
  kin,
  reigns,
  rowsApart,
  synchronisms,
  undated,
} from './index.ts';
import { kingVerses } from './king-verses.ts';
import { namesakeVerses, otherMen } from './namesake-verses.ts';
import { passages, versesOf } from './passages.ts';

/** Every record of the line from Joshua to Christ that cites quotations, verses and readings of its own. */
const citing: ReadonlyArray<{
  readonly quotes: ReadonlyArray<Quote>;
  readonly scriptures: ReadonlyArray<Scripture>;
  readonly readings: ReadonlyArray<Reading>;
}> = [...reigns, ...israel, ...rowsApart, birth];

/** Every quotation the line from Joshua to Christ cites. */
export const lineQuotes: ReadonlyArray<Quote> = citing.flatMap((record) => [
  ...record.quotes,
  ...record.readings.flatMap((reading) => reading.quotes),
]);

/** Every verse the line from Joshua to Christ cites. */
export const lineScriptures: ReadonlyArray<Scripture> = [
  ...citing.flatMap((record) => [
    ...record.scriptures,
    ...record.readings.flatMap((reading) => reading.scriptures),
  ]),
  ...synchronisms.map((synchronism) => synchronism.scripture),
  ...undated.flatMap((person) => [
    ...person.scriptures,
    ...person.under.flatMap((tie) => tie.scriptures),
  ]),
  ...kin.flatMap((person) => person.scriptures),
  ...genealogies.flatMap((genealogy) => [
    ...genealogy.verses.map((verse) => verse.scripture),
    ...Option.toArray(Option.fromUndefinedOr(genealogy.divisions)).map(
      (divisions) => divisions.scripture,
    ),
    ...genealogy.differs.flatMap((differ) => differ.scriptures),
  ]),
];

/** The verses of the table of kings who share a name, pulled with the rest; the table's own law holds its words to them. */
export const namesakeScriptures: ReadonlyArray<Scripture> = [
  ...namesakeVerses.flatMap(({ ref, kings }) => kings.map((king) => ({ ref, text: king.named }))),
  ...otherMen.map(({ ref, named }) => ({ ref, text: named })),
  ...kingVerses.flatMap(({ ref, kings }) => kings.map((king) => ({ ref, text: king.named }))),
  ...passages.flatMap(versesOf).map((ref) => ({ ref, text: '' })),
];
