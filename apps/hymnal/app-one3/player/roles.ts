/**
 * The theme's roles as colours in the scheme showing now, for what draws
 * its colour natively and reads no CSS (an SF Symbol's tint, a native
 * button's title), as v2's `useButton` and `useAccent` give them on a phone.
 */

import { useAtomValue } from '@effect/atom-react';
import { useSystemScheme } from 'one';

import { type Roles, theme } from '~/theme';

import { settings } from '../state/store';
import { schemeShowing } from '../ui/scheme';

export const useRoles = (): Roles =>
  theme[schemeShowing(useAtomValue(settings.appearance), useSystemScheme())];
