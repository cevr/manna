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
 * hymn's `Tempo` dial, the stanza choice, the `Start` group and `Chord
 * settings` (its `Chords` switch, and while chords are on the key, capo and
 * placement dials: `app-one3/dials`), and the reader's settings
 * (`Reading`: text size, font, line spacing, the screen kept on), in
 * v2's order; with no hymn, the reader's settings under the words.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useParams, useRouter } from 'one';
import { Scroll } from 'one/ui';

import { plain, useCue } from '~/feel/cue';
import { hymnAt } from '~/hymns/hymns';
import { Bar, barFor, placeOf } from '~/player/bar';
import { captionOf } from '~/player/caption';
import { usePlayer } from '~/player/context';
import { Command, type HymnPlayer, type Player, type Track, trackOf } from '~/player/player';
import { clock } from '~/player/time';

import { hymnHref } from '../ui/href';
import { PlayPage } from './Bar';
import { shownPage } from './page';
import { Position } from './Position';
import { RecordingNotice } from './RecordingNotice';
import { StanzaChips } from './StanzaChips';
import { StartSwitches } from './StartSwitches';
import { Toggle } from './Toggle';
import { useGivesWay } from './givesWay';
import './player.css';
import { ChordSection } from '../dials/ChordSection';
import { TempoDial } from '../dials/TempoDial';
import { Reading } from '../reader/Reading';

export function FullPlayer() {
  useGivesWay();
  return Option.match(usePlayer(), {
    onNone: () => <Nothing />,
    onSome: (player) => <Sheet player={player} />,
  });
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
        <TempoDial key={`tempo-${track.number}`} number={track.number} />
        <StanzaChips number={track.number} />
        <StartSwitches />
        <ChordSection key={track.number} track={track} />
        <Reading />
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
        <Reading />
      </div>
    </Scroll>
  );
}
