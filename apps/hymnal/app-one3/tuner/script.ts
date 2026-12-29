/**
 * What the simulator drive feeds the tuner in place of the ear, frame by
 * frame, written in the test seam's file (`feed.ios.ts`): a tone held for some
 * frames, silence, or the ear's own end by an interruption. Pure.
 */

import { Array as Arr, Data, Option } from 'effect';

import { type Feed, feedOf } from '~/tuner/session';

/** What the feed gives for one frame. */
export type Cue = Data.TaggedEnum<{
  Tone: { readonly feed: Feed };
  Silence: {};
  /** The system took the microphone: the ear ends, and sends no frame. */
  Interruption: {};
}>;
export const Cue = Data.taggedEnum<Cue>();

const HELD = /^(\S+) (\d+)$/;

const cueOf = (word: string): Option.Option<Cue> => {
  if (word === '-') return Option.some(Cue.Silence());
  return Option.map(feedOf(word), (feed) => Cue.Tone({ feed }));
};

const lineOf = (line: string): ReadonlyArray<Cue> => {
  if (line === 'interruption') return [Cue.Interruption()];
  return Option.fromNullishOr(HELD.exec(line)).pipe(
    Option.flatMap(([, word, frames]) =>
      Option.map(cueOf(word), (cue) => Arr.replicate(cue, Number(frames))),
    ),
    Option.getOrElse((): ReadonlyArray<Cue> => []),
  );
};

/** A script's frames: `A2:-12 20` is that tone for 20 frames, `- 8` silence for 8, `interruption` the ear's end. A line that is none of these is no frame. */
export const scriptOf = (text: string): ReadonlyArray<Cue> =>
  text.split('\n').flatMap((line) => lineOf(line.trim()));

/** The cue of the frame `index`; silence once the script is over. */
export const cueAt = (script: ReadonlyArray<Cue>, index: number): Cue =>
  Option.getOrElse(Arr.get(script, index), () => Cue.Silence());
