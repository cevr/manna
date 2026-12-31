/**
 * The grounds of the printed sentences: each clause beside the words of the verse it was read against.
 *
 * Whether a sentence is true to its verse is a reading, and no law here decides it. The laws give three things. Nothing a
 * reader is shown changes without a committed reading of it: `digestOf` holds each sentence to its clauses, and
 * `../printed.ts` holds the notes, the labels and the word lists. The words a reading rests on are whole clauses, so none is
 * cut out of its sense. The cheap checks catch a wrong verb, turned roles, a namesake, a nearer doer and a dropped "not".
 *
 * A reading that is itself false, as a wrong doer written into grounds.json and its digest renewed, can pass them all. The
 * review of the reading is for that: `../readings.md` prints each sentence beside its words.
 */
import { Boolean, Option, Schema } from 'effect';

import { present, unless } from '../check.ts';
import { israel } from './israel.ts';
import { callsign, placeIn } from './laws.ts';
import { fatherIs, namesOfReign, once } from './namesakes.ts';
import { reigns } from './reigns.ts';
import type { Texts } from './laws.ts';
import type { Birth, NamesakeVerse, Passage, Reign, Undated } from './schema.ts';
import { bare, namedAfter, phrases, silent, told, undenied, wordsFor } from './words.ts';

const Words = Schema.Struct({ ref: Schema.String, words: Schema.String });

/**
 * A person or thing a sentence speaks of: our words for it, none where the sentence leaves out a subject it has named, the
 * words of the verse for it, and the record it is, where it has one. Where the verse has only "he" or "the king",
 * `known` is the verse that names him.
 */
const Slot = Schema.Struct({
  says: Schema.String,
  words: Schema.String,
  who: Schema.optionalKey(Schema.String),
  known: Schema.optionalKey(Words),
});
type Slot = typeof Slot.Type;

/**
 * One clause of a sentence and the words of a verse that carry it: who does it (`by`), the verb (`does`), whom it is done to
 * or who it comes to (`to`), and whoever else it names beside them, as a king whose days it is told in. `words` run from
 * clause to clause of the verse. `alike` names each row of words.ts the clause was read with, as "slays = slew"; no other
 * row holds in it.
 */
export const Claim = Schema.Struct({
  says: Schema.String,
  ref: Schema.String,
  words: Schema.String,
  by: Schema.optionalKey(Slot),
  does: Schema.optionalKey(Schema.Struct({ says: Schema.String, words: Schema.String })),
  to: Schema.optionalKey(Slot),
  beside: Schema.optionalKey(Schema.Array(Slot)),
  alike: Schema.optionalKey(Schema.Array(Schema.String)),
});
export type Claim = typeof Claim.Type;

/** One printed sentence of a record, its clauses in order, and the digest of the two as they stood when they were last read against each other. */
export const Grounded = Schema.Struct({
  of: Schema.String,
  says: Schema.String,
  claims: Schema.Array(Claim),
  digest: Schema.String,
});
export type Grounded = typeof Grounded.Type;

/** The file grounds.json. */
export const GroundsFile = Schema.fromJsonString(Schema.Array(Grounded));

const slotParts = (slot: Option.Option<Slot>): ReadonlyArray<string> =>
  Option.match(slot, {
    onNone: () => ['', '', '', '', ''],
    onSome: ({ says, words, who, known }) => [
      says,
      words,
      who ?? '',
      known?.ref ?? '',
      known?.words ?? '',
    ],
  });
/** The digest of a sentence and its clauses. `read-grounds.ts` alone writes it, for a record whose sentences were read again. */
export const digestOf = ({ of, says, claims }: Omit<Grounded, 'digest'>): string =>
  Bun.CryptoHasher.hash(
    'sha256',
    [
      of,
      says,
      ...claims.flatMap((claim) => [
        claim.says,
        claim.ref,
        claim.words,
        ...slotParts(present(claim.by)),
        claim.does?.says ?? '',
        claim.does?.words ?? '',
        ...slotParts(present(claim.to)),
        `${claim.beside?.length ?? 0}`,
        ...(claim.beside ?? []).flatMap((slot) => slotParts(Option.some(slot))),
        ...(claim.alike ?? []),
      ]),
    ].join('\n'),
    'hex',
  ).slice(0, 16);

type Quoted = { readonly ref: string; readonly text: string };
type Sentence = {
  readonly of: string;
  readonly self: string;
  readonly says: string;
  readonly quoted: ReadonlyArray<Quoted>;
  readonly under: Option.Option<ReadonlyArray<string>>;
};

const all: ReadonlyArray<Reign> = [...reigns, ...israel];
const plain = once((text: string) => text.replace(/[[\]]/g, ''));
const LETTER = /[A-Za-z]/;
const isWhole = (text: string, at: number, end: number) =>
  !LETTER.test(text.charAt(at - 1)) && !LETTER.test(text.charAt(end));
/** Where the words stand in a text as whole words, from a place on; -1 where they do not. */
const find = (text: string, words: string, start = 0): number => {
  if (words === '') return -1;
  const at = text.indexOf(words, start);
  if (at < 0 || isWhole(text, at, at + words.length)) return at;
  return find(text, words, at + 1);
};
/** The text with the words, where they first stand in it, put for others. */
const put = (text: string, words: string, others: string) => {
  const at = find(text, words);
  if (at < 0) return text;
  return `${text.slice(0, at)}${others}${text.slice(at + words.length)}`;
};
const has = (text: string, words: string) => find(text, words) >= 0;

