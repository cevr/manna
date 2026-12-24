/* oxlint-disable node/no-process-env, effect/noGlobals -- One evaluates this config at the build, before any Effect runtime; the phone's side-by-side build passes its name and bundle id through the environment. */

import { ensureHymnalData } from './config/hymnal-data';
import { oneOptions } from './config/options';

ensureHymnalData();

/**
 * The app's home-screen name and bundle id: `Hymnal`, what every build writes
 * (the simulator's `Hymnal.app` included), unless the phone's side-by-side
 * build (`scripts/device.ts`) passes its own beside the v2 hymnal.
 * The arguments go whole: `config/options.ts` reads the `one` command from them.
 */
export default oneOptions({
  name: process.env['HYMNAL_APP_NAME'] ?? 'Hymnal',
  bundleId: process.env['HYMNAL_BUNDLE_ID'] ?? 'im.cvr.hymnal.one3',
  argv: process.argv,
});
