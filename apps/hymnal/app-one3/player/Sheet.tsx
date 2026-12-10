/**
 * The full player, the sheet over the stack the bar opens on its hymn
 * (`/player?hymn=<n>`, plus `page=<m>` when another hymn sounds over the
 * page), as v2's (`src/player/FullPlayer.tsx`). It keeps that held hymn and
 * offers Play for the route's page; once the player holds that page's hymn,
 * the sheet keeps it on Pause too. With no hymn in the route it shows the
 * held hymn, and with none held `No hymn is playing.`
 *
 * In the group `Recording`: the hymn's number (in the accent) and title as a
 * level 1 heading in a button named `<n>, <title>` (hint `Opens the hymn's
 * page.`) that goes to its page, the player playing on; what the player is
 * doing, a polite live region; which recording plays; the position bar with
 * the time gone and the whole length; and the player's buttons. Then the
 * stanza choice, the `Start` group and `Chord settings` with its `Chords`
 * switch. The tempo dial (one3-hy-dials), the key, capo and placement dials
 * (one3-hy-dials, one3-hy-chords) and the reader's settings
 * (one3-hy-settings) join the sheet with their units, in v2's order.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useIsFocused, useParams, useRouter } from 'one';
import { useCurrent, useRouteValues } from 'one/values';
import { useEffect } from 'react';
import { Scroll } from 'one/ui';

import { plain, useCue } from '~/feel/cue';
import { hymnAt } from '~/hymns/hymns';
import { Bar, barFor, placeOf } from '~/player/bar';
import { captionOf } from '~/player/caption';
import { usePlayer } from '~/player/context';
import { Command, type HymnPlayer, type Player, type Track, trackOf } from '~/player/player';
import { clock } from '~/player/time';

import { settings } from '../state/store';
import { hymnHref } from '../ui/href';
import { PlayPage } from './Bar';
import { isCard, shownPage } from './page';
import { onWeb } from '../ui/platform';
import { Position } from './Position';
import { RecordingNotice } from './RecordingNotice';
import { StanzaChips } from './StanzaChips';
import { StartSwitches } from './StartSwitches';
import { Switch } from './Switch';
import { Toggle } from './Toggle';
import './player.css';

export function FullPlayer() {
  useGivesWay();
  return Option.match(usePlayer(), {
    onNone: () => <Nothing />,
    onSome: (player) => <Sheet player={player} />,
  });
}

/**
 * On a phone, a card (a hymn, Recent, home) opened while the sheet is up
 * takes the sheet's place, as v2's stack router does (`src/sheets.ts`): a
 * card the stack pushed over the sheet (a link, a deep link) is taken back
 * with the sheet and pushed where the sheet was. The web draws the sheet in
 * the page's place, so its history already does.
 */
function useGivesWay() {
  const focused = useIsFocused();
  const path = useCurrent(useRouteValues().pathname);
  const router = useRouter();
  useEffect(() => {
    if (onWeb || focused || !isCard(path)) return;
    router.dismiss(2);
    void router.push(path);
  }, [focused, path, router]);
}

const hymnNamed = (number: Option.Option<string>): Option.Option<Track> =>
  Option.flatMap(number, (n) =>
    Option.map(hymnAt(n), ({ number: hymn, title }) => ({ number: hymn, title })),
  );

function Sheet({ player }: { readonly player: HymnPlayer }) {
  const current = useAtomValue(player.state);
  const params = useParams<{ hymn?: string; page?: string }>();
  const route = {
    hymn: hymnNamed(Option.fromNullishOr(params.hymn)),
    page: hymnNamed(Option.fromNullishOr(params.page)),
  };
  const owner = Option.orElse(
    Option.filter(route.page, (page) =>
      Option.exists(trackOf(current), (held) => held.number === page.number),
    ),
    () => route.hymn,
  );
  const send = useAtomSet(player.send);
  return Bar.$match(barFor(current, owner), {
    Hidden: () => <Nothing />,
    Shown: ({ track, state, page }) => (
      <Held
        track={track}
        state={state}
        page={Option.filter(
          Option.orElse(route.page, () => page),
          (other) => other.number !== track.number,
        )}
        send={send}
      />
    ),
  });
}

