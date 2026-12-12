/**
 * Keeps the screen on while a hymn page is shown when the reader asked for
 * it (`Keep screen on`, `reading.awake`), as v2's
 * (`src/reader/KeepAwake.tsx`): held from the page's first frame, let go
 * when the page leaves or the switch is turned off.
 */

import { useAtomValue } from '@effect/atom-react';
import { useKeepAwake } from 'one';

import { settings } from '../state/store';

export function KeepAwake() {
  return useAtomValue(settings.reading.awake) && <Held />;
}

function Held() {
  useKeepAwake();
  return <></>;
}
