/**
 * Holds the study guides to their laws and counts their words: `bun scripts/check-guides.ts`. It fails
 * where a guide breaks one.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import { Console, Effect, Schema } from 'effect';

import { readContent } from '../src/compile/read-content.ts';
import { guideFaults } from './guide-law.ts';

class GuidesBreakTheirLaws extends Schema.TaggedError<GuidesBreakTheirLaws>()(
  'GuidesBreakTheirLaws',
  { faults: Schema.Int },
) {}

const check = Effect.gen(function* () {
  const content = readContent();
  const guides = [...content].filter(([file]) => /^guides\/.+\.md$/.test(file)).toSorted();
  yield* Effect.forEach(guides, ([file, text]) =>
    Console.log(file + ' ' + String(text.match(/\S+/g)?.length ?? 0) + ' words'),
  );
  const faults = guideFaults(content);
  yield* Effect.forEach(faults, (fault) => Console.log('FAIL ' + fault));
  if (faults.length > 0) return yield* GuidesBreakTheirLaws.make({ faults: faults.length });
  yield* Console.log('the guides keep their laws');
});

BunRuntime.runMain(check);
