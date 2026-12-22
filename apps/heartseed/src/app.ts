/**
 * v2's own half of the app: the one module that gives the shared services
 * (`src/app/`) their live layers, over One, React Native and the Swift
 * packages, and makes the app's one runtime and atoms of them. The runtime
 * holds one `Dictation` over the source this build hears, Say it over it,
 * the soft tick, the garden, which keeps each of Say it's kept recalls in
 * the app's store on the device and sounds the growth chime, and the voice
 * routed between the system voice and the natural voice
 * (`src/natural/route.ts`), whose choice (Off, Her or Him) and the natural
 * voice's fuse live in the same store, the reader's passages, kept there
 * too, the collections taught (`TAUGHT`), and the daily session over the
 * garden, the passages and the taught collections' verses, whose minutes
 * live there too: its plan is made at the first show of home or Today, each
 * Minutes tap, each return to the foreground (`src/foreground.ts`, whose
 * one subscription also reads home's greeting again) and each add or remove
 * of a passage or list, and the reader's appearance (System, Light or
 * Dark), kept there too. Every screen that hears the reader takes Dictation
 * from here, so two services never share the module's one channel; the
 * first minute's hear phase and Today's Listen on a new piece are the two
 * that read aloud. A hold on the words of a reading under way pauses it
 * with one soft tick (`holdReading`), its release reads on from the word
 * held (`seekTo`), and its cancel resumes (`letGo`).
 *
 * The source is the replay only in a development build (`__DEV__`) on the
 * simulator (`src/app/heard.ts`), by One's device info. The runtime is not
 * kept alive: when the root leaves, its scope closes, Dictation cancels a
 * recital under way, the voice stops a reading under way and the
 * foreground's subscription ends.
 */

import { Effect, Layer } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import { One } from 'one';

import { appAtoms } from './app/atoms';
import { Device } from './app/device';
import { heardSource } from './app/heard';
import { appServices, type AppParts } from './app/services';
import type { DictationSource } from './dictation';
import { microphoneSource, replaySource } from './dictation/source';
import { foregroundSource } from './foreground/source';
import { liveChime } from './garden/chime';
import { naturalModule } from './natural/source';
import { TAUGHT } from './promises';
import { liveHaptics } from './sayit/live';
import { store } from './store';
import { voiceSource } from './voice/source';

export {
  addList,
  addPassage,
  joinSingles,
  leaveToday,
  nextItem,
  partSingle,
  pressToday,
  readingAloud,
  removeList,
  removePassage,
  showAllToday,
} from './app/commands';

const dev = typeof __DEV__ !== 'undefined' && __DEV__;

/** The device by One's device info. */
const liveDevice: Layer.Layer<Device> = Layer.succeed(
  Device,
  Device.of({
    simulator: Effect.tryPromise(() => One.Device.getInfo()).pipe(
      Effect.map((info) => info.isSimulator),
    ),
  }),
);

/** The source this build hears. */
const appSource: Layer.Layer<DictationSource> = heardSource({
  dev,
  microphoneSource,
  replaySource,
}).pipe(Layer.provide(liveDevice));

/** The app's services (`appServices`) over `parts`, the foreground One's own and the natural voice the platform's module where none is given: on the web and in the tests the one that refuses, so the system voice reads. */
export const appLayer = (
  parts: Omit<AppParts, 'foreground' | 'natural'> &
    Partial<Pick<AppParts, 'foreground' | 'natural'>>,
) =>
  appServices({
    ...parts,
    foreground: parts.foreground ?? foregroundSource,
    natural: parts.natural ?? naturalModule,
  });

export const runtime = Atom.runtime(
  appLayer({
    source: appSource,
    haptics: liveHaptics,
    store,
    chime: liveChime,
    voice: voiceSource,
    natural: naturalModule,
    dev,
    promises: TAUGHT,
  }),
);

export const {
  taughtView,
  sayItView,
  gardenView,
  voiceView,
  appearanceView,
  chooseAppearance,
  sessionView,
  beginSession,
  chooseMinutes,
  cycleVoice,
  naturalView,
  retryNatural,
  reveal,
  showAll,
  press,
  plantSingles,
  uprootSingle,
  plantList,
  uprootList,
  passagesView,
  plantPassage,
  uprootPassage,
  moveBack,
  next,
  leave,
  startHere,
  practiceList,
  greetingNow,
  sayAs,
  peek,
  choose,
  listen,
  listenTo,
  seekTo,
  holdReading,
  letGo,
  hush,
} = appAtoms(runtime);
