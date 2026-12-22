import { Effect, Exit, Fiber, Option, Schedule, Schema, Stream } from 'effect';
import { HttpClient, HttpClientResponse } from 'effect/http';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';
import * as TestClock from 'effect/testing/TestClock';
import { describe, expect, it, test, yieldFibers } from 'effect-bun-test';

import { paragraphsOf } from '../sources.ts';
import { bodyOf } from '../records/bodies.ts';
import { Bodies } from '../records/body.ts';
import { entries } from '../records/whole.ts';
import { announced, arrivalOf, fetchFile, onDemand, sentenceOf, type Arrival } from './loader.ts';

const FILE = '# A work\n\n@ AW 1.1 | 7.1 | https://egwwritings.org\nThe years are counted.\n';
const bytes = new TextEncoder().encode(FILE);

const read = (text: string) =>
  Option.liftPredicate(paragraphsOf(text), (paragraphs) => paragraphs.length > 0);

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
      fetchFile('https://chart.test/aw.txt', read).pipe(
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

describe('fetching a file', () => {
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

describe('the bodies of the records, fetched as a source is', () => {
  const some = entries.slice(0, 2).map(bodyOf);
  const file = Schema.encodeSync(Bodies)(some);
  const fetched = (text: string) =>
    fetchFile('https://chart.test/period.json', Schema.decodeUnknownOption(Bodies)).pipe(
      Effect.provideService(
        HttpClient.HttpClient,
        hostSending(Stream.make(new TextEncoder().encode(text))),
      ),
      Effect.exit,
    );

  it.effect('a file of bodies arrives as the bodies it was cut from', () =>
    Effect.gen(function* () {
      expect(yield* fetched(file)).toEqual(Exit.succeed(some));
    }),
  );

  for (const text of ['<!doctype html>', file.slice(0, -40), '[{"id":"6000-miller"}]'])
    it.effect(`a file that is not whole bodies fails: ${text.slice(0, 15)}`, () =>
      Effect.gen(function* () {
        expect(Exit.isFailure(yield* fetched(text))).toBe(true);
      }),
    );
});

describe('how far a thing has come', () => {
  const pick = (all: ReadonlyArray<string>) =>
    Option.fromUndefinedOr(all.find((each) => each === 'b'));

  test('is loading until its file ends, loaded with its part of it, failed where the file lacks it', () => {
    expect(arrivalOf(AsyncResult.initial(true), pick)._tag).toBe('loading');
    expect(arrivalOf(AsyncResult.success(['a', 'b']), pick)).toEqual({
      _tag: 'loaded',
      value: 'b',
    });
    expect(arrivalOf(AsyncResult.success(['a']), pick)._tag).toBe('failed');
    expect(arrivalOf(AsyncResult.fail('gone'), pick)._tag).toBe('failed');
    expect(arrivalOf(AsyncResult.waiting(AsyncResult.fail('gone')), pick)._tag).toBe('loading');
  });

  const heard = (first: Arrival<number>, then: ReadonlyArray<Arrival<number>>) => {
    const registry = AtomRegistry.make();
    const arrival = Atom.make(first);
    const sentence = sentenceOf('the record', arrival);
    const said: string[] = [];
    registry.subscribe(sentence, (words) => said.push(words), { immediate: true });
    for (const next of then) registry.set(arrival, next);
    registry.dispose();
    return said;
  };

  test('is said once a change: on its way, not come, on its way again, here', () => {
    expect(
      heard({ _tag: 'loading' }, [
        { _tag: 'failed' },
        { _tag: 'loading' },
        { _tag: 'loaded', value: 1 },
      ]),
    ).toEqual([
      'Fetching the record.',
      'The record did not load.',
      'Fetching the record.',
      'The record loaded.',
    ]);
  });

  test('is not said of a thing that was here when asked for', () => {
    expect(heard({ _tag: 'loaded', value: 1 }, [])).toEqual(['']);
  });

  test('is said by a region only once the region has stood empty', () => {
    const registry = AtomRegistry.make();
    expect(registry.get(announced(Atom.make('Fetching the record.')))).toBe('');
    registry.dispose();
  });
});

describe('a file of the page', () => {
  it.live('is fetched when first read and kept once nothing shows it', () =>
    Effect.gen(function* () {
      Object.assign(globalThis, { document: { baseURI: 'https://chart.test/' } });
      const reads: string[] = [];
      const fileOf = onDemand('record', new Map([['a', 'data:text/plain,words']]), (text) => {
        reads.push(text);
        return Option.some(text);
      });
      const registry = AtomRegistry.make();
      const shown = Effect.scoped(
        AtomRegistry.toStreamResult(registry, fileOf('a')).pipe(Stream.runHead),
      );
      expect(reads).toEqual([]);
      expect(yield* shown).toEqual(Option.some('words'));
      yield* yieldFibers;
      expect(yield* shown).toEqual(Option.some('words'));
      expect(reads).toEqual(['words']);
      registry.dispose();
    }),
  );
});
