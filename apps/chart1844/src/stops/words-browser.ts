import { Schema } from 'effect';
import * as Atom from 'effect/reactivity/Atom';

import { announced, arrivalOf, sentenceOf, type Arrival } from '../page/loader.ts';
import { stopText } from '../page/stop-text.ts';
import { StopFile, type StopWords } from '@manna/reckonings/stop-words';

const read = Schema.decodeUnknownOption(StopFile);

/** The words of the stop `id`, fetched when it is opened, or when the one before it is read. */
export const stopWords = Atom.family((id: string) =>
  Atom.make((get): Arrival<StopWords> => arrivalOf(get(stopText(id)), read)),
);

/** The words of a stop's live region while they are fetched. */
export const stopAnnouncement = Atom.family((id: string) =>
  announced(sentenceOf('the stop', stopWords(id))),
);
