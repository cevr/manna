import { look } from './look';
import { Press } from './Press';
import type { Reach, Taking } from './touch';

/** A pill: a short label on the card's fill, or, for a text control (`reach` `text`), touched 10 pt past its edges. */
export function Pill({
  label,
  reach = 'none',
  taking = 'open',
  onPress,
}: {
  readonly label: string;
  readonly reach?: Reach;
  readonly taking?: Taking;
  readonly onPress: () => void;
}) {
  return (
    <Press label={label} reach={reach} taking={taking} style={look.pill} onPress={onPress}>
      <span style={look.pillText}>{label}</span>
    </Press>
  );
}
