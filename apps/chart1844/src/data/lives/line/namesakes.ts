import { Option } from 'effect';

import { israel } from './israel.ts';
import { reigns } from './reigns.ts';
import type { Reign } from './schema.ts';

const all: ReadonlyArray<Reign> = [...reigns, ...israel];

/** The names Kings, Chronicles and Jeremiah give a king often, where his record's name does not print them. */
const ALSO = new Map<string, ReadonlyArray<string>>([
  ['reign-abijam', ['Abijah', 'Abia']],
  ['reign-jehoram', ['Joram']],
  ['reign-joash', ['Jehoash']],
  ['reign-jehoahaz', ['Shallum']],
  ['reign-jehoiachin', ['Jeconiah', 'Coniah']],
]);
/** The names Chronicles gives a king once, and another king always: they are his where the verse gives his father, and may be where it gives nothing. */
const ONCE = new Map<string, ReadonlyArray<string>>([['reign-ahaziah', ['Jehoahaz', 'Azariah']]]);
/** The father of a king whose record does not name him: Josiah, by 1 Chronicles 3:15. */
const FATHER = new Map([['reign-zedekiah', 'Josiah']]);

/** The father a record's own sentence, or its name, gives a king. */
export const fatherOf = (reign: Reign): Option.Option<string> =>
  Option.fromUndefinedOr(/son of (\p{L}+)/u.exec(`${reign.name} ${reign.who}`)?.[1]);

/** Every name a reign's king, or people, is called by. */
export const namesOfReign = (reign: Reign): ReadonlyArray<string> => [
  ...(reign.name.replace(/ the son of .*/, '').match(/\p{Lu}\p{L}+/gu) ?? []).filter(
    (name) => name !== 'The',
  ),
  ...(ALSO.get(reign.id) ?? []),
];
const everyName = (reign: Reign): ReadonlyArray<string> => [
  ...namesOfReign(reign),
  ...(ONCE.get(reign.id) ?? []),
];

/** The other reigns whose king shares one of a king's names. */
export const namesakes = (reign: Reign): ReadonlyArray<Reign> =>
  all.filter(
    (other) =>
      other.id !== reign.id &&
      namesOfReign(other).some((name) => namesOfReign(reign).includes(name)),
  );

const RULER = [...new Set(all.flatMap(everyName))]
  .toSorted((a, b) => b.length - a.length)
  .join('|');
const MENTION = new RegExp(`(?<!\\p{L})(${RULER})(?!\\p{L})`, 'gu');
const EPITHET =
  /^,?(?: \[(?:was|the)\])? (?:(?:the )?son of (\p{Lu}\p{L}+)|(?:the )?king of (Judah|Israel))/u;
const LISTED = new RegExp(
  `^(?:,? (?:\\[?and\\]? )?(?:${RULER}))*,? (?:his fathers, )?kings of (Judah|Israel)`,
  'u',
);
const PLACE =
  /(?:over (?:all )?|(?:reign(?:ed)?(?: he)?|years?|months|buried|[Hh]is upper chamber that \[was\])(?: with his fathers)? in |buried .{0,30}?in )(Judah|Israel|Jerusalem|Samaria)(?!\p{L})/u;
const KING_OF = /(?<!\p{L})king of (Judah|Israel)/u;
const KINGDOM = new Map([
  ['Judah', 'king-of-judah'],
  ['Jerusalem', 'king-of-judah'],
  ['Israel', 'king-of-israel'],
  ['Samaria', 'king-of-israel'],
]);

type Epithets = {
  readonly fathers: ReadonlyArray<string>;
  readonly of: string;
  readonly rest: string;
};
const epithets = (text: string, fathers: ReadonlyArray<string> = [], of = ''): Epithets => {
  const next = EPITHET.exec(text);
  if (!next) return { fathers, of, rest: text };
  return epithets(
    text.slice(next[0].length),
    [...fathers, ...next.slice(1, 2).filter(Boolean)],
    of || (next[2] ?? ''),
  );
};

