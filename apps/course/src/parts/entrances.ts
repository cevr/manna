import type { Place } from '@manna/url-state';
import { Place as Places } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { Option } from 'effect';
import type * as AtomRegistry from 'effect/reactivity/AtomRegistry';

/** Goes to an address when it is one of an app's own, and says whether it was. */
export type Go = (registry: AtomRegistry.AtomRegistry, href: string) => boolean;

/** A place's way in: goes to `href` when it is one of the place's addresses, and says whether it was. */
export const entrance = <A>(place: Place.Place<A>): Go => {
  const atom = UrlAtom.place(place);
  return (registry, href) =>
    Option.match(Places.decode(place, href), {
      onNone: () => false,
      onSome: (value) => {
        registry.set(atom, value);
        return true;
      },
    });
};

/** Goes through the first of `entrances` that knows the address. */
export const through =
  (entrances: ReadonlyArray<Go>): Go =>
  (registry, href) =>
    entrances.some((enter) => enter(registry, href));
