import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { RecordBlock, recordFile } from '../content/record.ts';
import type { Block, Run, SiteFile, Target, Tie } from '../content/schema.ts';
import { passagesOf } from './blocks.ts';
import { CHAPTERS, content, textOf } from './fixtures.ts';
import { compileGarden } from './garden.ts';
import { targetsOf, wordsOf } from './links.ts';
import { decodeJsonl } from './source.ts';

const FIRST = recordFile.chapter('cis', 1);
const site = Effect.runSync(compileGarden(content, CHAPTERS));
const files = [...site.files.values()];

const ofTag = <K extends SiteFile['_tag']>(tag: K) =>
  files.filter((file): file is Extract<SiteFile, { readonly _tag: K }> => file._tag === tag);
const notes = ofTag('Note');
const lessons = ofTag('ReadLesson');
const chapters = ofTag('ReadChapter');
const books = ofTag('Book');
const [chapter] = chapters;

/** What the site compiles to with one record's words changed: what it refuses with, or its files. */
const compiledWith = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileGarden(new Map([...content, [file, change(textOf(file))]]), CHAPTERS).pipe(
      Effect.match({
        onFailure: (problem) => ({ refusal: problem.message, files: [] }),
        onSuccess: (garden) => ({ refusal: '', files: [...garden.files.values()] }),
      }),
    ),
  );
const refusalOf = (file: string, change: (text: string) => string) =>
  compiledWith(file, change).refusal;

const runsOf = (blocks: ReadonlyArray<Block>) =>
  blocks.flatMap((block) => passagesOf(block).flat());
/** Everything some blocks link to: in their words, and by the chapter a reference of theirs cites. */
const linksIn = (blocks: ReadonlyArray<Block>) => [
  ...blocks.flatMap((block) => passagesOf(block).flatMap(targetsOf)),
  ...blocks.flatMap((block) => ('cites' in block && block.cites) || []),
];
const nameOf = (target: Target) => `${target.kind}:${target.id}`;
const namesOf = (ties: ReadonlyArray<Tie>) =>
  ties.map((tie) =>
    Option.match(Option.fromUndefinedOr(tie.to), { onNone: () => tie.title, onSome: nameOf }),
  );

