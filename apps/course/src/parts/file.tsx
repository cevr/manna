/* oxlint-disable effect/noTernary, effect/noNullish -- JSX: `Show` narrows by undefined, and a render branch reads plainest as a ternary. */
import { useAtomSet, useAtomValue } from '@manna/atom-solid';
import { type JSX, Show } from '@solidjs/web';

import type { SiteFile } from '../content/schema.ts';
import { fileAtom } from './files.ts';

/** A served file, given to `children` once it is here, with the wait and the failure told in its place. */
export const File = <K extends SiteFile['_tag']>(props: {
  readonly name: string;
  readonly kind: K;
  readonly children: (file: Extract<SiteFile, { readonly _tag: K }>) => JSX.Element;
}) => {
  const state = useAtomValue(() => fileAtom(props.name));
  const send = useAtomSet(() => fileAtom(props.name));
  const isKind = (file: SiteFile): file is Extract<SiteFile, { readonly _tag: K }> =>
    file._tag === props.kind;
  const ready = () => {
    const now = state();
    return now._tag === 'Ready' && isKind(now.file) ? now.file : undefined;
  };
  return (
    <Show
      when={ready()}
      keyed
      fallback={
        <Show when={state()._tag === 'Failed'} fallback={<p role="status">Loading…</p>}>
          <div role="alert" class="failed">
            <p>This part did not load. Check the connection, then try again.</p>
            <button type="button" onClick={() => send('again')}>
              Try again
            </button>
          </div>
        </Show>
      }
    >
      {(file) => props.children(file)}
    </Show>
  );
};
