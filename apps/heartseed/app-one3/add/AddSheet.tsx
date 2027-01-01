import { Pill } from '../ui/Pill';
import { Sheet } from '../ui/Sheet';

/** The Add verses sheet, a place for hs-add: its ways on and no more. */
export function AddSheet({
  onDone,
  onAny,
}: {
  readonly onDone: () => void;
  readonly onAny: () => void;
}) {
  return (
    <Sheet title="Add verses" onDone={onDone}>
      <Pill label="Any passage" reach="text" onPress={onAny} />
    </Sheet>
  );
}
