/**
 * The app's frame on every platform: the theme's colours as custom
 * properties, the colour scheme the reader chose, the system's sans-serif
 * face (`sansFamily`), and a column the full
 * height of the window that a screen fills.
 */

import { useAtomValue } from '@effect/atom-react';
import type { ReactNode } from 'react';

import { settings } from '../state/store';
import { sansFamily } from './platform';
import { schemeOf } from './scheme';
import { themeVars } from './tokens';

import './app.css';

const vars = themeVars();

export function Shell({ children }: { readonly children: ReactNode }) {
  const appearance = useAtomValue(settings.appearance);
  return (
    <div
      style={{
        ...vars,
        colorScheme: schemeOf(appearance),
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        height: '100%',
        backgroundColor: 'var(--ground)',
        color: 'var(--ink)',
        fontFamily: sansFamily,
      }}
    >
      {children}
    </div>
  );
}
