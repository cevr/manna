import { look } from './look';
import { Press } from './Press';
import type { Look, Taking } from './touch';

/** A row: a label across the page that fills while pressed, with no dim. */
export function Row({
  label,
  fill = 'hearing',
  taking = 'open',
  onPress,
}: {
  readonly label: string;
  readonly fill?: Extract<Look, 'hearing' | 'card'>;
  readonly taking?: Taking;
  readonly onPress: () => void;
}) {
  return (
    <Press label={label} look={fill} taking={taking} style={look.row} onPress={onPress}>
      <span style={look.rowText}>{label}</span>
    </Press>
  );
}
