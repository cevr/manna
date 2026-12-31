import { Option, Schema } from 'effect';

import type { Sources } from '../../corpus.ts';
import { paragraphNamed, plain, quotedIn as printedIn, type Paragraph } from '../../sources.ts';
import { unless } from '../lives/check.ts';
import { type Claim, type Difference, type Quote, type Reading, Voice } from './schema.ts';

const paragraphOf = (sources: Sources, work: string, ref: string): Option.Option<Paragraph> =>
  paragraphNamed(sources.byWork.get(work) ?? [], ref);

/** How deep in quotation marks a place of a paragraph stands. The corpus closes some quotations with an opening mark; one before a dash or a stop is read as a close. */
export const depthAt = (text: string, at: number): number =>
  [...text.slice(0, at).matchAll(/[“”]/g)].reduce((depth, mark) => {
    if (/^(”|“[\s—–,.;])/.test(text.slice(mark.index))) return Math.max(0, depth - 1);
    return depth + 1;
  }, 0);

/** The paragraph's words with one space between them, its curly marks kept. */
const spaced = (text: string) => text.replace(/\s+/g, ' ').trim();

/** An introduction that hands the next paragraph to another writer: a colon at its end, with or without the dash after it. */
const INTRODUCES = /:\s*[-—–]*$/;

/**
 * Whether the source itself marks a quotation as another writer's: its words stand inside open quotation marks, or
 * the paragraph before it, where the sources hold it, ends by introducing it. The marks are the corpus' own; a
 * borrowing it does not mark is held by `readings.ts`.
 */
export const markedAsQuoted = (sources: Sources, quote: Quote): boolean =>
  Option.exists(paragraphOf(sources, quote.work, quote.ref), (paragraph) => {
    const text = spaced(paragraph.text);
    const at = plain(text).indexOf(plain(quote.text));
    const [book = '', number = '0'] = paragraph.id.replace(/^p/, '').split('.');
    const before = `p${book}.${Number(number) - 1}`;
    const introduced = (sources.byWork.get(quote.work) ?? []).some(
      (each) => each.id === before && INTRODUCES.test(spaced(each.text)),
    );
    return introduced || depthAt(text, at) > 0;
  });

const SMALL = new Set(['the', 'as', 'a', 'of', 'prints', 'name', 'signs']);
const namesIn = (by: string) =>
  by.split(/[^\p{L}]+/u).filter((word) => word.length > 2 && !SMALL.has(word.toLowerCase()));
const namedIn = (by: string, words: string) =>
  namesIn(by).some((name) => words.toLowerCase().includes(name.toLowerCase()));

/** What is wrong with a quotation's speaker: a mark of quotation in the source with no writer named behind it, or a reprint whose introduction is not in its paragraph or names someone else. */
export const speakerProblems = (
  sources: Sources,
  id: string,
  quote: Quote,
): ReadonlyArray<string> => {
  const steps = quote.quotedIn ?? [];
  const [nearest] = steps;
  const label = `${id} ${quote.ref}`;
  const introduced = `${nearest?.how} ${nearest?.names?.text}`;
  return [
    ...unless(
      steps.length > 0 || !markedAsQuoted(sources, quote),
      `${label}: the source marks these words as quoted, and ${quote.by} is given as their speaker`,
    ),
    ...unless(
      steps.length === 0 || namedIn(quote.by, introduced),
      `${label}: "${nearest?.how}" does not name ${quote.by}`,
    ),
    ...steps.flatMap((step) =>
      [{ ref: step.ref, text: step.how }, ...Option.toArray(Option.fromUndefinedOr(step.names))]
        .filter(
          (each) =>
            !Option.exists(paragraphOf(sources, step.work, each.ref), (paragraph) =>
              printedIn(paragraph.text, each.text),
            ),
        )
        .map((each) => `${label}: "${each.text}" is not in ${each.ref}`),
    ),
    ...unless(
      steps.at(-1)?.work === quote.work || steps.length === 0,
      `${label}: its last reprinter is not the author of the paragraph`,
    ),
  ];
};

const covers = (reading: Reading, quote: Quote): boolean =>
  reading.work === quote.work &&
  reading.refs.includes(quote.ref) &&
  (reading.says ?? [quote.text]).some(
    (says) => plain(quote.text).includes(plain(says)) || plain(says).includes(plain(quote.text)),
  );

