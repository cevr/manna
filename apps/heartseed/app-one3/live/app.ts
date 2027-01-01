/**
 * The One 3 app's half of the app: the one module that gives the shared
 * services (`src/app/`) their live layers over One 3, and makes the app's
 * one runtime and its atoms of them, as `src/app.ts` does for v2. Each
 * native service's layer is its unit's own file: the ears'
 * (`dictation/live.ts`), the system voice's (`reading/live.ts`), the natural
 * voice's (`natural/live.ts`) and the chime's (`today/live.ts`).
 */

import { Layer } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import { One } from 'one';
import { dev } from 'virtual:heartseed-build';

import { appAtoms } from '~/app/atoms';
import { heardSource } from '~/app/heard';
import { appServices } from '~/app/services';
import { TAUGHT } from '~/promises';

import { microphoneSource, replaySource } from '../dictation/live';
import { naturalModule } from '../natural/live';
import { voiceSource } from '../reading/live';
import { deviceOn, hapticsOn } from '../state/device';
import { foregroundOn } from '../state/foreground';
import { liveChime } from '../today/live';
import { store } from './store';

/** The app's one runtime, over this phone. */
export const runtime = Atom.runtime(
  appServices({
    source: heardSource({ dev, microphoneSource, replaySource }).pipe(
      Layer.provide(deviceOn(() => One.Device.getInfo())),
    ),
    haptics: hapticsOn((style) => One.Haptics.impact(style)),
    store,
    chime: liveChime,
    voice: voiceSource,
    natural: naturalModule,
    foreground: foregroundOn(One.AppState),
    dev,
    promises: TAUGHT,
  }),
);

/** What each screen reads, and what each tap runs. */
export const atoms = appAtoms(runtime);
