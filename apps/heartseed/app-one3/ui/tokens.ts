/**
 * The palette as CSS custom properties, one per role of v2's theme
 * (`src/theme.ts`), each a `light-dark()` pair, so a page repaints with the
 * colour scheme its frame is given and no component asks which one it is.
 */

import { Record } from 'effect';

import { type Roles, theme } from '~/theme';

/** Each role's custom property, `--<role>`, as its light and dark value. */
export const themeVars = () =>
  Record.fromEntries(
    Record.collect(theme.light, (role, light) => [
      `--${role}`,
      `light-dark(${light}, ${theme.dark[role]})`,
    ]),
  );

/** A role read where a style takes a colour. */
export const role = (name: keyof Roles) => `var(--${name})`;
