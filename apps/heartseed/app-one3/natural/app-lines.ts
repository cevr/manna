/** The app's own natural voice as the probe tells it: its download, its fuse, the reader's choice and the line Settings shows under Voice, one line each. */

import { Option } from 'effect';

import { lineOf, type NaturalView } from '~/natural/state';

export const appLines = (seen: Option.Option<NaturalView>): ReadonlyArray<string> =>
  Option.match(seen, {
    onNone: () => ['app unread'],
    onSome: (view) => [
      `app ${view.download._tag}`,
      `fuse ${view.fuse}`,
      `choice ${view.choice}`,
      `line ${Option.match(lineOf(view), { onNone: () => 'none', onSome: ({ text }) => text })}`,
    ],
  });
