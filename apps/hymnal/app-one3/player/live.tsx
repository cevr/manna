/**
 * The app's one player, as v2's (`src/player/LivePlayer.tsx`): the shared
 * player (`playerOn`) over the score clock the Sound setting switches
 * (`soundOn`), each recording the key chooses (`recordingsOn`), and the
 * seeks counted for the page's follow (`counted`), on One 3's device
 * (`device.ts`), with the web's Media Session where the browser has one.
 * A recording saved for offline play plays from its file, and each
 * recording played and the page shown are saved (`cachedPlayback` over the
 * app's one cache, `offline/live.ts`; `SaveShown`); the device streams
 * from `recordingsOrigin`. The player follows the lock screen and Control Center
 * while the app shows (`remote`). It also keeps the page the bar acts on (`page.ts`) as
 * the route moves, and lets a held word seek go on a move of the route or
 * as the app leaves the front, as v2's `HoldLifetime` does.
 */

import { useAtomMount, useAtomSet, useAtomValue } from '@effect/atom-react';
import { Effect, Layer, Option, SubscriptionRef } from 'effect';
import { One, usePathname } from 'one';
import { type ReactNode, useEffect } from 'react';

import { book } from '~/follow/book';
import { counted } from '~/follow/seeks';
import { hymnAt } from '~/hymns/hymns';
import { PlayerContext } from '~/player/context';
import { playbackOn } from '~/player/playback-on';
import { Playback, type PlaybackApi, playerOn, statusEvery } from '~/player/player';
import { cachedPlayback } from '~/player/offline';
import { HYMNS_ORIGIN } from '~/remote';
import { keptOf } from '~/player/stanzas';
import { bundledTargets, HoldCommand } from '~/player/word-seek';

import { offlineLive, origin } from '../offline/live';
import { SaveShown } from '../offline/SaveShown';
import { settings } from '../state/store';
import { onWeb } from '../ui/platform';
import { deviceOver, type Instance } from './device';
import { mediaSession } from './session';
import { shownAfter, shownPage } from './page';

/** Whether the recording sounds, as the score clock reads it: the Sound setting, set at mount. */
const sound = Effect.runSync(SubscriptionRef.make(true));

/** The lines of a hymn's timeline a choice of its stanzas keeps, from its words' sections. */
const keptFor = (hymn: number, stanzas: ReadonlyArray<number>): ReadonlyArray<boolean> =>
  Option.match(hymnAt(String(hymn)), {
    onNone: () => [],
    onSome: (text) => keptOf(text.sections, stanzas),
  });

/** The status read cadence of One 3's player, the player's own read cadence. */
const updateInterval = 250;

const device = deviceOver(
  // oxlint-disable-next-line effect/noNullish -- One's player starts with no source: null
  (): Instance => One.Audio.createPlayer(null, { updateInterval }),
  One.Audio,
  One.Network,
);

/** The device's playback, streaming each recording from `recordingsOrigin`. */
const streamed = (): PlaybackApi => {
  const playback = playbackOn(() => device, mediaSession);
  return {
    ...playback,
    play: (uri, fromMs, options) =>
      playback.play(uri.replace(HYMNS_ORIGIN, origin), fromMs, options),
  };
};

export const player = playerOn(
  counted(
    cachedPlayback(Layer.succeed(Playback, streamed()), book.of, sound, offlineLive, keptFor),
  ),
  statusEvery,
  settings.heardMove,
  settings.tempo,
  settings.stanzas,
  settings.intro,
  bundledTargets,
  settings.sound,
);

/** The context's one value: a draw again hands every control the same player. */
const provided = Option.some(player);

export function LivePlayer({ children }: { readonly children: ReactNode }) {
  useAtomMount(player.send);
  useAtomMount(player.remote);
  useAtomMount(player.keys);
  useAtomMount(player.tempos);
  useAtomMount(player.stanzas);
  useAtomMount(player.beats);
  const on = useAtomValue(settings.sound);
  useEffect(() => Effect.runSync(SubscriptionRef.set(sound, on)), [on]);
  const invalidate = useAtomSet(player.hold.send);
  const path = usePathname();
  const setShown = useAtomSet(shownPage);
  useEffect(() => {
    setShown((before) => shownAfter(before, path, hymnAt, !onWeb));
    invalidate(HoldCommand.Invalidate({ reason: 'route' }));
  }, [path, setShown, invalidate]);
  useEffect(() => {
    const stop = One.AppState.subscribe((state) => {
      if (state !== 'active') invalidate(HoldCommand.Invalidate({ reason: 'background' }));
    });
    return () => {
      stop();
      invalidate(HoldCommand.Invalidate({ reason: 'unmount' }));
    };
  }, [invalidate]);
  return (
    <PlayerContext value={provided}>
      <SaveShown />
      {children}
    </PlayerContext>
  );
}
