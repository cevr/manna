import { Match, Option } from 'effect';

import type { Sources } from '../../corpus.ts';
import { paragraphNamed, plain } from '../../sources.ts';
import type { Raised } from './figures.ts';
import { sentences } from './sentences.ts';
import type { Difference, Ground, Unanswering, Unentered } from './schema.ts';

const CANON = /\bcanon\b|\beclipses?\b|\bNabonassar/i;
/** The rule's own condition given for a reason: the words do not say when the year begins. */
const UNTOLD = /\b(?:not say|says not|neither|not|no|nothing)\b[^.;]*\bbeg[aiu]n\w*/i;

const folded = (text: string) => plain(text).toLowerCase();
const holds = (text: string, words: ReadonlyArray<string>) =>
  words.some((word) => folded(text).includes(folded(word)));

type King = NonNullable<Difference['king']>;

/** Whether a figure is a year of the king's reign, and so could be given for his year. */
const reigned = (figure: string, king: King): boolean =>
  (figure.match(/\d+/g) ?? []).some((year) => Number(year) <= king.from && Number(year) >= king.to);

/** The sentences of a paragraph that give one of the years left for what is asked: in the same sentence (`told`), or in the one before or after (`near`). */
const tellingOf = (
  text: string,
  about: ReadonlyArray<string>,
  king: King,
  left: ReadonlyArray<string>,
) => {
  const all = sentences(text);
  const years = left.filter((figure) => reigned(figure, king));
  const dated = all.map((sentence) => holds(sentence, years));
  const asked = all.map((sentence) => holds(sentence, about));
  return {
    years,
    told: all.filter((_, at) => dated[at] && asked[at]),
    near: all.filter((_, at) => dated[at] && !asked[at] && (asked[at - 1] || asked[at + 1])),
  };
};

const grounded = (
  ground: Ground,
  raised: Raised,
  { near, told, years }: ReturnType<typeof tellingOf>,
  { about, reckoned = [] }: Difference,
  answers: ReadonlyArray<string>,
  textOf: (ref: string) => string,
): boolean =>
  Match.value(ground).pipe(
    Match.tag('Canon', ({ ref, text }) => {
      const paragraph = textOf(ref);
      return (
        CANON.test(text) &&
        folded(paragraph).includes(folded(text)) &&
        (ref === raised.ref || (holds(paragraph, about) && holds(paragraph, years)))
      );
    }),
    Match.tag(
      'Asks',
      ({ text }) => text.endsWith('?') && told.length === 1 && holds(told.join(' '), [text]),
    ),
    Match.tag(
      'Counted',
      ({ text }) =>
        holds(text, reckoned) &&
        told.some((sentence) => holds(sentence, [text])) &&
        told.every((sentence) => holds(sentence, reckoned)),
    ),
    Match.tag(
      'Other',
      ({ text }) =>
        holds(text, years) &&
        !holds(text, about) &&
        ((told.length === 0 && near.some((sentence) => holds(sentence, [text]))) ||
          (told.length > 0 && answers.includes(text))),
    ),
    Match.exhaustive,
  );

/**
 * What is wrong with the paragraphs set down as read and not entered under a question that asks how a king's year is
 * reckoned. A year given there for the king's year is entered under the man who holds it, bare or not; a paragraph that
 * gives one stands in the list only by its own words (`ground`) that rest the year on the canon, ask it, count it or
 * give it to something else. That the words do not say when the year begins is no reason: it is what makes a year bare.
 */
export const bareProblems = (
  raised: ReadonlyArray<Raised>,
  differences: ReadonlyArray<Difference>,
  unentered: ReadonlyArray<Unentered>,
  unanswering: ReadonlyArray<Unanswering>,
  sources: Sources,
): ReadonlyArray<string> =>
  differences.flatMap((difference) => {
    const { id, king } = difference;
    if (!king) return [];
    const own = unentered.filter(({ to }) => to.includes(id));
    const aside = unanswering.filter(({ to }) => to === id);
    return [
      ...own
        .filter(({ why }) => UNTOLD.test(why))
        .map(({ ref, why }) => `${id}: ${ref} is left out for what makes a year bare: ${why}`),
      ...aside
        .filter(({ why }) => UNTOLD.test(why))
        .map(({ claim, why }) => `${id}: ${claim} is set aside for what makes a year bare: ${why}`),
      ...raised
        .filter(({ to }) => to === id)
        .flatMap((each) => {
          const textOf = (ref: string) =>
            Option.match(paragraphNamed(sources.byWork.get(each.work) ?? [], ref), {
              onNone: () => '',
              onSome: ({ text }) => text,
            });
          const text = textOf(each.ref);
          const telling = tellingOf(text, difference.about, king, each.left);
          const tells = holds(text, [king.name]) && telling.told.length + telling.near.length > 0;
          const label = `${id}: ${each.work} ${each.ref}`;
          const answers = differences
            .flatMap((other) => other.answers)
            .filter(({ ref, work }) => ref === each.ref && work === each.work)
            .map((answer) => answer.text);
          return own
            .filter(({ ref, work }) => ref === each.ref && work === each.work)
            .flatMap(({ ground }) => {
              if (!tells)
                return [`${label} gives the king’s year no year, and names a ground`].filter(
                  () => ground,
                );
              if (!ground)
                return [
                  `${label} gives ${telling.years.join(', ')} for the king’s year, and is neither entered under its holder nor left out by its own words`,
                ];
              return [`${label}: "${ground.text}" is no ground to leave its year out`].filter(
                () => !grounded(ground, each, telling, difference, answers, textOf),
              );
            });
        }),
    ];
  });
