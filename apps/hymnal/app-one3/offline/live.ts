/**
 * The app's one offline cache, as v2's (`src/offline/live.ts`): v2's queue,
 * ranged saves and retry ownership (`offlineLayer`) over v2's storage on
 * One's file system (`media.ts`, backup-excluded on iOS) and its
 * ranged fetch, from `recordingsOrigin`. The player and the Downloads
 * section share this exact layer, so one cache owns the files.
 */

import { Layer } from 'effect';

import { offlineLayer } from '~/offline/cache';
import { downloadsOn } from '~/offline/commands';
import { httpLayer } from '~/offline/http';

import { mediaLayer } from './media';
import { recordingsOrigin } from './origin';

export const origin = recordingsOrigin();

export const offlineLive = offlineLayer.pipe(
  Layer.provide(mediaLayer),
  Layer.provide(httpLayer(origin)),
);

export const { progress, send } = downloadsOn(offlineLive);
