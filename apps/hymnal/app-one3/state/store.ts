/**
 * The settings as the One 3 app keeps them: the v2 app's settings
 * (`src/settings.ts`, the same keys and defaults) in the store they share
 * (`src/settings-store.ts`), opened on One 3's key-value store
 * (`key-value.ts`). The web's server, rendering a page, has no store to
 * open, and keeps its settings in memory.
 */

import { Effect, Layer } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';

import { settingsOn } from '~/settings';
import { onServer, opened } from '~/settings-store';

import { onWeb } from '../ui/platform';

const device = Layer.unwrap(
  Effect.suspend(() => {
    if (onWeb && onServer) return Effect.succeed(KeyValueStore.layerMemory);
    return opened;
  }),
);

export const settings = settingsOn(device);
