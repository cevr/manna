/**
 * The pill a hand scroll shows over a followed hymn page, as v2's
 * (`src/follow/ResumeFollow.tsx`): a press scrolls back to the sung line and
 * follows again. It floats over the page's foot, `foot` points over the
 * screen's bottom (the bar's rise), on the ground with a hairline, so the
 * button reads over the hymn's words (on iOS the button is its title
 * alone, with no fill). Only the pill takes a touch.
 */

import { AccentButton } from '../player/AccentButton';

export function ResumeFollow({
  foot,
  onPress,
}: {
  readonly foot: number;
  readonly onPress: () => void;
}) {
  return (
    <div
      data-testid="resume-follow-dock"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: foot + 16,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          borderRadius: 18,
          overflow: 'hidden',
          backgroundColor: 'var(--ground)',
          borderWidth: 0.5,
          borderStyle: 'solid',
          borderColor: 'var(--line)',
          pointerEvents: 'auto',
        }}
      >
        <AccentButton title="Resume follow" label="Resume follow" onPress={onPress} />
      </div>
    </div>
  );
}
