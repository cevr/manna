import type { JSX } from '@solidjs/web';
import { Effect } from 'effect';

import { Fetched, fetched } from '../parts/fetched.tsx';

/** The chart's view with its sheet and its records, which only a reader who opens the chart downloads. */
const view = fetched(Effect.tryPromise(() => import('./app.tsx')));

/** The chart, within what `children` puts about it once it is here. */
export const ChartPage = (props: { readonly children: (chart: JSX.Element) => JSX.Element }) => (
  <Fetched code={view}>{({ App: Chart }) => props.children(<Chart />)}</Fetched>
);
