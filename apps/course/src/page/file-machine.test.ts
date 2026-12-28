import { Effect, Ref } from 'effect';
import { describe, expect, it } from 'effect-bun-test';
import { Machine } from 'effect-machine';

import type { SiteFile } from '../content/schema.ts';
import { FileEvent, fileMachine } from './file-machine.ts';

const file: SiteFile = { _tag: 'Visuals', visuals: [] };

describe('a served file', () => {
  it.scoped('that does not come is told lost, and is here once asked for again', () =>
    Effect.gen(function* () {
      const asked = yield* Ref.make(0);
      const load = Effect.gen(function* () {
        const times = yield* Ref.updateAndGet(asked, (n) => n + 1);
        if (times === 1) return yield* Effect.fail('offline' as const);
        return file;
      });
      const actor = yield* Machine.spawn(fileMachine(load));
      yield* actor.start;
      const lost = yield* actor.waitFor((state) => state._tag !== 'Loading');
      expect(lost._tag).toBe('Failed');
      yield* actor.send(FileEvent.Again);
      const here = yield* actor.waitFor((state) => state._tag === 'Ready');
      expect(here._tag === 'Ready' && here.file).toEqual(file);
      expect(yield* Ref.get(asked)).toBe(2);
    }),
  );
});
