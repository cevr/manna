/** Where the reader stood on each page he left, so that Back and Forward bring him to it again. */
import type * as UrlAtom from '@manna/url-state/atom';
import { Data, Effect, Option, Schema } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import type * as Atom from 'effect/reactivity/Atom';

import type { Section } from './url.ts';

/** How far down a page he stood, and which of the parts it folds away were open, by their order. */
const Stand = Schema.Struct({ top: Schema.Finite, open: Schema.Array(Schema.Int) });
export type Stand = typeof Stand.Type;

const stands = KeyValueStore.KeyValueStore.pipe(
  Effect.map((store) => KeyValueStore.toSchemaStore(store, Stand)),
);
const kept = KeyValueStore.layerStorage(() => window.sessionStorage);

const nameOf = (entry: string) => `stand-${entry}`;

/**
 * Keeps where the reader stands on a history entry, for as long as the tab lives, a reload included.
 * It is written before it answers, for the page may be going away; a browser that keeps nothing
 * brings him to the top.
 */
export const keepStand = (entry: string, stand: Stand) =>
  stands.pipe(
    Effect.flatMap((store) => store.set(nameOf(entry), stand)),
    Effect.provide(kept),
    Effect.ignoreCause,
    Effect.runSync,
  );

/** Where he stood on a history entry, if he has been there. */
export const standOn = (entry: string): Option.Option<Stand> =>
  stands.pipe(
    Effect.flatMap((store) => store.get(nameOf(entry))),
    Effect.provide(kept),
    Effect.catchCause(() => Effect.succeedNone),
    Effect.runSync,
  );

/** Where a page is to stand once an entry is on the screen. */
export type Landing = Data.TaggedEnum<{
  readonly Stay: {};
  readonly Top: {};
  readonly At: { readonly section: Section };
  readonly Again: { readonly stand: Stand };
}>;
export const Landing = Data.taggedEnum<Landing>();

/**
 * What an entry asks of the scroll. One that is come back to, or loaded again, stands where it was
 * left; a new page stands at its section or its top; the same page stays.
 */
export const landingOf = (arrival: {
  readonly navigation: Atom.Type<typeof UrlAtom.entry>['navigation'];
  readonly isNewPage: boolean;
  readonly section: Option.Option<Section>;
  readonly left: Option.Option<Stand>;
}): Landing => {
  const { navigation, isNewPage, section, left } = arrival;
  const isReturn = navigation === 'traverse' || navigation === 'load';
  if (isReturn && Option.isSome(left)) return Landing.Again({ stand: left.value });
  if (navigation === 'traverse' || !isNewPage) return Landing.Stay();
  if (Option.isSome(section)) return Landing.At({ section: section.value });
  if (navigation === 'load') return Landing.Stay();
  return Landing.Top();
};
