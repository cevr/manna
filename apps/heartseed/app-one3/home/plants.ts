import { Option } from 'effect';

import { type GardenView, stageOf } from '~/garden';

/** The bare home's line of each planted verse the store's recitals hold: its reference, its stage and how many times it was said. */
export const plantLines = (garden: Option.Option<GardenView>): ReadonlyArray<string> =>
  Option.match(garden, {
    onNone: () => [],
    onSome: (view) => {
      if (view._tag !== 'Read') return [];
      return [...view.plants.values()].map(
        (plant) => `${plant.reference}: ${stageOf(plant)}, said ${plant.recalls.length}`,
      );
    },
  });
