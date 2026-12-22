import { Option } from 'effect';

import { present } from '../check.ts';
import { israel } from './israel.ts';
import { kin } from './kin.ts';
import { namesakeVerses } from './namesake-verses.ts';
import { reigns } from './reigns.ts';
import type { NamesakeVerse, Reign } from './schema.ts';

const all: ReadonlyArray<Reign> = [...reigns, ...israel];
const reignById = new Map(all.map((reign) => [reign.id, reign]));

/** The names Kings, Chronicles and Jeremiah give a king often, where his record's name does not print them. */
const ALSO = new Map<string, ReadonlyArray<string>>([
  ['reign-abijam', ['Abijah', 'Abia']],
  ['reign-jehoram', ['Joram']],
  ['reign-joash', ['Jehoash']],
  ['reign-jehoahaz', ['Shallum']],
  ['reign-jehoiachin', ['Jeconiah', 'Coniah']],
]);
/** The names Chronicles gives a king once, and another king always. */
const ONCE = new Map<string, ReadonlyArray<string>>([['reign-ahaziah', ['Jehoahaz', 'Azariah']]]);
/** The father of a king whose record does not name him: Josiah, by 1 Chronicles 3:15. */
const FATHER = new Map([['reign-zedekiah', 'Josiah']]);

/** A reading of a reign, or of a text, made once for each. */
export const once = <K, A>(read: (key: K) => A): ((key: K) => A) => {
  const made = new Map<K, { readonly value: A }>();
  return (key) => {
    const found = made.get(key);
    if (found) return found.value;
    const value = read(key);
    made.set(key, { value });
    return value;
  };
};

/** The father a record's own sentence, or its name, gives a king. */
export const fatherOf = (reign: Reign): Option.Option<string> =>
  Option.fromUndefinedOr(/son of ([A-Za-z]+)/u.exec(`${reign.name} ${reign.who}`)?.[1]);

/** Every name a reign's king, or people, is called by. */
export const namesOfReign = once((reign: Reign): ReadonlyArray<string> => [
  ...(reign.name.replace(/ the son of .*/, '').match(/[A-Z][A-Za-z]+/gu) ?? []).filter(
    (name) => name !== 'The',
  ),
  ...(ALSO.get(reign.id) ?? []),
]);
const everyName = once((reign: Reign): ReadonlyArray<string> => [
  ...namesOfReign(reign),
  ...(ONCE.get(reign.id) ?? []),
]);

/** The other reigns whose king shares one of a king's names. */
export const namesakes = once((reign: Reign): ReadonlyArray<Reign> => {
  const names = namesOfReign(reign);
  return all.filter(
    (other) => other.id !== reign.id && namesOfReign(other).some((name) => names.includes(name)),
  );
});

/** The kings the table of verses speaks of, who share a name or have two. */
export const tabled: ReadonlySet<string> = new Set(
  namesakeVerses.flatMap((verse) => verse.kings.map((king) => king.reign)),
);
const namesakeIds: ReadonlyMap<string, ReadonlyArray<string>> = new Map(
  all.map((reign) => [reign.id, namesakes(reign).map((other) => other.id)]),
);

/** Every name two kings of the record share. */
export const sharedNames: ReadonlySet<string> = new Set(
  all
    .filter((reign) => reign.kind !== 'oppression' && namesakes(reign).length > 0)
    .flatMap(namesOfReign),
);

const kingsByRef = new Map(namesakeVerses.map((verse) => [verse.ref, verse.kings]));
/** The kings a verse speaks of by the table, or none for a verse the table does not have. */
export const kingsOf = (ref: string): Option.Option<NamesakeVerse['kings']> =>
  Option.fromUndefinedOr(kingsByRef.get(ref));

const idsOf = (ref: string): ReadonlyArray<string> =>
  Option.match(kingsOf(ref), {
    onNone: () => [],
    onSome: (kings) => kings.map((king) => king.reign),
  });
/** Whether the table gives a verse to a namesake of a king and not to him. */
export const isAnothers = (ref: string, reign: Reign): boolean =>
  !idsOf(ref).includes(reign.id) && namesakes(reign).some((other) => idsOf(ref).includes(other.id));

