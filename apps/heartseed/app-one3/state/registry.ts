/**
 * The registry the root gives every screen. A screen that reads an atom
 * before it is drawn would else hold nothing of it: the registry lets go of
 * an atom no one is subscribed to, and with the last of them the runtime,
 * its store closed and the garden read again. So the atoms over the store
 * are kept from the registry's making, before the first screen reads any.
 */

import type * as Atom from 'effect/reactivity/Atom';
import * as AtomRegistry from 'effect/reactivity/AtomRegistry';

/** A registry that keeps `kept` alive for its whole life. */
export const registryKeeping = (
  kept: ReadonlyArray<Atom.Atom<unknown>>,
): AtomRegistry.AtomRegistry => {
  const registry = AtomRegistry.make();
  for (const atom of kept) registry.mount(atom);
  return registry;
};
