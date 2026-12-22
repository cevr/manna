import { Option } from 'effect';

import { present, unless } from '../check.ts';
import {
  fatherIs,
  isAnother,
  kindOf,
  namesOfReign,
  namesakesOf,
  otherKingsIn,
  printsName,
  saysWho,
  sharedNames,
  unfitted,
} from './namesakes.ts';
import { reigns } from './reigns.ts';
import { israel } from './israel.ts';
import { versesOf } from './passages.ts';
import type { KingVerse, NamesakeVerse, OtherMan, Passage, Reign, Undated } from './schema.ts';

/** The words of each verse in hand by its reference. */
export type Texts = ReadonlyMap<string, string>;

const readPlace = (ref: string) => {
  const [, book = '', chapter = '', verse = ''] = /^(.*) (\d+):(\d+)$/.exec(ref) ?? [];
  return { book, at: Number(chapter) * 1000 + Number(verse) };
};
const places = new Map<string, ReturnType<typeof readPlace>>();
/** Where a verse stands, read once. */
const placeIn = (ref: string) => {
  const place = places.get(ref) ?? readPlace(ref);
  places.set(ref, place);
  return place;
};
/** Whether a verse stands in the stretch from one verse to another of one book, both ends in it. */
export const isWithin = (ref: string, from: string, to: string): boolean => {
  const one = placeIn(ref);
  const first = placeIn(from);
  const last = placeIn(to);
  return (
    first.book === last.book && one.book === first.book && first.at <= one.at && one.at <= last.at
  );
};
const idsOf = (verse: NamesakeVerse) => verse.kings.map((king) => king.reign);
/** The verses of a table that speak of a namesake of a king and not of him. */
export const anothersOf = (
  table: ReadonlyArray<NamesakeVerse>,
  reign: string,
): ReadonlyArray<string> => {
  const others = namesakesOf(reign);
  return table
    .filter(
      (verse) =>
        verse.kings.every((king) => king.reign !== reign) &&
        verse.kings.some((king) => others.includes(king.reign)),
    )
    .map((verse) => verse.ref);
};

/**
 * What is wrong with a table of whose each verse is. A king's words stand in the verse, and no father or kingdom the
 * verse gives a name is another's than a king it is set to. His deciding verse is his by the table too, and its words
 * of him say who he is. It is in the same book, with no verse of his namesake alone between; or, where the book has
 * none such, it names another king the verse names.
 */
export const tableProblems = (
  table: ReadonlyArray<NamesakeVerse>,
  texts: Texts,
): ReadonlyArray<string> => {
  const deciding = table.flatMap((verse) =>
    verse.kings
      .filter((king) => king.by === verse.ref && saysWho(king.named, king.reign))
      .map((king) => ({ ref: verse.ref, reign: king.reign })),
  );
  const anothers = new Map(
    [...new Set(table.flatMap(idsOf))].map((reign) => [reign, anothersOf(table, reign)]),
  );
  const reaches = (reign: string, from: string, to: string) =>
    placeIn(from).book === placeIn(to).book &&
    !(anothers.get(reign) ?? []).some((ref) => isWithin(ref, from, to) || isWithin(ref, to, from));
  const seen = table.map((verse) => verse.ref);
  return table.flatMap((verse, index) => {
    const text = texts.get(verse.ref) ?? '';
    if (text === '') return [`${verse.ref}: not in hand`];
    return [
      ...unless(seen.indexOf(verse.ref) === index, `${verse.ref}: twice`),
      ...unless(new Set(idsOf(verse)).size === verse.kings.length, `${verse.ref}: a king twice`),
      ...unfitted(text, idsOf(verse)).map((name) => `${verse.ref}: ${name} is none of its kings`),
      ...verse.kings.flatMap(({ reign, named, by }) => {
        const label = `${verse.ref}: ${reign}`;
        const his = deciding.filter((each) => each.reign === reign);
        const near = () => his.some((each) => reaches(reign, each.ref, verse.ref));
        const at = text.indexOf(named);
        return [
          ...unless(at >= 0, `${label}: "${named}" is not in it`),
          ...unless(
            at < 0 ||
              (!isAnother(text, named, reign) &&
                (saysWho(named, reign) ||
                  !namesakesOf(reign).some((other) => saysWho(named, other)))),
            `${label}: "${named}" is another`,
          ),
          ...unless(
            printsName(named, reign) ||
              /(?<![A-Za-z])(?:[Hh]e|him|his|king|ye|Bethel|Philistines)(?![A-Za-z])/u.test(named),
            `${label}: "${named}" names no king`,
          ),
          ...unless(
            his.some((each) => each.ref === by),
            `${label}: ${by} does not say who he is`,
          ),
          ...unless(
            by === verse.ref ||
              reaches(reign, by, verse.ref) ||
              (!near() &&
                (namesakesOf(reign).length === 0 ||
                  otherKingsIn(text, reign).some((name) =>
                    otherKingsIn(texts.get(by) ?? '', reign).includes(name),
                  ))),
            `${label}: ${by} is no part of his narrative`,
          ),
        ];
      }),
    ];
  });
};

