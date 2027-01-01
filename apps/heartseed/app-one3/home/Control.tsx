import type { ReactNode } from 'react';

import { Press } from '../ui/Press';
import { styles } from './styles';

/** A pill of the field, named as it reads, after its `icon`: outlined in ink, or the card's whole width and filled when `strong`; disabled while a remove is `pending`. */
export function Control({
  label,
  pending,
  strong = false,
  icon,
  onPress,
}: {
  readonly label: string;
  readonly pending: boolean;
  readonly strong?: boolean;
  readonly icon?: ReactNode;
  readonly onPress: () => void;
}) {
  return (
    <Press
      label={label}
      taking={(pending && 'disabled') || 'open'}
      style={{ ...styles.control, ...(strong && styles.strong) }}
      onPress={onPress}
    >
      {icon}
      <span style={{ ...styles.controlText, ...(strong && styles.strongText) }}>{label}</span>
    </Press>
  );
}