const pageStyle = { display: 'flex', flexDirection: 'column', padding: 24, gap: 16 } as const;

function Held({
  track,
  state,
  page,
  send,
}: {
  readonly track: Track;
  readonly state: Player;
  readonly page: Option.Option<Track>;
  readonly send: (command: Command) => void;
}) {
  const cue = useCue();
  const { at, length } = Option.getOrElse(placeOf(state), () => ({
    at: 0,
    length: Option.none<number>(),
  }));
  const pressed = (command: Command) => {
    cue(plain((Command.$is('Pause')(command) && 'pause') || 'play'));
    send(command);
  };
  return (
    <Scroll style={{ flex: 1, minHeight: 0 }}>
      <div style={pageStyle}>
        <div
          role="group"
          aria-label="Recording"
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <Title track={track} />
          <div aria-live="polite" className="sheet-caption">
            {captionOf(state)}
          </div>
          <RecordingNotice number={track.number} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Position
              key={track.number}
              at={at}
              length={length}
              onSeek={(seconds) => send(Command.Seek({ seconds }))}
            />
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
              <span className="sheet-time">{clock(at)}</span>
              <span className="sheet-time">
                {Option.match(length, { onNone: () => '–:––', onSome: clock })}
              </span>
            </div>
          </div>
          <div className="sheet-buttons">
            {Option.match(page, {
              onNone: () => <></>,
              onSome: (other) => <PlayPage track={other} send={send} />,
            })}
            <Toggle track={track} state={state} send={pressed} />
          </div>
        </div>
        <StanzaChips number={track.number} />
        <StartSwitches />
        <ChordSection />
      </div>
    </Scroll>
  );
}

/**
 * The hymn's number and title: a button that goes to its page. The sheet
 * only closes when that page is right under it; else it closes and the page
 * is pushed where it was, or, with no screen under it, the page takes its
 * place. The player is not told, so the recording plays on.
 */
function Title({ track }: { readonly track: Track }) {
  const router = useRouter();
  const shown = useAtomValue(shownPage);
  const go = () => {
    if (Option.exists(shown, (page) => page.number === track.number)) return router.back();
    if (!router.canGoBack()) return router.replace(hymnHref(track.number));
    router.back();
    router.push(hymnHref(track.number));
  };
  return (
    <button
      type="button"
      className="sheet-title"
      aria-label={`${track.number}, ${track.title}`}
      aria-description="Opens the hymn's page."
      onClick={go}
    >
      <h1 className="sheet-head">
        <span
          style={{ color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}
        >{`${track.number} `}</span>
        <span>{track.title}</span>
      </h1>
    </button>
  );
}

/** The sheet opened with no hymn to play: the `Player` heading and `No hymn is playing.` */
function Nothing() {
  return (
    <Scroll style={{ flex: 1, minHeight: 0 }}>
      <div style={pageStyle}>
        <h1 className="sheet-head">Player</h1>
        <div className="sheet-caption">No hymn is playing.</div>
      </div>
    </Scroll>
  );
}

/**
 * `Chord settings` for the sheet's hymn: the `Chords` switch (its visible
 * word hidden from assistive technology). The key, capo and placement dials
 * under it while chords are on join with one3-hy-dials and one3-hy-chords.
 */
function ChordSection() {
  const chords = useAtomValue(settings.chords);
  const setChords = useAtomSet(settings.chords);
  return (
    <div
      role="group"
      aria-label="Chord settings"
      style={{ display: 'flex', flexDirection: 'column', paddingTop: 8, gap: 16 }}
    >
      <div className="switch-row">
        <span aria-hidden style={{ fontSize: 17, color: 'var(--ink)' }}>
          Chords
        </span>
        <Switch label="Chords" checked={chords} onChange={setChords} />
      </div>
    </div>
  );
}
