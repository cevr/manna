/**
 * The hymn page head's `Favourite` button, at the end of the number's row,
 * as v2's (`src/reader/FavouriteButton.tsx`): a press keeps the hymn among
 * the reader's Favourites (`lists.favourites`, in number order), a second
 * press takes it out, each with its cue (`favourite-on`, `favourite-off`,
 * `favouriteOf`). Selected while the hymn is a favourite, drawn as a star
 * in the accent, filled then (`StarMark`). On iOS its name carries the
 * state (`favouriteName`).
 */

import { useAtom } from '@effect/atom-react';

import { useCue } from '~/feel/cue';
import { toggleFavourite } from '~/reader/lists';

import { settings } from '../state/store';
import './lists.css';
import { favouriteName } from './favouriteName';
import { favouriteOf } from './moves';
import { StarMark } from './StarMark';

export function FavouriteButton({ number }: { readonly number: number }) {
  const [list, setList] = useAtom(settings.lists.favourites);
  const tell = useCue();
  const on = list.includes(number);
  return (
    <button
      type="button"
      role="button"
      aria-label={favouriteName(on)}
      aria-selected={on}
      className="favourite"
      onClick={() => favouriteOf(tell, on, () => setList((now) => toggleFavourite(now, number)))}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-start',
        flexShrink: 0,
        marginTop: -8,
        marginBottom: -8,
        marginLeft: 'auto',
        minWidth: 44,
        minHeight: 44,
        padding: 0,
        borderWidth: 0,
        borderRadius: 22,
        backgroundColor: 'transparent',
      }}
    >
      <StarMark on={on} />
    </button>
  );
}
