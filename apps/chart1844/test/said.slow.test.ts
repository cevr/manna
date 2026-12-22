import { Schema } from 'effect';
import { expect, test } from 'bun:test';

import { events } from '../src/data/events/index.ts';
import { landmarks } from '../src/data/landmarks/index.ts';
import * as record from '../src/data/lives/index.ts';
import { hasWord } from '../src/data/lives/said.ts';

const printed = Schema.encodeUnknownSync(Schema.fromJsonString(Schema.Unknown));
const parsed = Schema.decodeSync(Schema.fromJsonString(Schema.String));
/** Every sentence, verse and name the record holds, keys and ids among them. */
const texts = [
  ...new Set(
    [...printed([Object.values(record), events, landmarks]).matchAll(/"(?:[^"\\]|\\.)*"/g)].map(
      ([text]) => parsed(text),
    ),
  ),
];
const names = [
  ...new Set(
    texts.flatMap((text) =>
      [...text.matchAll(/\p{Lu}[\p{L}\p{N}'’]*/gu)].flatMap(([word]) => {
        const bare = word.replace(/['’]s?$/, '');
        return [bare, bare.replace(/s$/, ''), bare.toUpperCase()];
      }),
    ),
  ),
].filter((name) => name !== '');

test('every name of the record is found in every sentence and verse of it just where the regular expression finds it', () => {
  expect(names.length).toBeGreaterThan(500);
  expect(texts.length).toBeGreaterThan(1000);
  const apart = names.flatMap((name) => {
    const form = new RegExp(`(^|[^\\p{L}])${name}(s|['’]s|['’])?(?![\\p{L}])`, 'u');
    return texts
      .filter((text) => form.test(text) !== hasWord(text, name))
      .map((text) => `${name}: ${text}`);
  });
  expect(apart).toEqual([]);
});
