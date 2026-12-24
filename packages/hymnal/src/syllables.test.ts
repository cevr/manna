import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem } from 'effect';
import { describe, expect, it } from 'effect-bun-test';

import * as Syllables from './syllables.js';

const cuts = (words: string) =>
  words.split(' ').map((word) => {
    const [count = 1] = Syllables.counts(word);
    return Syllables.split(word, count).join('-');
  });

describe('Syllables.counts', () => {
  it.effect('counts a -cy the dictionary lacks from its -ce, so radiancy may be ra-dian-cy', () =>
    Effect.sync(() => {
      expect(['radiancy', 'Radiancy,'].map((w) => Syllables.counts(w))).toEqual([
        [4, 3],
        [4, 3],
      ]);
      expect(Syllables.split('radiancy', 3)).toEqual(['ra', 'dian', 'cy']);
    }),
  );

  it.effect('counts as sung, the likeliest first', () =>
    Effect.sync(() => {
      expect(Syllables.counts('Almighty,')).toEqual([3]);
      expect(Syllables.counts('Hallelujah!')).toEqual([4]);
      expect(Syllables.counts('fire')).toEqual([2, 1]);
      expect(Syllables.counts('our')).toEqual([2, 1]);
      expect(Syllables.counts('glorious')).toEqual([3, 2]);
      expect(Syllables.counts('every')).toEqual([3, 2]);
      expect(Syllables.counts('us')).toEqual([1]);
      expect(Syllables.counts('blessed')).toEqual([1, 2]);
      expect(Syllables.counts('saved')).toEqual([1]);
      expect(Syllables.counts('promised')).toEqual([2]);
      expect(Syllables.counts('lovèd')).toEqual([1, 2]);
      expect(Syllables.counts('—')).toEqual([]);
    }),
  );

  it.effect(
    'lets an unstressed vowel between a consonant and a vowel go unsung, the tune choosing',
    () =>
      Effect.sync(() => {
        expect(
          ['heavenly', 'wanderers', 'conquering', 'reverence', 'victory', 'every'].map((w) =>
            Syllables.counts(w),
          ),
        ).toEqual([
          [3, 2],
          [3, 2],
          [3, 2],
          [3, 2],
          [3, 2],
          [3, 2],
        ]);
        expect(
          ['leaven', 'beautiful', 'Almighty', 'forever', 'adoration', 'resurrection'].map((w) =>
            Syllables.counts(w),
          ),
        ).toEqual([[2], [3], [3], [3], [4], [4]]);
        expect(
          ["Calvary's", "victory's", "power's", "heav'nly"].map((w) => Syllables.counts(w)),
        ).toEqual([[3, 2], [2], [2, 1], [2]]);
      }),
  );

  it.effect(
    'sings abraham in two or three, a sung form the hymnal prints, and keeps the words near it in sound whole',
    () =>
      Effect.sync(() => {
        expect(['Abraham', "Abraham's"].map((w) => Syllables.counts(w))).toEqual([
          [3, 2],
          [3, 2],
        ]);
        expect(Syllables.withoutSyncope('Abraham')).toEqual([3]);
        expect(
          [
            'alcohol',
            'Idaho',
            'Omaha',
            'tomahawk',
            'adoration',
            'resurrection',
            'disarrayed',
            'glorify',
          ].map((w) => Syllables.counts(w)),
        ).toEqual([[3], [3], [3], [3], [4], [4], [3], [3]]);
      }),
  );

  it.effect('holds every sung form the hymnal prints to a word of its text', () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const text = yield* fs.readFileString(
        new URL('../data/source-text.json', import.meta.url).pathname,
      );
      const words = new Set(text.toLowerCase().match(/[a-z]+/g) ?? []);
      expect([...Syllables.SUNG_FEWER].filter((word) => !words.has(word))).toEqual([]);
    }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect('tells a dropped vowel from vowels run together, so the aligner asks more of it', () =>
    Effect.sync(() => {
      expect(
        ['heavenly', 'wanderers', 'memory', 'exploration', "Calvary's", 'glorious', 'power'].map(
          (w) => Syllables.withoutSyncope(w),
        ),
      ).toEqual([[3], [3], [3], [4], [3], [3, 2], [2, 1]]);
      expect(
        ['Calvary,', 'heavenly', 'passed'].map((w) => Syllables.sungWithoutSyncope(w)),
      ).toEqual([[3], [3], [1, 2]]);
    }),
  );

  it.effect("counts the hymnal's elisions, archaic endings and compounds", () =>
    Effect.sync(() => {
      expect(
        ["o'er", 'e’er', "whate'er", "heav'n", "heav'nly", "vict'ry", "thro'"].map((w) =>
          Syllables.counts(w),
        ),
      ).toEqual([[1], [1], [2], [1], [2], [2], [1]]);
      expect(
        ['reigneth', 'abideth', 'didst', 'Redeemer', 'forevermore', 'Saviour'].map(
          (w) => Syllables.counts(w)[0],
        ),
      ).toEqual([2, 3, 1, 3, 4, 2]);
    }),
  );
});

