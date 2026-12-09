import type { Appearance } from '~/settings';

/** The CSS colour scheme for the reader's appearance: the system's, or always light or dark. */
export const schemeOf = (appearance: Appearance): 'light dark' | 'light' | 'dark' => {
  if (appearance === 'system') return 'light dark';
  return appearance;
};

/** The scheme showing now: the reader's choice, or the system's when the choice is the system's. */
export const schemeShowing = (
  appearance: Appearance,
  system: 'light' | 'dark',
): 'light' | 'dark' => {
  if (appearance === 'system') return system;
  return appearance;
};
