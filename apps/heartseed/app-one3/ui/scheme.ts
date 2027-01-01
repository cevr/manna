import type { Choice } from '~/appearance';

/** The CSS colour scheme of the reader's appearance: the phone's under System, else the one chosen. */
export const cssScheme = (choice: Choice): 'light dark' | 'light' | 'dark' => {
  if (choice === 'system') return 'light dark';
  return choice;
};

/** The scheme the app's window is held to, which the status bar, sheets and alerts follow: none under System, so the phone's own stands. */
export const windowScheme = (choice: Choice) => {
  if (choice === 'system') return {};
  return { forceScheme: choice };
};