describe('Syllables.counts, as the page sings', () => {
  it.effect(
    'counts a word a page sings in fewer, an elided -ed, and each part of a hyphened word',
    () =>
      Effect.sync(() => {
        expect(Syllables.counts('heaven')).toEqual([2, 1]);
        expect(Syllables.counts('given;')).toEqual([2, 1]);
        expect(Syllables.counts("ope'd")).toEqual([1]);
        expect(Syllables.counts('Self-fed,')).toEqual([2]);
        expect(Syllables.counts('broken-hearted')).toEqual([4]);
        expect(Syllables.counts('heaven-drawn')).toEqual([3, 2]);
        expect(Syllables.counts('hasteneth')).toEqual([3, 2]);
      }),
  );
});

describe('Syllables.sungCounts', () => {
  it.effect(
    'gives a word that may hold an unmarked -ed one note more, as the aligner lays it',
    () =>
      Effect.sync(() => {
        expect(Syllables.sungCounts('Challenged')).toEqual([2, 3]);
        expect(Syllables.sungCounts('saved')).toEqual([1, 2]);
        expect(Syllables.sungCounts('promised')).toEqual([2, 3]);
        expect(Syllables.sungCounts('blessed')).toEqual([1, 2]);
        expect(Syllables.sungCounts('naked')).toEqual([2]);
        expect(Syllables.sungCounts('wounded')).toEqual(Syllables.counts('wounded'));
        expect(Syllables.sungCounts('—')).toEqual([]);
      }),
  );
});

describe('Syllables.endsOnAmen', () => {
  it.effect('reads an Amen whole or broken for singing, and no other word', () =>
    Effect.sync(() => {
      const ends = (text: string) => Syllables.endsOnAmen(text.split(' / '));
      for (const text of ['Amen.', 'AMEN!”', 'A-men.', 'A - men.', 'A–men!', 'Ah-men.'])
        expect([text, ends(`Praise Him. ${text}`)]).toEqual([text, true]);
      for (const text of [
        'Carmen.',
        'women.',
        'Ah, men.',
        'ah men',
        'A men.',
        'Praise a men.',
        'A / men.',
        'a. Men',
        "a men's",
        'Amen to Him.',
      ])
        expect([text, ends(`Praise Him. ${text}`)]).toEqual([text, false]);
    }),
  );
});

describe('Syllables.split, hyphened words and -led', () => {
  it.effect(
    'cuts a hyphened word part by part, each part its share of the count, a consonant-l stem before -ed, and a stem sung short before its ending as printed',
    () =>
      Effect.sync(() => {
        expect(Syllables.split('Self-fed,', 2)).toEqual(['Self-', 'fed,']);
        expect(Syllables.split('heaven-drawn', 2)).toEqual(['heaven-', 'drawn']);
        expect(Syllables.split('heaven-drawn', 3)).toEqual(['heav', 'en-', 'drawn']);
        expect(Syllables.split('broken-hearted', 4)).toEqual(['bro', 'ken-', 'heart', 'ed']);
        expect(Syllables.split('troubled', 2)).toEqual(['trou', 'bled']);
        expect(Syllables.split('trembled', 2)).toEqual(['trem', 'bled']);
        expect(Syllables.split('hasteneth', 2)).toEqual(['has', 'teneth']);
        expect(Syllables.split('hastening', 2)).toEqual(['has', 'tening']);
        expect(Syllables.split('heavenly', 2)).toEqual(['heaven', 'ly']);
      }),
  );
});

