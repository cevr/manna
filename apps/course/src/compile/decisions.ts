/* oxlint-disable effect/noNullish -- a reader of text: `RegExp.exec` answers null and a lookup undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
import { Effect, Option, Schema } from 'effect';

import type { Decision } from '../content/schema.ts';
import { Day, dayInWords } from './day.ts';
import { inline } from './markdown.ts';
import { decodeJson, linesOf, refuse, type Section, sectionsOf } from './source.ts';

const FILE = 'owner-decisions.md';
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

const decisionOf = Effect.fn('course.decision')(function* (
  section: Section,
  order: number,
  answers: ReadonlyArray<Answer>,
) {
  const n = order + 1;
  const heading = /^(\d+)\. (.+)$/.exec(section.title);
  if (Number(heading?.[1]) !== n)
    return yield* refuse(section.heading, `expected decision ${String(n)}`);
  const field = (head: string) =>
    Effect.gen(function* () {
      const mark = `- **${head}:** `;
      const found = section.lines.find((line) => line.text.startsWith(mark));
      if (found === undefined)
        return yield* refuse(section.heading, `decision ${String(n)} has no "${head}" line`);
      return found.text.slice(mark.length).trim();
    });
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
  const answer = answers.find((each) => each.decision === n);
  if (answer !== undefined && !options.some((option) => option.letter === answer.choice))
    return yield* refuse(
      { file: ANSWERS, line: 1 },
      `decision ${String(n)} has no option "${answer.choice}"`,
    );
  return {
    n,
    title: inline(heading?.[2] ?? ''),
    options,
    recommendation: inline(recommendation),
    evidence: inline(yield* field('Evidence')),
    answer: Option.map(Option.fromUndefinedOr(answer), (given) => ({
      choice: given.choice,
      words: given.words,
      on: dayInWords(given.on),
    })),
  } satisfies Decision;
});

/** The decisions that are the owner's, each with his answer where he has given one. */
export const readDecisions = Effect.fn('course.decisions')(function* (
  text: string,
  answered: string,
) {
  const answers = yield* decodeJson(ANSWERS, answered, Answers);
  const { before, sections } = sectionsOf(linesOf(FILE, text), [2]);
  const decisions = yield* Effect.forEach(sections, (section, order) =>
    decisionOf(section, order, answers),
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
  const intro = inline(
    before
      .filter((line) => line.text.trim() !== '' && !line.text.startsWith('# '))
      .map((line) => line.text)
      .slice(0, 1)
      .join(' '),
  );
  return { intro, decisions };
});
