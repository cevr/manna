/**
 * The settings as the app keeps them: One's key-value store (SQLite on a
 * phone, local storage on the web) under Effect's KeyValueStore. A store
 * that fails is logged, since a sync `Atom.kvs` drops a failed read and keeps
 * a failed write for the session only; where the store cannot open at all,
 * the settings live in memory. The web's server, rendering a page, has no
 * store to open: its settings live in memory unlogged, so its log holds no
 * failure for every page it renders.
 */

import { Effect, Layer } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import { Platform } from 'react-native';

import { settingsOn } from './settings';
import { onServer, opened } from './settings-store';

const device = Layer.unwrap(
  Effect.suspend(() => {
    if (Platform.OS === 'web' && onServer) return Effect.succeed(KeyValueStore.layerMemory);
    return opened;
  }),
);

export const settings = settingsOn(device);
