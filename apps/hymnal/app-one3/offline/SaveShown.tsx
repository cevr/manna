import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useEffect } from 'react';

import { Action } from '~/offline/commands';

import { shownPage } from '../player/page';
import { send } from './live';

/** Only the page shown queues a save, as v2's `SaveShown` (`src/offline/Open.tsx`): the pager's neighbours drawn beside it do not. */
export function SaveShown() {
  const shown = useAtomValue(shownPage);
  const number = Option.getOrElse(
    Option.map(shown, (track) => track.number),
    () => 0,
  );
  const ask = useAtomSet(send);
  useEffect(() => {
    ask(Action.Open({ number }));
  }, [number, ask]);
  return <></>;
}
