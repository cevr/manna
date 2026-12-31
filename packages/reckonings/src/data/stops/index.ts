import { Array as Arr, Option } from 'effect';

import { first } from './first.ts';
import { STOP_IDS } from './ids.ts';
import { long } from './long.ts';
import { middle } from './middle.ts';
import type { Stop } from './stop.ts';
import { last } from './to-come.ts';

/** Every stop written so far, in the tour's order. */
export const stops: ReadonlyArray<Stop> = STOP_IDS.flatMap((id) =>
  Option.toArray(Arr.findFirst([...first, ...middle, ...long, ...last], (stop) => stop.id === id)),
);
