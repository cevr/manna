import { Data, type Effect, type Option } from 'effect';

/** A call into the Swift module that failed, with what it was doing. */
export class NativeError extends Data.TaggedError('NativeError')<{
  readonly act: string;
  readonly reason: string;
}> {
  override get message() {
    return this.reason;
  }
}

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

/** A capture device as the Swift module names it. */
export interface Source {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
}

/** Whether the camera and the microphone may be used: `granted`, `denied` or `undetermined`. */
export interface Access {
  readonly camera: string;
  readonly microphone: string;
}

type Call<A> = Effect.Effect<A, NativeError>;

/** The Swift module `native/slatecapture` as the window's acts use it (`native.ts` is the app's). */
export interface Native {
  readonly launch: Call<Launch>;
  readonly access: Call<Access>;
  readonly authorize: Call<Access>;
  readonly sources: Call<{
    readonly cameras: ReadonlyArray<Source>;
    readonly microphones: ReadonlyArray<Source>;
  }>;
  readonly open: (camera: string, microphone: string) => Call<string>;
  readonly openSample: (path: string) => Call<string>;
  readonly close: Call<void>;
  readonly record: (path: string, final: string) => Call<void>;
  readonly stop: Call<Ended>;
  readonly freeBytes: (path: string) => Call<number>;
  readonly chooseFolder: (start: string) => Call<Option.Option<string>>;
  readonly makeFolder: (path: string) => Call<void>;
  readonly list: (dir: string) => Call<ReadonlyArray<string>>;
  readonly place: (from: string, to: string) => Call<boolean>;
  readonly remove: (path: string) => Call<void>;
  readonly claim: (path: string) => Call<boolean>;
  readonly release: (path: string) => Call<void>;
  readonly readable: (path: string) => Call<boolean>;
  readonly trash: (path: string) => Call<void>;
  readonly reveal: (path: string) => Call<void>;
  readonly quit: Call<void>;
  readonly onLevel: (listener: (dbfs: number) => void) => Effect.Effect<unknown>;
  readonly onSources: (listener: () => void) => Effect.Effect<unknown>;
}

/** The choices kept across launches. */
export interface Kept {
  readonly get: (key: string) => Effect.Effect<Option.Option<string>>;
  readonly set: (key: string, value: string) => Effect.Effect<void>;
}

/** What the window's acts run on: the Swift module, the kept choices, and the repository the build came from. */
export interface Ports {
  readonly native: Native;
  readonly kept: Kept;
  readonly repository: Option.Option<string>;
}
