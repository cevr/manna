/**
 * The plain copy of the course: our own sentences are written as a person writes, with none of the
 * marks of machine-written prose that a script can tell. The words of the Bible and of the old
 * writers are theirs: what stands between quotation marks or in a verse set apart is not read here.
 */
import { Effect, Option } from 'effect';

import { glossOf, withoutMarks } from './links.ts';
import { cellsOf, type Line, linesOf, refuse } from './source.ts';

/** A mark of machine-written prose: its name, and what of a sentence is one. */
interface Tell {
  readonly name: string;
  readonly finds: RegExp;
}

/** What a sentence may set between a thing and its verb. */
const BETWEEN = '(?: (?:itself|never|also|only|still|again|here|now|that|which))*';

/** The things a sentence sets to work, as a person would be: one, and many. */
const OURS = '(?:page|lesson(?: \\d+)?|note|chapter|section|course|guide|table)';
const THING = `(?:${OURS}|name|book(?: of \\w+)?|verse|text|story|prophecy|passage|history|Bible|Genesis|Revelation|\\d+:\\d+(?:-\\d+)?)`;
const THINGS = '(?:pages|lessons|notes|chapters|names|books|verses|stories|prophecies|passages)';

/** The verbs that announce, as a person does them and as he did them. */
const ANNOUNCE =
  'name|show|tell|explain|reveal|explore|introduce|walk|trace|invite|remind|uncover|unpack|answer|agree|confirm|picture|use';
const ANNOUNCES = `(?:(?:${ANNOUNCE})s|comes back|reaches)`;
const ANNOUNCED = '(?:named|shown|told|explained|revealed|introduced|traced|uncovered|answered)';

const TELLS: ReadonlyArray<Tell> = [
  {
    name: 'a stock word',
    finds:
      /\b(?:delv(?:e|es|ed|ing)|tapestry|testament to|underscor(?:e|es|ed|ing)|pivotal|crucial|multifaceted|intricate|vibrant|seamless(?:ly)?|showcas(?:e|es|ed|ing)|deep dive|game.changer|ever.(?:evolving|changing)|rich (?:history|heritage|imagery|symbolism|meaning)|(?:religious|spiritual|historical|political) landscape|landscape of|in the realm of|(?:your|our|this|spiritual|learning) journey|navigat(?:e|es|ing) the (?:complexit|challenge|world)\w*|(?:stands|serves|functions) as (?:an?|the)|plays? an? (?:\w+ )?(?:role|part)|sets the stage|paves the way|sheds? light on|speaks volumes|at its (?:core|heart))\b/i,
  },
  {
    name: 'a signpost',
    finds:
      /\b(?:it is (?:worth|important|interesting) (?:noting|to note|to remember)|let us (?:now )?(?:look at|turn to|explore|consider)|let’s|let's|in (?:conclusion|summary|essence)|put it this way|now hear)\b|(?:^|[.?!] )Here (?:is|are) (?:the|an?|what|how|why)\b/i,
  },
  {
    name: 'a label that announces',
    finds:
      /^(?:- |\d+\. )?\*\*[^*.:?!]+ \w+(?:s|ed) (?:it|them|us|this|that|back|again|further|more)\.\*\*/,
  },
  {
    name: 'a thing that does what a person does',
    finds: new RegExp(
      [
        `\\b${THING}${BETWEEN} ${ANNOUNCES}\\b`,
        `\\b${OURS}${BETWEEN} (?:says|gives|counts|teaches)\\b`,
        `\\b${THING}${BETWEEN} (?:must|will|can|does|did)${BETWEEN} (?:not )?(?:${ANNOUNCE})\\b`,
        `\\b${THING}${BETWEEN} (?:has|had)${BETWEEN} ${ANNOUNCED}\\b`,
        `\\b${THINGS}${BETWEEN} (?:${ANNOUNCE})\\b`,
        `\\b(?:does|did|do) (?:the |this |our )?(?:${THING}|${THINGS}|(?:\\d )?[A-Z]\\w+ \\d+:[\\d, -]*\\d) (?:${ANNOUNCE})\\b`,
      ].join('|'),
      'i',
    ),
  },
  {
    name: '"not only X, but Y"',
    finds:
      /\bnot (?:just|only|merely|simply)\b[^.;:?!]*,? but\b|\b(?:is|are|was|were) not (?:just |only |merely |simply )?[^.,;:?!]+[,;:] (?:it|they) (?:is|are|was|were)\b/i,
  },
  { name: 'a dash in the middle of a sentence', finds: /[\p{L}\d]—[\p{L}\d]/u },
];

/** The lines of the plan that stand on a reader's page, and the rows of its tables. */
const PLANNED =
  /^(?:\||### Part |#### |- \*\*(?:After it the learner can|Scripture|Sources|History|Types):\*\*)/;

/**
 * All that the law reads, and the one place that says so: the files of the content by their paths, and the
 * site's own files that have words of ours. The study guides in `content/guides` are not read.
 */
export const REACH = {
  content: {
    lessons: /^lessons\/.+\/(?!sources\.md)[^/]+\.md$/,
    garden: /^garden\/.+\.(?:md|jsonl?)$/,
    plan: /^course\.md$/,
    questions: /^\w+-questions\/(?:\w+-key|\d{3})\.jsonl$/,
  },
  site: [
    'index.html',
    'src/reader',
    'src/parts',
    'src/chart',
    'src/stops',
    'src/compile/garden.ts',
  ],
} as const;

/** Whether the law reads a file of the content. */
export const isRead = (file: string) =>
  Object.values(REACH.content).some((files) => files.test(file));

/** What stands before the words of a picture's label in its record: how far down the picture it is. */
const LABELLED = /("at": [\d.]+,\s*)"text"/g;

/** Our own words in a record kept as JSON: what a picture shows and its labels, a row of types, a question and its answer. The rest of it is quoted. */
const KEPT = /"(?:alt|caption|label|where|type|antitype|question|reply)": ?"((?:[^"\\]|\\.)*)"/g;

