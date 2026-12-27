/**
 * The cue log: each cue the Feel is told, with the haptic and the sound it
 * gave it, as one line a simulator step reads (`tools/ios-steps/one3-cues.ts`),
 * `detent hundreds 2 haptic=selection sound=thock`. A cue the Feel gave no
 * haptic or no sound (the switch off, a tick inside the floor) says `none`,
 * so a step sees a cue told and silenced apart from a cue never told.
 */

import type { Cue, Tell } from '~/feel/cue';
import { type FeelPorts, feelOver } from '~/feel/feel';

/** The log's native side. */
export interface CueSeam {
  /** Whether a simulator drive reads the log: never on a phone. */
  readonly watched: () => Promise<boolean>;
  /** Adds a line to the log. */
  readonly told: (line: string) => Promise<void>;
}

/** The cue as the log names it: its name, then what it carries. */
const named = (cue: Cue) => Object.values(cue).map(String).join(' ');

/** The Feel over `ports`, each cue it is told given to `write` as its line. */
export const loggedFeel = (ports: FeelPorts, write: (line: string) => void): Tell => {
  let haptic = 'none';
  let sound = 'none';
  const tell = feelOver({
    ...ports,
    haptics: {
      play: (one) => {
        haptic = Object.values(one).join('-');
        ports.haptics.play(one);
      },
    },
    sound: {
      ...ports.sound,
      play: (one) => {
        sound = one;
        ports.sound.play(one);
      },
    },
  });
  return (cue) => {
    haptic = 'none';
    sound = 'none';
    tell(cue);
    write(`${named(cue)} haptic=${haptic} sound=${sound}`);
  };
};