/** What is wrong between the quotations and the readings of who speaks where the source has no mark: a reprinted quotation neither marked nor read, a quotation given to another than the writer read there or to him with no reprinter, or a reading of no quotation or whose words do not stand in their paragraph and name him. */
export const readingProblems = (
  sources: Sources,
  said: ReadonlyArray<readonly [id: string, quote: Quote]>,
  readings: ReadonlyArray<Reading>,
): ReadonlyArray<string> => [
  ...said
    .filter(([, quote]) => quote.quotedIn && !markedAsQuoted(sources, quote))
    .filter(([, quote]) => !readings.some((reading) => covers(reading, quote)))
    .map(([id, quote]) => `${id} ${quote.ref}: neither marked as quoted nor read: ${quote.text}`),
  ...readings.flatMap((reading) => {
    const { by, names, refs, work } = reading;
    const label = `${refs.join(', ')}, read as ${by}`;
    const his = said.filter(([, quote]) => covers(reading, quote));
    return [
      ...his
        .filter(([, quote]) => quote.by !== by)
        .map(([id, quote]) => `${id} ${quote.ref}: said by ${quote.by}, and read as ${by}`),
      ...his
        .filter(([, quote]) => !quote.quotedIn)
        .map(
          ([id, quote]) => `${id} ${quote.ref}: ${by} speaks, and no one is named who prints him`,
        ),
      ...refs
        .filter((ref) => !his.some(([, quote]) => quote.ref === ref))
        .map((ref) => `${label}: no quotation of ${ref}`),
      ...(reading.says ?? [])
        .filter((says) => !said.some(([, quote]) => covers({ ...reading, says: [says] }, quote)))
        .map((says) => `${label}: no quotation holds "${says}"`),
      ...unless(
        Option.exists(paragraphOf(sources, work, names.ref), (paragraph) =>
          printedIn(paragraph.text, names.text),
        ),
        `${label}: "${names.text}" is not in ${names.ref}`,
      ),
      ...unless(namedIn(by, names.text), `${label}: "${names.text}" does not name him`),
    ];
  }),
];

const sameVoice = Schema.toEquivalence(Voice);

/** What is wrong with who says a claim: another voice than that of its first quotation. */
export const claimVoiceProblems = (claim: Claim): ReadonlyArray<string> =>
  claim.quotes
    .slice(0, 1)
    .filter((quote) => !sameVoice(claim, quote))
    .map((quote) => `${claim.id}: said by ${claim.by}, and its first quotation by ${quote.by}`);

/** Quotations of the same words given to two speakers. */
export const twoMouths = (quotes: ReadonlyArray<Quote>): ReadonlyArray<string> => {
  const letters = (text: string) =>
    plain(text)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  const said = quotes.map((quote) => ({ quote, words: letters(quote.text) }));
  return said.flatMap(({ quote, words }, index) =>
    said
      .slice(index + 1)
      .filter((other) => other.words === words && other.quote.by !== quote.by)
      .map(
        ({ quote: other }) =>
          `${quote.ref} and ${other.ref}: the same words by ${quote.by} and ${other.by}`,
      ),
  );
};

/** One witness: the writer whose words they are, the claims that rest on him, and who reprints him in them. */
export type Witness = {
  readonly by: string;
  readonly claims: ReadonlyArray<string>;
  readonly reprinters: ReadonlyArray<string>;
};

/** Words of a claim with their speaker. */
type Said = Voice & { readonly claim: string };

const DATED = /, [A-Z][a-z]+ \d.*$/;

/** The writer or paper behind a name: a paper is one witness in all its issues. */
export const witnessName = (by: string): string => by.replace(DATED, '');

/** The witnesses behind some words, each original once however many later writers print it again. */
const witnessesOf = (said: ReadonlyArray<Said>): ReadonlyArray<Witness> => {
  const names = [...new Set(said.map((each) => witnessName(each.by)))];
  return names.map((by) => {
    const own = said.filter((each) => witnessName(each.by) === by);
    return {
      by,
      claims: [...new Set(own.map((each) => each.claim))],
      reprinters: [
        ...new Set(own.flatMap((each) => (each.quotedIn ?? []).slice(-1).map((step) => step.by))),
      ],
    };
  });
};

/** The witnesses of the claims, each claim by the writer who says it. */
export const claimWitnesses = (claims: ReadonlyArray<Claim>): ReadonlyArray<Witness> =>
  witnessesOf(claims.map((claim) => ({ ...claim, claim: claim.id })));

/** The quotation of a claim that holds the words a difference takes from it. */
export const quoteOf = (
  each: Difference['of'][number],
  claims: ReadonlyArray<Claim>,
): Option.Option<Quote> =>
  Option.fromUndefinedOr(
    claims
      .filter((claim) => claim.id === each.claim)
      .flatMap((claim) => claim.quotes)
      .find((quote) => quote.text.includes(each.says)),
  );

/** The witnesses of a difference, each by the speaker of the very words it records. */
export const differenceWitnesses = (
  difference: Difference,
  claims: ReadonlyArray<Claim>,
): ReadonlyArray<Witness> =>
  witnessesOf(
    difference.of.flatMap((each) =>
      Option.toArray(quoteOf(each, claims)).map((quote) => ({ ...quote, claim: each.claim })),
    ),
  );
