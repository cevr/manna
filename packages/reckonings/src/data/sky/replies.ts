import { unless } from '../lives/check.ts';
import type { Claim, Difference, Question, Quote, Reply, Side, Unanswering } from './schema.ts';

const SIDES: ReadonlyArray<Side> = ['claimed', 'computed', 'neither'];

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

/** Whether a claim puts to the tables what one of the difference's claims puts to them, whatever figure it gives. */
const asksTheSame = (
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
  return claim.asks.some((asked) => subjects.has(subjectOf(asked)));
};

/** Whether the words a claim quotes from one paragraph name what a difference asks and give a figure of one of these sides. */
const figures = (claim: Claim, { about, sides }: Difference, of: ReadonlyArray<Side>): boolean =>
  [...new Set(claim.quotes.map(({ ref }) => ref))].some((ref) => {
    const said = claim.quotes
      .filter((quote) => quote.ref === ref)
      .map(({ text }) => text)
      .join(' \n ');
    return (
      holds(said, about) &&
      holds(
        said,
        of.flatMap((side) => sides[side]),
      )
    );
  });

/** Whether an answer stands, by its paragraph, its speaker and its words, among a claim's quotations. */
export const gives = (claim: Claim, answer: Quote): boolean =>
  claim.quotes.some(
    (quote) =>
      quote.work === answer.work &&
      quote.ref === answer.ref &&
      quote.by === answer.by &&
      quote.text.includes(answer.text),
  );

const holds = (text: string, words: ReadonlyArray<string>): boolean =>
  words.some((word) => text.toLowerCase().includes(word.toLowerCase()));

const without = (text: string, words: ReadonlyArray<string>): string =>
  words.reduce((left, word) => left.toLowerCase().replaceAll(word.toLowerCase(), ' '), text);

const bareness = ({ bare }: Reply): string => {
  if (bare) return 'is marked as a bare year, and says how it is reckoned';
  return 'gives a year with no word of how it is reckoned, and is not marked as bare';
};

/** What is wrong with a reply's words, read on from words of the speakers `before`, who are never the claim's own writer: a man they are said to report is neither named nor speaking there, they do not name what the difference asks, or do not give the figure of the side they are said to give, or give another's too. */
const wordProblems = (label: string, reply: Reply, before: string, difference: Difference) => {
  const { about, sides } = difference;
  const read = `${reply.after?.text ?? ''} ${reply.says}`;
  const rest = without(reply.says, sides[reply.side]);
  return [
    ...(reply.reports ?? [])
      .filter((name) => !`${before} ${read}`.includes(name))
      .map((name) => `${label}: "${reply.says}" does not name ${name}, whom it is said to report`),
    ...unless(
      !reply.against || (reply.reports ?? []).length > 0,
      `${label}: writes against a figure, and reports no one who gives it`,
    ),
    ...unless(
      !difference.reckoned || holds(read, difference.reckoned) !== (reply.bare ?? false),
      `${label}: "${reply.says}" ${bareness(reply)}`,
    ),
    ...unless(
      !reply.bare || (reply.side === 'neither' && 'reckoned' in difference),
      `${label}: a bare year stands with neither side of a question that asks how it is reckoned`,
    ),
    ...unless(
      holds(read, about),
      `${label}: "${reply.says}" does not name what is asked (${about.join(', ')})`,
    ),
    ...unless(
      holds(reply.says, sides[reply.side]),
      `${label}: "${reply.says}" does not give the ${reply.side} side (${sides[reply.side].join(', ')})`,
    ),
    ...SIDES.filter((side) => side !== reply.side && holds(rest, sides[side])).map(
      (side) => `${label}: "${reply.says}" is said to be ${reply.side}, and gives the ${side} side`,
    ),
  ];
};

/** What is wrong with a difference's own words: a question, a claim or a computed figure its `about` and `sides` do not read, or a word of theirs that nothing holds. */
const termProblems = (difference: Difference, replies: ReadonlyArray<Reply>, aside: string) => {
  const { about, computed, id, of, question, sides } = difference;
  const said = of.map((each) => each.says).join(' \n ');
  const answered = replies.map((reply) => `${reply.after?.text ?? ''} ${reply.says}`).join(' \n ');
  const idle = [
    ...about.filter((word) => !holds(`${question} \n ${answered}`, [word])),
    ...sides.claimed.filter((word) => !holds(`${said} \n ${answered}`, [word])),
    ...sides.computed.filter((word) => !holds(`${computed} \n ${answered}`, [word])),
    ...sides.neither.filter((word) => !holds(`${answered} \n ${aside}`, [word])),
    ...(difference.reckoned ?? []).filter((word) => !holds(answered, [word])),
  ];
  return [
    ...unless(holds(question, about), `${id}: its question names nothing it is about`),
    ...unless(holds(said, sides.claimed), `${id}: its claims do not give the claimed side`),
    ...unless(holds(computed, sides.computed), `${id}: the tables do not give the computed side`),
    ...idle.map((word) => `${id}: nothing says "${word}"`),
  ];
};

