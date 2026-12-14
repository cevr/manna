/**
 * The bottom bar, as v2's (`src/player/PlayerBar.tsx`): on a hymn page it is
 * that hymn's player, unless another hymn sounds; off a page it shows only
 * while the player holds a hymn (`barFor`). It lies over the foot of the
 * screens, its full width, while the screens keep a room as tall as the bar
 * at rest under them (`BarRoom`), so its spring moves no layout.
 *
 * Left to right, in a region named `Player`: on a hymn page the key button
 * for the page's hymn; the opener, which opens the player sheet on the bar's
 * hymn (`/player?hymn=<n>`, with `page=<m>` while another hymn sounds over
 * the page), named `Open player` with the place it has told as its value, and
 * holding the hymn's number and title only when the bar's hymn is not the
 * page's own (else a grabber), shrinking to the room the other items leave
 * and drawing nothing past it, so a long title ends in an ellipsis before the
 * compact Play; a compact Play for the page's hymn while
 * another sounds; the Sound switch; and the player's button. While the
 * opener shows the grabber the key's column and the marks' each take the
 * wider one's width, so the grabber stands at the bar's centre.
 *
 * Play springs the bar from 56 to 88 points (BAR_SPRING) and shows the
 * seeker under the buttons; Pause settles it back. A swipe up anywhere on the
 * bar, far or fast enough, opens the sheet with the `sheet-open` cue. Over a
 * hymn page a pan from the bar's left edge goes back (`BackEdge`).
 */

