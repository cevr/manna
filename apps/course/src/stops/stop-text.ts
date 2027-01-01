import { Option } from 'effect';
import addresses from 'virtual:stop-files';

import { onDemand, orReopened } from '../chart/loader.ts';

/**
 * The file of a stop's words, by the stop's id, as text: the view reads it. The opening has it, so
 * that a stop opened first has its words asked for along with the view and not after it.
 */
export const stopText = onDemand('stop', addresses, Option.some, orReopened);
