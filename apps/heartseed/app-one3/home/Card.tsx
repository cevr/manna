import { Option } from 'effect';

import type { TodayCard } from '~/home/today';

import { Control } from './Control';
import { styles } from './styles';

/** What the Today card needs: what it says and offers, whether a remove is pending, and its two ways on. */
export interface CardProps {
  readonly card: TodayCard;
  readonly pending: boolean;
  readonly onToday: () => void;
  readonly onStart: (verse: string) => void;
}

/** The card's one button, by its action. */
function Action({ card: { action }, pending, onToday, onStart }: CardProps) {
  if (action._tag === 'Start')
    return <Control label="Start" strong pending={pending} onPress={onToday} />;
  if (action._tag === 'PracticeAnyway')
    return (
      <Control
        label="Practice anyway"
        strong
        pending={pending}
        onPress={() => onStart(action.verse)}
      />
    );
  return <></>;
}

/** The Today card: its lines once a plan is made and its one button when it offers one; nothing when it holds neither. */
export function Card(props: CardProps) {
  const { headline, parts, action } = props.card;
  if (Option.isNone(headline) && action._tag === 'None') return <></>;
  return (
    <div data-testid="today-card" style={styles.card}>
      {Option.isSome(headline) && <p style={styles.headline}>{headline.value}</p>}
      {Option.isSome(parts) && <p style={styles.parts}>{parts.value}</p>}
      <Action {...props} />
    </div>
  );
}
