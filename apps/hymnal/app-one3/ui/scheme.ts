import type { Appearance } from '~/settings';

/** The CSS colour scheme for the reader's appearance: the system's, or always light or dark. */
export const schemeOf = (appearance: Appearance): 'light dark' | 'light' | 'dark' => {
  if (appearance === 'system') return 'light dark';
  return appearance;
};
