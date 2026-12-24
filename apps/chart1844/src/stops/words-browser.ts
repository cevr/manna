import { Option, Schema } from 'effect';
import * as Atom from 'effect/reactivity/Atom';
import addresses from 'virtual:stop-files';

import { announced, arrivalOf, onDemand, sentenceOf } from '../page/loader.ts';
import { StopFile, stopFileOf } from './words.ts';

const stopFile = onDemand('stop', new Map(addresses), Schema.decodeUnknownOption(StopFile));

/** The words of the stop `id`, fetched when it is opened, or when the one before it is read. */
export const stopWords = Atom.family((id: string) => stopFile(stopFileOf(id)));

/** The words of a stop's live region while they are fetched. */
export const stopAnnouncement = Atom.family((id: string) =>
  announced(
    sentenceOf(
      'the stop',
      Atom.make((get) => arrivalOf(get(stopWords(id)), Option.some)),
    ),
  ),
);
