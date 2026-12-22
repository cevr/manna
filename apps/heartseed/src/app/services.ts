/**
 * The app's services over the parts a host gives it, and the promise as the
 * app's own piece. It names no part of a host's: each tree hands in its own
 * live layers (v2's are `src/app.ts`).
 */

import { Layer } from 'effect';
import type * as KeyValueStore from 'effect/persistence/KeyValueStore';
import type * as Atom from 'effect/reactivity/Atom';
import passage from 'virtual:heartseed-passage';

import { layer as appearanceLayer } from '../appearance';
import { layer as dictationLayer, type DictationSource } from '../dictation';
import { type Foreground, wakeLayer } from '../foreground';
import { layer as gardenLayer, type Chime } from '../garden';
import { sourceWords } from '../matcher/words';
import type { NaturalModule } from '../natural/module';
import { naturalVoices } from '../natural/route';
import { layer as passagesLayer } from '../passages';
import { collectionsOf, layer as taughtLayer } from '../promises/taught';
import { layer as sayItLayer, type Haptics } from '../sayit';
import type { TextPiece } from '../session';
import { layer as sessionLayer } from '../session/service';
import type { VoiceSource } from '../voice';

/** The app's own pieces, before the reader's passages: the promise alone, its own group. */
const PIECES: readonly TextPiece[] = [
  {
    reference: passage.reference,
    text: passage.text,
    words: sourceWords(passage.text).length,
    group: passage.reference,
  },
];

/** What a host gives the app's services. */
export interface AppParts {
  readonly source: Layer.Layer<DictationSource>;
  readonly haptics: Layer.Layer<Haptics>;
  readonly store: Layer.Layer<KeyValueStore.KeyValueStore>;
  readonly chime: Layer.Layer<Chime>;
  readonly voice: Layer.Layer<VoiceSource>;
  readonly natural: Layer.Layer<NaturalModule>;
  readonly foreground: Layer.Layer<Foreground>;
  readonly dev?: boolean;
  readonly pieces?: readonly TextPiece[];
  readonly promises?: readonly string[];
}

/** The app's services over its parts: Say it, the one Dictation it runs over, the garden over `store` its recalls grow, which sounds `chime`, the reader's passages in the same `store`, the collections of `promises` taught (none when left out), the session over the garden, `pieces` (the app's own, the promise alone, when none are given), then the passages' verses, then the taught collections' verses, its minutes in the same `store`, woken at each return to the foreground `foreground` reports, the voice routed between the system voice `voice` and the natural voice over `natural`, its choice and the natural voice's fuse in the same `store`, the development base read only when `dev`, and the reader's appearance, read first, in the same `store`. */
export const appServices = (parts: AppParts) =>
  Layer.merge(sayItLayer(passage), wakeLayer.pipe(Layer.provide(parts.foreground))).pipe(
    Layer.provideMerge(
      sessionLayer(parts.pieces ?? PIECES, collectionsOf(parts.promises ?? [])).pipe(
        Layer.provide(parts.store),
      ),
    ),
    Layer.provideMerge(taughtLayer(parts.promises ?? [])),
    Layer.provideMerge(dictationLayer.pipe(Layer.provide(parts.source))),
    Layer.provideMerge(gardenLayer.pipe(Layer.provide(Layer.merge(parts.store, parts.chime)))),
    Layer.provideMerge(passagesLayer.pipe(Layer.provide(parts.store))),
    Layer.provideMerge(
      naturalVoices({
        system: parts.voice,
        module: parts.natural,
        dev: parts.dev ?? false,
      }).pipe(Layer.provide(parts.store)),
    ),
    Layer.provideMerge(appearanceLayer.pipe(Layer.provide(parts.store))),
    Layer.provideMerge(parts.haptics),
  );

/** The atom runtime over the app's services, as either tree makes it. */
export type AppRuntime = Atom.AtomRuntime<
  Layer.Success<ReturnType<typeof appServices>>,
  Layer.Error<ReturnType<typeof appServices>>
>;
