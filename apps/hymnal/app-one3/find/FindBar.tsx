/**
 * The find bar on One 3, as v2's (`src/home/FindBar.tsx`), drawn on every
 * screen where the bar's `#` stands (`findPlace`), the home list and a hymn
 * page alike, so it shares the `#`'s place.
 *
 * Folded, it is a capsule at the bottom right with two ways to find:
 * `Search` and the `#`. The capsule is glass (`glass`), its marks and
 * typed words the ink (`onGlass`), its placeholder `onGlassMuted`, and one
 * chosen mark, a disk in `glassChosen`, lies behind the chosen control
 * (`chosenOf`), whose mark takes `onGlassChosen`: the `#` while the drums
 * are open, Search while search is open, and at rest none, the mark faded
 * out. A press on `Search` opens search on the screen at the bar's `path`
 * (`searchOpen`, keyed by the path): the capsule grows leftward across the
 * screen into a focused search box, the chosen mark fades in behind the
 * box's magnifier, the `#` keeps the capsule's trailing end, and Cancel, a
 * disk of the capsule's glass and height with a cross on it, stands
 * `CANCEL_GAP` past the capsule at the bar's right. The results show over the screen
 * (`Results.tsx`). `Cancel` folds it back, and the mark fades out; between
 * two chosen controls the mark slides. With Reduce Motion on the growth is a
 * cross-fade alone and the mark jumps. While the keyboard is up the bar
 * rides `HASH_GAP` over its top, on the keyboard's own motion
 * (`useKeyboardValues`).
 *
 * The box is the pilot's phone field (`ui/SearchField.tsx`): no capitals or
 * autocorrect, a Search return key, its text grown with the text size to
 * v2's cap of 1.3; while it has focus and text a clear button (`Clear
 * text`, as the system's) takes the `#`'s place and empties it, so the
 * capsule never holds more than one control past the words. The words keep
 * `WORDS_GAP` from the control at either side, and the placeholder
 * (`BOX_HINT`) fits between them on every phone. VoiceOver's focus moves to the box
 * as it opens from Search, and back to Search as it folds.
 *
 * The whole bar glides between its places (`glideOf`, `GLIDE`), over the
 * bar on a hymn page and docked on the home list; over the bar it rides the
 * bar's own spring; with Reduce Motion it is set in its new place under a
 * 150 ms fade. Only its controls take a touch: a tap beside the capsule
 * reaches the screen beneath. While the drums are open only the `#` takes a
 * touch (`inReach`) and the rest is hidden from assistive technology, so a
 * tap on them reaches the layer that closes the drums. While the key
 * button's wheel is open (`wheelOpen`) the whole bar fades with the wheel's
 * backdrop and takes no touch.
 */

import { useAtom, useAtomValue } from '@effect/atom-react';
import { Option } from 'effect';
import { One, useKeyboardValues, useWindowSize, useReducedMotion } from 'one';
import { useDerive, useValue, Values } from 'one/values';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { plain, useCue } from '~/feel/cue';
import {
  chosenOf,
  type Control,
  drawn,
  type HashLook,
  hashLookOf,
  inReach,
  rowOf,
  tiles,
  tilesAt,
} from '~/home/finding';
import { BAR_SPRING, type FindAt, glideOf, HASH, HASH_GAP, wheelOpen } from '~/player/bar';
import { BACKDROP, FADE } from '~/player/wheelmotion';
import { modeAt, searchAt, searchOpen, searchQuery, type Searching } from '~/reader/place';

import { pick } from '../player/pick';
import { MOST_SCALE } from '../player/scale';
import { searchLabel } from '../ui/SearchField';
import { useCappedTextSize } from '../ui/textSize';
import './find.css';
import { CancelMark, ClearMark, Magnifier } from './Marks';
import {
  BOX_FADE,
  BOX_HINT,
  capsuleWidthAt,
  CANCEL_GAP,
  dimOf,
  FOLDED,
  GLIDE,
  GROWTH,
  liftOf,
  MARK_FADE,
  markAcross,
  openWidthOf,
  REDUCED_FADE,
  WORDS_GAP,
} from './motion';
import { focusesBox } from './rules';

/** Cancel's work: the query cleared, the keyboard lowered, search off. */
export const useCancelSearch = () => {
  const [, setQuery] = useAtom(searchQuery);
  const [, setMode] = useAtom(searchOpen);
  return () => {
    setQuery('');
    One.Keyboard.dismiss();
    setMode(Option.none());
  };
};

/** Whether a view and all in it take a touch: `auto` when `held`, else `none`, a touch passing through them. */
const touchOf = (held: boolean) => pick<'auto' | 'none'>(held, 'auto', 'none');
/** A view that takes no touch itself while what is in it may (`find-pass`, `box-none`), or, when not `held`, none at all (`find-shut`). */
const passOf = (held: boolean) => pick(held, 'find-pass', 'find-shut');

