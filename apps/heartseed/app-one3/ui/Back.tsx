import { look } from './look';
import { Press } from './Press';
import type { Reach } from './touch';

/** A page's way back: a pill named for where it goes, shown after `‹`. */
export function Back({
  to,
  reach = 'none',
  onPress,
}: {
  readonly to: string;
  readonly reach?: Extract<Reach, 'none' | 'text'>;
  readonly onPress: () => void;
}) {
  return (
    <Press label={to} reach={reach} style={look.pill} onPress={onPress}>
      <span style={look.pillText}>‹ {to}</span>
    </Press>
  );
}
