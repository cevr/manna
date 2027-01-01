import { useAtomValue } from '@effect/atom-react';
import { Effect, Option } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as AsyncResult from 'effect/reactivity/AsyncResult';
import * as Atom from 'effect/reactivity/Atom';
import { useSystemScheme, useUserScheme } from 'one';

import { APPEARANCE_KEY, appearanceOf, schemeOf } from '~/appearance';
import { face, theme } from '~/theme';

import { store } from '../live/store';
import { openedIn } from './App';
import { look, MARGIN } from './look';

/** The appearance key's text in the app's store, `none` when missing. */
const stored = Atom.make(
  KeyValueStore.KeyValueStore.pipe(
    Effect.flatMap((kv) => kv.get(APPEARANCE_KEY)),
    Effect.map((text) => Option.fromUndefinedOr(text)),
    Effect.provide(store),
  ),
);

/** What the live check of the look reads: the phone's own scheme, the appearance's text in the store, the scheme the window is held to, the scheme the screens are drawn in, its ground and the face, one line each. */
export function ThemeProbe() {
  const text = useAtomValue(stored);
  const live = useSystemScheme();
  const window = useUserScheme();
  const known = Option.flatten(AsyncResult.value(text));
  const choice = appearanceOf(Option.getOrUndefined(known));
  const system = (choice === 'system' && live) || openedIn;
  const scheme = schemeOf(choice, system);
  const said = AsyncResult.match(text, {
    onInitial: () => 'reading',
    onFailure: () => '<read failed>',
    onSuccess: ({ value }) => Option.getOrElse(value, () => 'none'),
  });
  const lines = [
    `system ${system}`,
    `stored ${said}`,
    `native ${window.value}`,
    `scheme ${scheme}`,
    `ground ${theme[scheme].ground}`,
    `face ${face}`,
  ];
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: `80px ${MARGIN}px` }}>
      {lines.map((line) => (
        <p key={line.split(' ')[0]} style={look.body}>
          {line}
        </p>
      ))}
    </div>
  );
}
