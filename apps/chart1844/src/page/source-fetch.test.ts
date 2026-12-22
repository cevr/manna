import { Effect, Exit, Fiber, Schedule, Stream } from 'effect';
import { HttpClient, HttpClientResponse } from 'effect/http';
import * as TestClock from 'effect/testing/TestClock';
import { describe, expect, it } from 'effect-bun-test';

import { fetchSource } from './source-fetch.ts';

const FILE = '# A work\n\n@ AW 1.1 | 7.1 | https://egwwritings.org\nThe years are counted.\n';
const bytes = new TextEncoder().encode(FILE);

/** A host that answers at once and then sends its file as `body` does. */
const hostSending = (body: Stream.Stream<Uint8Array>) =>
  HttpClient.make((request) =>
    Effect.map(Stream.toReadableStreamEffect(body), (sent) =>
      HttpClientResponse.fromWeb(request, new Response(sent)),
    ),
  );

/** The file a byte at a time, one every `gap`. */
const trickled = (gap: '1 second' | '29 seconds') =>
  Stream.fromIterable(bytes).pipe(
    Stream.map((byte) => Uint8Array.of(byte)),
    Stream.rechunk(1),
    Stream.schedule(Schedule.spaced(gap)),
  );

/** What a fetch from `client` came to after `time` of silence or sending, if it has ended. */
const after = (client: HttpClient.HttpClient, seconds: number) =>
  Effect.gen(function* () {
    const fetching = yield* Effect.forkChild(
      fetchSource('https://chart.test/aw.txt').pipe(
        Effect.provideService(HttpClient.HttpClient, client),
        Effect.exit,
      ),
    );
    for (let second = 0; second < seconds; second += 1) {
      yield* TestClock.adjust('1 second');
      yield* Effect.yieldNow;
    }
    return fetching;
  });

describe('fetching a source', () => {
  it.effect('a file that keeps coming arrives, however long it takes', () =>
    Effect.gen(function* () {
      const fetching = yield* after(hostSending(trickled('1 second')), bytes.length + 5);
      const exit = yield* Fiber.join(fetching);
      expect(exit).toEqual(
        Exit.succeed([{ ref: 'AW 1.1', id: '7.1', text: 'The years are counted.' }]),
      );
    }),
  );

  it.effect('a file that stops coming fails at 30 s of silence, and no sooner', () =>
    Effect.gen(function* () {
      const stalling = Stream.concat(Stream.make(bytes.slice(0, 20)), Stream.never);
      const fetching = yield* after(hostSending(stalling), 29);
      expect(fetching.pollUnsafe()).toBeUndefined();
      yield* TestClock.adjust('2 seconds');
      expect(Exit.isFailure(yield* Fiber.join(fetching))).toBe(true);
    }),
  );

  it.effect('a host that never answers fails at 30 s', () =>
    Effect.gen(function* () {
      const fetching = yield* after(
        HttpClient.make(() => Effect.never),
        31,
      );
      expect(Exit.isFailure(yield* Fiber.join(fetching))).toBe(true);
    }),
  );

  it.effect('a page answered in place of the file fails', () =>
    Effect.gen(function* () {
      const page = new TextEncoder().encode('<!doctype html>');
      const fetching = yield* after(hostSending(Stream.make(page)), 1);
      expect(Exit.isFailure(yield* Fiber.join(fetching))).toBe(true);
    }),
  );
});
