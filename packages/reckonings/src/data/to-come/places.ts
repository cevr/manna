import type { MapPoint } from '../../schema.ts';

/** A point of the map from the coordinates English Wikipedia gives for the place's own article. */
const point = (name: string, latitude: number, longitude: number, article: string): MapPoint => ({
  name,
  latitude,
  longitude,
  reference: `https://en.wikipedia.org/wiki/${article}`,
});

export const UNITED_STATES = point('The United States', 40, -100, 'United_States');
export const CONSTANTINOPLE = point('Constantinople', 41.0125, 28.98, 'Constantinople');
export const JERUSALEM = point('Jerusalem', 31.7789, 35.2256, 'Jerusalem');
export const PALESTINE = point('Palestine', 31, 35, 'Palestine_(region)');
export const MOUNT_OF_OLIVES = point('The Mount of Olives', 31.7783, 35.2439, 'Mount_of_Olives');
