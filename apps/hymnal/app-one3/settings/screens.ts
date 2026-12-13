/**
 * The Settings, About-this-hymn and chord screens' options, as v2's
 * (`src/sheets.ts`): titled `Settings`, `About this hymn` and `Chord`, no
 * header; on a phone each a form sheet with its grabber, standing at half
 * the screen or the whole, as the player's. The web draws each in the
 * page's place.
 */

import { pick } from '../player/pick';
import { playerSheet } from '../player/screen';
import { onWeb } from '../ui/platform';

const sheetTitled = (title: string) =>
  pick<{ readonly title: string; readonly headerShown: boolean }>(
    onWeb,
    { title, headerShown: false },
    { ...playerSheet, title },
  );

export const settingsScreen = sheetTitled('Settings');

export const aboutScreen = sheetTitled('About this hymn');

export const chordScreen = sheetTitled('Chord');
