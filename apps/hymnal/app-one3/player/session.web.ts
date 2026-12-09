import { Option } from 'effect';

import type { Session } from '~/player/playback-on';

/** The page's Media Session, where the browser has one. */
export const mediaSession: Option.Option<Session> = Option.fromNullishOr(
  globalThis.navigator?.mediaSession,
);
