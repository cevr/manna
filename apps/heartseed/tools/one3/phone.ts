/**
 * A phone the steps drive, whichever it is: Peach's (`peach.ts`) or a
 * simulator's (`simulator.ts`), each opening the One 3 app over a store,
 * an appearance and a text size a step names whole, so no step sees what one
 * before it left.
 */

import { Array as Arr, Effect, type Option, Schedule, Schema } from 'effect';
import sharp from 'sharp';

/** A step that did not see what it must, and what it saw. */
export class StepFailed extends Schema.TaggedError<StepFailed>()('StepFailed', {
  message: Schema.String,
}) {}

/** What VoiceOver would meet: a control or a text, its name and its place, in points. */
export interface Seen {
  readonly role: string;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** What a launch stands on: the whole of the reader's store, the phone's appearance and its text size against the usual one. */
export interface Ground {
  readonly store: Readonly<Record<string, string>>;
  readonly scheme: 'light' | 'dark';
  readonly text: 'usual' | 'largest';
}

/** A screenshot, read by the point. */
export interface Picture {
  readonly width: number;
  readonly height: number;
  /** The colour at a point, as `#rrggbb`. */
  readonly at: (x: number, y: number) => string;
}

/** What every step may ask of a phone; `E` is what its tools fail as. */
export interface Phone<E> {
  /** Opens the app afresh over `ground`, and answers once it is drawn. */
  readonly launch: (ground: Ground) => Effect.Effect<void, E>;
  /** Ends the app and opens it again over the store it left. */
  readonly relaunch: Effect.Effect<void, E>;
  /** Goes to the phone's home screen, which puts the app in the background. */
  readonly away: Effect.Effect<void, E>;
  /** Comes back to the running app from `away`. */
  readonly back: Effect.Effect<void, E>;
  readonly seen: Effect.Effect<ReadonlyArray<Seen>, E>;
  /** A short press at a point. */
  readonly tap: (x: number, y: number) => Effect.Effect<void, E>;
  /** The text the app's store holds under a key. */
  readonly stored: (key: string) => Effect.Effect<Option.Option<string>, E>;
  /** A screenshot, kept under `name` in the run's folder. */
  readonly picture: (name: string) => Effect.Effect<Picture, E>;
}

/** The PNG `file` of a screen `points` wide, read by the point. */
export const pictureOf = (file: string, points: number) =>
  Effect.tryPromise({
    try: () => sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true }),
    catch: (error) => StepFailed.make({ message: `${file} cannot be read: ${String(error)}` }),
  }).pipe(
    Effect.map(({ data, info }): Picture => {
      const scale = info.width / points;
      return {
        width: points,
        height: info.height / scale,
        at: (x, y) => {
          const from = (Math.round(y * scale) * info.width + Math.round(x * scale)) * info.channels;
          return `#${data.subarray(from, from + 3).toString('hex')}`;
        },
      };
    }),
  );

/** Fails the step with `said` unless `holds`. */
export const must = (holds: boolean, said: string) => {
  if (holds) return Effect.void;
  return Effect.fail(StepFailed.make({ message: said }));
};

/** How often the screen is read again while a step waits on it. */
const TRIES = Schedule.spaced('250 millis');

/** Every label on the screen, for a failure's line. */
const labels = (seen: ReadonlyArray<Seen>) => seen.map(({ label }) => label).join(' | ');

/** The one thing on the screen whose label starts with `label`, waited on for 10 s. */
export const find = <E>(phone: Phone<E>, label: string) =>
  phone.seen.pipe(
    Effect.flatMap((seen) =>
      Arr.findFirst(seen, (each) => each.label.startsWith(label)).pipe(
        Effect.fromOption,
        Effect.mapError(() =>
          StepFailed.make({ message: `no "${label}" on the screen: ${labels(seen)}` }),
        ),
      ),
    ),
    Effect.retry({ times: 40, schedule: TRIES }),
  );

/** Whether anything on the screen has a label that starts with `label`, now. */
export const shows = <E>(phone: Phone<E>, label: string) =>
  Effect.map(phone.seen, (seen) => seen.some((each) => each.label.startsWith(label)));

/** The middle of what `find` finds. */
export const middle = ({ x, y, width, height }: Seen) => ({ x: x + width / 2, y: y + height / 2 });

/** Presses what `find` finds, at its middle. */
export const press = <E>(phone: Phone<E>, label: string) =>
  Effect.flatMap(find(phone, label), (seen) => {
    const { x, y } = middle(seen);
    return phone.tap(x, y);
  });

const light = (colour: string) =>
  [1, 3, 5].reduce((sum, at) => sum + Number.parseInt(colour.slice(at, at + 2), 16), 0) / 3;

/**
 * Whether the status bar's clock is drawn light: the point of its band
 * furthest from the ground under it, lighter than that ground or darker.
 */
export const clockIsLight = (picture: Picture) => {
  const ground = light(picture.at(8, 30));
  const inks = Arr.range(40, 100).flatMap((x) =>
    Arr.range(18, 48).map((y) => light(picture.at(x, y)) - ground),
  );
  return inks.reduce((most, ink) => (Math.abs(ink) > Math.abs(most) && ink) || most, 0) > 0;
};
