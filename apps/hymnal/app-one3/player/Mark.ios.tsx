/**
 * A player bar button's mark on iOS, as v2's (`src/player/BarMark.ios.tsx`):
 * an SF Symbol, 22 points, in `tint`. A speaker with waves while sound is
 * on, with a slash while it is off; play, pause, again (a counter-clockwise
 * arrow) and retry (a clockwise one). The button names it.
 */

import { iOS } from 'one/ios';

import type { Mark } from './Mark';
import { useRoles } from './roles';
import { Option } from 'effect';
import type { Roles } from '~/theme';

export type { Mark } from './Mark';

const symbols = {
  'sound-on': 'speaker.wave.2.fill',
  'sound-off': 'speaker.slash.fill',
  play: 'play.fill',
  pause: 'pause.fill',
  again: 'arrow.counterclockwise',
  retry: 'arrow.clockwise',
} as const satisfies Record<Mark, string>;

/** The role a tint names (`var(--button)`), if it names one of the theme's. */
const roleOf = (tint: string, roles: Roles): Option.Option<keyof Roles> =>
  Option.filter(
    Option.fromNullishOr(/^var\(--([a-zA-Z]+)\)$/.exec(tint)?.[1]),
    (name): name is keyof Roles => Object.hasOwn(roles, name),
  );

export function BarMark({ mark, tint }: { readonly mark: Mark; readonly tint: string }) {
  const roles = useRoles();
  const colour = Option.match(roleOf(tint, roles), {
    onNone: () => tint,
    onSome: (role) => roles[role],
  });
  return (
    <iOS.Image
      systemName={symbols[mark]}
      aria-hidden
      data-testid={`mark-${mark}`}
      swiftStyle={{ foregroundStyle: colour, imageScale: 'large' }}
      style={{ width: 22, height: 22 }}
    />
  );
}
