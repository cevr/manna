import type { Sources } from '../../corpus.ts';
import { plain } from '../../sources.ts';
import { unless } from '../lives/check.ts';
import type {
  Awaiting,
  Claim,
  Difference,
  Figure,
  Nameless,
  Neighbour,
  Unentered,
} from './schema.ts';

const MONTH =
  '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\b\\.?';
const ORDINAL =
  '(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|(?:four|fif|six|seven|eigh|nine)teenth|twentieth|twenty-\\w+|thirtieth|thirty-first)';
const NUMBERED = '\\d{1,2}(?:st|nd|rd|th|d)?';

/** What a figure of each kind looks like in print. A year before Christ is also a bare number of three digits, for that is how a table and a sum give it, and a year of the Julian period. */
const LOOKS: Readonly<Record<Figure, RegExp>> = {
  'year B.C.': /\bb\. ?c\.? ?\d+|\b\d+ b\. ?c\b|\b4[2-7]\d\d\b|(?<![\d,.])\b\d{3}\b(?![,.]?\d)/gi,
  'year A.D.': /\ba\. ?d\. ?\d+/gi,
  'day of a month': new RegExp(
    `\\b${MONTH} ?(?:the )?${NUMBERED}\\b|\\b(?:${NUMBERED}|${ORDINAL})(?: day)?(?: of)? ${MONTH}|calends of \\w+|\\b${NUMBERED} (?:of (?:that|our|this)\\b|inst)|\\bthe \\d{1,2}(?:st|nd|rd|th|d)(?=[,;.\\]])`,
    'gi',
  ),
  weekday:
    /\b(?:sun|mon|tues|wednes|thurs|fri|satur)day\b|\b(?:first|second|third|fourth|fifth|sixth|seventh) day of the week\b/gi,
};

const folded = (text: string) => plain(text).toLowerCase();

/** The figures of the kinds a difference asks for in a folded paragraph that names one of the folded words it asks about, or none where it names none. */
const figuresRead = (
  read: string,
  about: ReadonlyArray<string>,
  figures: Difference['figures'],
): ReadonlyArray<string> => {
  if (!about.some((word) => read.includes(word))) return [];
  return [
    ...new Set(
      figures.flatMap((kind) =>
        (read.match(LOOKS[kind]) ?? []).map((figure) => figure.replace(/\.$/, '')),
      ),
    ),
  ];
};

/** One paragraph raised for a difference: the figures of the kind it holds that the words we quote from it there do not give, those of them a side of the difference gives (`sided`, by their number), and whether we quote any. */
export type Raised = Neighbour & {
  readonly to: string;
  readonly quoted: boolean;
  readonly left: ReadonlyArray<string>;
  readonly sided: ReadonlyArray<string>;
};

/** The years a text gives, bare of their era: 457 of "b. c. 457". */
const yearsOf = (text: string): ReadonlyArray<string> => text.match(/\d{3,}/g) ?? [];

/** Every paragraph the sources hold, and those beside a cited one that have no reference and are kept by their id, that could give a further figure for a difference. */
export const raisedFor = (
  claims: ReadonlyArray<Claim>,
  differences: ReadonlyArray<Difference>,
  sources: Sources,
  nameless: ReadonlyArray<Nameless>,
): ReadonlyArray<Raised> => {
  const paragraphs = [
    ...[...sources.byWork].flatMap(([work, all]) =>
      all.map(({ ref, text }) => ({ work, ref, read: folded(text) })),
    ),
    ...nameless.map(({ id, text, work }) => ({ work, ref: id, read: folded(text) })),
  ];
  return differences.flatMap((difference) => {
    const quotes = [
      ...difference.answers,
      ...claims
        .filter(({ id }) => difference.of.some(({ claim }) => claim === id))
        .flatMap((claim) => claim.quotes),
    ];
    const about = difference.about.map(folded);
    const { claimed, computed, neither } = difference.sides;
    const given = new Set([...claimed, ...computed, ...neither].flatMap(yearsOf));
    return paragraphs.flatMap(({ read, ref, work }) => {
      const figures = figuresRead(read, about, difference.figures);
      if (figures.length === 0) return [];
      const said = quotes.filter((quote) => quote.work === work && quote.ref === ref);
      const words = said.map((quote) => folded(quote.text)).join(' | ');
      const left = figures.filter((figure) => !words.includes(figure));
      if (left.length === 0) return [];
      const sided = [...new Set(left.flatMap(yearsOf))].filter((year) => given.has(year));
      return [{ work, ref, to: difference.id, quoted: said.length > 0, left, sided }];
    });
  });
};

