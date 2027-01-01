import type { CSSProperties } from 'one/jsx';
import type { ReactNode } from 'react';

import { type Look, type Reach, standing, type Taking } from './touch';
import { PressArea } from './PressArea';

const bare: CSSProperties = {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  margin: 0,
  padding: 0,
  border: 'none',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  textAlign: 'left',
};

/** Any control of the app: a button named `label`, drawn by `style` over its `children`, with the shared press (`touch.ts`). One that takes no press has no press area, so nothing of it moves. */
export function Press({
  label,
  look = 'dim',
  reach = 'none',
  taking = 'open',
  style,
  onPress,
  children,
}: {
  readonly label: string;
  readonly look?: Look;
  readonly reach?: Reach;
  readonly taking?: Taking;
  readonly style: CSSProperties;
  readonly onPress: () => void;
  readonly children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={taking !== 'open'}
      onClick={onPress}
      style={{ ...bare, ...style, ...standing(taking) }}
    >
      {children}
      {taking === 'open' && <PressArea look={look} reach={reach} />}
    </button>
  );
}
