import { Array as Arr, Effect, Option, Schema } from 'effect';

/** A file that no longer reads as the page needs it, named by its place: its path is from `content/`. */
export class SourceProblem extends Schema.TaggedError<SourceProblem>()('SourceProblem', {
  file: Schema.String,
  line: Schema.Int,
  reason: Schema.String,
}) {
  override get message() {
    return `content/${this.file}:${String(this.line)}: ${this.reason}`.replace(
      /^content\/\.\.\//,
      '',
    );
  }
}

/** One line of a content file, by its number from 1. */
export interface Line {
  readonly file: string;
  readonly line: number;
  readonly text: string;
}

/** Refuses the content at `at`, saying why. */
export const refuse = (at: Pick<Line, 'file' | 'line'>, reason: string) =>
  Effect.fail(SourceProblem.make({ file: at.file, line: at.line, reason }));

/** The lines of a content file. */
export const linesOf = (file: string, text: string): ReadonlyArray<Line> =>
  text.split('\n').map((line, at) => ({ file, line: at + 1, text: line }));

/** A heading and the lines under it, up to the next heading of its level or above. */
export interface Section {
  readonly heading: Line;
  readonly title: string;
  readonly lines: ReadonlyArray<Line>;
}

const FENCE = /^\s*```/;

/** Whether each line stands inside a fenced block, where a `#` is no heading. */
const fenced = (lines: ReadonlyArray<Line>): ReadonlyArray<boolean> =>
  Arr.scan(lines, false, (inside, line) => inside !== FENCE.test(line.text));

/** `lines` cut at every heading of one of `levels`, with what stands before the first. */
export const sectionsOf = (lines: ReadonlyArray<Line>, levels: ReadonlyArray<number>) => {
  const inside = fenced(lines);
  const at = lines.flatMap((line, index) => {
    const heading = /^(#+) (.+)$/.exec(line.text);
    const isCut = inside[index] === false && levels.includes(heading?.[1]?.length ?? 0);
    return Arr.map(
      Arr.filter([heading], () => isCut),
      (match) => ({
        index,
        heading: line,
        title: (match?.[2] ?? '').trim(),
      }),
    );
  });
  return {
    before: lines.slice(0, at[0]?.index ?? lines.length),
    sections: at.map(({ index, heading, title }, order): Section => ({
      heading,
      title,
      lines: lines.slice(index + 1, at[order + 1]?.index ?? lines.length),
    })),
  };
};

/** The one section whose title `matches`, or the refusal of the whole file. */
export const sectionNamed = (
  file: string,
  sections: ReadonlyArray<Section>,
  matches: RegExp,
): Effect.Effect<Section, SourceProblem> =>
  Option.match(
    Arr.findFirst(sections, (section) => matches.test(section.title)),
    {
      onNone: () => refuse({ file, line: 1 }, `no section is headed ${String(matches)}`),
      onSome: Effect.succeed,
    },
  );

/** A row of a Markdown table: its cells, and where it stands. */
export interface Row {
  readonly at: Line;
  readonly cells: ReadonlyArray<string>;
}

/** The cells of a table's row. */
export const cellsOf = (text: string) =>
  text
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((cell) => cell.trim());

/** The rows of the table whose header line reads `header`, each with the header's number of cells. */
export const tableOf = Effect.fn('course.tableOf')(function* (
  section: Section,
  header: ReadonlyArray<string>,
) {
  const at = section.lines.findIndex(
    (line) => line.text.startsWith('|') && cellsOf(line.text).join('|') === header.join('|'),
  );
  if (at < 0)
    return yield* refuse(
      section.heading,
      `"${section.title}" has no table headed | ${header.join(' | ')} |`,
    );
  const rows = Arr.takeWhile(section.lines.slice(at + 2), (line) => line.text.startsWith('|')).map(
    (line): Row => ({ at: line, cells: cellsOf(line.text) }),
  );
  for (const row of rows)
    if (row.cells.length !== header.length)
      return yield* refuse(
        row.at,
        `the row has ${String(row.cells.length)} cells, its table ${String(header.length)}`,
      );
  return rows;
});

/** A whole number from 1, or the refusal of its line. */
export const wholeNumber = (at: Line, text: string, what: string) => {
  if (/^[1-9]\d*$/.test(text)) return Effect.succeed(Number(text));
  return refuse(at, `${what} should be a number, not "${text}"`);
};

/** A committed JSON file decoded, a refusal naming the file. */
export const decodeJson = <A, I>(file: string, text: string, schema: Schema.Codec<A, I>) =>
  Schema.decodeEffect(Schema.fromJsonString(schema))(text).pipe(
    Effect.catchTag('SchemaError', (error) => refuse({ file, line: 1 }, error.message)),
  );

/** A JSONL file's records decoded with the line each stands on, a refusal naming the line. */
export const decodeJsonl = <A, I>(file: string, text: string, schema: Schema.Codec<A, I>) => {
  const decode = Schema.decodeEffect(Schema.fromJsonString(schema));
  return Effect.forEach(
    linesOf(file, text).filter((line) => line.text.trim() !== ''),
    (at) =>
      decode(at.text).pipe(
        Effect.map((record) => ({ at, record })),
        Effect.catchTag('SchemaError', (error) => refuse(at, error.message)),
      ),
  );
};
