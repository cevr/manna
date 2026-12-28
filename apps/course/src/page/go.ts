import type { Place } from '@manna/url-state';
import { Place as Places } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { Option } from 'effect';
import type * as AtomRegistry from 'effect/reactivity/AtomRegistry';

import { places } from './url.ts';

/** A place's way in: goes to `href` when it is one of the place's addresses, and says whether it was. */
const entrance = <A>(place: Place.Place<A>) => {
  const atom = UrlAtom.place(place);
  return (registry: AtomRegistry.AtomRegistry, href: string) =>
    Option.match(Places.decode(place, href), {
      onNone: () => false,
      onSome: (value) => {
        registry.set(atom, value);
        return true;
      },
    });
};

const entrances = [
  entrance(places.home),
  entrance(places.plan),
  entrance(places.lessons),
  entrance(places.lesson),
  entrance(places.guides),
  entrance(places.book),
  entrance(places.sheet),
  entrance(places.document),
  entrance(places.decisions),
  entrance(places.decision),
  entrance(places.research),
  entrance(places.researchFile),
  entrance(places.visuals),
];

/** Goes to an address of the page's own, as a link to it does. */
export const go = (registry: AtomRegistry.AtomRegistry, href: string) =>
  entrances.some((enter) => enter(registry, href));
