/* oxlint-disable effect/noNullish, effect/noGlobals, node/no-process-env -- the host boundary: the Swift module answers a missing value as null or leaves it out, One's key-value store answers a missing key with null, each becoming an Option here; and the build bakes the repository in through One's public variable ONE_PUBLIC_SLATE_REPO, which One replaces at compile time. */
import { Data, Effect, Option } from 'effect';
import { Database } from 'one/database';

import { Capture } from '../native/slatecapture/Capture.swift';

/** A call into the Swift module that failed, with what it was doing. */
export class NativeError extends Data.TaggedError('NativeError')<{
  readonly act: string;
  readonly reason: string;
}> {
  override get message() {
    return this.reason;
  }
}

const reasonOf = (cause: unknown) => {
  if (cause instanceof Error) return cause.message;
  return String(cause);
};

const call = <A>(act: string, run: () => Promise<A>) =>
  Effect.tryPromise({
    try: run,
    catch: (cause) => new NativeError({ act, reason: reasonOf(cause) }),
  });

/** What a launch asked for; a normal launch asks for none of it. */
export interface Launch {
  readonly sample: Option.Option<string>;
  readonly inbox: Option.Option<string>;
  readonly script: Option.Option<string>;
}

/** How a recording ended: written whole with its length, or why not. */
export type Ended =
  | { readonly _tag: 'Written'; readonly seconds: number }
  | { readonly _tag: 'Broken'; readonly reason: string };

/** The Swift module `native/slatecapture` as Effects. */
export const native = {
  launch: Effect.map(
    call('launch', () => Capture.launch()),
    (raw): Launch => ({
      sample: Option.fromNullishOr(raw.sample),
      inbox: Option.fromNullishOr(raw.inbox),
      script: Option.fromNullishOr(raw.script),
    }),
  ),
  access: call('access', () => Capture.access()),
  authorize: call('authorize', () => Capture.authorize()),
  sources: call('sources', () => Capture.sources()),
  open: (camera: string, microphone: string) =>
    call('open', () => Capture.open(camera, microphone)),
  openSample: (path: string) => call('openSample', () => Capture.openSample(path)),
  close: call('close', () => Capture.close()),
  record: (path: string) => call('record', () => Capture.record(path)),
  stop: Effect.map(
    call('stop', () => Capture.stop()),
    (finished): Ended => {
      if (finished.ok) return { _tag: 'Written', seconds: finished.seconds };
      return { _tag: 'Broken', reason: finished.error ?? 'the writer failed' };
    },
  ),
  freeBytes: (path: string) => call('freeBytes', () => Capture.freeBytes(path)),
  chooseFolder: (start: string) =>
    Effect.map(
      call('chooseFolder', () => Capture.chooseFolder(start)),
      (chosen) => Option.fromNullishOr(chosen),
    ),
  makeFolder: (path: string) => call('makeFolder', () => Capture.makeFolder(path)),
  list: (dir: string) => call('list', () => Capture.list(dir)),
  place: (from: string, to: string) => call('place', () => Capture.place(from, to)),
  remove: (path: string) => call('remove', () => Capture.remove(path)),
  trash: (path: string) => call('trash', () => Capture.trash(path)),
  reveal: (path: string) => call('reveal', () => Capture.reveal(path)),
  quit: call('quit', () => Capture.quit()),
  onLevel: (listener: (dbfs: number) => void) => Effect.sync(() => Capture.onLevel(listener)),
  onSources: (listener: () => void) => Effect.sync(() => Capture.onSources(listener)),
};

/** The choices kept across launches, in One's key-value store. */
export const kept = {
  get: (key: string) =>
    Effect.sync(() => Option.fromNullishOr(Database.openKeyValue({ name: 'slate' }).getItem(key))),
  set: (key: string, value: string) =>
    Effect.sync(() => Database.openKeyValue({ name: 'slate' }).setItem(key, value)),
};

/** The repository the app was built from, baked in by `scripts/build.ts`. */
export const builtRepository = Option.fromNullishOr(process.env.ONE_PUBLIC_SLATE_REPO);