import { useAtom, useAtomSet, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { useRouter, useSafeAreaInsets } from 'one';
import { Gestures, useGesture } from 'one/gestures';
import { useValue, Values } from 'one/values';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { plain, useCue } from '~/feel/cue';
import {
  Bar,
  BAR_SPRING,
  barFor,
  heightOf,
  placeOf,
  REST,
  sounding,
  toldPlace,
} from '~/player/bar';
import { buttonsOf, type Mark } from '~/player/button';
import { usePlayer } from '~/player/context';
import { Command, type HymnPlayer, type Player, type Track } from '~/player/player';

import { settings } from '../state/store';
import { Spinner } from './Spinner';
import { checkable } from './checkable';
import { useReducedMotion } from './motion';
import { BarMark } from './Mark';
import { shownPage } from './page';
import { RecordingNotice } from './RecordingNotice';
import { Seeker } from './Seeker';
import './player.css';
import { KeyControl, KeyOverlay, useKeyRoom } from '../dials/KeyRoom';
import { pick } from './pick';

/** The bar's padding at each side, and the gap between its items, in points. */
const PAD = 12;
const GAP = 8;

/** The player sheet's route on the bar's hymn, and the page's under it when another. */
type Sheet = { readonly pathname: '/player'; readonly params: Readonly<Record<string, string>> };

/** How far up, or how fast, a swipe on the bar goes to open the sheet. */
export const SWIPE_UP = -24;
export const SWIPE_SPEED = -400;

/** The bar the player's state and the page shown give, or nothing with no player. */
const useBar = (player: HymnPlayer): Bar =>
  barFor(useAtomValue(player.state), useAtomValue(shownPage));

/** The screens' room under the bar: as tall as the bar at rest over the home indicator, hidden from assistive technology. */
export function BarRoom() {
  return Option.match(usePlayer(), {
    onNone: () => <></>,
    onSome: (player) => <Room player={player} />,
  });
}

function Room({ player }: { readonly player: HymnPlayer }) {
  const inset = Math.max(useSafeAreaInsets().bottom, 0);
  if (Bar.$is('Hidden')(useBar(player))) return <></>;
  return <div data-testid="bar-room" aria-hidden style={{ flexShrink: 0, height: REST + inset }} />;
}

/** The bar itself, over the screens' foot. */
export function PlayerBar() {
  return Option.match(usePlayer(), {
    onNone: () => <></>,
    onSome: (player) => (
      <>
        <GestureCore />
        <Docked player={player} />
      </>
    ),
  });
}

/**
 * Loads One's gesture core with the app: the web fetches it on the first
 * element given a gesture, so a bar first shown offline would find no core
 * (and reject unheard). An empty element, hidden, holds a tap from the start.
 */
function GestureCore() {
  const ref = useGesture(Gestures.tap({}));
  return (
    <div
      ref={ref}
      aria-hidden
      style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
    />
  );
}

function Docked({ player }: { readonly player: HymnPlayer }) {
  const bar = useBar(player);
  const shown = useAtomValue(shownPage);
  const send = useAtomSet(player.send);
  return Bar.$match(bar, {
    Hidden: () => <></>,
    Shown: ({ track, state, page }) => (
      <Frame track={track} state={state} page={page} shown={shown} send={send} />
    ),
  });
}

/** The side columns' width while the opener shows the grabber: the wider of the two, once both have laid out. */
export const barSides = (grabber: boolean, key: number, marks: number): Option.Option<number> =>
  Option.filter(Option.some(Math.max(key, marks)), () => grabber && key > 0 && marks > 0);

function Frame({
  track,
  state,
  page,
  shown,
  send,
}: {
  readonly track: Track;
  readonly state: Player;
  readonly page: Option.Option<Track>;
  readonly shown: Option.Option<Track>;
  readonly send: (command: Command) => void;
}) {
  const inset = Math.max(useSafeAreaInsets().bottom, 0);
  const cue = useCue();
  const router = useRouter();
  const named = !Option.exists(shown, (hymn) => hymn.number === track.number);
  const keys = useKeyRoom(shown);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const keySide = useRef<HTMLDivElement | null>(null);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const marks = useRef<HTMLDivElement | null>(null);
  const [widths, setWidths] = useState({ key: 0, marks: 0 });
  useLayoutEffect(() => {
    const key = keySide.current?.getBoundingClientRect().width ?? 0;
    const right = marks.current?.getBoundingClientRect().width ?? 0;
    if (key !== widths.key || right !== widths.marks) setWidths({ key, marks: right });
  });
  const side = Option.match(barSides(!named, widths.key, widths.marks), {
    onNone: () => ({}),
    onSome: (width) => ({ width, flexShrink: 0 }),
  });
  const target = heightOf(state);
  const height = useValue(REST);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) height.set(target);
    else void height.setSource(Values.spring(target, BAR_SPRING));
  }, [target, reduced]);
  const sheet = Option.match(page, {
    onNone: (): Sheet => ({ pathname: '/player', params: { hymn: String(track.number) } }),
    onSome: (other): Sheet => ({
      pathname: '/player',
      params: { hymn: String(track.number), page: String(other.number) },
    }),
  });
  const live = useRef({ sheet, cue, router });
  live.current = { sheet, cue, router };
  const swipe = useGesture(
    Gestures.pan({
      activeOffsetY: [-12, 12],
      failOffsetX: [-24, 24],
      onEnd: ({ translation, velocity }, success) => {
        if (!success) return;
        if (translation.y > SWIPE_UP && velocity.y > SWIPE_SPEED) return;
        live.current.cue(plain('sheet-open'));
        void live.current.router.push(live.current.sheet);
      },
    }),
  );
  const { at, length } = Option.getOrElse(placeOf(state), () => ({
    at: 0,
    length: Option.none<number>(),
  }));
  return (
    <section
      ref={keys.bar}
      role="region"
      aria-label="Player"
      data-testid="bar"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: inset,
        backgroundColor: 'var(--bar)',
        borderTopWidth: 0.5,
        borderTopStyle: 'solid',
        borderTopColor: 'var(--line)',
      }}
    >
      <div
        ref={swipe}
        data-testid="bar-spring"
        motion={{ height }}
        style={{ overflow: 'hidden', height: REST }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: GAP,
            paddingLeft: PAD,
            paddingRight: PAD,
            height: REST,
          }}
        >
          <div
            data-testid="bar-side-key"
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
              ...side,
            }}
          >
            <div ref={keySide} style={{ display: 'flex', flexDirection: 'row' }}>
              {Option.match(keys.thumb, {
                onNone: () => <></>,
                onSome: (bound) => <KeyControl room={keys} bound={bound} />,
              })}
            </div>
          </div>
          <div
            motion={{ opacity: keys.fade }}
            style={{
              display: 'flex',
              flex: 1,
              flexDirection: 'row',
              minWidth: 0,
              overflow: 'hidden',
            }}
          >
            <Opener track={track} state={state} href={sheet} named={named} />
          </div>
          <div
            data-testid="bar-side-marks"
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              alignItems: 'center',
              ...side,
            }}
          >
            <div
              ref={marks}
              motion={{ opacity: keys.fade }}
              data-testid="bar-marks"
              style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: GAP }}
            >
              {Option.match(page, {
                onNone: () => <></>,
                onSome: (other) => <PlayPage track={other} send={send} />,
              })}
              <Sound />
              <Buttons track={track} state={state} send={send} />
            </div>
          </div>
        </div>
        {sounding(state) && (
          <Seeker
            key={track.number}
            at={at}
            length={length}
            onSeek={(seconds) => send(Command.Seek({ seconds }))}
          />
        )}
      </div>
      {Option.isSome(shown) && <BackEdge />}
      <RecordingNotice number={track.number} />
      <KeyOverlay room={keys} />
    </section>
  );
}

