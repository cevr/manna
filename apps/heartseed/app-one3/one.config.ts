/* oxlint-disable effect/noGlobals -- One evaluates this config at the build, before any Effect runtime. */

import { ensureHeartseedData } from './config/heartseed-data';
import { oneOptions } from './config/options';

ensureHeartseedData();

/** The app's options; the arguments go whole, for `config/options.ts` reads the `one` command and its target from them. */
export default oneOptions(process.argv);