/** The verses in hand that print a name two kings share, and stand neither in the table nor among the other men of the name. */
export const untabled = (
  table: ReadonlyArray<NamesakeVerse>,
  others: ReadonlyArray<OtherMan>,
  texts: Texts,
): ReadonlyArray<string> => {
  const shared = new RegExp(`(?<![A-Za-z])(?:${[...sharedNames].join('|')})(?![A-Za-z])`, 'u');
  const known = new Set([...table, ...others].map((each) => each.ref));
  return [
    ...[...texts].filter(([ref, text]) => !known.has(ref) && shared.test(text)).map(([ref]) => ref),
    ...others
      .filter(
        (each) =>
          !(texts.get(each.ref) ?? '').includes(each.named) ||
          !shared.test(each.named) ||
          unfitted(each.named, [...new Set(table.flatMap(idsOf))]).length === 0,
      )
      .map((each) => `${each.ref}: "${each.named}" is no other man`),
    ...table.flatMap(idsOf).filter((id) => !/^(?:king-of-|oppression)/.test(kindOf(id))),
  ];
};

const all: ReadonlyArray<Reign> = [...reigns, ...israel];
/** What a person with no year is called in his verses. */
export const callsign = (person: Undated): string =>
  /^The (man of God|prophet)/.exec(person.name)?.[1] ??
  /[A-Z][A-Za-z]+/u.exec(person.name)?.[0] ??
  person.name;
const whole = (name: string) => `(?<![A-Za-z])${name}(?![A-Za-z])`;
const wordForms = new Map<string, RegExp>();
/** A name standing as a whole word, its form made once. */
const asWord = (name: string): RegExp => {
  const form = wordForms.get(name) ?? new RegExp(whole(name), 'u');
  wordForms.set(name, form);
  return form;
};

/** The words of a verse that do what such a sentence says. */
const DOES =
  /(?<![A-Za-z])(?:came|come|sent|went|found|anointed|said|[Ss]peak|slew|sought to|prophesied against)(?![A-Za-z])/u;
/** The words before a name by which a verse only recalls what the man once said, or was told. */
const RECALLS =
  /(?:(?:spake|spoken|saying|word|written|prophecy|visions|hands?) (?:by|of|to|unto)|by the hand of)(?: his servant)?(?: the prophet)? $/;

const SON_OF = /(?<![A-Za-z])([A-Za-z]+),? the son of ([A-Z][A-Za-z]+)/gu;

/** What is wrong with a passage against the tie it stands for: its words, where they stand, and whose the verses are. */
const passageOf = (
  passage: Passage,
  person: Undated,
  tie: Undated['under'][number],
  table: ReadonlyArray<NamesakeVerse>,
): ReadonlyArray<string> => {
  const label = `${passage.person} under ${passage.reign}`;
  const parallel = present(passage.parallel);
  const quoted = [...tie.scriptures, ...person.scriptures];
  const textAt = (ref: string, words: string) =>
    quoted.find((each) => each.ref === ref && each.text.includes(words))?.text ?? '';
  const ofKing = table.some(
    (verse) =>
      verse.ref === passage.king.ref && verse.kings.some((king) => king.reign === passage.reign),
  );
  const named = textAt(passage.named.ref, passage.named.words);
  const at = passage.named.words.search(asWord(callsign(person)));
  const before = named.slice(0, named.indexOf(passage.named.words) + Math.max(at, 0));
  const inPassage = (ref: string) => isWithin(ref, passage.from, passage.to);
  return [
    ...[passage.king, passage.named, passage.acts]
      .filter((each) => textAt(each.ref, each.words) === '')
      .map((each) => `${label}: ${each.ref} is not quoted with "${each.words}"`),
    ...unless(
      inPassage(passage.named.ref) &&
        inPassage(passage.acts.ref) &&
        Option.match(parallel, {
          onNone: () => inPassage(passage.king.ref),
          onSome: ({ from, to }) =>
            isWithin(passage.king.ref, from, to) &&
            namesakesOf(passage.reign).length === 0 &&
            [from, passage.from]
              .map((ref) => /(Kings|Chronicles) /.exec(ref)?.[1])
              .toSorted()
              .join() === 'Chronicles,Kings' &&
            tie.scriptures.some(
              (each) => isWithin(each.ref, from, to) && asWord(callsign(person)).test(each.text),
            ),
        }),
      `${label}: told outside ${passage.from} to ${passage.to}`,
    ),
    ...unless(
      passage.from.replace(/:.*/, '') === passage.to.replace(/:.*/, ''),
      `${label}: ${passage.from} to ${passage.to} is no one passage`,
    ),
    ...unless(
      ofKing || asWord(tie.as).test(passage.king.words),
      `${label}: "${passage.king.words}" is not ${tie.as}`,
    ),
    ...unless(at >= 0, `${label}: "${passage.named.words}" is not ${callsign(person)}`),
    ...anothersOf(table, passage.reign)
      .filter(inPassage)
      .map((ref) => `${label}: ${ref}, in the passage, speaks of another`),
    ...Option.match(present(passage.says), {
      onNone: () => [],
      onSome: (says) => [
        ...unless(person.who.includes(says), `${label}: the sentence does not say "${says}"`),
        ...unless(
          asWord(tie.as).test(says) || says.endsWith('to the king of Israel'),
          `${label}: "${says}" is no meeting with ${tie.as}`,
        ),
        ...unless(
          DOES.test(passage.acts.words) && !/spake by/.test(passage.acts.words),
          `${label}: "${passage.acts.words}" is no meeting`,
        ),
        ...unless(!RECALLS.test(before), `${label}: ${passage.named.ref} only recalls him`),
      ],
    }),
  ];
};

