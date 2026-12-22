/**
 * The scheme a screen is drawn in and the styles built for it. Every screen
 * paints only roles of `theme[scheme]` (`./theme`), each text in `face`; its
 * styles are built once per scheme at module load (`themed`) and picked by
 * the scheme now (`useScheme`), so a change of the reader's appearance or of
 * the system's repaints the shown screen in its next frame, with no style
 * built per render. `useScheme` is the one place the scheme is decided:
 * `schemeOf` (`./look/scheme`) over the appearance shown and the system's.
 *
 * One listener to the system's appearance, held from the module's load for
 * the app's life, and the root's `showAppearance` tell every mounted screen
 * of a change at once, so they all repaint in one render; each screen reads
 * the scheme from the shown appearance and `Appearance` itself. Until the
 * root shows the reader's appearance, and after it leaves, it is System.
 */

import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

import { shownAppearance } from './look/scheme';
import { face, theme, type Roles, type Scheme } from './theme';

const shown = shownAppearance();

export const { schemeOf, showAppearance } = shown;

Appearance.addChangeListener(shown.tell);

const schemeNow = () => schemeOf(Appearance.getColorScheme());

/** The scheme the screens are drawn in now: the appearance shown over the system's, as `schemeOf` reads them. */
export const useScheme = (): Scheme => useSyncExternalStore(shown.watch, schemeNow, schemeNow);

/** A value built for each scheme. */
export type Themed<A> = Readonly<Record<Scheme, A>>;

/** `build` run once for each scheme, over its roles and the face every text is drawn in. */
export const themed = <A,>(build: (roles: Roles, face: string) => A): Themed<A> => ({
  light: build(theme.light, face),
  dark: build(theme.dark, face),
});

/** The value of `sheets` built for the scheme now. */
export const useThemed = <A,>(sheets: Themed<A>): A => sheets[useScheme()];
