/* oxlint-disable effect/noGlobals -- One evaluates this config at the build, before any Effect runtime. */

import { ensureHymnalData } from './config/hymnal-data';
import { oneOptions } from './config/options';

ensureHymnalData();

/**
 * The bundle id is the One 3 app's own, beside the v2 hymnal's, for every
 * build of it (`scripts/device.ts` signs the phone's by the same).
 * The arguments go whole: `config/options.ts` reads the `one` command from them.
 */
export default oneOptions({ bundleId: 'im.cvr.hymnal.one3', argv: process.argv });