const besides = new Map([
  ['reign-jehoiakim', ['Eliakim']],
  ['reign-zedekiah', ['Mattaniah']],
  ['reign-cushan', ['Chushanrishathaim']],
  ['reign-philistines-ammon', ['Philistines', 'Ammon']],
  ['christ', ['Jesus', 'Christ']],
]);
const namesByReign = new Map(
  all.map((reign) => [
    reign.id,
    [...namesOfReign(reign), ...(besides.get(reign.id) ?? [])].flatMap((name) =>
      name.split(/ and |, or /),
    ),
  ]),
);
const byId = new Map(all.map((reign) => [reign.id, reign]));
const kings = all.filter((reign) => reign.kind.startsWith('king'));
const isKing = new Set(kings.map((reign) => reign.id));
/** The names of every ruler of the record. */
const RULERS: ReadonlySet<string> = new Set(
  all
    .filter((reign) => reign.kind !== 'captivity')
    .flatMap((reign) => namesByReign.get(reign.id) ?? []),
);
const GOVERNED =
  /(?<![A-Za-z])(?:[Uu]nto|[Tt]o|against|with|[Ff]rom|of|[Ii]n|[Bb]y|[Aa]t|over|upon|before|[Aa]fter) (?:the |all |king |land of |house of |children of |city of |son of )*[A-Z][A-Za-z]+/g;
const NAME = /[A-Z][A-Za-z]+/g;
const rulersIn = once((words: string) =>
  [...words.matchAll(NAME)].filter((match) => RULERS.has(match[0])),
);
const PEOPLES = /^(?:Philistines|Ammon|Midian|Moab)$/;
const SON = /,? (?:the )?(?:son|sons) of [A-Z][A-Za-z]+| [A-Z][A-Za-z]+'s son/g;
/** The words that join a clause to the one before it, where it is told of another subject. */
const JOINS = /^(?:while|where|after|when|so that|for|because|who|whose|which|by which|until) /;
const OPENS = /^(?:while|where|after|when|so|then|also called|or) /;
const PREP =
  /(?:^|[^A-Za-z])(by the hand of|by the mouth of|to|unto|upon|on|against|with|by|before|from|into|over|after|among|for|under|of|in|at|until|toward) (?:the |a )?$/iu;

/** Every sentence the tables print of the persons with no year, the reigns and the birth, with the verses each may stand on. */
export const sentencesOf = (
  persons: ReadonlyArray<Undated>,
  reigning: ReadonlyArray<Reign>,
  birth: Birth,
): ReadonlyArray<Sentence> => [
  ...persons.flatMap((person) => {
    const under = person.under.map((tie) => tie.reign);
    const quoted = [
      ...person.under.flatMap((tie) => tie.scriptures),
      ...person.scriptures,
      ...reigning.filter((reign) => under.includes(reign.id)).flatMap((reign) => reign.scriptures),
    ];
    const one = (field: string, says: string) => ({
      of: `${person.id} ${field}`,
      self: person.id,
      says,
      quoted,
      under: Option.some(under),
    });
    return [
      one('who', person.who),
      ...Option.toArray(present(person.note)).map((note) => one('note', note)),
      ...Option.toArray(present(person.untied)).map((note) => one('untied', note)),
      ...[person.name]
        .filter((name) => / (?:to|of|under|by|from|against) /.test(name.replace(SON, '')))
        .map((name) => one('name', name)),
    ];
  }),
  ...reigning.map((reign) => ({
    of: `${reign.id} who`,
    self: reign.id,
    says: reign.who,
    quoted: reign.scriptures,
    under: Option.none(),
  })),
  {
    of: `${birth.id} who`,
    self: birth.id,
    says: birth.who,
    quoted: birth.scriptures,
    under: Option.none(),
  },
];

const tokens = (text: string) =>
  plain(text)
    .replaceAll("'s", '')
    .match(/[A-Za-z]+/g) ?? [];
const FREE = /^(?:the|a|an|of|and|is|are|that|The|A)$/;
const PRONOUN =
  /^(?:he|He|him|his|His|she|her|they|their|them|it|its|who|whose|himself|thou|thee|thine|me|my|I|us|whom)$/;
/** The rows of words.ts a clause names. */
type Held = ReadonlySet<string>;
/** A row of words.ts as a clause names it. */
export const alikeOf = (ours: string, theirs: string) => `${ours} = ${theirs}`;
/** The words of the verse that a row the clause names puts for ours. */
const heldFor = (word: string, held: Held) =>
  (wordsFor.get(word) ?? []).filter((theirs) => held.has(alikeOf(word, theirs)));
const phrasesStanding = once((ours: string) => phrases.filter((each) => has(ours, each.ours)));
/** The phrases the clause names that stand in our words, each with the words of the verse it was read for. */
const phrasesIn = (ours: string, held: Held) => {
  if (held.size === 0) return [];
  return phrasesStanding(ours)
    .map((each) => ({
      ours: each.ours,
      theirs: each.theirs.filter((theirs) => held.has(alikeOf(each.ours, theirs))),
    }))
    .filter((each) => each.theirs.length > 0);
};
/** Our words less each phrase that a phrase of the verse carries. */
const rephrased = (ours: string, span: string, held: Held) =>
  phrasesIn(ours, held)
    .filter((each) => each.theirs.some((words) => span.includes(words)))
    .reduce((text, each) => put(text, each.ours, ' '), ours);