type Names = (reign: Reign) => ReadonlyArray<string>;
const fits = (names: Names, name: string, father: string, of: string): ReadonlyArray<string> => {
  const kingdom = KINGDOM.get(of);
  return all
    .filter((reign) => {
      const his = Option.getOrElse(fatherOf(reign), () => FATHER.get(reign.id) ?? '');
      const sameFather = all
        .map(names)
        .some((called) => [father, his].every((one) => called.includes(one)));
      return (
        names(reign).includes(name) &&
        (!father || !his || father === his || sameFather) &&
        (!kingdom || !reign.kind.startsWith('king-of-') || reign.kind === kingdom)
      );
    })
    .map((reign) => reign.id);
};

/** A king a verse names: by which name, the reigns it can be, whether it is only as another man's father, and whether it is `bare`, with no father and no kingdom said. */
export type Mention = {
  readonly name: string;
  readonly reigns: ReadonlyArray<string>;
  readonly asFather: boolean;
  readonly bare: boolean;
};

/** Every king a verse names, each by the father and the kingdom his own clause gives him; a bare name after a king so known, who carries it, is that king again. */
export const mentionsIn = (text: string): ReadonlyArray<Mention> => {
  const found = [...text.matchAll(MENTION)].filter(
    (match) => !/son of $/.test(text.slice(0, match.index)),
  );
  const read = found.flatMap((match, index) => {
    const name = match[0];
    const start = match.index + name.length;
    const said = epithets(text.slice(start));
    const clause = said.rest.split(MENTION)[0] ?? '';
    const of = said.of || (LISTED.exec(text.slice(start))?.[1] ?? PLACE.exec(clause)?.[1] ?? '');
    const before =
      /^(?:And|So|Now) (\p{Lu}\p{L}+) slept/u.exec(text)?.[1] ?? found[index - 1]?.[0] ?? '';
    const fathers = [
      ...said.fathers,
      ...[before].filter(
        (one) =>
          one !== '' && said.fathers.length === 0 && /^ his (?:\w+ )?son/.test(text.slice(start)),
      ),
    ];
    return [name, ...said.fathers].map((one, at) => {
      const father = fathers[at] ?? '';
      const bare = father === '' && of === '';
      const often = [fits(namesOfReign, one, father, of)].filter(
        (ids) => ids.length > 0 && at === 0 && !bare,
      );
      return {
        name: one,
        reigns: often[0] ?? fits(everyName, one, father, of),
        asFather: at > 0,
        bare,
      };
    });
  });
  return read.map((mention, index) => {
    const marked = read
      .slice(0, index)
      .filter((each) => !each.asFather && each.reigns.some((id) => mention.reigns.includes(id)))
      .at(-1);
    if (!mention.bare || !marked || marked.reigns.length > 1) return mention;
    return { ...mention, reigns: marked.reigns };
  });
};

/**
 * What a verse says of the king of a reign. Each king it names is known by the father and the kingdom his own clause
 * gives him, under any name his record carries, and never by the name alone where another king shares it. `another`:
 * every king of his names in the verse is some other. `decides`: the verse means him, not merely as a father, and
 * no namesake. A verse that names neither, and says only "the king of Judah" or "the king
 * of Israel", means the one of them who reigns there.
 */
export const readsOf = (text: string, reign: Reign) => {
  const mentions = mentionsIn(text).filter((mention) => everyName(reign).includes(mention.name));
  const kingdom = KINGDOM.get(KING_OF.exec(text)?.[1] ?? '');
  const unnamed = [reign, ...namesakes(reign)]
    .filter((each) => mentionsIn(text).length === 0 && each.kind === kingdom)
    .map((each) => each.id);
  const read = [...mentions, { name: '', reigns: unnamed, asFather: false, bare: false }].filter(
    (mention) => mention.reigns.length > 0,
  );
  const foreign = read.filter((mention) => !mention.reigns.includes(reign.id));
  return {
    another: foreign.length > 0 && foreign.length === read.length,
    decides:
      foreign.length === 0 &&
      read.some((mention) => mention.reigns.join() === reign.id && !mention.asFather),
  };
};
