/**
 * A switch labelled `label` on a phone, as v2's React Native `Switch`: the
 * system's; disabled (and so marked) when told. The web's is `Switch.web.tsx`.
 */

import { Switch as SystemSwitch } from 'one/ui';

export function Switch({
  label,
  checked,
  disabled,
  onChange,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <SystemSwitch.Root
      aria-label={label}
      aria-disabled={disabled}
      checked={checked}
      disabled={disabled}
      onCheckedChange={onChange}
    >
      <SystemSwitch.Thumb />
    </SystemSwitch.Root>
  );
}
