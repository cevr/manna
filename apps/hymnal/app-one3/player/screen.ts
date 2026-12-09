/**
 * The player sheet's screen options, as v2's (`src/sheets.ts`): titled
 * `Player`, no header; on a phone a form sheet with its grabber, standing at
 * half the screen or the whole. The web draws it as v2's web build does, in
 * the page's place.
 */

import { onWeb } from '../ui/platform';
import { pick } from './pick';

export const playerSheet = {
  title: 'Player',
  headerShown: false,
  presentation: 'formSheet' as const,
  sheetGrabberVisible: true,
  sheetAllowedDetents: [0.5, 1],
};

export const playerScreen = pick<{ readonly title: string; readonly headerShown: boolean }>(
  onWeb,
  { title: 'Player', headerShown: false },
  playerSheet,
);
