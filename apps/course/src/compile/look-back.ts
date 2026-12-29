/* oxlint-disable effect/noNullish -- a lookup answers undefined where nothing matches, and each is turned to a refusal or a default on the spot. */
/** The answers to a lesson's own questions, kept in a file beside its text and shown when the reader asks. */
import { Effect } from 'effect';

import { LOOK_BACK_ID, lookBackFile } from '../content/names.ts';
import type { Block } from '../content/schema.ts';
import { recordOf, typed } from './blocks.ts';
import { targetsOf } from './links.ts';
import { explainedOnce } from './once.ts';
import type { Content } from './site.ts';
import { linesOf, refuse } from './source.ts';

/**
 * A lesson's text with an answer to each of its Look back questions, by its number. Each answer
 * links to the place it comes from. A question with no answer, an answer to no question, and one
 * that names no place are refused, and so is one that explains a word the lesson's margin explains.
 */
export const answered = Effect.fn('garden.lookBack')(function* (
  content: Content,
  folder: string,
  text: ReadonlyArray<Block>,
) {
  const at = text.findIndex((block) => block._tag === 'Heading' && block.id === LOOK_BACK_ID) + 1;
  const asked = text[at];
  if (at === 0 || asked?._tag !== 'Numbered') return text;
  const file = lookBackFile(folder);
  const record = yield* recordOf(file, content.get(file) ?? '');
  const lines = record.body.filter((line) => line.text.trim() !== '');
  const stray = lines.find(
    (line, order) => order >= asked.items.length || !line.text.startsWith(`${String(order + 1)}. `),
  );
  if (stray !== undefined) return yield* refuse(stray, 'this answers no question of its place');
  const lesson = `${folder}/chapter.md`;
  yield* explainedOnce([...linesOf(lesson, content.get(lesson) ?? ''), ...lines]);
  const items = yield* Effect.forEach(asked.items, (asks, order) => {
    const line = lines[order];
    if (line === undefined)
      return refuse({ file, line: 1 }, `Look back question ${String(order + 1)} has no answer`);
    const answer = typed(line.text.replace(/^\d+\. /, ''));
    if (targetsOf(answer).length === 0) return refuse(line, 'the answer names no place');
    return Effect.succeed({ asks, answer });
  });
  return text.toSpliced(at, 1, { _tag: 'LookBack', items });
});
