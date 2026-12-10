/**
 * The player's button on the web, as v2's (`src/player/AccentButton.tsx`): a
 * fill in the button role with its title in `onButton`; pressed, the
 * theme's pressed fill under that fill's own text, so the label keeps AA.
 * Named by its label; a press runs it.
 */

import './player.css';

export interface AccentButtonProps {
  readonly title: string;
  readonly label: string;
  readonly onPress: () => void;
}

export function AccentButton({ title, label, onPress }: AccentButtonProps) {
  return (
    <button type="button" className="accent-button" aria-label={label} onClick={onPress}>
      {title}
    </button>
  );
}
