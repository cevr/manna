import { Option, Schema } from 'effect';

import type { Sources } from '../../corpus.ts';
import { paragraphNamed, plain, quotedIn as printedIn, type Paragraph } from '../../sources.ts';
import { unless } from '../lives/check.ts';
import { type Claim, type Difference, type Quote, Voice } from './schema.ts';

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
 * borrowing it does not mark is held by reading only.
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
      steps.length === 0 ||
        namesIn(quote.by).some((name) => introduced.toLowerCase().includes(name.toLowerCase())),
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
  return quotes.flatMap((quote, index) =>
    quotes
      .slice(index + 1)
      .filter((other) => letters(other.text) === letters(quote.text) && other.by !== quote.by)
      .map(
        (other) => `${quote.ref} and ${other.ref}: the same words by ${quote.by} and ${other.by}`,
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
const witnessName = (by: string): string => by.replace(DATED, '');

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
