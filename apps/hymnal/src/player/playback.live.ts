/**
 * The device's playback in the v2 app: `playbackOn` (`playback-on.ts`)
 * over One 2's `Audio` session and `Network`, with the page's Media
 * Session on the web.
 */

import { Layer, Option } from 'effect';
import { One } from 'one';
import { Platform } from 'react-native';

import { audioSession } from '~/audio-session';
import { type Session, playbackOn } from './playback-on';
import { Playback } from './player';

export { type Device, playbackOn, type Session } from './playback-on';

/** The page's Media Session: the web's, where the browser has one. */
const webSession = (): Option.Option<Session> =>
  Option.liftPredicate(Platform.OS, (os) => os === 'web').pipe(
    Option.flatMap(() => Option.fromNullishOr(globalThis.navigator?.mediaSession)),
  );

export const playbackLive = Layer.succeed(
  Playback,
  playbackOn(() => ({ audio: audioSession, network: One.Network }), webSession()),
);