describe('Syllables.split', () => {
  it.effect('cuts a vowel pair the count sounds apart where the page does', () =>
    Effect.sync(() => {
      expect(
        cuts('beyond royal joyous Israel science Messiah relying undying loyal voyage Deity'),
      ).toEqual([
        'be-yond',
        'roy-al',
        'joy-ous',
        'Is-ra-el',
        'sci-ence',
        'Mes-si-ah',
        're-ly-ing',
        'un-dy-ing',
        'loy-al',
        'voy-age',
        'De-i-ty',
      ]);
    }),
  );

  it.effect(
    'cuts every word of the text whose count needs a sounded pair into that many pieces',
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const text = yield* fs.readFileString(
          new URL('../data/source-text.json', import.meta.url).pathname,
        );
        const groups = (word: string) => {
          const letters = word.toLowerCase();
          const found = letters.match(/[aeiouy]+/g)?.length ?? 0;
          return found > 1 && /[^aeiouy]e$/.test(letters) && !/[^aeiouy]le$/.test(letters)
            ? found - 1
            : found;
        };
        const words = [...new Set(text.replace(/\\[nrt]/g, ' ').match(/[A-Za-z]+/g) ?? [])].filter(
          (word) => /ia|ie|ae|ei|[aeiou]y[aeiou]|yi/i.test(word),
        );
        const short = words.flatMap((word) => {
          const count = Math.max(1, ...Syllables.sungCounts(word));
          const pieces = Syllables.split(word, count);
          const whole = pieces.join('') === word && pieces.every((p) => /[aeiouy]/i.test(p));
          return count > groups(word) && (pieces.length !== count || !whole)
            ? [`${word} ${count}: ${pieces.join('-')}`]
            : [];
        });
        expect(words.length).toBeGreaterThan(100);
        expect(short).toEqual([]);
      }).pipe(Effect.provide(BunServices.layer)),
  );

  it.effect('keeps an "-ed" the text does not mark with its word, and cuts one it marks', () =>
    Effect.sync(() => {
      expect(cuts('That saved a wretch')).toEqual(['That', 'saved', 'a', 'wretch']);
      expect(Syllables.split('lovèd', 2)).toEqual(['lov', 'èd']);
    }),
  );

  it.effect("cuts a word between its parts and at the print's syllables", () =>
    Effect.sync(() => {
      expect(cuts('footsteps foursquare sometimes henceforth foretaste awesome')).toEqual([
        'foot-steps',
        'four-square',
        'some-times',
        'hence-forth',
        'fore-taste',
        'awe-some',
      ]);
      expect(cuts('upon Savior within without little shepherd precious')).toEqual([
        'up-on',
        'Sav-ior',
        'with-in',
        'with-out',
        'lit-tle',
        'shep-herd',
        'pre-cious',
      ]);
      expect(cuts('leader wounded hiding golden battle')).toEqual([
        'lead-er',
        'wound-ed',
        'hid-ing',
        'gold-en',
        'bat-tle',
      ]);
    }),
  );

  it.effect('cuts words as a hymnal prints them', () =>
    Effect.sync(() => {
      expect(cuts('Praise to the Lord, the Almighty, the King of creation!')).toEqual([
        'Praise',
        'to',
        'the',
        'Lord,',
        'the',
        'Al-might-y,',
        'the',
        'King',
        'of',
        'cre-a-tion!',
      ]);
      expect(cuts('wondrously reigneth sustaineth singing Redeemer faithfulness')).toEqual([
        'won-drous-ly',
        'reign-eth',
        'sus-tain-eth',
        'sing-ing',
        'Re-deem-er',
        'faith-ful-ness',
      ]);
      expect(cuts('Father mother every forevermore holy honor angel Alleluia')).toEqual([
        'Fa-ther',
        'moth-er',
        'ev-er-y',
        'for-ev-er-more',
        'ho-ly',
        'hon-or',
        'an-gel',
        'Al-le-lu-ia',
      ]);
      expect(cuts('around water sustain master')).toEqual([
        'a-round',
        'wa-ter',
        'sus-tain',
        'mas-ter',
      ]);
      expect(cuts('adoration victory harvest courses changes')).toEqual([
        'ad-o-ra-tion',
        'vic-to-ry',
        'har-vest',
        'cours-es',
        'chang-es',
      ]);
      expect(cuts("heav'nly vict'ry whate'er th'eternal")).toEqual([
        "heav'n-ly",
        "vic-t'ry",
        "what-e'er",
        "th'e-ter-nal",
      ]);
    }),
  );

  it.effect(
    'cuts into fewer pieces as a word is sung shorter, and holds a word it cannot cut',
    () =>
      Effect.sync(() => {
        expect(Syllables.split('glorious', 2)).toEqual(['glo', 'rious']);
        expect(Syllables.split('every', 2)).toEqual(['ev', 'ery']);
        expect(Syllables.split('"Holy,', 2)).toEqual(['"Ho', 'ly,']);
        expect(Syllables.split('fire', 2)).toEqual(['fire']);
        expect(Syllables.split('blessed', 2)).toEqual(['bless', 'ed']);
      }),
  );
});

describe('Syllables.stresses', () => {
  it.effect('marks stressed syllables from the dictionary, a stem, or a weak word', () =>
    Effect.sync(() => {
      expect(Syllables.stresses('afar,', 2)).toEqual([false, true]);
      expect(Syllables.stresses('Alleluia!', 4)).toEqual([true, false, true, false]);
      expect(Syllables.stresses('reigneth', 2)).toEqual([true, false]);
      expect(Syllables.stresses('glorious', 3)).toEqual([true, false, false]);
      expect([Syllables.stresses('the', 1), Syllables.stresses('Lord', 1)]).toEqual([
        [false],
        [true],
      ]);
      expect(Syllables.stresses('glorious', 2)).toBeUndefined();
    }),
  );
});