/** The numbers of the plan's lessons, and the names of the records under `folder`, whose own words link to `link`. */
const pointing = (link: string) => ({
  lessons: [
    ...(content.get('course.md')?.matchAll(/^#### (\d+)\.[^]*?(?=^#{2,4} |$(?![^]))/gm) ?? []),
  ]
    .filter(([text]) => text.includes(`[[${link}|`))
    .map(([, n]) => `lesson:${n ?? ''}`),
  written: [...content]
    .filter(
      ([file, text]) => /^lessons\/.+\/chapter\.md$/.test(file) && text.includes(`[[${link}|`),
    )
    .map(([file]) => `lesson:${String(Number(file.slice(8, 11)))}`),
  chapters: textOf('garden/chapters.md')
    .split('\n')
    .filter((line) => line.includes(`[[${link}|`))
    .map((line) => `chapter:${line.slice(2, line.indexOf(':')).toLowerCase().replace(' ', '-')}`),
  notes: [...content]
    .filter(([file, text]) => file.startsWith('garden/notes/') && text.includes(`[[${link}|`))
    .map(([file]) => `note:${file.slice(13, -3)}`),
});

describe('the links between records', () => {
  test('each lead to a page there is, or a verse the page carries', () => {
    const pages = new Set([
      ...lessons.map((lesson) => `lesson:${String(lesson.n)}`),
      ...notes.map((note) => `note:${note.id}`),
      ...books.flatMap(({ id, sections }) =>
        sections.flatMap((section) =>
          section.chapters.map(({ n }) => `chapter:${id}-${String(n)}`),
        ),
      ),
    ]);
    const leading = [
      ...lessons.map((lesson) => ({
        opens: lesson.opens,
        blocks: [
          ...lesson.text,
          lesson.books,
          ...[lesson.plan].filter(() => lesson.text.length === 0),
        ],
        ties: [...lesson.needs, ...lesson.linkedFrom],
      })),
      ...notes.map((note) => ({
        opens: note.opens,
        blocks: [...note.text, ...note.neighbours],
        ties: note.linkedFrom,
      })),
      ...chapters.map(({ opens, text, linkedFrom }) => ({ opens, blocks: text, ties: linkedFrom })),
      {
        opens: { verses: {}, notes: {} },
        blocks: [],
        ties: site.front.index.flatMap((list) =>
          list.entries.flatMap((entry) =>
            [...entry.name, ...entry.at].flatMap((run) =>
              [run.link ?? []].flat().map((to) => ({ to, title: '', why: '' })),
            ),
          ),
        ),
      },
    ];
    const targets = leading.flatMap(({ opens, blocks, ties }) => [
      ...linksIn(blocks).map((to) => ({ to, opens })),
      ...ties.flatMap(({ to }) => to ?? []).map((to) => ({ to, opens })),
    ]);
    expect(targets.length).toBeGreaterThan(300);
    const dead = targets.filter(({ to, opens }) => {
      if (to.kind === 'verse') return !Object.hasOwn(opens.verses, to.id);
      return !pages.has(nameOf(to));
    });
    expect(dead).toEqual([]);
  });

  test('are refused by name when they lead nowhere', () => {
    expect(
      refusalOf('garden/notes/rome.md', (text) => `${text}\nSee [[note:tyre|Tyre]].\n`),
    ).toMatch(
      /^content\/garden\/notes\/rome\.md:\d+: a link leads to note "tyre", and there is none$/,
    );
    expect(
      refusalOf('course.md', (text) => text.replace('[[note:babylon|', '[[note:babylonia|')),
    ).toMatch(/^content\/course\.md:\d+: .*note "babylonia"/);
    expect(
      refusalOf('garden/index.md', (text) => text.replace('[[lesson:31]]', '[[lesson:192]]')),
    ).toContain('lesson "192"');
    expect(
      refusalOf('garden/notes/rome.md', (text) =>
        text.replace(/^verses: /m, 'verses: rome-99-1, '),
      ),
    ).toContain('verse "rome-99-1"');
    expect(
      refusalOf('lessons/033/chapter.md', (text) => text.replace('[[verse:', '[[vers:')),
    ).toContain('"vers"');
  });

  test('are counted back: a note lists everything that links to it, and nothing else', () => {
    for (const note of notes) {
      const from = pointing(`note:${note.id}`);
      const names = namesOf(note.linkedFrom);
      const linked = new Set([...from.lessons, ...from.written, ...from.notes, ...from.chapters]);
      expect(names.toSorted()).toEqual([...linked].toSorted());
    }
    const babylon = notes.find((note) => note.id === 'babylon');
    expect(namesOf(babylon?.linkedFrom ?? [])).toEqual([
      ...[28, 29, 32, 33, 35, 38, 44, 140, 146, 150].map((n) => `lesson:${String(n)}`),
      'chapter:pk-37',
      'chapter:pk-39',
      'chapter:sdp-5',
    ]);
  });

  test('are counted back to a chapter: it lists every lesson taken from its pages, and the notes that cite it', () => {
    const listed = new Map(chapters.map((each) => [`${each.book.id} ${String(each.n)}`, each]));
    expect(listed.get('cis 1')?.linkedFrom).toEqual([
      { to: { kind: 'lesson', id: '4' }, title: '4. Why a lamb?', why: 'Taken from CIS 15–27.' },
    ]);
    for (const { book, n, linkedFrom } of chapters) {
      const to = `chapter:${book.id}-${String(n)}`;
      const from = [
        ...lessons.map((lesson) => ({
          name: `lesson:${String(lesson.n)}`,
          blocks: [lesson.books, ...lesson.text],
        })),
        ...notes.map((note) => ({
          name: `note:${note.id}`,
          blocks: [...note.text, ...note.neighbours],
        })),
      ].filter(({ blocks }) => linksIn(blocks).map(nameOf).includes(to));
      expect(namesOf(linkedFrom)).toEqual(from.map(({ name }) => name));
    }
  });

  test('name a chapter by the title it has, or are refused', () => {
    expect(
      refusalOf('garden/chapters.md', (text) => text.replace('In the Court', 'At the Court')),
    ).toBe('content/garden/chapters.md:4: the book has "In the Court of Babylon" here');
  });

  test('are found again on every page a note lists: the page that is listed links to the note', () => {
    const linksOn = new Map<string, ReadonlyArray<string>>([
      ...lessons.map(({ n, heading, text, plan }) => {
        const read = [...text, ...[plan].filter(() => text.length === 0)];
        return [
          `lesson:${String(n)}`,
          [...targetsOf(heading), ...linksIn(read)].map(nameOf),
        ] as const;
      }),
      ...chapters.map(
        ({ book, n, heading }) =>
          [`chapter:${book.id}-${String(n)}`, targetsOf(heading).map(nameOf)] as const,
      ),
      ...notes.map(
        ({ id, text, neighbours }) =>
          [`note:${id}`, linksIn([...text, ...neighbours]).map(nameOf)] as const,
      ),
    ]);
    const oneWay = notes.flatMap((note) =>
      namesOf(note.linkedFrom.filter((tie) => tie.to))
        .filter((page) => linksOn.get(page)?.includes(`note:${note.id}`) !== true)
        .map((page) => `${page} to ${note.id}`),
    );
    expect(oneWay).toEqual([]);
    expect(lessons.map(({ heading }) => wordsOf(heading))).toEqual(
      lessons.map(({ title }) => title),
    );
  });

  test('add one line to the page they lead to, with the sentence that says it', () => {
    const { files: changed } = compiledWith(
      'garden/notes/rome.md',
      (text) => `${text}\nIt came long after. It took what [[note:babylon|Babylon]] had held.\n`,
    );
    const after = changed.flatMap((file) => {
      if (file._tag !== 'Note' || file.id !== 'babylon') return [];
      return file.linkedFrom;
    });
    const before = notes.find((note) => note.id === 'babylon')?.linkedFrom ?? [];
    expect(after).toEqual([
      ...before,
      {
        to: { kind: 'note', id: 'rome' },
        title: 'Rome',
        why: 'A note. “It took what Babylon had held.”',
      },
    ]);
  });
});

describe('a lesson', () => {
  test('that is written has its text, and one that is planned has its plan', () => {
    expect(lessons.length).toBe(191);
    expect(lessons.filter((lesson) => lesson.text.length > 0).map((lesson) => lesson.n)).toEqual(
      site.front.written.slice(),
    );
    const empty = lessons.filter(
      ({ plan }) => plan._tag !== 'Named' || !plan.rows.some((row) => row.name === 'Scripture'),
    );
    expect(empty.map((lesson) => lesson.n)).toEqual([]);
  });

  test('names its neighbours on the path, the first with none before it and the last with none after', () => {
    const steps = lessons.map(({ before, after }) => [
      Option.match(before, { onNone: () => 0, onSome: ({ n }) => n }),
      Option.match(after, { onNone: () => 0, onSome: ({ n }) => n }),
    ]);
    expect(steps[0]).toEqual([0, 2]);
    expect(steps[32]).toEqual([32, 34]);
    expect(steps[190]).toEqual([190, 0]);
  });
});

describe('the first chapter of The Cross and Its Shadow', () => {
  /** The words of the record as it is stored, a line for each block and for each row of a table. */
  const printed = Effect.runSync(
    decodeJsonl(FIRST, textOf(FIRST).slice(textOf(FIRST).indexOf('\n') + 1), RecordBlock),
  )
    .flatMap(({ record }) => {
      const wordsIn = (runs: ReadonlyArray<Run>) => runs.map((run) => run.text).join('');
      if (record._tag === 'Heading') return [record.text];
      if (record._tag === 'Words') return [wordsIn(record.runs)];
      return record.rows.map((row) => row.map(wordsIn).join(' | '));
    })
    .join('\n');

  test('asks its 76 questions, the words of every answer in the text as it is stored', () => {
    expect(chapter?.asks.length).toBe(76);
    const words = (chapter?.asks ?? []).flatMap((ask) => ask.words.map((each) => ({ ask, each })));
    const strange = words.filter(({ each }) => {
      if (printed.includes(each)) return false;
      return !printed.replace(/ \| /g, '\n').includes(each);
    });
    expect(strange.map(({ ask }) => ask.id)).toEqual([]);
  });

  test('marks each answer’s words where they stand, beside the block that holds them', () => {
    for (const ask of chapter?.asks ?? []) {
      const holding = (chapter?.text ?? []).filter((block) =>
        runsOf([block]).some((run) => run.answers?.includes(ask.id) === true),
      );
      expect(holding.map((block) => 'id' in block && block.id)).toEqual([ask.block]);
      const lit = runsOf(holding)
        .filter((run) => run.answers?.includes(ask.id) === true)
        .map((run) => `${run.before ?? ''}${run.text}${run.after ?? ''}`)
        .join('');
      const letters = (text: string) => text.replace(/[^a-z0-9]/gi, '');
      for (const words of ask.words) expect(letters(lit)).toContain(letters(words));
    }
  });

  test('is refused when its text no longer holds an answer', () => {
    expect(
      refusalOf(FIRST, (text) =>
        text.replace('the Lord has given a compass', 'the Lord gave a compass'),
      ),
    ).toMatch(/cis-key\.jsonl:1: the answer to q1a is not in CIS 15\.1/);
  });
});
