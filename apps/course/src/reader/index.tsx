import { front } from 'virtual:course-front';

import { RegistryProvider } from '@manna/atom-solid';
import { layerBrowser } from '@manna/url-state';
import * as UrlAtom from '@manna/url-state/atom';
import { render } from '@solidjs/web';
import { Effect, Option, Schema } from 'effect';

import { Front } from '../content/schema.ts';
import { App } from './app.tsx';
import { chosenFace, setFace } from './face.ts';
import './styles.css';

const root = Option.fromNullishOr(document.getElementById('root'));
if (Option.isSome(root)) {
  const page = Schema.decodeSync(Front)(front);
  const draw = Effect.sync(() =>
    render(
      () => (
        <RegistryProvider
          initialValues={[[UrlAtom.layer, layerBrowser({ scrollRestoration: 'manual' })]]}
        >
          <App front={page} />
        </RegistryProvider>
      ),
      root.value,
    ),
  );
  Effect.runFork(Effect.andThen(setFace(chosenFace()), draw));
}
