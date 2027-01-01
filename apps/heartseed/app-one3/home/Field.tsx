/**
 * Home as it is drawn. Above the scroll stand the greeting and the Today
 * card, so what starts the day is always on the screen; in the scroll, the
 * heading with the days sown and the harvest, the lists, the single verses,
 * Add a list or its limit, and the rows to Settings and the welcome. While
 * a single verse's remove is pending no other control takes a press, and
 * Add a list is not offered.
 */

import { useState } from 'react';

import { LIMIT_LINE } from '~/chooser';
import { harvestText, sownText } from '~/field';
import { REPLAY } from '~/first/words';
import { heldCount, MOST_PASSAGES, type PassagesView, type Range } from '~/passages';
import type { Scheme } from '~/theme';

import { Tip, Tips } from '../first/Tips';
import { Singles } from '../singles/Singles';
import { look } from '../ui/look';
import { Press } from '../ui/Press';
import type { Taking } from '../ui/touch';
import { Card } from './Card';
import { Control } from './Control';
import { Furrows } from './Furrows';
import { Icon } from './Icon';
import { KeptScroll } from './KeptScroll';
import type { Shown } from './known';
import { styles } from './styles';

/** What the foot of the lists offers over read passages: Add a list, or at the limit the line that says so; nothing over unread ones. */
function AddList({
  passages,
  tips,
  scheme,
  onAdd,
}: {
  readonly passages: PassagesView;
  readonly tips: boolean;
  readonly scheme: Scheme;
  readonly onAdd: () => void;
}) {
  if (passages._tag === 'Unread') return <></>;
  if (heldCount(passages) >= MOST_PASSAGES) return <p style={styles.limit}>{LIMIT_LINE}</p>;
  return (
    <div style={styles.lists}>
      <Control
        label="Add a list"
        pending={false}
        icon={<Icon name="add" scheme={scheme} size={22} />}
        onPress={onAdd}
      />
      {tips && <Tip n={3} />}
    </div>
  );
}

/** A row at home's end: a card the width of the field, its label and a chevron. */
function EndRow({
  label,
  taking,
  onPress,
}: {
  readonly label: string;
  readonly taking: Taking;
  readonly onPress: () => void;
}) {
  return (
    <Press label={label} taking={taking} style={styles.endRow} onPress={onPress}>
      <span style={styles.endText}>{label}</span>
      <span aria-hidden style={styles.endText}>
        ›
      </span>
    </Press>
  );
}

/** Home's ways on: to Today, to a verse's start, to the Add sheet, to Settings, to the welcome, out of the tips, and to a list's page. */
export interface FieldWays {
  readonly onToday: () => void;
  readonly onStart: (verse: string) => void;
  readonly onUproot: (range: Range) => Promise<string>;
  readonly onAdd: () => void;
  readonly onSettings: () => void;
  readonly onHow: () => void;
  readonly onGotIt: () => void;
  readonly onOpen: (id: string) => void;
}

/** What home is drawn from: what it shows, the scheme of its icons, whether its tips stand, and where it was scrolled to. */
export interface FieldProps extends FieldWays {
  readonly shown: Shown;
  readonly scheme: Scheme;
  readonly tips: boolean;
  readonly scrolled: number;
  readonly onScrolled: (offset: number) => void;
}

/** Home, held while its single verses say a remove is pending. */
export function Field(props: FieldProps) {
  const [removing, setRemoving] = useState(false);
  return <Layout {...props} removing={removing} onPending={setRemoving} />;
}

/** Home drawn whole, its controls taking a press or, while `removing`, none. */
export function Layout({
  shown,
  scheme,
  tips,
  scrolled,
  onScrolled,
  removing,
  onPending,
  ...ways
}: FieldProps & {
  readonly removing: boolean;
  readonly onPending: (pending: boolean) => void;
}) {
  const taking = (removing && 'held') || 'open';
  const onPlant = (reference: string) => {
    if (shown.starts(reference)) ways.onStart(reference);
  };
  return (
    <div style={styles.screen}>
      <div style={styles.top}>
        <div data-testid="greeting" style={styles.greeting}>
          <Icon name={shown.greeting.icon} scheme={scheme} size={28} />
          <p style={styles.greetingText}>{shown.greeting.words}</p>
        </div>
        <Card card={shown.card} pending={removing} onToday={ways.onToday} onStart={ways.onStart} />
        {tips && <Tip n={1} />}
      </div>
      <KeptScroll scrolled={scrolled} onScrolled={onScrolled}>
        <div style={styles.head}>
          <h1 style={look.title}>Your field</h1>
          <p style={styles.summary}>{sownText(shown.field.sown)}</p>
          <p style={styles.summary}>{harvestText(shown.field.harvest)}</p>
        </div>
        <p style={styles.label}>Lists</p>
        <div style={styles.rows}>
          <Furrows
            furrows={shown.furrows}
            taking={taking}
            onPlant={onPlant}
            onOpen={ways.onOpen}
            underFirst={tips && <Tip n={2} />}
          />
          <Singles
            singles={shown.singles}
            onPlant={onPlant}
            onUproot={ways.onUproot}
            onPending={onPending}
          />
        </div>
        {!removing && (
          <AddList passages={shown.passages} tips={tips} scheme={scheme} onAdd={ways.onAdd} />
        )}
        <div style={styles.ends}>
          <EndRow label="Settings" taking={taking} onPress={ways.onSettings} />
          <EndRow label={REPLAY.how} taking={taking} onPress={ways.onHow} />
        </div>
      </KeptScroll>
      {tips && (
        <div style={styles.foot}>
          <Tips onGotIt={ways.onGotIt} />
        </div>
      )}
    </div>
  );
}