/**
 * What is wrong between the answers of the differences and the claims that give them. An answer is an answer by a
 * reading we commit, never by a computation: a claim's `replies` names the difference, the side and the words, which
 * stand in its quotation, name what the difference asks and give that side's figure. Every reply is among the answers
 * and every answer is one claim's reply.
 */
export const replyProblems = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
  unanswering: ReadonlyArray<Unanswering>,
): ReadonlyArray<string> => {
  const replies = claims.flatMap((claim) =>
    (claim.replies ?? []).map((reply) => ({ ...reply, claim })),
  );
  return [
    ...replies
      .filter(({ to }) => !differences.some((difference) => difference.id === to))
      .map(({ claim, to }) => `${claim.id}: replies to no difference ${to}`),
    ...replies
      .filter(({ claim, says }) => !claim.quotes.some((quote) => quote.text.includes(says)))
      .map(
        ({ claim, says, to }) => `${to}: ${claim.id} replies "${says}", which it does not quote`,
      ),
    ...replies
      .filter(({ after, claim, says }) => {
        const said = claim.quotes.filter(({ text }) => text.includes(says));
        return (
          after &&
          !claim.quotes.some(
            ({ ref, text, work }) =>
              ref === after.ref &&
              text.includes(after.text) &&
              said.some((quote) => quote.work === work),
          )
        );
      })
      .map(({ claim, to }) => `${to}: ${claim.id} reads on from words it does not quote`),
    ...replies
      .filter(
        ({ against, claim }) =>
          against &&
          !claim.quotes.some(
            ({ by, ref, text }) =>
              ref === against.ref && by === claim.by && text.includes(against.text),
          ),
      )
      .map(({ claim, to }) => `${to}: ${claim.id} writes against it in words it does not quote`),
    ...differences.flatMap((difference) => {
      const own = replies.filter(({ to }) => to === difference.id);
      const answersOf = (reply: (typeof own)[number]) =>
        difference.answers.filter(
          (answer) => answer.text === reply.says && gives(reply.claim, answer),
        );
      return [
        ...termProblems(
          difference,
          own,
          unanswering
            .filter(({ to }) => to === difference.id)
            .flatMap(({ claim }) => claims.filter(({ id }) => id === claim))
            .flatMap(({ quotes }) => quotes.map(({ text }) => text))
            .join(' \n '),
        ),
        ...own.flatMap((reply) =>
          wordProblems(
            `${difference.id}: ${reply.claim.id}`,
            reply,
            reply.claim.quotes
              .filter(
                ({ ref, text, by }) =>
                  by !== reply.claim.by &&
                  ref === reply.after?.ref &&
                  text.includes(reply.after.text),
              )
              .map(({ by }) => by)
              .join(' '),
            difference,
          ),
        ),
        ...own
          .filter((reply) => answersOf(reply).length !== 1)
          .map(
            (reply) =>
              `${difference.id}: ${reply.claim.id} replies "${reply.says}", and is not there once`,
          ),
        ...difference.answers
          .filter((answer) => own.filter((reply) => answersOf(reply).includes(answer)).length !== 1)
          .map((answer) => `${difference.id}: "${answer.text}" is not one claim's reply`),
      ];
    }),
  ];
};

/**
 * The claims to read again, each a search aid and never an answer: those that ask the tables what a difference asks, or
 * name it with a figure of any side, and one of its own claims that gives another side's figure. Each replies or is
 * listed as set aside. And what is wrong with that list: a claim or difference that is not there, one listed twice, one
 * that replies all the same, or one the aid would not raise, which could leave unseen.
 */
export const unreadProblems = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
  unanswering: ReadonlyArray<Unanswering>,
): ReadonlyArray<string> => {
  const listed = (claim: Claim, to: string) =>
    unanswering.filter((each) => each.claim === claim.id && each.to === to);
  const replies = (claim: Claim, to: string) =>
    (claim.replies ?? []).some((reply) => reply.to === to);
  return [
    ...unanswering
      .filter(
        ({ claim, to }) =>
          !claims.some((each) => each.id === claim) || !differences.some((each) => each.id === to),
      )
      .map(({ claim, to }) => `${to}: ${claim} is listed, and is no claim or no difference`),
    ...differences.flatMap((difference) =>
      claims.flatMap((claim) => {
        const label = `${difference.id}: ${claim.id}`;
        const own = difference.of.some((each) => each.claim === claim.id);
        const raised =
          (!own && asksTheSame(claim, difference, claims)) ||
          figures(
            claim,
            difference,
            SIDES.filter((side) => !own || side !== 'claimed'),
          );
        const aside = listed(claim, difference.id).length;
        const answers = replies(claim, difference.id);
        return [
          ...unless(
            answers || aside > 0 || !raised,
            `${label} asks the same or gives a figure, and neither replies nor is set aside`,
          ),
          ...unless(aside === 0 || !answers, `${label} replies, and is set aside`),
          ...unless(aside === 0 || raised, `${label} is set aside, and nothing raises it`),
          ...unless(aside <= 1, `${label} is set aside twice`),
        ];
      }),
    ),
  ];
};
