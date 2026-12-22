import type { Stage } from '../garden';
import type { HomeIcon } from '../home';

/** The icon each stage is drawn with wherever a plant is drawn with the home's set (Today, the first minute, a list's page, the end of a run): full corn as `corn`. */
export const DRAWN: Readonly<Record<Stage, HomeIcon>> = {
  seed: 'seed',
  blade: 'blade',
  ear: 'ear',
  'full corn': 'corn',
};
