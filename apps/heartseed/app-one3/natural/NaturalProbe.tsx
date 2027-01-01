/**
 * The live check of the natural voice, as v2's probe makes it: it downloads
 * the pinned files from the link's `base`, loads them, reads Today's passage
 * through the voice over the natural source, and soaks the KJV verse by
 * verse (`soak`, a count), each in the link's `voice`. A link that names
 * `base` also keeps it in the app's own store, once, for the app's own
 * download. Under those lines it tells the app's own voice and the line
 * Settings shows for it, with the two taps Settings has. Counts only, never a
 * word.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Effect, Fiber, Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { useParams } from 'one';
import { useEffect, useState } from 'react';

import { NaturalModule } from '~/natural/module';
import { linesOf, probeBegun, type ProbeView, probeVoice, soakAsked } from '~/natural/probe';
import { Voice } from '~/voice';

import { atoms } from '../live/app';
import { look, MARGIN } from '../ui/look';
import { Pill } from '../ui/Pill';
import {
  install,
  load,
  read,
  refresh,
  remove,
  type Runtime,
  runtimeOf,
  soak,
  storeBase,
  watchInstall,
} from './acts';
import { appLines } from './app-lines';

export function NaturalProbe() {
  const params = useParams<{
    readonly base?: string;
    readonly soak?: string;
    readonly voice?: string;
  }>();
  const asked = soakAsked(Option.fromNullishOr(params.soak));
  const base = Option.fromNullishOr(params.base);
  const voice = probeVoice(Option.fromNullishOr(params.voice));
  const [view, setView] = useState<ProbeView>(() => probeBegun(asked, voice));
  const [runtime, setRuntime] = useState<Option.Option<Runtime>>(Option.none());
  const [busy, setBusy] = useState<Option.Option<Fiber.Fiber<void>>>(Option.none());
  const own = AsyncResult.value(useAtomValue(atoms.naturalView));
  const cycle = useAtomSet(atoms.cycleVoice);
  const again = useAtomSet(atoms.retryNatural);
  useEffect(() => {
    if (Option.isSome(base)) Effect.runFork(storeBase(base.value));
  }, []);
  useEffect(() => {
    setView((shown) => ({ ...shown, voice }));
    const made = runtimeOf(setView, voice);
    setRuntime(Option.some(made));
    made.runFork(watchInstall(setView));
    return () => {
      Effect.runFork(made.disposeEffect);
    };
  }, [voice]);

  const acts: ReadonlyArray<readonly [string, (made: Runtime) => void]> = [
    ['Status', (made) => made.runFork(refresh(setView))],
    ['Install', (made) => made.runFork(install(setView, base))],
    ['Cancel', (made) => made.runFork(NaturalModule.use((module) => module.cancelInstall))],
    ['Load', (made) => made.runFork(load(setView, voice))],
    ['Read', (made) => setBusy(Option.some(made.runFork(read(setView))))],
    [
      'Stop',
      (made) => {
        Option.map(busy, (fiber) => made.runFork(Fiber.interrupt(fiber)));
        made.runFork(Voice.use((each) => each.stop));
      },
    ],
    ['Pause', (made) => made.runFork(Voice.use((each) => each.pause))],
    ['Resume', (made) => made.runFork(Voice.use((each) => each.resume))],
    ['Remove', (made) => made.runFork(remove(setView))],
    ['Soak', (made) => setBusy(Option.some(made.runFork(soak(setView, asked, voice))))],
  ];

  return (
    <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: `60px ${MARGIN}px` }}>
      <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {acts.map(([label, act]) => (
          <Pill key={label} label={label} onPress={() => Option.map(runtime, act)} />
        ))}
        <Pill label="Tap Voice" onPress={() => cycle()} />
        <Pill label="Try again" onPress={() => again()} />
      </div>
      {[...appLines(own), ...linesOf(view)].map((line) => (
        <p key={line.split(' ')[0]} style={{ ...look.body, margin: 0 }}>
          {line}
        </p>
      ))}
    </div>
  );
}
