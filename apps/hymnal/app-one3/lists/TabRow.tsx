/**
 * The home list's tabs, a row that scrolls sideways (`role="tablist"`), as
 * v2's (`src/home/TabRow.tsx`): each tab a button named by its tab, the one
 * in use filled (`--selected`) under ink words, the others in the accent
 * and faded while pressed. A press on another tab gives the `tab` cue and
 * chooses it (`chooseTab`). Its type grows with the reader's text size
 * (`scale`), and so does the row's height (`tabRowHeight`).
 */

import { Scroll } from 'one/ui';
import type { Value } from 'one/values';

import { useCue } from '~/feel/cue';
import type { TabName } from '~/home/tabs';

import { PressArea } from '../ui/Press';
import './lists.css';
import { tabLine, tabMargin, tabPadding } from './look';
import { chooseTab } from './moves';

export function TabRow({
  names,
  selected,
  onSelect,
  scale,
  slide,
}: {
  readonly names: ReadonlyArray<TabName>;
  readonly selected: TabName;
  readonly onSelect: (name: TabName) => void;
  readonly scale: number;
  /** The tabs' slide inside the row: the pinned copy's alone. */
  readonly slide?: Value<number>;
}) {
  const tell = useCue();
  return (
    <Scroll axis="x" showsHorizontalScrollIndicator={false} style={{ width: '100%' }}>
      <div
        role="tablist"
        {...(slide && { motion: { translateY: slide } })}
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: 8,
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: tabMargin,
          paddingBottom: tabMargin,
        }}
      >
        {names.map((name) => {
          const chosen = name === selected;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={chosen}
              aria-label={name}
              className={(chosen && 'tab tab-chosen') || 'tab'}
              onClick={() => chooseTab(tell, selected, name, onSelect)}
              style={{
                margin: 0,
                borderWidth: 0,
                padding: 0,
                borderRadius: 16,
                backgroundColor: (chosen && 'var(--selected)') || 'transparent',
                color: (chosen && 'var(--ink)') || 'var(--accent)',
                fontFamily: 'inherit',
                fontSize: 15 * scale,
                lineHeight: `${Math.ceil(tabLine * scale)}px`,
                fontWeight: 600,
                textSizeAdjust: 'none',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <PressArea
                look={(chosen && 'none') || 'fade'}
                style={{
                  paddingLeft: 12,
                  paddingRight: 12,
                  paddingTop: tabPadding,
                  paddingBottom: tabPadding,
                }}
              >
                {name}
              </PressArea>
            </button>
          );
        })}
      </div>
    </Scroll>
  );
}
