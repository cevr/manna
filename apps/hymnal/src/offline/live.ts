import { Layer } from 'effect';
import { offlineLayer } from './cache';
import { downloadsOn } from './commands';
import { mediaLayer } from './media';
import { httpLayer } from './http';

export { Action, downloadsOn } from './commands';

const origin = () => {
  if (import.meta.env['DEV']) return import.meta.env['VITE_HYMNAL_RECORDINGS_ORIGIN'];
};
export const offlineLive = offlineLayer.pipe(
  Layer.provide(mediaLayer),
  Layer.provide(httpLayer(origin())),
);
export const { progress, send } = downloadsOn(offlineLive);
