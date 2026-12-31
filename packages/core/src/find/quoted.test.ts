import { describe, expect, it } from 'effect-bun-test';
import { Effect } from 'effect';

import { quotedVersesIn, standingLineIn } from './quoted.js';

const MATTHEW = 40024033;
const MARK = 41013029;
const JOHN = 43011035;
const LIGHT = 40005014;
const COMMAND = 2020013;
const TEND = 1002015;

const quotedIn = quotedVersesIn([
  {
    key: TEND,
    text: 'And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.',
  },
  { key: COMMAND, text: 'Thou shalt not kill.' },
  {
    key: LIGHT,
    text: 'Ye are the light of the world. A city that is set on an hill cannot be hid.',
  },
  {
    key: MATTHEW,
    text: 'when ye shall see all these things, know that it is near, even at the doors.',
  },
  {
    key: MARK,
    text: 'when ye shall see these things come to pass, know that it is nigh, even at the doors.',
  },
  { key: JOHN, text: 'Jesus wept.' },
]);

const keysIn = (text: string) => quotedIn(text).map(({ key }) => key);

describe('quotedVersesIn', () => {
  it.effect('reads a whole verse, a quotation that stands in a verse, or half a verse', () =>
    Effect.sync(() => {
      expect(keysIn('The law says, “Thou shalt not kill.”')).toEqual([COMMAND]);
      expect(keysIn('Christ says, “Ye are the light of the world.”')).toEqual([LIGHT]);
      expect(
        keysIn(
          '“Adam was to work: God put him into the garden of Eden to dress it and to keep it.”',
        ),
      ).toEqual([TEND]);
    }),
  );

  it.effect('reads no verse in a few of its words, in a verse of two, or outside the marks', () =>
    Effect.sync(() => {
      expect(keysIn('He is “the light of the world” to us.')).toEqual([]);
      expect(keysIn('“Jesus wept.”')).toEqual([]);
      expect(keysIn('Thou shalt not kill, he said.')).toEqual([]);
      expect(keysIn('“To dress it and to keep it was his work, as we have said.”')).toEqual([]);
    }),
  );

  it.effect(
    'joins no words across dots, and cites neither of two verses that share the words',
    () =>
      Effect.sync(() => {
        expect(keysIn('“Ye are the light ... of the world.”')).toEqual([]);
        expect(keysIn('It is “even at the doors, even at the doors.”')).toEqual([]);
        expect(keysIn('He said that “it is near, even at the doors.”')).toEqual([MATTHEW]);
      }),
  );

  it.effect(
    'tells a paper’s motto, printed issue after issue, from a verse quoted now and then',
    () =>
      Effect.sync(() => {
        const motto = '“Sanctify them through thy truth; thy word is truth.”';
        const issues = Array.from(
          { length: 5 },
          (_, at) => `${motto} BATTLE CREEK, MAY ${at}, 1855`,
        );
        const heading = '“Here is the patience of the saints.”';
        const isStanding = standingLineIn([...issues, heading, heading]);
        expect(issues.map(isStanding)).toEqual(issues.map(() => true));
        expect(isStanding(heading)).toBe(false);
        expect(isStanding(`${motto} ${'So he prayed for us all. '.repeat(6)}`)).toBe(false);
        expect(isStanding(`${motto} And again, ${heading}`)).toBe(false);
      }),
  );

  it.effect('gives a verse once, where its words first start', () =>
    Effect.sync(() => {
      const text = 'We read, “Thou shalt not kill.” Again, “Thou shalt not kill.”';
      expect(quotedIn(text)).toEqual([{ key: COMMAND, at: text.indexOf('Thou') }]);
    }),
  );
});
