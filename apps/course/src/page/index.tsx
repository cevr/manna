import { home } from 'virtual:course-site';

import { RegistryProvider } from '@manna/atom-solid';
import { layerBrowser } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { render } from '@solidjs/web';
import { Option, Schema } from 'effect';

import { Home } from '../content/schema.ts';
import { App } from './app.tsx';
import './styles.css';

const root = Option.fromNullishOr(document.getElementById('root'));
if (Option.isSome(root)) {
  const course = Schema.decodeSync(Home)(home);
  render(
    () => (
      <RegistryProvider initialValues={[[UrlAtom.layer, layerBrowser()]]}>
        <App home={course} />
      </RegistryProvider>
    ),
    root.value,
  );
}
