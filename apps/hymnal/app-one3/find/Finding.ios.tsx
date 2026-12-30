/**
 * The find on a phone, as v2's (`src/player/LivePlayer.tsx`'s `Finding`):
 * over the screens and the player's bar it draws the find bar
 * (`FindBar.tsx`) where `findPlace` puts the `#` on the page the route
 * draws, just above the bar while one shows and docked on the home list
 * while none does, and the find drums its `#` opens (`Drums.tsx`). It tells
 * the lists the room the `#` takes (`FindRoom`), and draws the open
 * search's results over the stack (`Searched`).
 *
 * The `#` (`find-number`, `FIND_LABEL`, `aria-expanded` while the drums
 * are open) puts the keyboard away and opens or closes the drums
 * (`pressFind`). `Open` pushes the hymn dialled, or on a hymn page puts it
 * in the page's place, and on the page's own hymn moves nothing
 * (`openingAt`). A search closes as its screen is left (`searchLeft`), so
 * Back lands on the screen as it was before the search, and closes as a
 * hymn page's own hymn is opened. The drums close on a move to another screen or where the `#`
 * leaves (`findMoved`), and on a tap outside them: while they are open a
 * layer (`find-outside`, unseen by assistive technology) lies over the
 * screens and the bar, under the drums and the `#`, and takes that tap, so
 * it reaches nothing behind.
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Match, Option } from 'effect';
import { One, usePathname, useRouter, useSafeAreaInsets } from 'one';
import { type ReactNode, useEffect, useRef } from 'react';

import type { HashLook } from '~/home/finding';
import { openingAt } from '~/home/opening';
import { hymnAt } from '~/hymns/hymns';
import {
  barFor,
  DOCKED_LIFT,
  find,
  Find,
  FindAct,
  FindAt,
  FIND_LABEL,
  findMoved,
  type FindPlace,
  findPlace,
  FindPress,
  findRoom,
  HASH,
  HASH_GAP,
  hashStands,
  heightOf,
  pressFind,
  raised,
} from '~/player/bar';
import { FindRoom, usePlayer } from '~/player/context';
import type { HymnPlayer } from '~/player/player';
import { searchOpen } from '~/reader/place';

import { shownPage } from '../player/page';
import { MOST_SCALE } from '../player/scale';
import { hymnHref } from '../ui/href';
import { useCappedTextSize } from '../ui/textSize';
import { Drums } from './Drums';
import './find.css';
import { FindBar, useCancelSearch } from './FindBar';
import { Searched } from './Results';
import { searchLeft } from './rules';

/** Whether the book holds the hymn a route's number segment names: the hymn route draws its page and bar. */
const holds = (segment: string): boolean => Option.isSome(hymnAt(segment));

/** The screens under the open search's results, told the room the `#` takes, with the find bar over them and the player's bar (`bar`). */
export function Finding({
  children,
  bar,
}: {
  readonly children: ReactNode;
  readonly bar: ReactNode;
}) {
  return Option.match(usePlayer(), {
    onNone: () => (
      <>
        <Searched>{children}</Searched>
        {bar}
      </>
    ),
    onSome: (player) => (
      <Placed player={player} bar={bar}>
        {children}
      </Placed>
    ),
  });
}

function Placed({
  player,
  bar,
  children,
}: {
  readonly player: HymnPlayer;
  readonly bar: ReactNode;
  readonly children: ReactNode;
}) {
  const state = useAtomValue(player.state);
  const shown = useAtomValue(shownPage);
  const path = usePathname();
  const at = findPlace({ path, holds, shown, state, raised: useAtomValue(raised) > 0 });
  const inset = Math.max(useSafeAreaInsets().bottom, 0);
  const [, setFind] = useAtom(find);
  const searching = useAtomValue(searchOpen);
  const cancelSearch = useCancelSearch();
  const stands = hashStands(at);
  const place: FindPlace = { path, at };
  const was = useRef(place);
  useEffect(() => {
    const before = was.current;
    was.current = place;
    setFind((now) => findMoved(now, before, place));
    if (searchLeft(searching, before.path, path)) cancelSearch();
  }, [path, stands]);
  const number = (bottom: number) => (
    <FindNumber player={player} path={path} at={at} bottom={bottom} />
  );
  return (
    <FindRoom value={findRoom(at, inset)}>
      <Searched>{children}</Searched>
      {bar}
      {FindAt.$match(at, {
        Nowhere: () => <></>,
        Yielded: () => <></>,
        OverBar: ({ state: playing }) => number(inset + heightOf(playing) + HASH_GAP),
        Docked: () => number(inset + DOCKED_LIFT),
      })}
    </FindRoom>
  );
}

/**
 * The `#`, its bottom `bottom` points over the window's where it stands
 * (`at`), the last button of the find bar of the screen at `path`, and the
 * drums over it while open, over a layer across the whole window that
 * closes them on a tap (`FindPress.Outside`).
 */
function FindNumber({
  player,
  path,
  at,
  bottom,
}: {
  readonly player: HymnPlayer;
  readonly path: string;
  readonly at: FindAt;
  readonly bottom: number;
}) {
  const [state, setFind] = useAtom(find);
  const bar = barFor(useAtomValue(player.state), useAtomValue(shownPage));
  const router = useRouter();
  const searching = useAtomValue(searchOpen);
  const cancelSearch = useCancelSearch();
  const size = useCappedTextSize(20, MOST_SCALE);
  const closeSearchHere = () => {
    if (Option.exists(searching, (open) => open.path === path)) cancelSearch();
  };
  const press = (pressed: FindPress) => {
    const [next, act] = pressFind(state, bar, pressed);
    setFind(next);
    FindAct.$match(act, {
      Stay: () => {},
      Open: ({ number }) =>
        Match.value(openingAt(path, number)).pipe(
          Match.when('push', () => router.push(hymnHref(number))),
          Match.when('replace', () => {
            closeSearchHere();
            router.replace(hymnHref(number));
          }),
          Match.when('stay', closeSearchHere),
          Match.exhaustive,
        ),
    });
  };
  const open = Find.$is('Open')(state);
  const drums = Find.$match(state, {
    Closed: () => <></>,
    Open: ({ number }) => (
      <Drums
        number={number}
        onDial={(dialled) => press(FindPress.Dial({ number: dialled }))}
        onOpen={() => press(FindPress.Open())}
        onSwipe={() => press(FindPress.Swipe())}
      />
    ),
  });
  const hash = (look: HashLook) => {
    const chosen = look === 'chosen' || look === 'aloneChosen';
    return (
      <button
        type="button"
        data-testid="find-number"
        aria-label={FIND_LABEL}
        aria-expanded={open}
        className="find-press"
        onClick={() => {
          One.Keyboard.dismiss();
          press(FindPress.Hash());
        }}
        style={{
          width: HASH,
          height: HASH,
          padding: 0,
          borderWidth: 0,
          borderRadius: HASH / 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor:
            (look === 'alone' && 'var(--glass)') ||
            (look === 'aloneChosen' && 'var(--glassChosen)') ||
            'transparent',
        }}
      >
        <span
          style={{
            fontSize: size,
            textSizeAdjust: 'none',
            fontWeight: 700,
            color: (chosen && 'var(--onGlassChosen)') || 'var(--onGlass)',
          }}
        >
          #
        </span>
      </button>
    );
  };
  return (
    <>
      {open && (
        <div
          data-testid="find-outside"
          aria-hidden
          onClick={() => press(FindPress.Outside())}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        />
      )}
      <FindBar path={path} at={at} bottom={bottom} drums={drums} drumsOpen={open} hash={hash} />
    </>
  );
}
