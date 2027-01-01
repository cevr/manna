/**
 * The live check of home's rules, as v2's probe tells it: the greeting, how
 * many of the home's icons loaded and which failed over each one drawn in
 * both schemes, the plan's counts, each list with its kind, icon and
 * caption and each plant's label, each single verse, how many lists, the
 * shelves Add verses offers, the verse a tap opened, and what Today would
 * show, one line each. It begins the session as home does; its one button
 * starts the first verse a tap could, and nothing else is written.
 */

import { useAtomSet, useAtomValue } from '@effect/atom-react';
import { Array as Arr, Option } from 'effect';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import { useEffect, useState } from 'react';

import { HOME_ICONS } from '~/home';
import type { Scheme } from '~/theme';

import { atoms } from '../live/app';
import { look, MARGIN } from '../ui/look';
import { Pill } from '../ui/Pill';
import { iconUrl } from './Icon';
import { readOf, shownOf } from './known';
import { iconLines, probeLines } from './probe-lines';

const SCHEMES: ReadonlyArray<Scheme> = ['light', 'dark'];

const ICONS = HOME_ICONS.flatMap((name) =>
  SCHEMES.map((scheme) => ({ key: `${name} ${scheme}`, src: iconUrl(name, scheme) })),
);

const Lines = ({ lines }: { readonly lines: ReadonlyArray<string> }) =>
  lines.map((line, index) => (
    <p key={index} style={look.body}>
      {line}
    </p>
  ));

export function HomeProbe() {
  const garden = AsyncResult.value(useAtomValue(atoms.gardenView));
  const session = AsyncResult.value(useAtomValue(atoms.sessionView));
  const greeting = AsyncResult.value(useAtomValue(atoms.greetingNow));
  const shown = shownOf({
    garden,
    session,
    greeting,
    passages: AsyncResult.value(useAtomValue(atoms.passagesView)),
    taught: AsyncResult.value(useAtomValue(atoms.taughtView)),
  });
  const begin = useAtomSet(atoms.beginSession);
  const start = useAtomSet(atoms.startHere);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const known = Option.all({ garden: readOf(garden), session, shown });
  const read = Option.isSome(readOf(garden));
  useEffect(() => {
    if (read) begin();
  }, [read, begin]);
  if (Option.isNone(known)) return <></>;
  const home = known.value.shown;
  const first = Arr.findFirst(
    [...home.singles, ...home.furrows.flatMap((furrow) => furrow.plants)],
    (plant) => home.starts(plant.reference),
  );
  return (
    <div
      data-testid="scroll"
      style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: `80px ${MARGIN}px` }}
    >
      <Lines
        lines={[
          'Home probe',
          `greeting ${home.greeting.words} ${home.greeting.icon}`,
          ...iconLines(ICONS.length, loaded, failed),
        ]}
      />
      <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {ICONS.map(({ key, src }) => (
          <img
            key={key}
            src={src}
            alt={`icon ${key}`}
            onLoad={() => setLoaded((keys) => new Set([...keys, key]))}
            onError={() => setFailed((keys) => new Set([...keys, key]))}
            style={{ width: 32, height: 32 }}
          />
        ))}
      </div>
      <Lines lines={probeLines(known.value)} />
      {Option.match(first, {
        onNone: () => <p style={look.body}>start none</p>,
        onSome: ({ reference }) => (
          <Pill label={`Start with ${reference}`} onPress={() => start(reference)} />
        ),
      })}
    </div>
  );
}
