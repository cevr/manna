import { Option } from 'effect';

import type { Sources } from '../../corpus.ts';
import { paragraphNamed, plain } from '../../sources.ts';
import { unless } from '../lives/check.ts';
import { gives } from './replies.ts';
import type { Claim, Difference, Himself, Quote, Reply } from './schema.ts';

/** Verbs by which a paragraph hands a figure to someone: he says it, they claimed it, it is found, placed or reckoned. */
const TELLS =
  /\b(?:says|said|saith|claims|claimed|finds|found|places|placed|puts|reckons?|reckoned|gives?|gave|given|supposes|supposed|thinks|thought|believes|believed|assigns|assigned|assumed|computes|computed|fixes|states|stated|dates|makes|according to|general testimony)\b/i;

/** A third person whose the reckoning is: his table, their computations. */
const THEIRS =
  /\b(?:his|her|their) (?:\w+ )?(?:reckonings?|computations?|calculations?|tables?|chronology|opinion|view|account|margin)\b/i;

/** Where one sentence ends and the next begins; an initial or an era (B. C.) ends none. */
const ENDS = /(?<=[a-z0-9)\]]{2}['"]?[.?!]['"]?) (?=['"[]?[A-Z])/;

const HONOURS = new Set(['Advent', 'Herald', 'Review', 'Signs', 'Times', 'Shield', 'Standard']);
const surname = (name: string) => (name.replace(/,.*$/, '').match(/[A-Z][a-z]{3,}/g) ?? []).at(-1);

/** The sentences of a paragraph that some words of it stand in. */
const sentencesOf = (paragraph: string, words: string): string => {
  const text = plain(paragraph);
  const from = text.indexOf(plain(words));
  const to = from + plain(words).length;
  let at = 0;
  return text
    .split(ENDS)
    .filter((sentence) => {
      const start = at;
      at += sentence.length + 1;
      return start < to && at > from;
    })
    .join(' ');
};

/** The names a passage gives of men other than its speaker, out of all who speak or are appealed to in the claims. */
const othersIn = (passage: string, by: string, names: ReadonlySet<string>) =>
  [...names].filter((name) => !by.includes(name) && new RegExp(`\\b${name}\\b`).test(passage));

/** What in an answer's sentence could make its figure another's: a verb of telling, a third person's reckoning, a man named who is not the speaker. */
export const heldBy = (
  answer: Quote,
  reply: Reply,
  sources: Sources,
  names: ReadonlySet<string>,
): ReadonlyArray<string> => {
  const passage = Option.match(paragraphNamed(sources.byWork.get(answer.work) ?? [], answer.ref), {
    onNone: () => answer.text,
    onSome: ({ text }) => sentencesOf(text, answer.text),
  });
  const read = `${plain(reply.after?.text ?? '')} ${passage}`;
  return [
    ...[TELLS, THEIRS].flatMap((pattern) => (pattern.exec(read) ?? []).slice(0, 1)),
    ...othersIn(read, answer.by, names),
  ];
};

/** Everyone who speaks in the claims, or whom one appeals to, by surname. */
export const namesOf = (claims: ReadonlyArray<Claim>): ReadonlySet<string> =>
  new Set(
    claims
      .flatMap((claim) => [...claim.quotes.map(({ by }) => by), ...claim.authorities])
      .flatMap((name) => Option.toArray(Option.fromUndefinedOr(surname(name))))
      .filter((name) => !HONOURS.has(name)),
  );

/**
 * What is wrong with whose figure each answer gives. An answer whose sentence holds a sign of another holder says whom
 * it `reports`, or is listed as the speaker's own with why; one that reports shows such a sign, or the aid is blind to
 * it; and nothing stands in the list that shows none.
 */
export const holderProblems = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
  sources: Sources,
  himself: ReadonlyArray<Himself>,
): ReadonlyArray<string> => {
  const names = namesOf(claims);
  const answers = differences.flatMap((difference) =>
    claims.flatMap((claim) =>
      (claim.replies ?? [])
        .filter(({ to }) => to === difference.id)
        .flatMap((reply) =>
          difference.answers
            .filter((answer) => answer.text === reply.says && gives(claim, answer))
            .slice(0, 1)
            .map((answer) => ({ claim: claim.id, difference: difference.id, reply, answer })),
        ),
    ),
  );
  return [
    ...answers.flatMap(({ answer, claim, difference, reply }) => {
      const label = `${difference}: ${claim} ${answer.ref}`;
      const signs = heldBy(answer, reply, sources, names);
      const own = himself.filter(
        (each) => each.claim === claim && each.to === difference && each.says === reply.says,
      ).length;
      return [
        ...unless(
          signs.length === 0 || (reply.reports ?? []).length > 0 || own > 0,
          `${label}: "${signs.join('", "')}" may give the figure to another, and it neither reports him nor is said to speak for himself`,
        ),
        ...unless(!reply.reports || own === 0, `${label}: reports another, and speaks for himself`),
        ...unless(
          !reply.reports || signs.length > 0,
          `${label}: reports another, and nothing in its sentence shows it`,
        ),
        ...unless(own === 0 || signs.length > 0, `${label}: listed, and nothing raises it`),
        ...unless(own <= 1, `${label}: listed twice`),
      ];
    }),
    ...himself
      .filter(
        ({ claim, says, to }) =>
          !answers.some(
            (each) => each.claim === claim && each.difference === to && each.reply.says === says,
          ),
      )
      .map(
        ({ claim, to }) =>
          `${to}: ${claim} is said to speak for himself, and answers nothing there`,
      ),
  ];
};
