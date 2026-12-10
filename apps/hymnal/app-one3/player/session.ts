import { Option } from 'effect';

import type { Session } from '~/player/playback-on';

/** The page's Media Session: none on a phone, whose lock screen One's player drives (`session.web.ts` is the web's). */
export const mediaSession: Option.Option<Session> = Option.none();
