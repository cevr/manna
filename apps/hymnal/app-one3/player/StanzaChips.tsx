/**
 * A hymn's stanza choice in the player sheet, as v2's (`src/player/StanzaChips.tsx`):
 * the group `Stanzas`, a chip for each stanza (`Stanza <n>`, checked while
 * Play sings it, hint `Chooses whether Play sings this stanza`) and, once a
 * choice is made, an `All` chip (hint `Sings every stanza again`). A tap
 * tells `press` and turns its stanza as `toggle` says; the choice is kept
 * under the hymn's `stanzas.<n>` key. A hymn of one stanza draws no group.
 */

import { useAtom } from '@effect/atom-react';
import { Array as Arr, Option } from 'effect';
import { useMemo } from 'react';

import { plain, useCue } from '~/feel/cue';
import { hymnAt } from '~/hymns/hymns';
import { ALL, chosenOf, countOf, toggle } from '~/player/stanzas';

import { settings } from '../state/store';
import { useCappedTextSize } from '../ui/textSize';
import { Chip } from './Chip';
import { MOST_SCALE } from './scale';

export function StanzaChips({ number }: { readonly number: number }) {
  const count = useMemo(
    () =>
      Option.match(hymnAt(String(number)), {
        onNone: () => 0,
        onSome: (hymn) => countOf(hymn.sections),
      }),
    [number],
  );
  if (count < 2) return <></>;
  return <Chips number={number} count={count} />;
}

function Chips({ number, count }: { readonly number: number; readonly count: number }) {
  const [choice, setChoice] = useAtom(settings.stanzas(number));
  const cue = useCue();
  const heading = useCappedTextSize(13, MOST_SCALE);
  const chosen = chosenOf(choice, count);
  return (
    <div
      data-testid="stanzas"
      role="group"
      aria-label="Stanzas"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        paddingLeft: 16,
        paddingRight: 16,
      }}
    >
      <span
        aria-hidden
        className="stanzas-heading"
        style={{ fontSize: heading, textSizeAdjust: 'none' }}
      >
        Stanzas
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {Arr.range(1, count).map((stanza) => (
          <Chip
            key={stanza}
            testID={`stanza-${stanza}`}
            label={`Stanza ${stanza}`}
            hint="Chooses whether Play sings this stanza"
            checked={chosen.includes(stanza)}
            onPress={() => {
              cue(plain('press'));
              setChoice(toggle(choice, stanza, count));
            }}
          >
            {String(stanza)}
          </Chip>
        ))}
        {choice.length > 0 && (
          <Chip
            testID="stanzas-all"
            label="All"
            hint="Sings every stanza again"
            onPress={() => {
              cue(plain('press'));
              setChoice(ALL);
            }}
          >
            All
          </Chip>
        )}
      </div>
    </div>
  );
}
