import { Option } from 'effect';

import { present, unless } from '../check.ts';
import {
  fatherIs,
  isAnother,
  kindOf,
  namesakesOf,
  otherKingsIn,
  printsName,
  rulers,
  saysWho,
  sharedNames,
  unfitted,
} from './namesakes.ts';
import { reigns } from './reigns.ts';
import { israel } from './israel.ts';
import type { NamesakeVerse, OtherMan, Passage, Reign, Undated } from './schema.ts';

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

/** The words that say a person and a king meet. */
const MEETS =
  '(?:is sent|sends|sent|tells?|told|speaks?|spoke|says|said|asks?|answers?|warns?|rebukes?|counsels?|comes?|came|goes|went|meets?|met|finds?|found|visits?|visited|anoints?|anointed|crowns?|slays?|slew|kills?|seeks to|sought to|communes?|calls?|sees|stands before|messengers?|writing)';
/** The words of a verse that do what such a sentence says. */
const DOES =
  /(?<![A-Za-z])(?:came|come|sent|went|found|anointed|said|[Ss]peak|slew|sought to)(?![A-Za-z])/u;
/** The words before a name by which a verse only recalls what the man once said, or was told. */
const RECALLS =
  /(?:(?:spake|spoken|saying|word|written|prophecy|visions|hands?) (?:by|of|to|unto)|by the hand of)(?: his servant)?(?: the prophet)? $/;

const BETWEEN = '(?:(?!years?|days|captivity|acts|by which)[^;.])*?';
const meetings = new Map<string, ReadonlyArray<RegExp>>();
/** The forms of a sentence that says a person and one of some kings meet, made once for the kings. */
const meetingsWith = (king: string): ReadonlyArray<RegExp> => {
  const forms = meetings.get(king) ?? [
    new RegExp(`(?<![A-Za-z])${MEETS}(?![A-Za-z])${BETWEEN}${whole(king)}`, 'u'),
    new RegExp(
      `${whole(king)}(?:,| the king)?(?: who| and)?(?: [A-Za-z]+ly)? ${MEETS}(?![A-Za-z])`,
      'u',
    ),
  ];
  meetings.set(king, forms);
  return forms;
};

/** The parts of a person's sentence that say he and a king meet, and no passage claims. */
const unclaimed = (
  person: Undated,
  claimed: ReadonlyArray<string>,
  kings: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const rest = claimed
    .reduce((text, says) => text.replace(says, ' ; '), person.who)
    .replace(/[Tt]he word of (?:the LORD|God) comes (?:to|by) /g, ' ');
  const king = `(?:${kings.filter((name) => name !== callsign(person)).join('|')})`;
  return meetingsWith(king).flatMap((form) => rest.match(form)?.slice(0, 1) ?? []);
};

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
          asWord(MEETS).test(says) &&
            (asWord(tie.as).test(says) || says.endsWith('to the king of Israel')),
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
 * name, or one the sentence says he meets, with no passage; a passage with no tie; a sentence that gives a king another
 * father than his; and all that `passageOf` finds.
 */
export const passageProblems = (
  persons: ReadonlyArray<Undated>,
  passages: ReadonlyArray<Passage>,
  table: ReadonlyArray<NamesakeVerse>,
): ReadonlyArray<string> => {
  const ties = persons
    .flatMap((person) => person.under)
    .filter((tie) => !kindOf(tie.reign).startsWith('oppression'));
  const kings = [...new Set([...ties.map((tie) => tie.as), ...rulers, 'king'])];
  return [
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
        ...unclaimed(
          person,
          his.flatMap((passage) => Option.toArray(present(passage.says))),
          kings,
        ).map((words) => `${person.id}: "${words}" has no passage`),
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
};