/** How far a pan on the bar's edge strip goes right, or how fast, in points and points a second, to go back. */
export const BACK_PAN = 40;
export const BACK_SPEED = 500;

/**
 * The bar's left edge over a hymn page, as v2's (`src/player/PlayerBar.tsx`
 * `BackEdge`): a strip as wide as the bar's own padding, over the whole
 * bar, where a pan to the right, `BACK_PAN` far or `BACK_SPEED` fast, goes
 * back, as the stack's own edge pan does above the bar. The bar lies outside
 * the stack, so the stack's back gesture never gets a touch that starts on it.
 */
function BackEdge() {
  const router = useRouter();
  const live = useRef(router);
  live.current = router;
  const back = useGesture(
    Gestures.pan({
      activeOffsetX: [-1000, 10],
      failOffsetY: [-24, 24],
      onEnd: ({ translation, velocity }, success) => {
        if (!success || (translation.x < BACK_PAN && velocity.x < BACK_SPEED)) return;
        live.current.back();
      },
    }),
  );
  return (
    <div
      ref={back}
      aria-hidden
      data-testid="bar-back-edge"
      style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: PAD }}
    />
  );
}

/**
 * The opener: a button named `Open player`, the place told as its value,
 * that opens the player sheet with the `press` cue; it names the hymn unless
 * the bar's hymn is the page's own, which the page names already, and then
 * shows a grabber, as the sheet it opens has.
 */
function Opener({
  track,
  state,
  href,
  named,
}: {
  readonly track: Track;
  readonly state: Player;
  readonly href: Sheet;
  readonly named: boolean;
}) {
  const cue = useCue();
  const router = useRouter();
  return (
    <button
      type="button"
      className="bar-open"
      aria-label="Open player"
      aria-valuetext={Option.getOrUndefined(toldPlace(state))}
      onClick={() => {
        cue(plain('press'));
        void router.push(href);
      }}
    >
      {pick(
        named,
        <>
          <span
            style={{
              fontSize: 15,
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
              color: 'var(--accent)',
              whiteSpace: 'nowrap',
            }}
          >
            {track.number}
          </span>
          <span
            style={{
              flex: 1,
              minWidth: 0,
              fontSize: 15,
              color: 'var(--ink)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              textAlign: 'left',
            }}
          >
            {track.title}
          </span>
        </>,
        <div
          data-testid="bar-grabber"
          style={{ width: 36, height: 5, borderRadius: 2.5, backgroundColor: 'var(--line)' }}
        />,
      )}
    </button>
  );
}

/** Start the page's hymn in place of the hymn the player holds: a word in the button's role, with the `play` cue. */
export function PlayPage({
  track,
  send,
}: {
  readonly track: Track;
  readonly send: (command: Command) => void;
}) {
  const cue = useCue();
  return (
    <button
      type="button"
      className="play-page"
      aria-label={`Play hymn ${track.number}`}
      onClick={() => {
        cue(plain('play'));
        send(Command.Start({ track }));
      }}
    >
      <span
        style={{
          fontSize: 15,
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          color: 'var(--button)',
        }}
      >
        {`Play ${track.number}`}
      </span>
    </button>
  );
}

/**
 * Whether Play sounds the recording: on, a speaker with waves in the
 * button's role; off, a speaker with a slash, muted, and the score clock runs.
 */
function Sound() {
  const [on, setOn] = useAtom(settings.sound);
  const cue = useCue();
  return (
    <button
      type="button"
      className="bar-mark"
      role="button"
      aria-label="Sound"
      {...checkable(on)}
      onClick={() => {
        cue(plain((on && 'switch-off') || 'switch-on'));
        setOn(!on);
      }}
    >
      <BarMark
        mark={pick<Mark>(on, 'sound-on', 'sound-off')}
        tint={pick(on, 'var(--button)', 'var(--muted)')}
      />
    </button>
  );
}

/** The player's buttons for the bar's hymn as marks the size of the Sound mark; a spinner in the same box while it loads. */
function Buttons({
  track,
  state,
  send,
}: {
  readonly track: Track;
  readonly state: Player;
  readonly send: (command: Command) => void;
}) {
  const cue = useCue();
  return buttonsOf(state, track).map((button) =>
    Option.match(button.command, {
      onNone: () => (
        <div key={button.kind} className="bar-mark">
          <Spinner aria-label={button.label} />
        </div>
      ),
      onSome: (command) => (
        <button
          key={button.kind}
          type="button"
          className="bar-mark"
          aria-label={button.label}
          onClick={() => {
            cue(plain((button.kind === 'pause' && 'pause') || 'play'));
            send(command);
          }}
        >
          {button.kind !== 'loading' && <BarMark mark={button.kind} tint="var(--button)" />}
        </button>
      ),
    }),
  );
}
