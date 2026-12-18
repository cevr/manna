import { RegistryProvider } from '@manna/atom-solid';
import { layerBrowser } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { render } from '@solidjs/web';
import { Option } from 'effect';

import { App } from './app.tsx';
import { layerEmbedded } from './location-embed.ts';
import './styles.css';

/** The page's address: the browser's own, or one kept in memory when the page is embedded in another. */
const locationOf = (host: HTMLElement) => {
  if ('embed' in host.dataset) return layerEmbedded('/');
  return layerBrowser({ scrollRestoration: 'manual' });
};

const root = Option.fromNullishOr(document.getElementById('root'));
if (Option.isSome(root))
  render(
    () => (
      <RegistryProvider initialValues={[[UrlAtom.layer, locationOf(root.value)]]}>
        <App />
      </RegistryProvider>
    ),
    root.value,
  );