/**
 * The bar of the screen at `path`, its bottom `bottom` points over the
 * window's at its place `at`, with the drums (`drums`) over it while they
 * are open (`drumsOpen`). `hash` draws the `#` in the look the bar gives
 * it: alone on its own disk in the tiles' row, else in the capsule.
 */
export function FindBar({
  path,
  at,
  bottom,
  drums,
  drumsOpen,
  hash,
}: {
  readonly path: string;
  readonly at: FindAt;
  readonly bottom: number;
  readonly drums: ReactNode;
  readonly drumsOpen: boolean;
  readonly hash: (look: HashLook) => ReactNode;
}) {
  const [searching, setSearching] = useAtom(searchOpen);
  const shown = useAtomValue(tiles);
  const [query, setQuery] = useAtom(searchQuery);
  const row = rowOf(modeAt(searching, path), tilesAt(shown, path));
  const cancelSearch = useCancelSearch();
  const cue = useCue();
  const reduced = useReducedMotion();
  const wheel = useAtomValue(wheelOpen);
  const fontSize = useCappedTextSize(17, MOST_SCALE);
  const asked = useRef(Option.none<Searching>());
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const box = useRef<HTMLInputElement | null>(null);
  // oxlint-disable-next-line effect/noNullish -- React sets a ref from null
  const searchButton = useRef<HTMLButtonElement | null>(null);
  const [editing, setEditing] = useState(false);
  const keyboard = useKeyboardValues().height;
  const width = Math.max(0, useWindowSize().width - 32);
  const open = openWidthOf(width);
  const chosen = chosenOf(row, drumsOpen);

  const progress = useValue(Number(row === 'open'));
  const fade = useValue(1);
  const side = useValue(Number(chosen === 'search'));
  const markSeen = useValue(Number(chosen !== 'none'));
  const wasChosen = useRef(chosen);
  useEffect(() => {
    const before = wasChosen.current;
    if (before === chosen) return;
    wasChosen.current = chosen;
    const to = Number(chosen === 'search');
    const seen = Number(chosen !== 'none');
    if (reduced) {
      if (chosen !== 'none') side.set(to);
      markSeen.set(seen);
    } else if (chosen === 'none') void markSeen.setSource(Values.timing(0, MARK_FADE));
    else if (before === 'none') {
      side.set(to);
      void markSeen.setSource(Values.timing(1, MARK_FADE));
    } else void side.setSource(Values.spring(to, GROWTH));
  }, [chosen, reduced]);

  const was = useRef(row);
  useEffect(() => {
    const before = was.current;
    was.current = row;
    if (before === row) return;
    const opened = Number(row === 'open');
    fade.set(0);
    if (reduced) {
      progress.set(opened);
      void fade.setSource(Values.timing(1, REDUCED_FADE));
    } else {
      void progress.setSource(Values.spring(opened, GROWTH));
      void fade.setSource(Values.timing(1, BOX_FADE));
    }
    if (row === 'open' && focusesBox(asked.current, searching)) box.current?.focus();
    if (row === 'open') asked.current = Option.none();
    if (before === 'open' && row === 'folded') searchButton.current?.focus();
  }, [row, reduced]);

  const stand = useValue(bottom);
  const seen = useValue(1);
  const stood = useRef({ at, bottom });
  useEffect(() => {
    const before = stood.current;
    stood.current = { at, bottom };
    if (before.bottom === bottom) return;
    const glide = glideOf(before.at, at);
    if (glide === 'none' || reduced) stand.set(bottom);
    else if (glide === 'glide') void stand.setSource(Values.spring(bottom, GLIDE));
    else void stand.setSource(Values.spring(bottom, BAR_SPRING));
    if (glide !== 'glide' || !reduced) return;
    seen.set(0);
    void seen.setSource(Values.timing(1, REDUCED_FADE));
  }, [bottom, reduced]);

  const dim = useValue(0);
  useEffect(() => {
    void dim.setSource(Values.timing(Number(wheel) * BACKDROP.opacity, dimOf(wheel, reduced)));
  }, [wheel, reduced]);

  const lift = useMemo(() => liftOf(Values, keyboard, stand), [keyboard, stand]);
  const barSeen = useDerive(() => seen.get() * (1 - FADE * dim.get()), [seen, dim]);
  const grown = useDerive(() => capsuleWidthAt(open, progress.get()), [open, progress]);
  const slid = useDerive(
    () => markAcross(open, progress.get(), side.get()),
    [open, progress, side],
  );

  const searchInk = pick<'onGlassChosen' | 'onGlass'>(
    chosen === 'search',
    'onGlassChosen',
    'onGlass',
  );
  const startSearch = () => {
    cue(plain('tab'));
    const opened = searchAt(path, 'field');
    asked.current = opened;
    setQuery('');
    setSearching(opened);
  };
  const controls = drawn(row);
  const clears = controls.includes('box') && editing && query !== '';
  const touch = touchOf(!wheel);
  /** A control in reach: only the `#` while the drums are open, and none while the wheel is. */
  const reached = (control: Control) => inReach(control, drumsOpen) && !wheel;
  return (
    <div
      data-testid="find"
      motion={{ bottom: stand, opacity: barSeen, translateY: lift }}
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: HASH_GAP,
      }}
      className={passOf(!wheel)}
    >
      <div style={{ pointerEvents: touch }}>{drums}</div>
      <div
        data-testid="find-bar"
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: CANCEL_GAP,
        }}
        className={passOf(!wheel)}
      >
        {row === 'tiles' && (
          <div style={{ pointerEvents: touch }}>{hash(hashLookOf(row, chosen))}</div>
        )}
        {row !== 'tiles' && (
          <div
            data-testid="find-capsule"
            motion={{ width: grown }}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-end',
              height: HASH,
              minWidth: FOLDED,
              borderRadius: HASH / 2,
              overflow: 'hidden',
              backgroundColor: 'var(--glass)',
              ...pick<{ readonly pointerEvents?: 'auto' | 'none' }>(
                drumsOpen,
                {},
                { pointerEvents: touchOf(!wheel) },
              ),
            }}
            {...pick(drumsOpen, { className: passOf(!wheel) }, {})}
          >
            <div
              data-testid="find-chosen"
              aria-hidden
              motion={{ opacity: markSeen, translateX: slid }}
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: HASH,
                height: HASH,
                borderRadius: HASH / 2,
                backgroundColor: 'var(--glassChosen)',
                pointerEvents: 'none',
              }}
            />
            {controls.includes('search') && (
              <div
                motion={{ opacity: fade }}
                aria-hidden={!inReach('search', drumsOpen)}
                style={{ position: 'relative', pointerEvents: touchOf(reached('search')) }}
              >
                <button
                  ref={searchButton}
                  type="button"
                  data-testid="find-search"
                  aria-label="Search"
                  aria-description="Opens search"
                  aria-expanded={false}
                  className="find-press"
                  onClick={startSearch}
                  style={{
                    width: HASH,
                    height: HASH,
                    padding: 0,
                    borderWidth: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'transparent',
                  }}
                >
                  <Magnifier tint={searchInk} />
                </button>
              </div>
            )}
            {controls.includes('box') && (
              <div
                motion={{ opacity: fade }}
                aria-hidden={!inReach('box', drumsOpen)}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  flex: 1,
                  minWidth: 0,
                  height: HASH,
                  pointerEvents: touchOf(reached('box')),
                }}
              >
                <div
                  aria-hidden
                  style={{
                    width: HASH,
                    height: HASH,
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Magnifier tint={searchInk} />
                </div>
                <input
                  ref={box}
                  data-testid="find-box"
                  className="find-box"
                  aria-label={searchLabel}
                  placeholder={BOX_HINT}
                  value={query}
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="search"
                  onInput={(event) => setQuery(event.currentTarget.value)}
                  onFocus={() => setEditing(true)}
                  onBlur={() => setEditing(false)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    height: HASH,
                    margin: 0,
                    marginLeft: WORDS_GAP,
                    marginRight: WORDS_GAP,
                    padding: 0,
                    borderWidth: 0,
                    outline: 'none',
                    fontSize,
                    textSizeAdjust: 'none',
                    color: 'var(--onGlass)',
                    backgroundColor: 'transparent',
                  }}
                />
                {clears && (
                  <button
                    type="button"
                    data-testid="find-clear"
                    aria-label="Clear text"
                    className="find-press"
                    onClick={() => {
                      setQuery('');
                      box.current?.focus();
                    }}
                    style={{
                      width: HASH,
                      height: HASH,
                      padding: 0,
                      borderWidth: 0,
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'transparent',
                    }}
                  >
                    <ClearMark tint="onGlassMuted" />
                  </button>
                )}
              </div>
            )}
            {!clears && (
              <div style={{ position: 'relative', pointerEvents: touch }}>
                {hash(hashLookOf(row, chosen))}
              </div>
            )}
          </div>
        )}
        {controls.includes('cancel') && (
          <div
            motion={{ opacity: fade }}
            aria-hidden={!inReach('cancel', drumsOpen)}
            style={{
              pointerEvents: touchOf(reached('cancel')),
            }}
          >
            <button
              type="button"
              data-testid="find-cancel"
              aria-label="Cancel"
              className="find-press"
              onClick={cancelSearch}
              style={{
                width: HASH,
                height: HASH,
                padding: 0,
                borderWidth: 0,
                borderRadius: HASH / 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--glass)',
              }}
            >
              <CancelMark tint="onGlass" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