/** The names of a king's father: as his record has it, and as the father's own record, read by `called`, and the list of kin call him. */
const fathersOf = (
  reign: Reign,
  called: (father: Reign) => ReadonlyArray<string> = namesOfReign,
): ReadonlyArray<string> => {
  const father = Option.getOrElse(fatherOf(reign), () => FATHER.get(reign.id) ?? '');
  const before = all
    .filter((other) => other.from.am < reign.from.am && namesOfReign(other).includes(father))
    .toSorted((a, b) => b.from.am - a.from.am)
    .slice(0, 1);
  return [
    father,
    ...before.flatMap(called),
    ...kin.filter((person) => person.called.includes(father)).flatMap((person) => person.called),
  ].filter((name) => name !== '');
};
const fathersNamed = once((reign: Reign) => fathersOf(reign));
/** Whether a name is that of a king's father. */
export const fatherIs = (reign: Reign, father: string): boolean =>
  fathersNamed(reign).includes(father);
/** The names of the kings who are a king's sons, and no namesake's. */
const sonsOf = once((reign: Reign): ReadonlyArray<string> =>
  all
    .filter(
      (other) =>
        other.kind === reign.kind &&
        fathersNamed(other).some((name) => everyName(reign).includes(name)),
    )
    .filter((son) =>
      [reign, ...namesakes(reign)]
        .filter((each) => each.kind === son.kind && each.from.am < son.from.am)
        .every((each) => each.from.am <= reign.from.am),
    )
    .filter((son) => son.from.am > reign.from.am)
    .flatMap(everyName),
);

const KINGDOMS = new Map([
  ['king-of-judah', { of: 'Judah', city: 'Jerusalem' }],
  ['king-of-israel', { of: 'Israel', city: 'Samaria' }],
]);
const oneOf = (names: ReadonlyArray<string>) => `(?:${names.join('|') || '(?!)'})`;

type Known = {
  readonly names: ReadonlyArray<string>;
  readonly fathers: ReadonlyArray<string>;
  readonly of: string;
  readonly marks: string;
};
/** What a king of the table is known by: his names, his father's, his kingdom, and the words that say one of the last three of him. */
const known: ReadonlyMap<string, Known> = new Map(
  all
    .filter((reign) => tabled.has(reign.id))
    .map((reign) => {
      const names = everyName(reign);
      const fathers = fathersNamed(reign);
      const { of, city } = KINGDOMS.get(reign.kind) ?? { of: '', city: '' };
      const name = oneOf(names);
      const father = oneOf(fathers);
      const apart = namesakes(reign).every((other) => other.kind !== reign.kind);
      const byFather = [
        `${name},?(?: the)? son of ${father}`,
        `${father} (?:his son, |begat |slept with his fathers.*? )${name}`,
        `sons of ${father}(?![A-Za-z])[^.]*?${name}`,
        `${name} (?:his son, |slept with his fathers.*? )${oneOf(sonsOf(reign))} his son`,
        `${name} reigned.*? ${oneOf(sonsOf(reign))} his son`,
        `${oneOf(sonsOf(reign))},?(?: king of ${of},)? the son of ${name}`,
      ];
      const byKingdom = [
        `${name},?(?: (?:the )?son of [A-Z][A-Za-z]+,?)*,? (?:the )?king of ${of}`,
        `${name}(?:,| which).*? kings of ${of}`,
        `${name} to reign over ${of}`,
        `${name} [^.]*?reigned (?:he |in |[A-Za-z]+ and [A-Za-z]+ years |[A-Za-z]+ years? |[A-Za-z]+ months |and ten days )*in ${city}`,
      ];
      const oppressors = [
        { form: `${name} forty years`, when: !names.includes('Ammon') },
        {
          form: `Philistines.*?${oneOf(names.filter((each) => each !== 'Philistines'))}`,
          when: names.includes('Ammon'),
        },
      ];
      const oppression = reign.kind === 'oppression';
      const forms = [
        ...oppressors.filter(({ when }) => oppression && when).map(({ form }) => form),
        ...byFather.filter(() => !oppression),
        ...byKingdom.filter(() => !oppression && apart),
      ];
      return [
        reign.id,
        {
          names,
          fathers: fathersOf(reign, everyName),
          of,
          marks: `(?<![A-Za-z])(?:${forms.join('|')})(?![A-Za-z])`,
        },
      ] as const;
    }),
);