/**
 * What is wrong with the passages that set the persons with no year beside their kings: a tie to a king who shares his
 * name with no passage; a passage with no tie; a sentence that gives a king another
 * father than his; and all that `passageOf` finds.
 */
export const passageProblems = (
  persons: ReadonlyArray<Undated>,
  passages: ReadonlyArray<Passage>,
  table: ReadonlyArray<NamesakeVerse>,
): ReadonlyArray<string> => [
  ...passages.flatMap((passage, index) => {
    const label = `${passage.person} under ${passage.reign}`;
    const twice = passages.findIndex(
      (each) => each.person === passage.person && each.reign === passage.reign,
    );
    const person = persons.find((each) => each.id === passage.person);
    const tie = person?.under.find((each) => each.reign === passage.reign);
    if (!person || !tie) return [`${label}: a passage with no tie`];
    return [
      ...unless(twice === index, `${label}: two passages`),
      ...passageOf(passage, person, tie, table),
    ];
  }),
  ...persons.flatMap((person) => {
    const his = passages.filter((passage) => passage.person === person.id);
    return [
      ...person.under
        .filter((tie) => !kindOf(tie.reign).startsWith('oppression'))
        .filter((tie) => namesakesOf(tie.reign).length > 0)
        .filter((tie) => !his.some((passage) => passage.reign === tie.reign))
        .map((tie) => `${person.id} under ${tie.reign}: no passage`),
      ...all
        .filter((reign) => person.under.some((tie) => tie.reign === reign.id))
        .flatMap((reign) =>
          person.under
            .filter((tie) => tie.reign === reign.id)
            .flatMap((tie) =>
              [...person.who.matchAll(SON_OF)]
                .filter((match) => match[1] === tie.as)
                .map((match) => match[2] ?? '')
                .filter((father) => !fatherIs(reign, father))
                .map((father) => `${person.id}: ${tie.as} of ${reign.id} is no son of ${father}`),
            ),
        ),
    ];
  }),
];

const kings: ReadonlyArray<Reign> = all.filter((reign) => reign.kind.startsWith('king'));
const KING = new RegExp(
  `(?<![A-Za-z])(?:${[...new Set(kings.flatMap(namesOfReign))].join('|')})(?![A-Za-z])`,
  'gu',
);
const IN_MATTHEW = new Map([
  ['reign-jehoshaphat', 'Josaphat'],
  ['reign-azariah', 'Ozias'],
  ['reign-jotham', 'Joatham'],
  ['reign-ahaz', 'Achaz'],
  ['reign-hezekiah', 'Ezekias'],
  ['reign-josiah', 'Josias'],
  ['reign-jehoiachin', 'Jechonias'],
]);
const namesKing = (id: string, words: string) =>
  kings
    .filter((reign) => reign.id === id)
    .flatMap((reign) => [...namesOfReign(reign), ...(IN_MATTHEW.get(id) ?? '').split(' ')])
    .some((name) => name !== '' && asWord(name).test(words));
/** Whether a name stands in a verse only for a father, a house or a city. */
const ofHis = (before: string) => /(?:son|sons|house|city|daughter) of (?:king )?$/.test(before);

type Told = Pick<KingVerse, 'ref' | 'kings'>;
/** The kings each verse tells of, by the table of namesakes and that of the other kings together. */
export const kingsTold = (
  table: ReadonlyArray<Told>,
  others: ReadonlyArray<Told>,
): ReadonlyMap<string, KingVerse['kings']> =>
  new Map(
    [...Map.groupBy([...table, ...others], (verse) => verse.ref)].map(([ref, verses]) => [
      ref,
      verses.flatMap((verse) => verse.kings),
    ]),
  );

