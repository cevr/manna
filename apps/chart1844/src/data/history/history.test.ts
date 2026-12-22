import * as BunServices from '@effect/platform-bun/BunServices';
import { Effect, FileSystem, Option, Path, Schema, Struct } from 'effect';
import { describe, expect, test } from 'bun:test';

import { sourcesDir } from '../../corpus.ts';
import { paragraphsOf, quotedIn } from '../../sources.ts';
import { chartElements, periods, works } from '../index.ts';
import { events } from '../events/index.ts';
import { landmarks } from '../landmarks/index.ts';
import { lineOf, present, unless } from '../lives/check.ts';
import { reviewedBesides } from './beside.ts';
import { copied, givesYear, strayClauses, uncarried, yearsIn } from './carried.ts';
import { recordsByChapter } from './chapters.ts';
import {
  besideAt,
  besides,
  cited,
  expoundedIn,
  meetings,
  misread,
  namedAt,
  oneName,
  placesOf,
  versesGiven,
  versesSaid,
  withinThirty,
} from './check.ts';
import { readFragments } from './fragments.ts';
import { digestOf, GroundsFile, PagesFile, YearsFile } from './grounds.ts';
import { coverage, history, namedWriters } from './index.ts';
import { leftOut } from './leftout.ts';
import { passages } from './passages.ts';
import { addressOf, Chapters, ReadPages } from './reads.ts';
import { historyWorks } from './works.ts';
import {
  datedAt,
  disputedYears,
  isScripture,
  laysFigure,
  otherEvents,
  otherFigures,
  sameEvents,
  saysWhose,
  sourceOf,
} from './witness.ts';
import { HistoryRecord, Mention, Prophecy } from './schema.ts';

