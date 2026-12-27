/**
 * The cue log's native side on iOS (`seam/CueSeam.swift`): a simulator build
 * answers whether the simulator drive reads the cues, and a phone's build
 * that nobody does.
 */

import { Option } from 'effect';

import type { CueSeam as Seam } from './cueLog';
import { CueSeam } from './seam/CueSeam.swift';

export const cueSeam: Option.Option<Seam> = Option.some(CueSeam);
