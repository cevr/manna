import { Duration, Effect, identity, Option, Predicate, Schema, Stream } from 'effect';
import { FetchHttpClient, HttpClient } from 'effect/http';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';

import type * as StopView from '../stops/stop-view.tsx';

/** How long a file may send nothing before it is taken as not coming. */
const SILENCE = Duration.seconds(30);

/** A file that arrived holding nothing the page can read, or stopped arriving, or has no address. */
export class FileMissing extends Schema.TaggedError<FileMissing>()('FileMissing', {
  address: Schema.String,
}) {}

/**
 * What the file at `address` holds, by `read`. A slow line has as long as it needs while bytes keep
 * coming: only silence, before the answer or between two pieces of it, ends the wait.
 */
export const fetchFile = Effect.fn('chart1844.fetchFile')(function* <A>(
  address: string,
  read: (text: string) => Option.Option<A>,
) {
  const client = HttpClient.filterStatusOk(yield* HttpClient.HttpClient);
  const response = yield* client.get(address).pipe(Effect.timeout(SILENCE));
  const text = yield* response.stream.pipe(
    Stream.timeoutOrElse({
      duration: SILENCE,
      orElse: () => Stream.fail(FileMissing.make({ address })),
    }),
    Stream.decodeText,
    Stream.mkString,
  );
  return yield* Effect.fromOption(read(text)).pipe(
    Effect.mapError(() => FileMissing.make({ address })),
  );
});

/** A file the page has or awaits, as an atom: reading it fetches it, refreshing a failed one fetches again. */
export type Fetched<A> = Atom.Atom<AsyncResult.AsyncResult<A, unknown>>;

/**
 * The page asked for once more, whole, and opened anew at its address once its host answers. A
 * browser may keep a script that did not come as failed for the life of the page, and a page older
 * than its host names files the host no longer has, so only a page opened again can have them. A copy
 * the browser kept is no answer.
 */
const reopened = Effect.suspend(() => fetchFile(document.baseURI, Option.some)).pipe(
  Effect.provideService(FetchHttpClient.RequestInit, { cache: 'no-store' }),
  Effect.andThen(Effect.sync(() => window.location.reload())),
  Effect.andThen(Effect.never),
  Effect.provide(FetchHttpClient.layer),
);

/** What `load` brings, asked for once: asked again, since it failed, it has the page `reopened`. */
export const orReopened = <A, E, R>(load: Effect.Effect<A, E, R>) => {
  let asked = false;
  return Effect.suspend((): Effect.Effect<A, E | Effect.Error<typeof reopened>, R> => {
    if (asked) return reopened;
    asked = true;
    return load;
  });
};

/** What `load` brings as an atom, kept for the life of the page; each failure is logged as one of `what`. */
const lasting = <A, E extends { readonly _tag: string }>(
  what: string,
  name: string,
  load: Effect.Effect<A, E>,
): Fetched<A> =>
  Atom.make(
    Effect.tapError(load, (error) =>
      Effect.logWarning(`${what}.failed name=${name} error=${error._tag}`),
    ),
  ).pipe(Atom.keepAlive);

/**
 * The files of one `kind`, by name, each fetched when first read and kept for the life of the page,
 * so all else in it opens without a fetch. Everything the opening script leaves out comes this way.
 * One that failed is fetched again on another try, or as `again` has it.
 */
export const onDemand = <A>(
  kind: string,
  addresses: Pick<ReadonlyMap<string, string>, 'get'>,
  read: (text: string) => Option.Option<A>,
  again: typeof orReopened = identity,
): ((name: string) => Fetched<A>) =>
  Atom.family((name: string) =>
    lasting(
      `${kind}.fetch`,
      name,
      Effect.fromNullishOr(addresses.get(name)).pipe(
        Effect.flatMap((address) => fetchFile(new URL(address, document.baseURI).href, read)),
        Effect.provide(FetchHttpClient.layer),
        again,
      ),
    ),
  );

const loadStopView = () => import('../stops/stop-view.tsx');
const noView = () => FileMissing.make({ address: 'stop' });

/**
 * The view of a stop of the tour with its sheet, which only a reader who opens one downloads: run when
 * first read, and kept. A script that runs and is not the view has not come.
 */
export const stopView: Fetched<typeof StopView> = lasting(
  'script.fetch',
  'stop',
  orReopened(
    Effect.tryPromise({ try: loadStopView, catch: noView }).pipe(
      Effect.filterOrFail(({ Stop }) => Predicate.isFunction(Stop), noView),
    ),
  ),
);

/** What stands for a view that came and could not be drawn, for the reason `why`. */
export const undrawn = (why: string): Fetched<never> =>
  lasting('script.draw', why, orReopened(Effect.failSync(noView)));

/** A thing the page shows from a file: on its way, here, or not come. */
export type Arrival<A> =
  | { readonly _tag: 'loading' }
  | { readonly _tag: 'loaded'; readonly value: A }
  | { readonly _tag: 'failed' };

/** How far the part of a file that `pick` finds has come; a file here without it has failed it. */
export const arrivalOf = <A, B>(
  result: AsyncResult.AsyncResult<A, unknown>,
  pick: (file: A) => Option.Option<B>,
): Arrival<B> =>
  Option.match(Option.flatMap(AsyncResult.value(result), pick), {
    onSome: (value): Arrival<B> => ({ _tag: 'loaded', value }),
    onNone: (): Arrival<B> => {
      if (result.waiting || AsyncResult.isInitial(result)) return { _tag: 'loading' };
      return { _tag: 'failed' };
    },
  });

/** What has arrived, if it has. */
export const arrived = <A>(arrival: Arrival<A>): Option.Option<A> => {
  if (arrival._tag === 'loaded') return Option.some(arrival.value);
  return Option.none();
};

/** How long a live region stands empty, so that its first words are a change and are read out. */
const REGION_SETTLES = '150 millis';

/**
 * The words of a live region that says `sentence`: none until the region has stood long enough to be
 * heard. They end with the region, so one opened again does not begin with the last one's words.
 */
export const announced = (sentence: Atom.Atom<string>): Atom.Atom<string> => {
  const settled = Atom.make(Effect.sleep(REGION_SETTLES)).pipe(Atom.setIdleTTL(0));
  return Atom.make((get): string => {
    const words = get(sentence);
    if (!AsyncResult.isSuccess(get(settled))) return '';
    return words;
  }).pipe(Atom.setIdleTTL(0));
};

/** What a screen reader is told of one thing on its way: nothing of a thing that was here already. */
export const sentenceOf = <A>(what: string, arrival: Atom.Atom<Arrival<A>>): Atom.Atom<string> => {
  const fetching = `Fetching ${what}.`;
  const named = `${what.charAt(0).toUpperCase()}${what.slice(1)}`;
  return Atom.make((get): string => {
    const { _tag } = get(arrival);
    if (_tag === 'loading') return fetching;
    if (_tag === 'failed') return `${named} did not load.`;
    return Option.match(get.self<string>(), {
      onNone: () => '',
      onSome: (said) => {
        if (said === '') return '';
        return `${named} loaded.`;
      },
    });
  }).pipe(Atom.setIdleTTL(0));
};