/**
 * What is wrong with the table of the other kings' verses: words that are not in the verse or name no such king, a
 * pronoun whose king no verse beside it names, and a king's name in a verse a record quotes that the tables give to no one.
 */
export const kingVerseProblems = (
  verses: ReadonlyArray<KingVerse>,
  told: ReadonlyMap<string, KingVerse['kings']>,
  otherMen: ReadonlyArray<OtherMan>,
  quoted: ReadonlyArray<string>,
  texts: Texts,
): ReadonlyArray<string> => {
  const named = new Map([
    ...otherMen.map((each) => [each.ref, [each.named]] as const),
    ...verses.map((each) => [each.ref, each.others ?? []] as const),
  ]);
  return [
    ...unless(new Set(verses.map((each) => each.ref)).size === verses.length, 'a verse twice'),
    ...verses.flatMap(({ ref, kings: his, others = [] }) => {
      const text = texts.get(ref) ?? '';
      return [
        ...others.filter((words) => !text.includes(words)).map((words) => `${ref}: no "${words}"`),
        ...unless(
          new Set((told.get(ref) ?? []).map((king) => king.reign)).size ===
            (told.get(ref) ?? []).length,
          `${ref}: a king twice`,
        ),
        ...his.flatMap(({ reign, named: words, by }) => [
          ...unless(text.includes(words), `${ref}: no "${words}"`),
          ...unless(
            (by === ref && namesKing(reign, words)) ||
              (by !== ref &&
                (words.match(KING) ?? []).length === 0 &&
                (told.get(by) ?? []).some(
                  (king) => king.reign === reign && namesKing(reign, king.named),
                )),
            `${ref}: "${words}" is not ${reign}`,
          ),
          ...unless(
            placeIn(by).book === placeIn(ref).book || /Kings|Chronicles/.test(by),
            `${ref}: ${by} is not beside it`,
          ),
        ]),
      ];
    }),
    ...[...new Set(quoted)].flatMap((ref) => {
      const text = (named.get(ref) ?? []).reduce(
        (left, words) => left.replace(words, ' '),
        texts.get(ref) ?? '',
      );
      return [...text.matchAll(KING)]
        .filter(
          (match) =>
            !ofHis(text.slice(0, match.index)) &&
            !(told.get(ref) ?? []).some((king) => namesKing(king.reign, match[0])),
        )
        .map((match) => `${ref}: whose is ${match[0]}?`);
    }),
  ];
};

/** The one verse a king's record quotes for another king in it: Jehoiachin, whose father's brother Zedekiah is. */
const FOR_ANOTHER = '2 Kings 24:15 reign-zedekiah';
/** The verses quoted for one king that the tables give to other kings and not to him. */
export const misquoted = (
  persons: ReadonlyArray<Undated>,
  reigning: ReadonlyArray<Reign>,
  told: ReadonlyMap<string, KingVerse['kings']>,
): ReadonlyArray<string> => {
  const isAnothersVerse = (ref: string, reign: string) => {
    const his = told.get(ref) ?? [];
    return his.length > 0 && !his.some((king) => king.reign === reign);
  };
  return [
    ...persons.flatMap((person) =>
      person.under
        .filter((tie) => kindOf(tie.reign) !== 'captivity')
        .flatMap((tie) =>
          tie.scriptures
            .filter((each) => isAnothersVerse(each.ref, tie.reign))
            .map((each) => `${person.id} under ${tie.reign}: ${each.ref} is another king's`),
        ),
    ),
    ...reigning
      .filter((reign) => reign.kind.startsWith('king'))
      .flatMap((reign) =>
        reign.scriptures
          .filter(
            (each) =>
              isAnothersVerse(each.ref, reign.id) && `${each.ref} ${reign.id}` !== FOR_ANOTHER,
          )
          .map((each) => `${reign.id}: ${each.ref} is another king's`),
      ),
  ];
};

/** The verses of the passages that are not in hand, name a king no table has, or are another king's alone. */
export const boundProblems = (
  passages: ReadonlyArray<Passage>,
  told: ReadonlyMap<string, KingVerse['kings']>,
  texts: Texts,
): ReadonlyArray<string> =>
  passages.flatMap((passage) =>
    versesOf(passage).flatMap((ref) => {
      const his = told.get(ref) ?? [];
      const label = `${passage.person} under ${passage.reign}: ${ref}, in the passage,`;
      return [
        ...unless(texts.has(ref), `${label} is not in hand`),
        ...unless(
          his.length === 0 || his.some((king) => king.reign === passage.reign),
          `${label} is another king's alone`,
        ),
      ];
    }),
  );
