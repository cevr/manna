/**
 * Gives every control under it the Feel, as v2's `src/feel/FeelProvider.tsx`
 * over One 3's settings (`state/store.ts`): the shared Feel (`~/feel/feel`),
 * One's haptics, and on iOS the voice through the Swift module
 * `native/feel/Voice.swift` (System Sound Services, never the audio
 * session), while `Sounds and haptics` is on. The Tell keeps one identity
 * for the app's life and reads the switch as each cue comes. The voice loads
 * after the first screen has drawn, in one background pass; a cue before
 * then is felt only.
 */

import { RegistryContext } from '@effect/atom-react';
import { Effect, Option } from 'effect';
import { type ReactNode, use, useEffect, useState } from 'react';

import { CueProvider } from '~/feel/cue';
import { feelOver } from '~/feel/feel';
import { liveHaptics } from '~/feel/haptics';
import { voiceNative } from '~/feel/native';
import { silentVoice, type Voice, voiceOver } from '~/feel/sound';

import { settings } from '../state/store';

// oxlint-disable-next-line effect/noGlobals -- the touch path's clock: a sync read for the ticks' floor and the sounds' gap, with no Effect run per cue.
const now = () => performance.now();

const liveVoice: Voice = Option.match(voiceNative, {
  onNone: () => silentVoice,
  onSome: (native) => voiceOver(native, now),
});

export function Feel({ children }: { readonly children: ReactNode }) {
  const registry = use(RegistryContext);
  const [tell] = useState(() =>
    feelOver({
      haptics: liveHaptics,
      sound: liveVoice.port,
      on: () => registry.get(settings.feel),
      now,
    }),
  );
  useEffect(() => registry.mount(settings.feel), [registry]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      Effect.runFork(liveVoice.load);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return <CueProvider value={tell}>{children}</CueProvider>;
}
