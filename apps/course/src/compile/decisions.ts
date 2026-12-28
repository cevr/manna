/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Option, Schema } from 'effect';

import type { Decision } from '../content/schema.ts';
import { Day, dayInWords } from './day.ts';
import { inline } from './markdown.ts';
import { decodeJson, linesOf, refuse, type Section, sectionsOf } from './source.ts';

const FILE = 'decisions-questions.md';
const RECORD = 'owner-decisions.md';
const ANSWERS = 'decisions-answers.json';

/** The owner's answers as they are written by hand: which decision, which option, his words and the day. */
const Answers = Schema.Array(
  Schema.Struct({
    decision: Schema.Int,
    choice: Schema.String,
    words: Schema.String,
    on: Day,
  }),
);
type Answer = (typeof Answers.Type)[number];

/** What stands after `- **head:** ` in a decision's section. */
const fieldOf = Effect.fn('course.decisionField')(function* (section: Section, head: string) {
  const mark = `- **${head}:** `;
  const found = section.lines.find((line) => line.text.startsWith(mark));
  if (found === undefined)
    return yield* refuse(
      section.heading,
      `decision ${section.title.replace(/\..*$/, '')} has no "${head}" line`,
    );
  return found.text.slice(mark.length).trim();
});

const NO_WORDS = 'none beyond the choice';

/** What the owner's answer changed, from the record, which is refused where it gives another answer than his. */
const changedBy = Effect.fn('course.changedBy')(function* (
  answer: Answer,
  record: ReadonlyArray<Section>,
) {
  const n = String(answer.decision);
  const section = record.find((each) => each.title.startsWith(`${n}. `));
  if (section === undefined)
    return yield* refuse({ file: RECORD, line: 1 }, `decision ${n} is answered and not recorded`);
  const choice = yield* fieldOf(section, 'His choice');
  if (!choice.startsWith(`(${answer.choice}) `))
    return yield* refuse(section.heading, `decision ${n}: his choice was (${answer.choice})`);
  const words = yield* fieldOf(section, 'His words');
  if (words !== [`"${answer.words}"`, NO_WORDS][Number(answer.words === '')])
    return yield* refuse(section.heading, `decision ${n}: his words were "${answer.words}"`);
  return inline(yield* fieldOf(section, 'What changed'));
});

const decisionOf = Effect.fn('course.decision')(function* (
  section: Section,
  order: number,
  answers: ReadonlyArray<Answer>,
  record: ReadonlyArray<Section>,
) {
  const n = order + 1;
  const heading = /^(\d+)\. (.+)$/.exec(section.title);
  if (Number(heading?.[1]) !== n)
    return yield* refuse(section.heading, `expected decision ${String(n)}`);
  const field = (head: string) => fieldOf(section, head);
  const recommendation = yield* field('I recommend');
  const recommended = /^\(([a-z])\)/.exec(recommendation)?.[1] ?? '';
  const options = (yield* field('Options')).split(/(?:^|; )(?=\([a-z]\) )/).flatMap((text) => {
    const option = /^\(([a-z])\) (.+?)\.?$/.exec(text);
    if (option === null) return [];
    const letter = option[1] ?? '';
    return [{ letter, text: inline(option[2] ?? ''), recommended: letter === recommended }];
  });
  if (options.length < 2)
    return yield* refuse(section.heading, `decision ${String(n)} has fewer than two options`);
  if (!options.some((option) => option.recommended))
    return yield* refuse(
      section.heading,
      `decision ${String(n)} recommends no option it lists: "${recommended}"`,
    );
  const answer = Option.fromUndefinedOr(answers.find((each) => each.decision === n));
  if (Option.isSome(answer) && !options.some((option) => option.letter === answer.value.choice))
    return yield* refuse(
      { file: ANSWERS, line: 1 },
      `decision ${String(n)} has no option "${answer.value.choice}"`,
    );
  const given = yield* Option.match(answer, {
    onNone: () => Effect.succeedNone,
    onSome: (each) =>
      Effect.map(changedBy(each, record), (changed) =>
        Option.some({
          choice: each.choice,
          words: each.words,
          on: dayInWords(each.on),
          changed,
        }),
      ),
  });
  return {
    n,
    title: inline(heading?.[2] ?? ''),
    options,
    recommendation: inline(recommendation),
    evidence: inline(yield* field('Evidence')),
    answer: given,
  } satisfies Decision;
});

/** The decisions that are the owner's, each with his answer where he has given one. */
export const readDecisions = Effect.fn('course.decisions')(function* (
  text: string,
  answered: string,
  recorded: string,
) {
  const answers = yield* decodeJson(ANSWERS, answered, Answers);
  const { sections } = sectionsOf(linesOf(FILE, text), [2]);
  const record = sectionsOf(linesOf(RECORD, recorded), [2]).sections;
  const decisions = yield* Effect.forEach(sections, (section, order) =>
    decisionOf(section, order, answers, record),
  );
  const told = new Set<number>();
  for (const { decision } of answers) {
    if (decision < 1 || decision > decisions.length)
      return yield* refuse({ file: ANSWERS, line: 1 }, `there is no decision ${String(decision)}`);
    if (told.has(decision))
      return yield* refuse(
        { file: ANSWERS, line: 1 },
        `decision ${String(decision)} is answered twice`,
      );
    told.add(decision);
  }
  return decisions;
});
