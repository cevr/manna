import { front } from 'virtual:course-front';

import { RegistryProvider } from '@manna/atom-solid';
import { layerBrowser } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { render } from '@solidjs/web';
import { Option, Schema } from 'effect';

import { Front } from '../content/schema.ts';
import { App } from './app.tsx';
import './styles.css';

const root = Option.fromNullishOr(document.getElementById('root'));
if (Option.isSome(root)) {
  const page = Schema.decodeSync(Front)(front);
  render(
    () => (
      <RegistryProvider initialValues={[[UrlAtom.layer, layerBrowser()]]}>
        <App front={page} />
      </RegistryProvider>
    ),
    root.value,
  );
}