// oxlint-disable-next-line effect/noAsyncFunction -- read once at module evaluation, so no case pays the read inside its time limit (film/no-lazy-test-fixture)
const { corpus, reads, kjv, grounds, pages, years } = await Effect.runPromise(
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const quoted = [
      ...new Set(history.flatMap((record) => record.mentions.map(({ quote }) => quote.work))),
    ];
    const texts = yield* Effect.forEach(quoted, (work) =>
      Effect.map(
        fs.readFileString(path.join(sourcesDir(path), 'corpus', work + '.txt')),
        (text) => [work, paragraphsOf(text)] as const,
      ),
    );
    const reads = yield* fs
      .readFileString(path.join(import.meta.dir, 'reads.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(ReadPages)));
    const kjv = yield* fs
      .readFileString(path.join(import.meta.dir, 'kjv.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(Chapters)));
    const grounds = yield* fs
      .readFileString(path.join(import.meta.dir, 'grounds.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(GroundsFile)));
    const pages = yield* fs
      .readFileString(path.join(import.meta.dir, 'pages.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(PagesFile)));
    const years = yield* fs
      .readFileString(path.join(import.meta.dir, 'years.json'))
      .pipe(Effect.flatMap(Schema.decodeEffect(YearsFile)));
    return { corpus: new Map(texts), reads, kjv, grounds, pages, years };
  }).pipe(Effect.provide(BunServices.layer)),
);

/** Every mention with its record, by the paragraph it quotes. */
const byParagraph = Map.groupBy(
  history.flatMap((record) => record.mentions.map((mention) => ({ id: record.id, mention }))),
  ({ mention }) => mention.quote.work + ' ' + mention.quote.ref,
);

/** Every mention with the chapter it lies in. */
const { named, homes, unplaced } = recordsByChapter(coverage, history);

const symbolIds = new Set([
  ...chartElements.map((element) => element.id),
  ...periods.map((period) => period.id),
]);
const landmarkIds = new Set([...landmarks, ...events].map((record) => record.id));
const sentences = (text: string) =>
  text.split(/[.!?](?=\s+["“A-Z0-9]|$)/).filter((part) => part.trim().length > 0).length;
const plainName = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Every paragraph a mention quotes, by its work and refcode; a refcode of two paragraphs has two. */
const paragraphs = Map.groupBy(
  [...corpus].flatMap(([work, held]) =>
    held
      .map(({ ref, text }) => ({ at: work + ' ' + ref, text }))
      .filter(({ at }) => byParagraph.has(at)),
  ),
  ({ at }) => at,
);
const textAt = (at: string) => (paragraphs.get(at) ?? []).map(({ text }) => text).join('');

const strict = { onExcessProperty: 'error' } as const;
const decodeProphecy = Schema.decodeExit(Schema.toType(Prophecy), strict);
const decodeRecord = Schema.decodeExit(
  Schema.toType(
    Schema.Struct({
      ...HistoryRecord.fields,
      mentions: Schema.Array(Schema.Struct(Struct.omit(Mention.fields, ['prophecy']))).check(
        Schema.isMinLength(1),
      ),
    }),
  ),
  strict,
);

describe('the records of history', () => {
  test('every record is what its schema says, with no key it does not declare', () => {
    const passages = new Set(
      history.flatMap((record) =>
        record.mentions.flatMap(({ prophecy }) => Option.toArray(present(prophecy))),
      ),
    );
    expect([...passages].filter((passage) => decodeProphecy(passage)._tag === 'Failure')).toEqual(
      [],
    );
    expect(
      history
        .filter(
          (record) =>
            decodeRecord({
              ...record,
              mentions: record.mentions.map(({ prophecy: _, ...words }) => words),
            })._tag === 'Failure',
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('ids and names are unique, so no event stands twice under two names', () => {
    const ids = history.map((record) => record.id);
    const names = history.map((record) => plainName(record.name));
    expect([
      ...ids.filter((id, index) => ids.indexOf(id) !== index),
      ...names.filter((name, index) => names.indexOf(name) !== index),
    ]).toEqual([]);
  });

  test('a landmark or Bible event is joined by one record at most', () => {
    const joined = history.flatMap((record) => Option.toArray(present(record.landmark)));
    expect(joined.filter((id, index) => joined.indexOf(id) !== index)).toEqual([]);
  });

  test('every quotation is word for word in the committed sources, of 30 words at most and unspliced', () => {
    expect(
      [...byParagraph].flatMap(([at, claims]) => {
        const held = paragraphs.get(at) ?? [];
        if (held.length !== 1) return [at + ': no one paragraph has this refcode'];
        const text = textAt(at);
        return [...new Set(claims.map(({ mention }) => mention.quote.text))].flatMap((quote) => [
          ...unless(
            quote.trim().length > 0 && (text.includes(quote) || quotedIn(text, quote)),
            at + ': not word for word: ' + quote,
          ),
          ...unless(withinThirty(quote), at + ': over 30 words: ' + quote),
          ...unless(!/\.\.\.|…/.test(quote), at + ': spliced: ' + quote),
        ]);
      }),
    ).toEqual([]);
  });

  test('every mention names its record in words of its quote, not in a Scripture citation or a title', () => {
    expect(
      history.flatMap((record) =>
        record.mentions
          .filter((mention) => namedAt(mention.quote.text, mention.names).length === 0)
          .map((mention) => record.id + ' ' + mention.quote.ref + ': ' + mention.names),
      ),
    ).toEqual([]);
  });

  const besidePairs = history.flatMap((record) =>
    record.mentions.flatMap(({ quote, names }) =>
      besides(quote.text, names).map((words) => ({
        pair: record.id + ': ' + words,
        ref: quote.ref,
      })),
    ),
  );
  const reviewedPairs = new Set(
    reviewedBesides.flatMap(({ record, words }) => words.map((each) => record + ': ' + each)),
  );

  test('a name directly beside another capitalised word names its record only where that pair was read', () => {
    expect(
      besidePairs
        .filter(({ pair }) => !reviewedPairs.has(pair))
        .map(({ pair, ref }) => ref + ' ' + pair),
    ).toEqual([]);
  });

  test('every pair read stands in the data, once, with its reason', () => {
    const standing = new Set(besidePairs.map(({ pair }) => pair));
    expect([...reviewedPairs].filter((pair) => !standing.has(pair))).toEqual([]);
    expect(reviewedBesides.flatMap(({ words }) => words)).toHaveLength(reviewedPairs.size);
    expect(reviewedBesides.filter(({ why }) => why.trim().length === 0)).toEqual([]);
  });

  test.each([
    ['the bleak New England shores', 'England', 'New England'],
    ['The Tennessee Baptist says', 'Baptist', 'Tennessee Baptist'],
    ['Charles Beecher’s celebrated sermon', 'Beecher', 'Charles Beecher'],
    ['the Franco-Prussian war', 'Prussian', 'Franco-Prussian'],
    ['at the Turk’s Islands', 'Turk', 'Turk’s Islands'],
    ['the Wesleyan Methodist body', 'Wesleyan', 'Wesleyan Methodist'],
    ['In England, Wales was quiet', 'England', ''],
    ['The Turks took it. Rome fell', 'Turks', ''],
    ['his Sketches of Persia tell it', 'Persia', 'Sketches of Persia'],
    ['one Wesley, a grocer', 'Wesley', 'one Wesley'],
    ['a certain Luther kept an inn', 'Luther', 'a certain Luther'],
    ['the oppression by the Church of England', 'England', 'Church of England'],
    ['the Bank of the United States', 'United States', 'Bank of the United States'],
    ['the wars of Persia', 'Persia', ''],
    ['Of Rome he says little', 'Rome', ''],
  ])('in "%s" what stands beside %s is "%s"', (text, phrase, beside) => {
    expect(
      namedAt(text, phrase)
        .concat(placesOf(text, phrase))
        .map((at) => besideAt(text, at))
        .at(-1),
    ).toBe(beside);
  });

  test('one clear place of a name is enough', () => {
    expect(besides('New England is not England', 'England')).toEqual([]);
    expect(besides('New York and the York Herald', 'York')).toEqual(['New York', 'York Herald']);
  });

  test('a citation or a title names no one, a name in the prose does', () => {
    expect(namedAt('as Paul says in Romans 8:29, and to Titus 2:13', 'Roman')).toEqual([]);
    expect(namedAt('as Paul says in Romans 8:29, and to Titus 2:13', 'Titus')).toEqual([]);
    expect(namedAt('Gibbon’s Decline and Fall of the Roman Empire', 'Roman')).toEqual([]);
    expect(namedAt('Titus, the Roman general; see Titus 2:13', 'Titus')).toEqual([
      { from: 0, to: 5 },
    ]);
  });

  test.each([
    ['Scott, in the life of Napoleon, speaking of France', 'Napoleon'],
    ['except the Vatican copy of the Septuagint', 'Vatican'],
    ['To the Romans he wrote, directing their minds forward', 'Romans'],
    ['in the epistle to the Romans we read', 'Romans'],
    ['which appeared in the “Moniteur Ottoman,” of August', 'Ottoman'],
    ['translated the Bible into English.', 'English'],
    ['translated the Bible into the English language', 'English'],
    ['the English word myriad may be said to be adopted', 'English'],
    ['the Barb, the Spanish and the English breed', 'English'],
    ['On the bleak New England shores', 'England'],
    ['The growth of English America may be likened', 'English'],
    ['published in the True Wesleyan of Nov. 15, 1851', 'Wesleyan'],
    ['The Tennessee Baptist says', 'Baptist'],
    ['the National Baptist of Sept. 6, 1883', 'Baptist'],
    ['The Congregationalist, November, 1858, said', 'Congregationalist'],
    ['Madden’s Travels in Egypt, Nubia, Turkey, and Palestine', 'Turkey'],
    ['The “Story of the Seer of Patmos” is a treatise', 'Patmos'],
    ['both Hilary of Poitiers and Martin of Tours', 'Poitiers'],
    ['an International Sabbath [Sunday] Association', 'International'],
    ['Charles Beecher’s celebrated sermon on creeds', 'Beecher'],
    ['by Rev. George Croly, of England, published in 1827', 'England'],
    ['of Berwick, England, draws the following picture', 'England'],
    ['published in London, England, and the Bible Echo', 'England'],
  ])('a book, a manuscript, an epistle or a tongue names no power: %s', (text, phrase) => {
    expect(namedAt(text, phrase)).toEqual([]);
  });

  test.each([
    ['Pompey was sent to the Romans by the senate', 'Romans'],
    ['the life of the Roman people depended on the winds', 'Roman'],
    ['the Vatican Council made the dogma', 'Vatican'],
    ['the king turned into the English camp', 'English'],
    ['in the life of Alexander the empire rose', 'Alexander'],
    ['the see was translated from Rome into the French territory', 'French'],
    ['from Rome into the French territory', 'French'],
    ['found in Switzerland, Germany, Holland, England', 'Germany'],
  ])('the power itself is named still: %s', (text, phrase) => {
    expect(namedAt(text, phrase)).toHaveLength(1);
  });

  test('a passage names no paragraph that no mention quotes', () => {
    const quoted = new Set(
      history.flatMap((record) => record.mentions.map(({ quote }) => quote.ref)),
    );
    expect(passages.flatMap(({ refs }) => refs.filter((ref) => !quoted.has(ref)))).toEqual([]);
  });

  test('a writer cited is a word of its own, not the start of another name', () => {
    const within = (text: string, writer: string) =>
      text.includes(writer) &&
      !placesOf(text, writer).some(
        ({ from, to }) => !/[A-Za-z]$/.test(text.slice(0, from)) && !/^[a-z]/.test(text.slice(to)),
      );
    expect(
      [...byParagraph].flatMap(([at, claims]) =>
        claims.flatMap(({ id, mention }) =>
          Option.toArray(present(mention.cites))
            .filter((writer) => within(textAt(at), writer))
            .map((writer) => at + ': ' + id + ' cites ' + writer),
        ),
      ),
    ).toEqual([]);
  });

  test('the same words of a paragraph name two records only where both mentions say so', () => {
    expect(
      [...byParagraph].flatMap(([at, claims]) => {
        if (claims.length === 1) return [];
        const text = textAt(at);
        return meetings(claims, ({ mention }) => placesOf(text, mention.names)).flatMap(
          ([left, right]) => {
            const one =
              left.mention.names === right.mention.names ||
              oneName(namedAt(text, left.mention.names), namedAt(text, right.mention.names));
            const said =
              (left.mention.shares ?? []).includes(right.id) &&
              (right.mention.shares ?? []).includes(left.id);
            return unless(!one || said, at + ': ' + left.id + ' and ' + right.id);
          },
        );
      }),
    ).toEqual([]);
  });

  test('every reference was read: its address answered with a page of its own, on the date the reference gives', () => {
    const pages = new Map(reads.map((page) => [page.address, page]));
    expect(
      history.flatMap((record) =>
        record.references.flatMap((reference) => {
          const page = pages.get(addressOf(reference));
          return unless(
            page?.status === 200 && !page.disambiguation && page.read === reference.read,
            record.id + ': ' + addressOf(reference),
          );
        }),
      ),
    ).toEqual([]);
  });

  test('every context runs to three sentences or more and rests on a reference', () => {
    expect(
      history
        .filter(
          (record) =>
            sentences(record.context) < 3 ||
            record.references.length === 0 ||
            record.references.some((reference) => !/https:\/\//.test(reference.source)),
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('a record of the year and the name of a landmark or Bible event carries its link', () => {
    const plainWords = (name: string) =>
      new Set(
        plainName(name)
          .split(' ')
          .filter((word) => /[a-z]{4}/.test(word) && !['battle', 'seventh'].includes(word)),
      );
    const linked = new Map(
      history.flatMap((record) =>
        Option.toArray(present(record.landmark)).map((id) => [id, record] as const),
      ),
    );
    const near = (record: HistoryRecord, mark: (typeof landmarks)[number]) =>
      Math.abs(lineOf(record.when.from) - lineOf(mark.at)) <= Number(record.when.circa) * 2 &&
      !plainWords(record.id + ' ' + record.name).isDisjointFrom(
        plainWords(mark.id + ' ' + mark.name),
      );
    expect(
      landmarks.flatMap((mark) => {
        const joined = linked.get(mark.id);
        if (joined && near(joined, mark)) return [];
        return history
          .filter((record) => near(record, mark))
          .map((record) => mark.id + ' stands beside ' + record.id);
      }),
    ).toEqual([]);
  });

  test('every span runs forward, and a year a pioneer gives outside it is stated as a difference', () => {
    const problems = history.flatMap((record) => {
      const from = lineOf(record.when.from);
      const to = lineOf(Option.getOrElse(present(record.when.to), () => record.when.from));
      const slack = Number(record.when.circa) * 2;
      const outside = record.mentions.flatMap((mention) =>
        Option.toArray(present(mention.dated))
          .filter((dated) => lineOf(dated.year) < from - slack || lineOf(dated.year) > to + slack)
          .map((dated) => record.id + ': ' + mention.quote.ref + ' gives ' + dated.words),
      );
      return [
        ...unless(to >= from, record.id + ': ends before it begins'),
        ...outside.filter(() => record.differs.length === 0),
      ];
    });
    expect(problems).toEqual([]);
  });

  test('every mention lies in one chapter of the coverage, and a chapter names records or says why it names none', () => {
    expect(unplaced).toEqual([]);
    expect(
      coverage.flatMap((chapter) => {
        const count = named.get(chapter)?.size ?? 0;
        if (count === 0 && !('none' in chapter)) return [chapter.title + ': no record and no why'];
        if (count > 0 && 'none' in chapter) return [chapter.title + ': records beside a why'];
        return [];
      }),
    ).toEqual([]);
  });

  test('every mention expounds verses its chapter goes through', () => {
    expect(
      homes.flatMap(({ chapter, record, mention }) =>
        Option.toArray(present(mention.prophecy))
          .filter(
            (prophecy) =>
              chapter.expounds.length > 0 && !expoundedIn(chapter.expounds, prophecy.verse),
          )
          .map(
            (prophecy) =>
              record +
              ' ' +
              mention.quote.ref +
              ': ' +
              cited(prophecy.verse) +
              ' in ' +
              chapter.title,
          ),
      ),
    ).toEqual([]);
  });

  const versesByRef = new Map(
    [...Map.groupBy(homes, ({ mention }) => mention.quote.ref)].map(([ref, each]) => [
      ref,
      new Set(
        each
          .flatMap(({ mention }) => Option.toArray(present(mention.prophecy)))
          .map(({ verse }) => cited(verse)),
      ),
    ]),
  );

  const expounding = [
    ...new Map(
      homes.flatMap(({ chapter, mention }) =>
        Option.toArray(present(mention.prophecy)).map(({ verse }) => {
          const at = mention.quote.work + ' ' + mention.quote.ref;
          return [at + ' ' + cited(verse) + ' ' + chapter.title, { chapter, verse, at }] as const;
        }),
      ),
    ).values(),
  ];

  test.each([
    ['the thirty-first verse of the eleventh chapter', [{ verse: 31, chapter: 11 }]],
    ['the fourteenth verse of the eighth chapter of Daniel', [{ verse: 14, chapter: 8 }]],
    ['the fortieth verse of Daniel 11', [{ verse: 40, chapter: 11 }]],
    ['The first verse, and the twenty-second verse', [{ verse: 1 }, { verse: 22 }]],
  ])('%s is read whole', (words, said) => {
    expect(versesSaid(words)).toEqual(said);
  });

  test('no passage takes its verse from another chapter, or from the last word of an ordinal', () => {
    expect([
      ...new Set(
        expounding
          .filter(({ at, verse }) => misread(verse, textAt(at)))
          .map(({ at, verse }) => at + ': ' + cited(verse)),
      ),
    ]).toEqual([]);
  });

  test('a passage stops at its chapter only where neither the heading nor the paragraph gives a verse', () => {
    expect([
      ...new Set(
        expounding.flatMap(({ at, chapter, verse }) => {
          if (verse.precision !== 'chapter') return [];
          const wholeChapter = chapter.expounds.some(
            (part) =>
              part.precision === 'chapter' &&
              part.book === verse.book &&
              part.chapter === verse.chapter,
          );
          const given = versesGiven(verse, kjv[cited(verse)] ?? [], textAt(at));
          return [
            ...unless(
              wholeChapter || chapter.expounds.length === 0,
              at + ': its heading gives verses of ' + cited(verse),
            ),
            ...unless(given.length === 0, at + ': gives ' + cited(verse) + ':' + given.join(', ')),
          ];
        }),
      ),
    ]).toEqual([]);
  });

  test.each([
    ['PSC 157.1', 'Revelation 9:15'],
    ['PSC 160.1', 'Revelation 11:2'],
    ['PSC 161.1', 'Revelation 11:3'],
    ['PSC 164.1', 'Revelation 11:7'],
    ['PSC 166.1', 'Revelation 11:9-11'],
    ['PSC 169.1', 'Revelation 11:13'],
    ['PREX2 192.1', 'Revelation 9:15'],
    ['PREX2 196.2', 'Revelation 9:15'],
    ['DAR 600.1', 'Revelation 14:6-7'],
    ['DAR 603.2', 'Revelation 14:8'],
    ['DAR 619.1', 'Revelation 14:8'],
    ['DAR 625.2', 'Revelation 14:9-12'],
  ])('%s expounds %s', (ref, verse) => {
    expect([...(versesByRef.get(ref) ?? [])]).toEqual([verse]);
  });

  test('every writer James White names says where his work was found or that it is unfound, and what was mined is a work of the data', () => {
    const workIds = new Set(historyWorks.map((work) => work.id));
    const mined = new Set(works.map((work) => work.id));
    expect(
      namedWriters.flatMap((writer) =>
        writer.mined.filter((id) => !workIds.has(id) && !mined.has(id)),
      ),
    ).toEqual([]);
    expect(
      namedWriters
        .filter((writer) => writer.found.trim().length === 0)
        .map((writer) => writer.name),
    ).toEqual([]);
  });

  test('every linked id is a record of the page', () => {
    expect(
      history.flatMap((record) => [
        ...Option.toArray(present(record.landmark))
          .filter((id) => !landmarkIds.has(id))
          .map((id) => record.id + ': no landmark ' + id),
        ...record.mentions.flatMap((mention) =>
          Option.toArray(present(mention.prophecy))
            .flatMap((prophecy) => prophecy.links)
            .filter((id) => !symbolIds.has(id))
            .map((id) => record.id + ': no symbol ' + id),
        ),
      ]),
    ).toEqual([]);
  });
});

const grounded = Object.entries(grounds).flatMap(([id, each]) =>
  each.map(({ says, grounds: spans }) => ({
    id,
    says,
    spans: spans.map(({ words }) => words),
    sources: spans.map(({ page }) => sourceOf(page)),
  })),
);

const strayFragments = grounded.flatMap(({ id, says, spans }) =>
  strayClauses(says, spans).map((clause) => id + ': ' + clause),
);
const listedFragments = readFragments.flatMap(({ record, clauses }) =>
  clauses.map((clause) => record + ': ' + clause),
);

const disputes = history.flatMap((record) =>
  disputedYears(record).map((dispute) => ({ id: record.id, ...dispute })),
);
const isOther = (id: string, year: string, against: string) =>
  otherEvents.some(
    (other) =>
      other.record === id && String(other.writer) === against && other.context.includes(year),
  );

describe('whose year a context gives', () => {
  test("a year that differs from a writer's says that it is the reference's, or is read as the date of another event", () => {
    expect(
      disputes
        .filter(({ id, year, against }) => !isOther(id, year, against))
        .flatMap(({ id, year, against }) =>
          (grounds[id] ?? [])
            .filter((sentence) => givesYear(sentence.says, year) && !saysWhose(sentence, year))
            .map(({ says }) => id + ': ' + year + ' against ' + against + ' in: ' + says),
        ),
    ).toEqual([]);
  });

  test('every year read as the date of another event stands beside the year it is read against, once, with its reason', () => {
    const listed = otherEvents.flatMap(({ record, writer, context }) =>
      context.map((year) => record + ' ' + writer + ' ' + year),
    );
    const found = new Set(disputes.map(({ id, year, against }) => id + ' ' + against + ' ' + year));
    expect(listed.filter((pair) => !found.has(pair))).toEqual([]);
    expect(new Set(listed).size).toBe(listed.length);
    expect(otherEvents.filter(({ why }) => why.trim().length === 0)).toEqual([]);
  });

  test('every year read as the same event stands in the words named, is the year his paragraph gives, and has another year near it', () => {
    const problems = sameEvents.flatMap((each) => {
      const record = history.find(({ id }) => id === each.record);
      if (!record) return [each.record + ': no such record'];
      const at = each.record + ' ' + each.ref;
      const years = datedAt(record, each.ref).map(String);
      const alone = new Set(disputedYears(record, []).map(({ against }) => against));
      return [
        ...unless(
          record.context.includes(each.words),
          at + ': the context does not say ' + each.words,
        ),
        ...unless(
          years.some((year) => givesYear(each.words, year)),
          at + ': not his year in ' + each.words,
        ),
        ...unless(
          years.some((year) => alone.has(year)),
          at + ': no other year near it',
        ),
      ];
    });
    expect(problems).toEqual([]);
    const keys = sameEvents.flatMap(({ record, ref }) =>
      history
        .filter(({ id }) => id === record)
        .flatMap((each) => [...new Set(datedAt(each, ref))].map((year) => record + ' ' + year)),
    );
    expect(keys.filter((key, at) => keys.indexOf(key) !== at)).toEqual([]);
  });

  test('a day, a season or a count a reference gives otherwise is laid to it, and stated as a difference', () => {
    expect(
      otherFigures.flatMap(({ record: id, ref, writer, reference }) => {
        const record = history.find((each) => each.id === id);
        const at = id + ' ' + ref + ': ';
        return [
          ...unless(
            (record?.mentions ?? []).some(
              ({ quote }) => quote.ref === ref && quote.text.includes(writer),
            ),
            at + 'does not say ' + writer,
          ),
          ...unless(
            (grounds[id] ?? []).some((sentence) => laysFigure(sentence, reference)),
            at + 'no sentence lays ' + reference + ' to a reference',
          ),
          ...unless(
            (record?.differs ?? []).some(
              (each) => each.pioneer.includes(writer) && each.reference.includes(reference),
            ),
            at + 'no difference states ' + writer + ' beside ' + reference,
          ),
        ];
      }),
    ).toEqual([]);
  });

  const page = 'https://en.wikipedia.org/wiki/Fall_of_Babylon';
  const scripture = 'KJV Daniel 5';
  test.each([
    ['Cyrus took Babylon in 539 BC', page, false],
    ['Wikipedia dates the fall of Babylon to 539 BC', page, true],
    ['Cyrus took Babylon in 539 BC, as Wikipedia has it', page, false],
    ['Britannica dates the fall of Babylon to 539 BC', page, false],
    ['Wikipedia dates the fall of Babylon to 539 BC', scripture, false],
  ])('%j over %s says whose 539 is: %p', (says, page, whose) => {
    expect(saysWhose({ says, grounds: [{ page, words: '' }] }, '539')).toBe(whose);
  });
});

const textsOf = (page: string) => [
  ...(pages[page] ?? []),
  ...(kjv[sourceOf(page)] ?? []).filter(() => isScripture(page)),
];

describe('the grounds of the contexts', () => {
  test('the sentences of a record in grounds.json are its context, whole and in order', () => {
    const ids = new Set(history.map((record) => record.id));
    expect(Object.keys(grounds).filter((id) => !ids.has(id))).toEqual([]);
    expect(
      history
        .filter(
          (record) =>
            (grounds[record.id] ?? []).map(({ says }) => says).join(' ') !== record.context,
        )
        .map((record) => record.id),
    ).toEqual([]);
  });

  test('every span stands in the text of its page, a reference of the record, or in a verse of its chapter of Scripture', () => {
    expect(
      history.flatMap((record) => {
        const cited = new Set(record.references.map(addressOf));
        return (grounds[record.id] ?? []).flatMap((sentence) =>
          sentence.grounds.flatMap(({ page, words }) => [
            ...unless(cited.has(page) || isScripture(page), record.id + ': does not cite ' + page),
            ...unless(
              textsOf(page).some((passage) => passage.includes(words)),
              record.id + ': ' + page + ' does not say: ' + words,
            ),
          ]),
        );
      }),
    ).toEqual([]);
  });

  test('every reference carries a sentence of the context', () => {
    expect(
      history.flatMap((record) => {
        const standing = new Set(
          (grounds[record.id] ?? []).flatMap((sentence) =>
            sentence.grounds.map(({ page }) => page),
          ),
        );
        return record.references
          .map(addressOf)
          .filter((address) => !standing.has(address))
          .map((address) => record.id + ': ' + address);
      }),
    ).toEqual([]);
  });

  test('every year, number and proper name of a context stands in a span of its sentence', () => {
    expect(
      grounded.flatMap(({ id, says, spans, sources }) => {
        const missing = uncarried(says, [...spans, ...sources]);
        return unless(missing.length === 0, id + ': ' + missing.join(', ') + ' in: ' + says);
      }),
    ).toEqual([]);
  });

  test('no sentence of ours runs twelve words with the page, and no span runs past forty-five', () => {
    expect(
      grounded.flatMap(({ id, says, spans }) => [
        ...copied(says, spans, 12).map((run) => id + ': ' + run),
        ...spans
          .filter((words) => words.split(' ').length > 45)
          .map((words) => id + ': ' + words.slice(0, 60)),
      ]),
    ).toEqual([]);
  });

  test('every sentence and its spans are as they stood when they were last read together', () => {
    expect(
      Object.entries(grounds).flatMap(([id, sentences]) =>
        sentences
          .filter((sentence) => digestOf(sentence) !== sentence.digest)
          .map(({ says }) => id + ' was not read again: ' + says),
      ),
    ).toEqual([]);
  });

  test('every clause of a sentence shares a word of weight with a span, or is a fragment read and listed with why', () => {
    expect(strayFragments.filter((fragment) => !listedFragments.includes(fragment))).toEqual([]);
  });

  test('every fragment listed stands in its record, rests on no span, is listed once, and has its reason', () => {
    expect(listedFragments.filter((fragment) => !strayFragments.includes(fragment))).toEqual([]);
    expect(new Set(listedFragments).size).toBe(listedFragments.length);
    expect(readFragments.filter(({ why }) => why.trim().length === 0)).toEqual([]);
  });

  test.each([
    [
      'He had a long and hopeless war with Sparta, which ruined his treasury',
      ['He had a long', 'which ruined his treasury'],
    ],
    ['He had a war with Sparta, and he soon won it back', ['and he soon won it back']],
    ['He warred with Sparta, and his attempt to win it back was unsuccessful', []],
    ['He warred with Sparta and swore vengeance on it', ['and swore vengeance on it']],
    ['He warred with Sparta, the bishops weeping', ['the bishops weeping']],
    ['He warred with Sparta, and then they came to him', ['and then they came to him']],
    ['Of the war with Sparta, in which Egypt was lost', []],
    ['He was at war with Sparta, and, when it ended, dead', ['and when it ended', 'dead']],
  ])('%s leaves the clauses %j', (sentence, stray) => {
    expect([
      ...strayClauses(sentence, [
        'the war with Sparta, and the unsuccessful attempt to regain control of Egypt',
      ]),
    ]).toEqual(stray);
  });

  test('every year a context of a record ever gave that its pages have is in the context, or left out for a reason', () => {
    const reasons = new Set(
      leftOut.flatMap(({ years: each }) => each.map(([id, year]) => id + ': ' + year)),
    );
    const lost = history.flatMap((record) =>
      (years[record.id] ?? [])
        .filter((year) => !givesYear(record.context, year))
        .map((year) => record.id + ': ' + year),
    );
    expect(lost.filter((year) => !reasons.has(year))).toEqual([]);
    expect([...reasons].filter((year) => !lost.includes(year))).toEqual([]);
  });

  test('every year of a context is among the years kept for its record', () => {
    expect(
      history.flatMap((record) =>
        yearsIn(record.context)
          .filter((year) => !(years[record.id] ?? []).includes(year))
          .map((year) => record.id + ': ' + year),
      ),
    ).toEqual([]);
  });

  test.each([
    ['Lucius Bassus took Machaerus in 72', ['Bassus besieged Machaerus in 71'], ['Lucius', '72']],
    ['He reigned for fifteen years', ['his reign of 15 years'], []],
    ['The Persians under Mohammed', ['the Persian troops of Muhammad'], []],
    ['Three of the kings fell', ['the kings fell'], ['Three']],
    ['The first emperor, in 527', ['emperor from 527'], ['first']],
    ['The first emperor, in 527', ['the founder of the empire, crowned in 527'], []],
    ['Two brothers ruled in 440', ['Bleda II ruled in 440'], ['Two']],
  ])('%s, carried by %j, leaves %j', (sentence, spans, missing) => {
    expect([...uncarried(sentence, spans)]).toEqual(missing);
  });

  test('a run of words shared with the page is found whatever its case and points', () => {
    expect(copied('He was King of Persia, then', ['was king of Persia'], 4)).toHaveLength(1);
    expect(copied('He was King of Persia, then', ['a king of Persia'], 4)).toEqual([]);
  });
});
