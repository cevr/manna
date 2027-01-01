import type { HomeIcon } from '~/home';
import { ICON_IMAGES } from '~/home/icons';
import type { Scheme } from '~/theme';

/** The URL of a home icon's picture in a scheme: One 3 gives an imported picture as one, where v2's bundler, by whose types it reads as a number, gave an id. */
export const iconUrl = (name: HomeIcon, scheme: Scheme) => String(ICON_IMAGES[name][scheme]);

/** One of the home's icons as `scheme` draws it, `size` points square, hidden from VoiceOver. */
export function Icon({
  name,
  scheme,
  size,
}: {
  readonly name: HomeIcon;
  readonly scheme: Scheme;
  readonly size: number;
}) {
  return (
    <img aria-hidden alt="" src={iconUrl(name, scheme)} style={{ width: size, height: size }} />
  );
}
