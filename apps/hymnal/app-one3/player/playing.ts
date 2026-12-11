/**
 * The number of the hymn the player holds, for the hymn list's now-playing
 * mark (C27): 0 while idle or with no player. It reads v2's
 * \`playingNumber\` (\`src/home/playing.ts\`, tested there), which changes only
 * with the hymn, so a row reading it draws nothing on a tick.
 */

import { useAtomValue } from '@effect/atom-react';
import * as Atom from 'effect/reactivity/Atom';

import { playingNumber } from '~/home/playing';
import { usePlayer } from '~/player/context';
import { Player } from '~/player/player';

import { stateOf } from './held';

const idle = Atom.make<Player>(Player.Idle());

/** The held hymn's number, 0 while idle or with no player provided. */
export const usePlayingNumber = (): number =>
  useAtomValue(playingNumber(stateOf(usePlayer(), idle)));
