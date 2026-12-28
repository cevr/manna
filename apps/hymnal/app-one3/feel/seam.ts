/** The cue log's native side on the web and Android: none, so no cue is logged there. */

import { Option } from 'effect';

import type { CueSeam } from './cueLog';

export const cueSeam: Option.Option<CueSeam> = Option.none();
