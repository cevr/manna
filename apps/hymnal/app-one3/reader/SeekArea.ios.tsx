/* oxlint-disable effect/noGlobals -- the hold's clock: a chord's press timed by the host's performance.now, with no Effect run per touch. */

/**
 * The held seek's area on iOS, as v2's (`src/reader/WordSeek.native.tsx`):
 * the page's sung words in one pan that takes only after a finger has
 * stayed still `HOLD_MS` (`activateAfterLongPressMs`) and fails as soon as
 * the finger leaves a `SLOP` box first, so the page's scroll, the pager and
 * the back edge keep every quick touch. As it takes, it holds the page's
 * scroll still (One's `scroll('y').hold()`, v2's `block`) until it ends,
 * and the hold is checked again: the finger within `SLOP` of where it
 * landed, no chord pressed (`useChordTouch`), and the page's hold still offered; only then does the
 * page's seek begin. Its translation from that moment chooses; a lift
 * releases, a cancel cancels, each once. The pan fails at a finger's landing
 * while no hold is offered, so the touch is the page's; the pan itself
 * stays the same through a hold, so a hold taking never sets it again
 * under the finger. It fails as well once a chord hears the finger land
 * (after the pan does), since a pan that takes ends the chord's own press,
 * and the lift would open no sheet. While it holds, the page's scroll and the
 * pager are turned off (`Followed`, `Pages`). The words take no text
 * selection (`userSelect: 'none'`), as v2's native text takes none: One 3
 * keeps prose selectable, and its own long press would take the finger
 * from the hold and offer Copy over the words. The area carries no test
 * id: One 3 makes a view with one an accessibility group, and VoiceOver's
 * touch then stops at the stanza over a chord's button.
 *
 * VoiceOver reads one element before the words, `Sung words`, whose
 * actions are the seek's (`useSeekActions`): `Seek by line or word` while
 * a hold would take, then the steps that move the choice, `Play from here`
 * and `Cancel`, which take the hold, step it and end it as a held finger
 * does. v2 offers them on each sung line; One 3's host views take no custom
 * action, so they are SwiftUI's on one text, through its
 * `accessibilityActions` slot (as the home title's `All at once`,
 * `lists/Title.ios.tsx`). The text is drawn in the ground's own colour
 * over the ground, so nothing of it is seen (an all but transparent text
 * still showed, and SwiftUI leaves a text of no opacity out of VoiceOver's
 * reach).
 */

import { Option } from 'effect';
import { type GestureControl, type GestureScroll, Gestures, useGesture } from 'one/gestures';
import { iOS } from 'one/ios';
import { type ReactNode, useMemo, useRef } from 'react';

import { HOLD_MS, SLOP } from '~/reader/seek-rules';

import { useRoles } from '../player/roles';
import { ChordTouchProvider, chordTouchOf } from './chordTouch';
import { useSeekActions, type WordSeek } from './seek';

/** The scroll a hold keeps still under the finger: the page's own, up and down (the pager is turned off by `Pages`). */
const axes = ['y'] as const;

export function SeekArea({
  seek,
  children,
}: {
  readonly seek: WordSeek;
  readonly children: ReactNode;
}) {
  const { actions, run } = useSeekActions(seek);
  const { ground } = useRoles();
  const origin = useRef(Option.none<{ readonly x: number; readonly y: number }>());
  const now = useRef(seek);
  now.current = seek;
  const latest = useRef(Option.none<GestureControl>());
  const chord = useMemo(
    () =>
      chordTouchOf(
        () => performance.now(),
        () => void Option.map(latest.current, (control) => control.fail()),
      ),
    [],
  );
  const holding = useRef<ReadonlyArray<GestureScroll>>([]);
  const plan = useMemo(() => {
    const end = (canceled: boolean) =>
      Option.map(origin.current, () => {
        origin.current = Option.none();
        for (const scroll of holding.current) scroll.release();
        holding.current = [];
        if (canceled) now.current.cancel();
        else now.current.release();
      });
    return Gestures.pan({
      maxPointers: 1,
      activateAfterLongPressMs: HOLD_MS,
      failOffsetX: [-SLOP, SLOP],
      failOffsetY: [-SLOP, SLOP],
      cancelsWhenOutside: false,
      onPointersBeforeStart: (batch, control) => {
        latest.current = Option.some(control);
        if (batch.phase === 'down' && (!now.current.available() || chord.recent())) control.fail();
      },
      onStart: ({ translation }) => {
        if (Math.hypot(translation.x, translation.y) > SLOP || chord.recent()) return;
        if (!now.current.begin('pointer')) return;
        origin.current = Option.some({ x: translation.x, y: translation.y });
        holding.current = Option.match(latest.current, {
          onNone: () => [],
          onSome: (control) =>
            axes.flatMap((axis) =>
              Option.match(Option.fromNullishOr(control.scroll(axis)), {
                onNone: () => [],
                onSome: (scroll) => {
                  scroll.hold();
                  return [scroll];
                },
              }),
            ),
        });
      },
      onChange: ({ translation }) =>
        void Option.map(origin.current, (from) =>
          now.current.drag(translation.x - from.x, translation.y - from.y),
        ),
      onEnd: (_, success) => void end(!success),
      onFinalize: (_, success) => {
        if (!success) end(true);
      },
    });
  }, [chord]);
  const hold = useGesture(plan);
  return (
    <ChordTouchProvider value={chord}>
      <div
        ref={hold}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          position: 'relative',
          userSelect: 'none',
        }}
      >
        <iOS.ViewSlot
          name="accessibilityActions"
          style={{ position: 'absolute', top: 0, left: 0, width: 120, height: 1 }}
        >
          <iOS.Text
            text="Sung words"
            swiftStyle={{
              foregroundStyle: ground,
              accessibilityLabelWithText: 'Sung words',
            }}
          />
          <iOS.ViewSlot.Content>
            {actions.map((action) => (
              <iOS.Button key={action.name} label={action.label} onPress={() => run(action.name)} />
            ))}
          </iOS.ViewSlot.Content>
        </iOS.ViewSlot>
        {children}
      </div>
    </ChordTouchProvider>
  );
}