/** A row of a table cut into its cells, or a line that is none. */
const inCells = (line: Line): ReadonlyArray<Line> => {
  if (!line.text.startsWith('|')) return [line];
  return cellsOf(withoutMarks(line.text)).map((text) => ({ ...line, text }));
};

/** The lines of a file that stand on a page, a table's by its cells. */
const linesRead = (file: string, text: string): ReadonlyArray<Line> => {
  const lines = linesOf(file, text.replace(LABELLED, '$1"label"'));
  if (file === 'course.md') return lines.filter((line) => PLANNED.test(line.text)).flatMap(inCells);
  if (file.endsWith('.md')) return lines.flatMap(inCells);
  return lines.flatMap((line) =>
    [...line.text.matchAll(KEPT)].map(([, words = '']) => ({ ...line, text: words })),
  );
};

/** A line in our own words alone: no verse set apart, no words between quotation marks, no mark of a link. */
const ownWords = (text: string) => {
  if (text.startsWith('>')) return '';
  return withoutMarks(text.replace(/^\^ /, '')).replace(/"[^"]*"|“[^”]*”/g, '""');
};

/** A paragraph that opens by turning from the one before it. */
const TURN = /^(?:So|Yet|But)\b/;

/** The third of any three paragraphs together that each open with "So", "Yet" or "But". */
const thirdTurns = (lines: ReadonlyArray<Line>): ReadonlyArray<Line> => {
  const opens = lines.filter(
    ({ text }) => text !== '' && !/^(?:>|!\[)/.test(text) && Option.isNone(glossOf(text)),
  );
  return opens.filter((_, at) => {
    const three = opens.slice(Math.max(at - 2, 0), at + 1);
    return three.length === 3 && three.every(({ text }) => TURN.test(text));
  });
};

/** Every mark of machine-written prose in a page's own words, each with its line and the words that make it one. */
export const tellsIn = (lines: ReadonlyArray<Line>) => [
  ...lines.flatMap((line) => {
    const own = ownWords(line.text);
    return TELLS.flatMap(({ name, finds }) =>
      [...(finds.exec(own) ?? [])]
        .slice(0, 1)
        .map((words) => ({ line, name, words: words.trim() })),
    );
  }),
  ...thirdTurns(lines).map((line) => ({
    line,
    name: 'a third paragraph running that opens with So, Yet or But',
    words: line.text.slice(0, 30),
  })),
];

/** Each file a learner or his teacher reads, by its lines that stand on a page. */
export const pagesRead = (content: ReadonlyMap<string, string>) =>
  [...content].filter(([file]) => isRead(file)).map(([file, text]) => linesRead(file, text));

/** The words a page's source sets between its tags, and those it holds as a string. */
const SET =
  /(?<=[>}])[^<>{}=;]*[a-z] [a-z][^<>{}=;]*(?=[<{])|(?<=[\s=([{,:?])(["'`])(?=[^"'`]*[a-z] [a-z])[^"'`]*\1/g;

/** The words of ours in each of the site's own files, each with the line it opens on. */
export const siteRead = (sources: ReadonlyMap<string, string>): ReadonlyArray<Line> =>
  [...sources].flatMap(([file, source]) => {
    const code = source.replace(/\/\*.*?\*\//gs, (note) => note.replace(/[^\n]/g, ''));
    return [...code.matchAll(SET)].map(({ 0: words, 1: quote = '', index }) => {
      const before = code.slice(0, index) + (/^\s*/.exec(words)?.[0] ?? '');
      return {
        file,
        line: before.split('\n').length,
        text: words
          .slice(quote.length, words.length - quote.length)
          .replace(/\s+/g, ' ')
          .trim(),
      };
    });
  });

/** Refuses each mark of machine-written prose, at its place. */
const refuseTells = (tells: ReturnType<typeof tellsIn>) =>
  Effect.forEach(tells, ({ line, name, words }) => refuse(line, `${name}: ${words}`), {
    discard: true,
  });

/** Refuses content whose own sentences carry a mark of machine-written prose. */
export const plainCopy = Effect.fn('copy.plain')(function* (content: ReadonlyMap<string, string>) {
  yield* refuseTells(pagesRead(content).flatMap(tellsIn));
});

/** Refuses the site's own files when their words carry one. */
export const plainSite = Effect.fn('copy.plainSite')(function* (
  sources: ReadonlyMap<string, string>,
) {
  yield* refuseTells(siteRead(sources).flatMap((line) => tellsIn([line])));
});