const capital = (word: string) => `${word.slice(0, 1).toUpperCase()}${word.slice(1)}`;
/** The words of ours that a verse's words do not carry, each phrase of ours taken first. */
const uncarried = (
  ours: string,
  theirs: string,
  held: Held,
  span = theirs,
): ReadonlyArray<string> => {
  const near = (word: string) =>
    has(theirs, word) || has(theirs, word.toLowerCase()) || has(theirs, capital(word));
  return tokens(rephrased(ours, span, held)).filter(
    (word) => !FREE.test(word) && !near(word) && !heldFor(word, held).some(near),
  );
};
/** The words of ours, not its verb, that the list of plain words lacks: an act may hide in one. */
const wild = (ours: string, held: Held): ReadonlyArray<string> =>
  (
    phrasesIn(ours, held)
      .reduce((text, each) => put(text, each.ours, ' '), ours)
      .match(/(?<![A-Za-z'])[a-z]+/g) ?? []
  ).filter((word) => !FREE.test(word) && !PRONOUN.test(word) && !bare.has(word));

/** The words less the father they give a man. */
const head = once((words: string) => words.replace(SON, ''));
/** Whether the words are of something of his ("the days of David", "David's seer") and not of the man himself. */
const genitive = (words: string, names: ReadonlyArray<string>) => {
  const text = head(words);
  return names.some(
    (name) =>
      text.includes(name) &&
      (find(text, `of ${name}`, 1) > 0 ||
        find(text, `of king ${name}`, 1) > 0 ||
        text.includes(`${name}'s `)),
  );
};
const HIS = /^(?:his|their|its) \w/;
const LEADS = /^(to|unto|upon|against|with|by the hand of|by|before|from|into|over|after|under) /;
/** The preposition that stands before the words at a place in the text, or begins them. */
const prepAt = (text: string, at: number, words: string) =>
  (
    PREP.exec(text.slice(Math.max(at - 28, 0), Math.max(at, 0)))?.[1] ??
    LEADS.exec(words)?.[1] ??
    ''
  ).toLowerCase();

type Part = {
  readonly says: string;
  readonly words: string;
  readonly who: string;
  readonly known: typeof Words.Type;
};
const UNKNOWN = { ref: '', words: '' };
const NO_ONE: Part = { says: '', words: '', who: '', known: UNKNOWN };
const partOf = (slot: Option.Option<Slot>): Part =>
  Option.match(slot, {
    onNone: () => NO_ONE,
    onSome: ({ says, words, who = '', known = UNKNOWN }) => ({
      says,
      words: plain(words),
      who,
      known: { ref: known.ref, words: plain(known.words) },
    }),
  });
const PASSIVE = /^(?:is|are|was|were|be) /;
/** A clause with every part it lacks empty, the brackets of the verse taken out. */
const readClaim = (claim: Claim) => {
  const by = partOf(present(claim.by));
  const to = partOf(present(claim.to));
  const beside = (claim.beside ?? []).map((slot) => partOf(Option.some(slot)));
  const does = claim.does ?? { says: '', words: '' };
  const isDone = to.words !== '';
  return {
    says: claim.says,
    ref: claim.ref,
    words: claim.words,
    text: plain(claim.words),
    held: new Set(claim.alike ?? []),
    by,
    to,
    beside,
    does,
    parts: [by, to, ...beside].filter((part) => part.words !== ''),
    passive: PASSIVE.test(does.says) && isDone,
    theirPassive: PASSIVE.test(does.words) && isDone,
  };
};
type Read = ReturnType<typeof readClaim>;

const INVERTS = /^(?:came|said|began|arose|spake|deliverer|was|were|reigned|ceased)/;
type Placed = { readonly words: string; readonly at: number; readonly prep: string };
type Verb = { readonly words: string; readonly from: number; readonly to: number };
const isDoer = (by: Placed, verb: Verb, passive: boolean) => {
  if (/^(?:him|them|her|me|us|thee|whom)$/.test(by.words)) return false;
  const agent = by.prep.startsWith('by');
  if (passive) return agent && by.at >= verb.from;
  if (agent) return true;
  if (by.at < verb.to) return !/^(?:to|unto|upon|against|with|from|before)/.test(by.prep);
  return (
    (INVERTS.test(verb.words) && by.prep === '') || (verb.words === 'written' && by.prep === 'of')
  );
};
const isDoneTo = (done: Placed, verb: Verb, passive: boolean) => {
  if (passive) return done.at < verb.to && done.prep === '';
  if (/^(?:he|He|they|she|I|we|ye|who|which)$/.test(done.words)) return false;
  if (done.at >= verb.from) return !done.prep.startsWith('by');
  return (
    done.at >= 0 && (/^(?:to|unto|upon)$/.test(done.prep) || /^(?:them|whom)/.test(done.words))
  );
};
/** Whether the doer and the one it is done to stand in their places about the verb, on our side or the verse's. */
const roleProblems = (
  text: string,
  read: Read,
  side: 'says' | 'words',
  passive: boolean,
): ReadonlyArray<string> => {
  const words = read.does[side];
  const from = find(text, words);
  if (from < 0) return [`"${words}" is not in "${text}"`];
  const verb = { words, from, to: from + words.length };
  const placed = (part: Part, start: number) => {
    const next = find(text.slice(start), part[side]);
    const at = Boolean.match(next < 0, {
      onTrue: () => find(text, part[side]),
      onFalse: () => next + start,
    });
    return { words: part[side], at, prep: prepAt(text, at, part[side]) };
  };
  const by = placed(read.by, 0);
  const done = placed(read.to, Boolean.match(passive, { onTrue: () => 0, onFalse: () => from }));
  return [
    ...unless(
      by.words === '' || isDoer(by, verb, passive),
      `"${by.words}" does not do it by "${text}"`,
    ),
    ...unless(
      done.words === '' || isDoneTo(done, verb, passive),
      `it is not done to "${done.words}" by "${text}"`,
    ),
  ];
};

type Told = ReadonlyMap<string, NamesakeVerse['kings']>;
/** What a clause is read against: its sentence, the words of the sentence before it, the man last told of, and the names of a record. */
type About = {
  readonly sentence: Sentence;
  readonly before: string;
  readonly last: string;
  readonly kingsIn: Told;
  readonly texts: Texts;
  readonly namesOf: (who: string) => ReadonlyArray<string>;
};
const quotes = (sentence: Sentence, ref: string, words: string) =>
  sentence.quoted.filter((each) => each.ref === ref && plain(each.text).includes(words));
/** The rulers the words name that are not among these names, a father or a house left out. */
const othersIn = (words: string, names: ReadonlyArray<string>): ReadonlyArray<string> => {
  const text = head(words);
  return rulersIn(text)
    .filter(
      (match) =>
        !/(?:of|of king) $/.test(text.slice(0, match.index)) &&
        !PEOPLES.test(match[0]) &&
        !names.includes(match[0]),
    )
    .map((match) => match[0]);
};
/** The words the record quotes after those that name a man, up to a later verse of the book. */
const since = (known: typeof Words.Type, ref: string, about: About) => {
  const from = placeIn(known.ref);
  const to = placeIn(ref);
  if (from.book !== to.book || from.at > to.at) return '';
  const after =
    plain(quotes(about.sentence, known.ref, known.words)[0]?.text ?? '').split(known.words)[1] ??
    '';
  return [
    after,
    ...about.sentence.quoted
      .filter((each) => each.ref.startsWith(from.book))
      .filter((each) => placeIn(each.ref).at > from.at && placeIn(each.ref).at < to.at)
      .map((each) => plain(each.text)),
    '',
  ]
    .join(' ')
    .replace(GOVERNED, '');
};
/** The words of the verse between the one that names a man and the one that means him here. */
const between = (part: Part, read: Read, about: About) => {
  const { known } = part;
  const upTo = read.text.slice(0, find(read.text, part.words));
  if (known.ref === '') return '';
  if (known.ref !== read.ref && about.namesOf(part.who).some((name) => has(read.text, name)))
    return upTo;
  if (known.ref !== read.ref) return `${since(known, read.ref, about)}${upTo}`;
  if (read.text.includes(known.words)) return upTo.split(known.words)[1] ?? '';
  const whole = plain(about.texts.get(read.ref) ?? '');
  return `${whole.split(known.words)[1]?.split(read.text)[0] ?? ''}${upTo}`;
};
/** Our words for a man less the father they give him, where the record's own father is that man. */
const lessFather = (part: Part) => {
  const father = SON_OF.exec(part.says)?.[1];
  const reign = byId.get(part.who);
  if (father && reign && fatherIs(reign, father)) return head(part.says);
  return part.says;
};
const SON_OF = /,? the son of ([A-Z][A-Za-z]+)$/;

/** What is wrong with our words for one a clause speaks of, beside the verse's words for him. */
const partProblems = (part: Part, read: Read, about: About): ReadonlyArray<string> => {
  const label = `"${part.says}"`;
  const { known, words, who } = part;
  const ours = about
    .namesOf(who)
    .filter((name) => !PEOPLES.test(name))
    .reduce(
      (left, name) => put(left, name, ' '),
      rephrased(lessFather(part), `${read.text} … ${words}`, read.held),
    );
  const spoken = `${words} … ${known.words}`;
  return [
    ...unless(part.says === '' || has(read.says, part.says), `${label} is not in "${read.says}"`),
    ...unless(has(read.text, words), `"${words}" is not in "${read.text}"`),
    ...unless(
      known.ref === '' || quotes(about.sentence, known.ref, known.words).length > 0,
      `${known.ref} is not quoted with "${known.words}"`,
    ),
    ...uncarried(ours, spoken, read.held, `${read.text} … ${spoken}`)
      .filter(
        (word) =>
          !PRONOUN.test(word) || (who === '' && !/^(?:its|it|his|her|they|who)$/.test(word)),
      )
      .map((word) => `${label}: "${word}" is not in "${words}"`),
  ];
};
/** What is wrong with the record our words are said to mean: another man by the sentence's own words. */
const saidProblems = ({ says, who }: Part, read: Read, about: About): ReadonlyArray<string> => {
  const names = about.namesOf(who);
  const label = `"${says}"`;
  const isSelf = who === about.sentence.self;
  const named = names.some((name) => has(head(says), name));
  const titled = says.includes('king');
  if (says === '')
    return unless(who === about.last, `"${read.says}" is told of ${about.last}, not ${who}`);
  return [
    ...unless(
      named || PRONOUN.test(says) || /king|his|their|order|days|man of God|him/.test(says),
      `${label} is not ${who}`,
    ),
    ...unless(
      named || isSelf || titled || names.some((name) => has(about.before, name)),
      `${label}: ${who} is not named before`,
    ),
    ...unless(
      !/^(?:he|she|He)$/.test(says) ||
        isSelf ||
        (read.says.startsWith('because ') && who === about.last),
      `${label} reads as the man of the record, not ${who}`,
    ),
    ...unless(says !== 'who' || who === about.last, `"who" is not ${who}`),
  ];
};
/** Whether the words that name a man stand before the word that means him: in an earlier verse of the book, or earlier in the same verse. */
const isNamedBefore = (part: Part, read: Read, texts: Texts) => {
  const { known } = part;
  const one = placeIn(known.ref);
  const here = placeIn(read.ref);
  if (known.ref !== read.ref) return one.book === here.book && one.at < here.at;
  const whole = plain(texts.get(read.ref) ?? '');
  const at = whole.indexOf(read.text) + find(read.text, part.words);
  return find(whole, known.words) <= at;
};
/** What is wrong with the record the verse's words are said to mean: another man by the verse, by what stands before it or by the tables of kings. */
const meantProblems = (part: Part, read: Read, about: About): ReadonlyArray<string> => {
  const { words, who, known } = part;
  const names = about.namesOf(who);
  const label = `"${part.says}"`;
  const named = (text: string) => names.some((name) => has(head(text), name));
  const table = about.kingsIn.get(read.ref) ?? [];
  const entries = table.filter((king) => king.reign === who);
  const byTable = entries.some((king) => plain(king.named).includes(words));
  const told = [who, ...read.parts.map((each) => each.who)].flatMap(about.namesOf);
  const others = [...othersIn(part.says, told), ...othersIn(words, told)];
  const nearer = Boolean.match(named(words) || byTable, {
    onTrue: () => [],
    onFalse: () => othersIn(between(part, read, about), told),
  });
  const isOfHis = genitive(part.says, names);
  return [
    ...unless(names.length > 0, `${who}: no such record`),
    ...unless(others.length === 0, `${label}: ${others.join(', ')} is another`),
    ...unless(named(words) || named(known.words) || byTable, `${label}: no verse names "${words}"`),
    ...unless(
      isPair(who) ||
        !Boolean.match(WOMEN.test(who), { onTrue: () => MAN, onFalse: () => WOMAN }).test(words),
      `${label}: "${words}" is not ${who}`,
    ),
    ...unless(
      known.ref === '' ||
        named(words) ||
        isNamedBefore(part, read, about.texts) ||
        namedAfter.some(
          (each) => each.ref === read.ref && each.words === words && each.known === known.words,
        ),
      `${label}: "${words}" stands before "${known.words}"`,
    ),
    ...unless(nearer.length === 0, `${label}: "${words}" follows ${nearer.join(', ')}`),
    ...unless(
      !named(words) ||
        isOfHis ||
        HIS.test(part.says) ||
        !genitive(words, names) ||
        prepAt(read.text, find(read.text, words), words) !== '',
      `${label}: "${words}" is not himself`,
    ),
    ...unless(
      !/^(?:us|them|they)$/.test(head(words)) || !isKing.has(who) || isOfHis,
      `${label}: "${words}" is more than one`,
    ),
    ...unless(
      !isKing.has(who) || table.length === 0 || entries.length > 0 || genitive(words, names),
      `${label}: ${read.ref} is no verse of ${who}`,
    ),
    ...unless(
      Option.match(about.sentence.under, {
        onNone: () => true,
        onSome: (under) => !byId.has(who) || under.includes(who) || named(words),
      }),
      `${label}: he is under no ${who}`,
    ),
  ];
};
/** One the clause gives no record: no ruler, and by the verse no ruler named nearer than he. */
const strangerProblems = (part: Part, read: Read, about: About): ReadonlyArray<string> => {
  const told = read.parts.flatMap((each) => about.namesOf(each.who));
  const nearer = othersIn(between(part, read, about), told);
  return [
    ...unless(
      rulersIn(head(part.says)).every((match) => PEOPLES.test(match[0])),
      `"${part.says}": a ruler, and no record`,
    ),
    ...unless(
      has(head(part.known.words), nearer[0] ?? '') || nearer.length === 0,
      `"${part.says}": "${part.words}" follows ${nearer.join(', ')}`,
    ),
  ];
};

/** What is wrong with the preposition before one a clause speaks of: not the verse's, nor a plain word for it. */
const prepProblems = (part: Part, read: Read, tells: boolean): ReadonlyArray<string> => {
  const { says, words } = part;
  const rephrases = phrasesIn(read.says, read.held).some(
    (each) =>
      (each.ours.includes(says) ||
        says.startsWith(each.ours) ||
        has(read.says, `${each.ours} ${says}`)) &&
      each.theirs.some((theirs) => read.text.includes(theirs)),
  );
  if (/^(?:|his|their|its|he)$/.test(says) || rephrases) return [];
  const verbAt = Math.max(find(read.text, read.does.words), 0);
  const next = find(read.text.slice(verbAt), words);
  const at = Boolean.match(next < 0, {
    onTrue: () => find(read.text, words),
    onFalse: () => next + verbAt,
  });
  const ours = prepAt(read.says, find(read.says, says), says);
  const theirs = prepAt(read.text, at, words);
  const plainly =
    ours === '' && (theirs === 'of' || (tells && theirs === 'unto' && read.does.says === 'tells'));
  const inOneWord = theirs === '' && /^thou |'s |^his |^[hH]e$/.test(words);
  return unless(
    ours === theirs ||
      plainly ||
      inOneWord ||
      (ours === 'by' && theirs.startsWith('by ')) ||
      heldFor(ours, read.held).includes(theirs),
    `"${ours} ${says}" is "${theirs} ${words}" in the verse`,
  );
};

const HEDGE =
  /(?<!they )(?<![A-Za-z])(to|not|should|shall|shalt|will|would|may|might|never|nor|no) $/;
const NOT = /(?<![A-Za-z])(?:not|never|neither|nor|no)(?![A-Za-z])/;
/** Whether the verse says it with a "not", or as a thing sought, promised or allowed, where our words do not. */
const moodProblems = ({ says, text, does, by }: Read): ReadonlyArray<string> => {
  const at = Math.max(find(text, does.words), 0);
  const hedge = HEDGE.exec(text.slice(Math.max(at - 16, 0), at))?.[1] ?? '';
  const subject = find(text, by.words);
  const gap = Boolean.match(subject >= 0 && subject < at, {
    onTrue: () => text.slice(subject + by.words.length, at).replace(/^.* but /, ''),
    onFalse: () => '',
  });
  const next = /^ [a-z]+/.exec(text.slice(at + does.words.length))?.[0] ?? '';
  return [
    ...unless(
      hedge === '' ||
        has(`${says.split(does.says)[0]} ${does.says}`, hedge) ||
        (hedge === 'shall' && has(says, 'will')),
      `"${text}" has "${hedge}" before it`,
    ),
    ...unless(!NOT.test(`${gap}${next}`) || NOT.test(says), `"${text}" says it is not so`),
  ];
};
/** Whether a record is of two people, as Deborah and Barak. */
const isPair = (who: string) => byId.get(who)?.name.includes(' and ') ?? false;
/** Whether one man does it to himself, where a record is not of two people. */
const selfProblems = ({ says, by, to }: Read, about: About): ReadonlyArray<string> => {
  const names = about.namesOf(by.who);
  return unless(
    by.who === '' ||
      by.who !== to.who ||
      isPair(by.who) ||
      genitive(by.words, names) ||
      genitive(to.words, names),
    `"${says}": ${by.who} does it to himself`,
  );
};
/** Whether the verse has a bare "he" do it to a bare "him", and no reading of ours sets the two apart. */
const pairProblems = ({ ref, text, by, to }: Read): ReadonlyArray<string> =>
  unless(
    !PRONOUN.test(by.words) ||
      !PRONOUN.test(to.words) ||
      told.some(
        (each) =>
          each.ref === ref &&
          has(text, each.words) &&
          has(by.known.words, each.by) &&
          has(to.known.words, each.to),
      ),
    `${ref}: "${by.words}" and "${to.words}" are not set apart in words.ts`,
  );

const AGENT = /(?<![A-Za-z])(?:[A-Z][A-Za-z]+|children|people|men|princes|servants)(?![A-Za-z])/g;
const NO_AGENT =
  /^(?:And|But|So|Then|Now|For|In|When|Thus|Because|Therefore|He|I|Why|The|To|This|Moreover|Howbeit|Also|Yet)$/;
const MAN = /^(?:he|him|his)$/iu;
const WOMAN = /^(?:she|her)$/iu;
/** The women of the record. */
const WOMEN = /^(?:reign-athaliah|prophet-huldah|prophet-noadiah)$/;
/** A clause of its own that opens with the word for its doer, as "And he fled". */
const SUBJECT = /^(?:(?:and|but|then|so|for) )?(he|she|they) (?!.*[A-Z])/i;
/** Everything before the clause a verb stands in: up to the last mark, "and" or "but". */
const BEFORE_CLAUSE = /^.*(?:[,;:.?]| and | but )(?= )?/;
/** The names and peoples that stand as a doer in the words: none under a preposition, and none of those the clause tells of. */
const agentsIn = (words: string, told: ReadonlyArray<string>): ReadonlyArray<string> =>
  (words.replace(GOVERNED, '').match(AGENT) ?? []).filter(
    (name) => !NO_AGENT.test(name) && !told.includes(name),
  );
/** Whether another stands between the doer and the verse's verb, or a new clause between the verb and the one it is done to. */
const reachProblems = (read: Read, about: About) => {
  const { text, does, by, to, beside, parts } = read;
  const told = parts.flatMap((part) => about.namesOf(part.who));
  const verbAt = find(text, does.words);
  const verbEnd = verbAt + does.words.length;
  const doer = find(text, by.words);
  const lead = text
    .slice(doer + by.words.length, Math.max(verbAt, doer + by.words.length))
    .replace(/(?:unto|to|against|with|from) (?:king )?[A-Z][a-z]+/g, '');
  const agents = [...(lead.match(/LORD|God/g) ?? []), ...othersIn(lead, told)].filter(
    () => doer >= 0,
  );
  const ownClause = put(
    text.slice(0, Math.max(verbAt, 0)).replace(BEFORE_CLAUSE, ''),
    by.words,
    '',
  );
  const nearest = agentsIn(ownClause, told).filter(
    () => by.words !== '' && !read.theirPassive && !/^(?:deliverer|written)$/.test(does.words),
  );
  const pronoun = SUBJECT.exec(ownClause.trimStart())?.[1] ?? '';
  return [
    ...unless(
      pronoun === '' || doer < 0 || doer > verbAt || by.words === '' || read.theirPassive,
      `"${pronoun}" is nearer to "${does.words}" than "${by.words}"`,
    ),
    ...unless(
      agents.length === 0,
      `${agents.join(', ')} stands between "${by.words}" and "${does.words}"`,
    ),
    ...unless(
      nearest.length === 0,
      `${nearest.join(', ')} is nearer to "${does.words}" than "${by.words}"`,
    ),
    ...[to, ...beside].flatMap((part) => {
      const next = find(text.slice(verbEnd), part.words);
      const gap = text.slice(verbEnd, verbEnd + Math.max(next, 0));
      return unless(
        !/[;:.]|(?:and|which|that|,) (?:he|she|they|I|we) /.test(gap) &&
          othersIn(gap, told).length === 0,
        `"${does.words}" does not reach "${part.words}"`,
      );
    }),
  ];
};
/** What is wrong with the act of a clause: not the verse's verb, no one to do it, or the doer and the other turned round. */
const actProblems = (read: Read, about: About): ReadonlyArray<string> => {
  const { says, text, does, by, to } = read;
  if (does.words === '') return unless(to.words === '', `"${says}" is done to one, by no verb`);
  return [
    ...uncarried(does.says.replace(/^to /, ''), does.words, read.held).map(
      (word) => `"${word}" is not what "${does.words}" says`,
    ),
    ...unless(
      by.words !== '' || read.passive || does.says.startsWith('to '),
      `"${says}": no one does it`,
    ),
    ...unless(
      to.words !== '' || PASSIVE.test(does.says) === PASSIVE.test(does.words),
      `"${does.says}" turns "${does.words}"`,
    ),
    ...moodProblems(read),
    ...selfProblems(read, about),
    ...reachProblems(read, about),
    ...pairProblems(read),
    ...roleProblems(says, read, 'says', read.passive),
    ...roleProblems(text, read, 'words', read.theirPassive),
  ];
};
/** What is wrong with one clause: a word no verse has, a man not the one the verse means, or an act that is not the verse's. */
const claimProblems = (claim: Claim, about: About): ReadonlyArray<string> => {
  const read = readClaim(claim);
  const { says, text, parts, does } = read;
  const rest = [...parts, does]
    .filter((part) => part.says !== '')
    .toSorted((a, b) => b.says.length - a.says.length)
    .reduce((left, part) => put(left, part.says, ' · '), says)
    .replace(OPENS, '');
  const governed = [read.to, ...read.beside].filter(
    (part) => part.words !== '' && !(read.passive && part === read.to),
  );
  return [
    ...spanProblems(claim, read, about),
    ...parts.flatMap((part) => partProblems(part, read, about)),
    ...parts
      .filter((part) => part.who === '')
      .flatMap((part) => strangerProblems(part, read, about)),
    ...parts
      .filter((part) => part.who !== '')
      .flatMap((part) => [...saidProblems(part, read, about), ...meantProblems(part, read, about)]),
    ...governed.flatMap((part) => prepProblems(part, read, !read.passive)),
    ...uncarried(rest, `${text} … ${parts.map((part) => part.known.words).join(' … ')}`, read.held)
      .filter((word) => !PRONOUN.test(word))
      .filter((word) => word !== 'by' || !read.passive || read.by.words === '')
      .map((word) => `"${word}" is not in "${text}"`),
    ...[rest, ...parts.map((part) => part.says)]
      .flatMap((ours) => wild(ours, read.held))
      .map((word) => `"${word}" is no plain word: if it is an act, it is the clause's verb`),
    ...unless(rulersIn(rest).length === 0, `"${rest}": a ruler with no words of his own`),
    ...actProblems(read, about),
  ];
};

/** The marks a clause of a verse ends at: a comma, a semicolon, a colon, a period and a question mark. */
const MARK = /[,;:.?]/;
/** Whether words of a verse run from clause to clause: from its start or after a mark, up to a mark or to its end. A bracket is no mark. */
export const isWholeClause = (verse: string, words: string): boolean => {
  const at = verse.indexOf(words);
  if (at < 0) return false;
  const lead = verse.slice(0, at).replace(/[\s¶]+$/, '');
  const rest = verse.slice(at + words.length);
  return (
    (lead === '' || MARK.test(lead.slice(-1))) &&
    (rest === '' || MARK.test(rest.slice(0, 1))) &&
    (rest === '' || !MARK.test(words.slice(-1)))
  );
};
/** What a failure of the "not" law adds: which words it reads a denial by. */
export const DENIED_IN =
  'deny it by not, cannot, neither, nor, no, none, never, nothing or without; a denial in other words is refused: reword it';
/**
 * Whether words hold a "not" that ours do not. A denial must be carried by one of the words listed in `NEGATIONS`: a true one
 * in other words ("fails to agree with", "refuses to be reconciled with") is refused, and is to be reworded.
 */
export const leavesOut = (ref: string, theirs: string, ours: string): boolean =>
  denials(lessUndenied(ref, theirs)).length > denials(ours).length;
const NEGATIONS =
  /(?<![A-Za-z])(?:not|cannot|neither|nor|no(?!\. [IVX\d])|none|never|nothing|without)(?![A-Za-z])/gi;
const denials = (words: string): ReadonlyArray<string> => words.match(NEGATIONS) ?? [];
/** The words of a verse or paragraph less the denials that were read, there and nowhere else, to leave the act standing. */
const lessUndenied = (ref: string, words: string): string =>
  undenied
    .filter((each) => each.ref === ref)
    .reduce((left, each) => left.replace(plain(each.words), ''), plain(words));
/**
 * What is wrong with the words a clause rests on: a verse the record does not quote, or an act the quotation does not reach;
 * words cut out of a clause; or a "not" of theirs that ours do not say.
 */
const spanProblems = (claim: Claim, read: Read, about: About): ReadonlyArray<string> => {
  const quoted = about.sentence.quoted.filter((each) => each.ref === claim.ref);
  const told = [read.does.words, ...read.parts.map((part) => part.words)];
  const theirs = denials(lessUndenied(claim.ref, claim.words));
  const ours = denials(claim.says);
  return [
    ...unless(
      quoted.some((each) => told.every((words) => plain(each.text).includes(words))),
      `${claim.ref} is not quoted with "${told.join('", "')}"`,
    ),
    ...unless(
      isWholeClause(about.texts.get(claim.ref) ?? '', claim.words),
      `${claim.ref}: "${claim.words}" is not whole clauses of the verse`,
    ),
    ...unless(
      theirs.length <= ours.length,
      `"${claim.says}" leaves out a "${theirs.join('", "')}" of "${claim.words}": ${DENIED_IN}`,
    ),
  ];
};

type Reading = {
  readonly left: string;
  readonly loose: ReadonlyArray<string>;
  readonly named: string;
  readonly last: string;
  readonly problems: ReadonlyArray<string>;
};
/** The one a clause is told of: whom it is done to in a passive, else the doer. */
const toldOf = (read: Read) =>
  [read.to]
    .filter(() => read.passive)
    .concat(read.by, read.to)
    .find((part) => part.words !== '') ?? NO_ONE;
/** Reads one clause of a sentence after those before it. */
const readOn = (
  state: Reading,
  claim: Claim,
  whole: string,
  about: Omit<About, 'before' | 'last'>,
): Reading => {
  const at = state.left.indexOf(claim.says);
  const [loose, left] = Boolean.match(at < 0, {
    onTrue: () => [claim.says, state.left],
    onFalse: () => [state.left.slice(0, at), state.left.slice(at + claim.says.length)],
  });
  const read = readClaim(claim);
  const main = toldOf(read);
  const nearest =
    read.parts
      .filter((part) => part.says !== '')
      .toSorted((a, b) => claim.says.lastIndexOf(b.says) - claim.says.lastIndexOf(a.says))
      .at(0)?.who ?? state.named;
  const stays = main.says === '' || (JOINS.test(claim.says) && state.last !== '');
  return {
    left,
    loose: [...state.loose, loose],
    named: nearest,
    last: Boolean.match(stays, { onTrue: () => state.last, onFalse: () => main.who }),
    problems: [
      ...state.problems,
      ...claimProblems(claim, {
        ...about,
        before: whole.slice(0, whole.length - state.left.length + Math.max(at, 0)),
        last: Boolean.match(/^(?:who|because) /.test(claim.says), {
          onTrue: () => state.named,
          onFalse: () => state.last,
        }),
      }),
    ],
  };
};
/** What is wrong with the grounds of one sentence. */
const sentenceProblems = (
  { says, claims, ...held }: Grounded,
  about: Omit<About, 'before' | 'last'>,
): ReadonlyArray<string> => {
  const read = claims.reduce<Reading>((state, claim) => readOn(state, claim, says, about), {
    left: says,
    loose: [],
    named: '',
    last: '',
    problems: [],
  });
  return [
    ...unless(
      says === about.sentence.says,
      `"${about.sentence.says}" is not the sentence that was read`,
    ),
    ...unless(
      held.digest === digestOf({ says, claims, ...held }),
      'changed since it was read: run read-grounds.ts',
    ),
    ...[...read.loose, read.left]
      .flatMap((loose) => loose.split(/[.;,]/))
      .map((loose) => loose.trim())
      .filter((loose) => loose !== '' && !silent.includes(loose))
      .map((loose) => `"${loose}" stands on no verse`),
    ...read.problems,
  ];
};

/**
 * What is wrong with the grounds of the printed sentences: a sentence with none, or changed since it was last read; a
 * clause no words of a verse carry; words of ours that stand in no clause and claim something.
 */
export const groundProblems = (
  grounds: ReadonlyArray<Grounded>,
  sentences: ReadonlyArray<Sentence>,
  kingsIn: Told,
  persons: ReadonlyArray<Undated>,
  texts: Texts,
): ReadonlyArray<string> => {
  const held = new Map(grounds.map((each) => [each.of, each]));
  const known = new Set(sentences.map((sentence) => sentence.of));
  const names = new Map<string, ReadonlyArray<string>>([
    ...besides,
    ...namesByReign,
    ...persons.map((person): [string, ReadonlyArray<string>] => [
      person.id,
      [callsign(person), ...person.name.split(/ and /).slice(0, 1)],
    ]),
  ]);
  const namesOf = (who: string) => names.get(who) ?? [];
  return [
    ...unless(held.size === grounds.length, 'a sentence is grounded twice'),
    ...grounds.filter((each) => !known.has(each.of)).map((each) => `${each.of}: no such sentence`),
    ...sentences.flatMap((sentence) =>
      Option.match(present(held.get(sentence.of)), {
        onNone: () => [`"${sentence.says}" has no grounds`],
        onSome: (each) => sentenceProblems(each, { sentence, kingsIn, texts, namesOf }),
      }).map((problem) => `${sentence.of}: ${problem}`),
    ),
  ];
};

/**
 * What is wrong with the lists of words.ts beside the clauses read with them: a row a clause names that no list has or that
 * does not stand in the clause, a row no clause names, and a reading of a pronoun no clause was read with.
 */
export const listProblems = (grounds: ReadonlyArray<Grounded>): ReadonlyArray<string> => {
  const rows = new Map(
    [...wordsFor]
      .map(([ours, theirs]) => ({ ours, theirs }))
      .concat(phrases)
      .flatMap(({ ours, theirs }) =>
        theirs.map((each) => [alikeOf(ours, each), { ours, theirs: each }] as const),
      ),
  );
  const claims = grounds.flatMap((each) => each.claims.map((claim) => ({ of: each.of, claim })));
  const named = new Set(claims.flatMap(({ claim }) => claim.alike ?? []));
  const reads = claims.map(({ claim }) => readClaim(claim));
  return [
    ...claims.flatMap(({ of, claim }) =>
      (claim.alike ?? []).flatMap((row) => {
        const { ours = '', theirs = '' } = rows.get(row) ?? {};
        const parts = [claim.by, claim.to, ...(claim.beside ?? [])];
        const spoken = plain(
          [claim.words, ...parts.map((part) => part?.known?.words ?? '')].join(' … '),
        );
        return unless(
          has(claim.says, ours) &&
            spoken.toLowerCase().includes(theirs.toLowerCase()) &&
            ours !== '',
          `${of}: "${row}" is no row of words.ts read in "${claim.says}"`,
        );
      }),
    ),
    ...[...rows.keys()]
      .filter((row) => !named.has(row))
      .map((row) => `"${row}": no clause was read with it`),
    ...told
      .filter(
        (each) =>
          !reads.some(
            ({ ref, text, by, to }) =>
              ref === each.ref &&
              has(text, each.words) &&
              has(by.known.words, each.by) &&
              has(to.known.words, each.to),
          ),
      )
      .map((each) => `${each.ref} "${each.words}": no clause was read with it`),
    ...namedAfter
      .filter(
        (each) =>
          !reads.some(({ ref, parts }) =>
            parts.some(
              (part) =>
                ref === each.ref && part.words === each.words && part.known.words === each.known,
            ),
          ),
      )
      .map((each) => `${each.ref} "${each.words}": no clause was read with it`),
  ];
};

/** The clauses that say a person and a king he is tied to did something to each other, and that no passage tells. */
export const unpassed = (
  grounds: ReadonlyArray<Grounded>,
  persons: ReadonlyArray<Undated>,
  passages: ReadonlyArray<Passage>,
): ReadonlyArray<string> =>
  persons.flatMap((person) => {
    const his = passages.filter((passage) => passage.person === person.id);
    const isTold = (says: string, reign: string) =>
      his.some(
        (passage) =>
          passage.reign === reign &&
          (passage.says ?? '')
            .split(', ')
            .some((part) => part !== '' && (says.includes(part) || part.includes(says))),
      );
    return grounds
      .filter((each) => each.of === `${person.id} who`)
      .flatMap((each) => each.claims.map(readClaim))
      .filter(({ by, to }) => by.who === person.id || to.who === person.id)
      .flatMap(({ says, by, to }) =>
        [by.who, to.who]
          .filter((who) => isKing.has(who) && !isTold(says, who))
          .map((who) => `${person.id}: "${says}" is in no passage of ${who}`),
      );
  });