/** The words by which a reason owns that a figure is only not entered yet. */
const WAITS = /\bnot yet entered\b|\bto be entered\b|\bawait|\bnot entered yet\b/i;

/**
 * What is wrong with the paragraphs read for further figures. Each figure a raised paragraph leaves is in one of three
 * states: quoted, listed with why it is not entered, or awaiting entry. One quoted for some of its figures, or with one
 * that waits, names the others in the list, and its reason names each year of them that a side of the difference gives. An entry
 * of either list that nothing raises is wrong, and so is a figure set down as read and not entered that only waits.
 */
export const figureProblems = (
  raised: ReadonlyArray<Raised>,
  unentered: ReadonlyArray<Unentered>,
  awaiting: ReadonlyArray<Awaiting>,
): ReadonlyArray<string> => {
  const keyOf = (work: string, ref: string, to: string) => `${to}: ${work} ${ref}`;
  const listed = Map.groupBy(
    unentered.flatMap((each) =>
      each.to.map((to) => ({ ...each, key: keyOf(each.work, each.ref, to) })),
    ),
    ({ key }) => key,
  );
  const waiting = Map.groupBy(awaiting, ({ ref, to, work }) => keyOf(work, ref, to));
  const keys = new Set(raised.map(({ ref, to, work }) => keyOf(work, ref, to)));
  return [
    ...raised.flatMap(({ left, quoted, ref, sided, to, work }) => {
      const key = keyOf(work, ref, to);
      const waits = (waiting.get(key) ?? []).flatMap(({ figures }) => figures);
      const strays = waits
        .filter((figure, index) => !left.includes(figure) || waits.indexOf(figure) !== index)
        .map((figure) => `${key}: ${figure} awaits entry, and is not left there once`);
      const rest = left.filter((figure) => !waits.includes(figure));
      const [entry, ...more] = listed.get(key) ?? [];
      if (rest.length === 0)
        return [...strays, ...unless(!entry, `${key} awaits entry, and is set down as read`)];
      if (!entry)
        return [
          ...strays,
          `${key} holds ${rest.join(', ')}, neither entered nor awaiting entry nor set down as read`,
        ];
      const besides = entry.besides ?? [];
      const partly = quoted || waits.length > 0;
      return [
        ...strays,
        ...unless(more.length === 0, `${key} is listed twice`),
        ...unless(
          besides.join(', ') === rest.filter(() => partly).join(', '),
          `${key}: leaves ${rest.join(', ')} beside the words quoted or awaiting entry, and the list says "${besides.join(', ')}"`,
        ),
        ...sided
          .filter((year) => besides.some((figure) => yearsOf(figure).includes(year)))
          .filter((year) => !yearsOf(entry.why).includes(year))
          .map(
            (year) => `${key}: leaves ${year}, which a side gives, and its reason does not name it`,
          ),
      ];
    }),
    ...unentered
      .filter(({ why }) => WAITS.test(why))
      .map(({ ref, why }) => `${ref} is set down as read, and only awaits entry: ${why}`),
    ...[...listed.keys(), ...waiting.keys()]
      .filter((key) => !keys.has(key))
      .map((key) => `${key} is listed, and nothing raises it`),
  ];
};

/** The ids next to a paragraph's own. The corpus numbers a book's paragraphs in order. */
export const besideOf = (id: string): ReadonlyArray<string> => {
  const [book = '', number = '0'] = id.split('.');
  return [`${book}.${Number(number) - 1}`, `${book}.${Number(number) + 1}`];
};

/** The paragraphs beside a cited one that are neither held, nor kept as nameless, nor missing from the corpus; and any set down as missing that is held or beside none. */
export const besideProblems = (
  cited: ReadonlyArray<Neighbour>,
  sources: Sources,
  nameless: ReadonlyArray<Nameless>,
  missing: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const held = new Set([
    ...[...sources.byWork.values()].flatMap((all) => all.map(({ id }) => id)),
    ...nameless.map(({ id }) => id),
  ]);
  const names = new Set(cited.map(({ ref, work }) => `${work} ${ref}`));
  const beside = new Set(
    [...sources.byWork].flatMap(([work, all]) =>
      all.filter(({ ref }) => names.has(`${work} ${ref}`)).flatMap(({ id }) => besideOf(id)),
    ),
  );
  return [
    ...[...beside]
      .filter((id) => !held.has(id) && !missing.includes(id))
      .map((id) => `${id} is beside a cited paragraph, and is not held`),
    ...missing
      .filter((id) => held.has(id) || !beside.has(id))
      .map((id) => `${id} is set down as missing, and is held or beside none`),
  ];
};
