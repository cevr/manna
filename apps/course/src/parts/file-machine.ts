import { Duration, Effect, Schema } from 'effect';
import { HttpClient } from 'effect/http';
import { Event, Machine, State } from 'effect-machine';

import { SiteFile } from '../content/schema.ts';

/** How long a file may take before the page says it did not come. */
const WAIT = Duration.seconds(30);

/** Where one served file is: on its way, here, or not come. */
export const FileState = State({
  Loading: {},
  Ready: { file: Schema.toType(SiteFile) },
  Failed: {},
});
export type FileState = typeof FileState.Type;

export const FileEvent = Event({
  Came: { file: Schema.toType(SiteFile) },
  Lost: {},
  /** The reader asks for a file that did not come once more. */
  Again: {},
});

const decode = Schema.decodeEffect(Schema.fromJsonString(SiteFile));

/** The file at `address`, read: a host that answers with its page for a file it lacks fails to decode. */
export const fetchFile = Effect.fn('course.fetchFile')(function* (address: string) {
  const client = HttpClient.filterStatusOk(yield* HttpClient.HttpClient);
  const response = yield* client.get(address);
  return yield* decode(yield* response.text);
}, Effect.timeout(WAIT));

/** The life of one served file: asked for at once, kept once it came, asked for again on request. */
export const fileMachine = <E, R>(load: Effect.Effect<SiteFile, E, R>) =>
  Machine.make({ state: FileState, event: FileEvent, initial: FileState.Loading })
    .task(FileState.Loading, () => load, {
      onSuccess: (file) => FileEvent.Came({ file }),
      onFailure: () => FileEvent.Lost,
    })
    .on(FileState.Loading, FileEvent.Came, ({ event }) => FileState.Ready({ file: event.file }))
    .on(FileState.Loading, FileEvent.Lost, () => FileState.Failed)
    .on(FileState.Failed, FileEvent.Again, () => FileState.Loading);
