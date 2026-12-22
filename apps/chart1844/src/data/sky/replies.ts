import { unless } from '../lives/check.ts';
import { answerOf } from './answers.ts';
import type { Claim, Difference, Question, Quote } from './schema.ts';

/** What of each question a claim and a difference may give otherwise; the rest is what is asked about. */
const GIVEN = {
  EclipseOn: ['year', 'era', 'date'],
  NoSolarEclipse: [],
  FourteenthOn: ['weekday', 'date'],
  FullMoonOn: ['weekday', 'date', 'denied'],
  OnlyFriday: ['year'],
  DateOn: ['weekday'],
  EquinoxOn: ['date'],
  MonthOf1844: ['date', 'weekday'],
  CrescentAge: ['hours'],
  FixedTenthOn: ['date'],
  MoonOn: ['date'],
  SeventhYear: ['role', 'year'],
  JourneyIn: ['year'],
  ThothOn: ['year', 'date'],
} satisfies Record<Question['_tag'], ReadonlyArray<string>>;

/** What a question asks about, whatever it gives for the answer: the full moon of the first month of A.D. 33, the seventh year by the Jewish reckoning. */
const subjectOf = (question: Question): string => {
  const given: ReadonlyArray<string> = GIVEN[question._tag];
  return Object.entries(question)
    .filter(([key]) => !given.includes(key))
    .map(([key, value]) => `${key} ${value}`)
    .toSorted()
    .join(', ');
};

/** Whether a claim asks what the difference is about and the tables answer as it says. */
const answersByTable = (
  claim: Claim,
  difference: Difference,
  claims: ReadonlyArray<Claim>,
): boolean => {
  const subjects = new Set(
    difference.of.flatMap((each) =>
      claims
        .filter((other) => other.id === each.claim)
        .flatMap((other) => other.asks.slice(each.ask, each.ask + 1).map(subjectOf)),
    ),
  );
  return claim.asks.some((asked) => subjects.has(subjectOf(asked)) && answerOf(asked).holds);
};

const gives = (claim: Claim, answer: Quote): boolean =>
  claim.quotes.some(
    (quote) =>
      quote.work === answer.work &&
      quote.ref === answer.ref &&
      quote.by === answer.by &&
      quote.text.includes(answer.text),
  );

/**
 * What is wrong between the answers of the differences and the claims that give them. A claim answers a difference when
 * the tables bear out its own word on the same subject, or when it says so (`replies`), as it must for words no question
 * carries and for each of two or more answers from it. Every such claim is among the answers, and every answer is such
 * a claim's.
 */
export const replyProblems = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
): ReadonlyArray<string> => [
  ...claims.flatMap((claim) =>
    (claim.replies ?? [])
      .filter(({ to }) => !differences.some((difference) => difference.id === to))
      .map(({ to }) => `${claim.id}: replies to no difference ${to}`),
  ),
  ...differences.flatMap((difference) => [
    ...claims.flatMap((claim) => {
      const own = difference.answers.filter((answer) => gives(claim, answer));
      const replies = (claim.replies ?? []).filter(({ to }) => to === difference.id);
      const tabled = answersByTable(claim, difference, claims);
      return [
        ...unless(
          own.length > 0 || !tabled,
          `${difference.id}: ${claim.id} answers it, and is not among its answers`,
        ),
        ...replies
          .filter(({ says }) => !own.some((answer) => answer.text === says))
          .map(({ says }) => `${difference.id}: ${claim.id} replies "${says}", and is not there`),
        ...own
          .filter(
            ({ text }) => !(tabled && own.length === 1) && !replies.some((r) => r.says === text),
          )
          .map(({ text }) => `${difference.id}: ${claim.id} does not name "${text}" as a reply`),
      ];
    }),
    ...difference.answers
      .filter((answer) => !claims.some((claim) => gives(claim, answer)))
      .map((answer) => `${difference.id}: no claim gives "${answer.text}"`),
  ]),
];