/** Whether the words by which a verse names a king say who he is: his father, his kingdom, or the son who reigned after him. */
export const saysWho = (named: string, reign: string): boolean => saying(reign)(named);
/** The words that say who a king is, as an expression made for the kings that are asked after. */
const saying = once((reign: string) => {
  const marks = new RegExp(known.get(reign)?.marks ?? '(?!)', 'u');
  return once((named: string) => marks.test(named));
});

/** The kind of a reign by its id. */
export const kindOf = (id: string): string => reignById.get(id)?.kind ?? 'no such reign';

const RULER = oneOf([
  ...new Set(
    [...known].filter(([id]) => kindOf(id) !== 'oppression').flatMap(([, each]) => each.names),
  ),
]);
const MENTION = new RegExp(
  `(?<![A-Za-z])(?=(${RULER})(?![A-Za-z])(?:,?(?: the)? son of ([A-Z][A-Za-z]+)(?:,?(?: the)? son of [A-Z][A-Za-z]+)*)?(?:,? (?:the )?king of (Judah|Israel))?)`,
  'gu',
);
type Mention = {
  readonly at: number;
  readonly name: string;
  readonly father: string;
  readonly of: string;
};
const mentionsIn = once((text: string): ReadonlyArray<Mention> =>
  [...text.matchAll(MENTION)].map((match) => ({
    at: match.index,
    name: match[1] ?? '',
    father: match[2] ?? '',
    of: match[3] ?? '',
  })),
);
const fits = (mention: Mention, id: string) =>
  Option.exists(
    present(known.get(id)),
    (king) =>
      king.names.includes(mention.name) &&
      (mention.father === '' || king.fathers.includes(mention.father)) &&
      (mention.of === '' || king.of === mention.of),
  );
/** Each name of a king of the table a verse prints, with the father and the kingdom it gives him there, that fits none of some kings. */
export const unfitted = (text: string, ids: ReadonlyArray<string>): ReadonlyArray<string> =>
  mentionsIn(text)
    .filter((mention) => !ids.some((id) => fits(mention, id)))
    .map(({ name, father, of }) =>
      [name, father && `the son of ${father}`, of && `king of ${of}`].filter(Boolean).join(' '),
    );
/** Whether the words by which a verse names a king give his name another father or kingdom, read on into the verse. */
export const isAnother = (text: string, named: string, id: string): boolean => {
  const from = text.indexOf(named);
  return mentionsIn(text)
    .filter(
      ({ at, name }) =>
        at >= from && at < from + named.length && known.get(id)?.names.includes(name),
    )
    .slice(0, 1)
    .some((mention) => !fits(mention, id));
};
/** Whether words print one of a king's names. */
export const printsName = (words: string, id: string): boolean =>
  mentionsIn(words).some((mention) => known.get(id)?.names.includes(mention.name));

/** The ids of the kings who share a name with a king. */
export const namesakesOf = (id: string): ReadonlyArray<string> => namesakeIds.get(id) ?? [];

/** Every name of a king of Judah or Israel. */
export const rulers: ReadonlyArray<string> = [
  ...new Set(all.filter((reign) => reign.kind.startsWith('king-of-')).flatMap(everyName)),
];
const RULERS = new RegExp(`(?<![A-Za-z])${oneOf(rulers)}(?![A-Za-z])`, 'gu');
/** Whether the table gives a verse to a king and to no namesake of his, and names him otherwise than as another man's father. */
export const isHisAlone = (ref: string, reign: Reign): boolean =>
  idsOf(ref).includes(reign.id) &&
  !namesakesOf(reign.id).some((other) => idsOf(ref).includes(other)) &&
  !Option.getOrElse(kingsOf(ref), () => []).some(
    (king) =>
      king.reign === reign.id &&
      new RegExp(`son of ${oneOf(known.get(reign.id)?.names ?? [])}`, 'u').test(king.named),
  );

/** The names of the kings a text prints, but a king's own. */
export const otherKingsIn = (text: string, id: string): ReadonlyArray<string> =>
  (text.match(RULERS) ?? []).filter((name) => !known.get(id)?.names.includes(name));
