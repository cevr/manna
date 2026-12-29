import { describe, expect, test } from 'bun:test';
import { Effect, Option } from 'effect';

import { recordFile } from '../content/record.ts';
import type { Block, SiteFile, Target, Tie } from '../content/schema.ts';
import { passagesOf } from './blocks.ts';
import { CHAPTERS, content, refusalOf as guideRefusal, studyFaults, textOf } from './fixtures.ts';
import { compileGarden } from './garden.ts';
import { isGlossed, letterOf } from './letters.ts';
import { targetsOf, wordsOf } from './links.ts';
import { retold } from './once.ts';
import { linesOf } from './source.ts';
import { placeOf } from './years.ts';

const FIRST = recordFile.chapter('cis', 1);
const site = Effect.runSync(compileGarden(content, CHAPTERS));
const files = [...site.files.values()];

const ofTag = <K extends SiteFile['_tag']>(tag: K) =>
  files.filter((file): file is Extract<SiteFile, { readonly _tag: K }> => file._tag === tag);
const notes = ofTag('Note');
const lessons = ofTag('ReadLesson');
const chapters = ofTag('ReadChapter');
const books = ofTag('Book');

/** What the site compiles to with one record's words changed: what it refuses with, or its files. */
const compiledWith = (file: string, change: (text: string) => string) =>
  Effect.runSync(
    compileGarden(new Map([...content, [file, change(textOf(file))]]), CHAPTERS).pipe(
      Effect.match({
        onFailure: (problem) => ({ refusal: problem.message, files: [], years: [] }),
        onSuccess: (garden) => ({
          refusal: '',
          files: [...garden.files.values()],
          years: [garden.front.years],
        }),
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
        blocks: [...lesson.text, ...[lesson.plan].filter(() => lesson.text.length === 0)],
        ties: [
          ...lesson.needs,
          ...lesson.linkedFrom,
          ...lesson.deeper.map((source) => ({ ...source, why: '' })),
        ],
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
          blocks: [...lesson.text, ...[lesson.plan].filter(() => lesson.text.length === 0)],
          sources: lesson.deeper.flatMap((source) => source.to ?? []),
        })),
        ...notes.map((note) => ({
          name: `note:${note.id}`,
          blocks: [...note.text, ...note.neighbours],
          sources: [],
        })),
      ].filter(({ blocks, sources }) => [...linksIn(blocks), ...sources].map(nameOf).includes(to));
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

/** The blocks of a page under each of its headings, those before the first among them. */
const sectionsOf = (blocks: ReadonlyArray<Block>) => {
  const starts = [0, ...blocks.flatMap((block, at) => (block._tag === 'Heading' && at) || [])];
  return starts.map((start, at) => blocks.slice(start, starts[at + 1] ?? blocks.length));
};

describe('the margin’s marks', () => {
  const LESSON = 'lessons/033/chapter.md';
  const pages = [
    ...lessons.map(({ n, text }) => ({ page: `lesson ${String(n)}`, text })),
    ...chapters.map(({ book, n, text }) => ({ page: `${book.id} ${String(n)}`, text })),
    ...notes.map(({ id, text }) => ({ page: id, text })),
  ];
  const sections = pages.flatMap(({ page, text }) =>
    sectionsOf(text).map((blocks) => ({ page, blocks, runs: runsOf(blocks) })),
  );
  const glossed = pages.flatMap(({ text }) => text.filter((block) => isGlossed(block)));

  test('run from a under each heading, one in the text for every note, in the order of the words', () => {
    const lettersOf = (blocks: ReadonlyArray<Block>) =>
      blocks.flatMap((block) => [
        ...runsOf([block]).flatMap((run) => ('aside' in run && run.letter) || []),
        ...[block]
          .filter((each) => isGlossed(each))
          .flatMap(({ gloss }) => gloss.map(({ letter }) => letter)),
      ]);
    const wrong = sections.filter(({ blocks, runs }) => {
      const inText = runs.flatMap((run) => run.letter ?? []);
      const due = inText.map((_, at) => letterOf(at)).join(' ');
      return inText.join(' ') !== due || lettersOf(blocks).join(' ') !== due;
    });
    expect(wrong.map(({ page }) => page)).toEqual([]);
    const count = (page: string) =>
      sections
        .filter((each) => each.page === page)
        .map(({ runs }) => runs.filter((run) => 'letter' in run).length)
        .filter((marks) => marks > 0);
    expect(count('lesson 33')).toEqual([3, 3, 4, 2, 3, 3, 1]);
    expect(count('sdp 5').reduce((sum, marks) => sum + marks, 0)).toBe(8);
  });

  test('stand against the last letter of the word their note explains', () => {
    const apart = glossed.flatMap(({ runs, gloss }) =>
      gloss.filter(({ term, letter }) => {
        const at = runs.findIndex((run) => run.letter === letter);
        const before = wordsOf(runs.slice(0, at)).toLowerCase();
        return !term.split(', ').some((word) => before.endsWith(word.toLowerCase()));
      }),
    );
    expect(apart).toEqual([]);
    const spaced = glossed.flatMap(({ runs }) =>
      runs.filter((run, at) => 'aside' in run && /\s$/.test(runs[at - 1]?.text ?? '')),
    );
    expect(spaced).toEqual([]);
  });

  test('are refused where a note explains no word of its paragraph, or stands under none, or twice on one word', () => {
    expect(refusalOf(LESSON, (text) => text.replace('^ Brass:', '^ Bronze:'))).toMatch(
      /^content\/lessons\/033\/chapter\.md:\d+: the note on "Bronze" explains no word of its paragraph$/,
    );
    expect(
      refusalOf(LESSON, (text) => text.replace('## The head of gold\n', '$&\n^ Gold: a metal\n')),
    ).toMatch(/chapter\.md:\d+: the note on "Gold" stands under no paragraph$/);
    expect(
      refusalOf(LESSON, (text) => text.replace('^ Brass:', '^ Brass: a metal\n^ Brass:')),
    ).toMatch(/chapter\.md:\d+: the note on "Brass" explains a word that has a note already$/);
  });
});

describe('a word the margin explains', () => {
  const CHAPTER = 'lessons/033/chapter.md';
  const again = (sentence: string) =>
    retold(linesOf(CHAPTER, `${textOf(CHAPTER)}\n${sentence}`)).map(({ term }) => term);

  test('is explained in no sentence of a written lesson', () => {
    const told = [...content]
      .filter(([file]) => /^lessons\/.+\/(?:chapter|guide)\.md$/.test(file))
      .flatMap(([file, text]) => retold(linesOf(file, text)))
      .map(({ line, term, sentence }) => `${line.file}:${String(line.line)} ${term}: ${sentence}`);
    expect(told).toEqual([]);
  });

  test.each([
    ['Image', 'An *image* here is a statue, shaped like a man.'],
    ['Terrible', '"Terrible" means fearful to look at.'],
    ['Terrible', '"Terrible" means frightening.'],
    ['Brass', 'Brass is a hard metal.'],
    ['Thou, thee, thine', 'Daniel says "thou", an old word for "you", to the king.'],
    ['Fowls of the heaven', 'The "fowls of the heaven" are the birds.'],
    ['Inferior', '*Inferior* means lower, or worth less.'],
    ['Forasmuch as', 'And "forasmuch as" means because.'],
    ['Medes and Persians', 'The Medes and the Persians were two peoples who had joined together.'],
    ['Ram', 'Daniel saw a ram, which is a male sheep, with two horns.'],
    ['Ram', 'A ram (a male sheep) stood there.'],
    ['Grecia', '"Grecia" is [[note:greece|Greece]].'],
    ['Decree', 'A *decree* is an order from a ruler.'],
    ['Taxed', '"Taxed" here means written on a list, so that taxes could be paid.'],
    ['Caesar Augustus', 'Caesar Augustus was the emperor, the chief ruler, of Rome.'],
    ['Empires', 'An *empire* is one power that rules many peoples.'],
  ])('is refused explained again: %s, in %s', (term, sentence) => {
    expect(again(sentence)).toEqual([term]);
  });

  test.each([
    'The brass is the third kingdom.',
    'The image is an outline of history.',
    'The ram was thrown down by the goat, and no sheep could stand before him.',
    'The decree was obeyed in Galilee.',
    'A *captive* is a person carried off in a war.',
  ])('may be used, and another word explained: %s', (sentence) => {
    expect(again(sentence)).toEqual([]);
  });

  test('is refused with its lesson, its line and the sentence, in the chapter and in the guide', () => {
    const sentence = 'Brass is a hard yellow metal made from copper.';
    const after = (file: string) => String(textOf(file).split('\n').length + 1);
    const added = (text: string) => `${text}\n${sentence}`;
    const said = `"Brass" is explained in the margin and again in the sentence: ${sentence}`;
    expect(refusalOf(CHAPTER, added)).toBe(`content/${CHAPTER}:${after(CHAPTER)}: ${said}`);
    const GUIDE = 'lessons/033/guide.md';
    expect(guideRefusal(GUIDE, added)).toBe(`content/${GUIDE}:${after(GUIDE)}: ${said}`);
  });
});

describe('Go deeper', () => {
  const RECORD = 'garden/lessons/033.json';
  const written = lessons.filter((lesson) => lesson.text.length > 0);

  test('lists each source of a written lesson once, whatever its plan calls it', () => {
    const lists = written.map(({ deeper }) => deeper.map(({ to, where }) => to?.id ?? where));
    expect(lists).toEqual([['sdp-2', 'dar-2', 'pk-40']]);
    expect(lists.filter((list) => new Set(list).size !== list.length)).toEqual([]);
  });

  test('takes in a source of the plan that has no words quoted', () => {
    const { files: changed } = compiledWith('course.md', (text) =>
      text.replace(
        '- **Sources:** SDP 28-38; DAR 32-60',
        '- **Sources:** SDP 28-38; GC 603-612; DAR 32-60',
      ),
    );
    const added = changed.flatMap((file) => {
      if (file._tag !== 'ReadLesson' || file.n !== 33) return [];
      return file.deeper.filter((source) => !('excerpt' in source));
    });
    expect(added).toEqual([
      {
        title: 'The Great Controversy',
        where: 'Ellen White, chapter 38, GC 603–612',
        to: { kind: 'chapter', id: 'gc-38' },
      },
    ]);
  });

  test('leads on from every quote to its own paragraph of its chapter', () => {
    const ways = written.flatMap(({ deeper }) =>
      deeper.map(({ to, excerpt }) => ({ to: to?.kind, at: excerpt?.at })),
    );
    expect(ways).toEqual([
      { to: 'chapter', at: 'sdp-35-3' },
      { to: 'chapter', at: 'dar-56-3' },
      { to: 'chapter', at: 'pk-501-1' },
    ]);
  });

  test('is refused when a quote is of no chapter, or of one quoted already', () => {
    expect(refusalOf(RECORD, (text) => text.replace('SDP 35.3', 'SDP 999.1'))).toBe(
      `content/${RECORD}:1: SDP 999.1 is not in a chapter of "The Story of Daniel the Prophet"`,
    );
    expect(
      refusalOf(RECORD, (text) =>
        text.replace('"book": "dar"', '"book": "sdp"').replace('DAR 56.3', 'SDP 36.1'),
      ),
    ).toBe(`content/${RECORD}:1: SDP 36.1 quotes a chapter quoted before it`);
  });
});

describe('the years drawn to scale', () => {
  const YEARS = 'garden/years.md';
  const { years } = site.front;
  const barOf = (name: string, from = years) =>
    from.groups.flatMap(({ periods }) => periods).find((period) => period.name === name);

  test('begin and end where the lessons’ own dates put them, with no year zero', () => {
    expect(years.ticks).toEqual([
      { year: '606 B.C.', at: 0 },
      { year: 'A.D. 1', at: 606 },
      { year: '1000', at: 1605 },
      { year: '1844', at: 2449 },
    ]);
    expect(years.span).toBe(2449);
    expect(
      years.groups.flatMap(({ periods }) =>
        periods.map(({ name, dates, start, length, lesson }) => [
          name,
          dates,
          start,
          length,
          lesson,
        ]),
      ),
    ).toEqual([
      ['Babylon', '606–538 B.C.', 0, 68, 35],
      ['Medo-Persia', '538–331 B.C.', 68, 207, 39],
      ['Greece', '331–161 B.C.', 275, 170, 41],
      ['Rome', '161 B.C.–A.D. 476', 445, 636, 42],
      ['The seventy weeks', '457 B.C.–A.D. 34', 149, 490, 64],
      ['The 1260 years', 'A.D. 538–1798', 1143, 1260, 50],
      ['The 2300 years', '457 B.C.–1844', 149, 2300, 68],
    ]);
  });

  test('count one year from 1 B.C. to A.D. 1', () => {
    expect([placeOf('2 B.C.'), placeOf('1 B.C.'), placeOf('A.D. 1')]).toEqual([-1, 0, 1]);
  });

  test('move with a date changed in its lesson alone', () => {
    const changed = compiledWith('course.md', (text) =>
      text.replace('[[year:babylon-falls|538 B.C.]]', '[[year:babylon-falls|539 B.C.]]'),
    ).years;
    expect(changed.map(({ groups }) => groups[0]?.periods.slice(0, 2))).toEqual([
      [
        { name: 'Babylon', dates: '606–539 B.C.', start: 0, length: 67, lesson: 35 },
        { name: 'Medo-Persia', dates: '539–331 B.C.', start: 67, length: 208, lesson: 39 },
      ],
    ]);
    expect(barOf('Greece')?.start).toBe(275);
  });

  test('are refused where the course has no such date, no era for it, or an end before its beginning', () => {
    expect(
      refusalOf(YEARS, (text) => `${text}- The judgment: days-end to days-over, [[lesson:55]]\n`),
    ).toMatch(/^content\/garden\/years\.md:\d+: the course has no date for "days-over"$/);
    expect(
      refusalOf(YEARS, (text) => text.replace('greece-rises to rome-rises', '331 to 161')),
    ).toContain('the course has no date for "331"');
    expect(
      refusalOf(YEARS, (text) => text.replace('greece-rises to rome', 'days-end to rome')),
    ).toMatch(/: Greece ends before it begins$/);
    expect(refusalOf('course.md', (text) => text.replace('|538 B.C.]]', '|538]]'))).toMatch(
      /^content\/course\.md:\d+: "538" is not a year with its era/,
    );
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

describe('the study of a chapter', () => {
  const studied = (book: string, n: number) =>
    chapters.find((each) => each.book.id === book && each.n === n);
  const asksIn = (book: string, n: number) =>
    (studied(book, n)?.passages ?? []).flatMap(({ asks }) => asks);

  test('asks every question over a passage that holds the words of its answer, as it is stored', () => {
    expect(chapters.flatMap((each) => studyFaults(content, each))).toEqual([]);
    expect(asksIn('cis', 1).length).toBe(76);
    expect(asksIn('cis', 1).filter(({ words }) => words.length === 0)).toEqual([]);
  });

  test('asks Haskell’s own questions over the paragraphs they name, with no words marked where no key gives them', () => {
    expect(asksIn('sdp', 5).length).toBe(20);
    expect(asksIn('sdp', 5).flatMap(({ words }) => words)).toEqual([]);
    const both = studied('sdp', 3)?.passages.find(({ blocks }) => blocks.includes('sdp-40-6'));
    expect(both?.blocks).toEqual(['sdp-40-5', 'sdp-40-6']);
  });

  test('leaves out the questions on words our copy of the book lacks', () => {
    const left = Array.from({ length: 34 }, (_, at) => `h${String(at + 1)}`).filter(
      (id) => !asksIn('sdp', 3).some((ask) => ask.id === id),
    );
    expect(left).toEqual(['h23', 'h24', 'h25', 'h26', 'h27', 'h28']);
  });

  test('is offered by no chapter without questions, or whose questions have no passage in it', () => {
    expect(studied('pk', 37)?.passages).toEqual([]);
    expect(textOf('ssp-questions/questions.jsonl')).toContain('{"chapter":"XVI",');
    expect(studied('ssp', 16)?.text.length).toBeGreaterThan(0);
    expect(studied('ssp', 16)?.passages).toEqual([]);
  });

  test('says of a question that goes on with "it" what that is', () => {
    const asked = asksIn('cis', 1).find(({ id }) => id === 't3a');
    expect(asked?.question).toBe('What did John call it? Give the text.');
    expect(asked?.lead).toBe('What did Solomon call the heavenly sanctuary? Give the text.');
  });

  test('is refused when its text no longer holds an answer', () => {
    expect(
      refusalOf(FIRST, (text) =>
        text.replace('the Lord has given a compass', 'the Lord gave a compass'),
      ),
    ).toMatch(/cis-key\.jsonl:1: the answer to q1a is not in CIS 15\.1/);
  });
});

describe('Look back', () => {
  const file = 'lessons/033/look-back.md';
  const items = lessons.flatMap(({ n, text }) =>
    text.flatMap((block) =>
      [block]
        .flatMap((each) => (each._tag === 'LookBack' && each.items) || [])
        .map((item) => ({ n, ...item })),
    ),
  );

  test('has an answer to every question of every written lesson, each with a place that opens', () => {
    const asked = [...content].flatMap(([name, text]) => {
      if (!/^lessons\/.+\/chapter\.md$/.test(name)) return [];
      return text.split('## Look back')[1]?.match(/^\d+\. /gm) ?? [];
    });
    expect(asked.length).toBe(3);
    expect(items.length).toBe(asked.length);
    const dead = items.filter(({ n, answer }) => {
      const verses = lessons.find((each) => each.n === n)?.opens.verses ?? {};
      const places = targetsOf(answer);
      return (
        places.length === 0 ||
        places.some(({ kind, id }) => kind === 'verse' && !Object.hasOwn(verses, id))
      );
    });
    expect(dead).toEqual([]);
  });

  test('is refused with a question unanswered, an answer to none, one that names no place, or one that explains a word of the margin', () => {
    expect(refusalOf(file, (text) => text.replace(/^3\. .+\n/m, ''))).toBe(
      `content/${file}:1: Look back question 3 has no answer`,
    );
    expect(refusalOf(file, (text) => `${text}4. Rome.\n`)).toBe(
      `content/${file}:11: this answers no question of its place`,
    );
    expect(refusalOf(file, (text) => text.replace(/^1\. .+$/m, '1. God did.'))).toBe(
      `content/${file}:8: the answer names no place`,
    );
    expect(refusalOf(file, (text) => text.replace('verse:luke-2-1|', 'verse:luke-2-99|'))).toBe(
      `content/${file}:10: a link leads to verse "luke-2-99", and there is none`,
    );
    expect(
      refusalOf(file, (text) =>
        text.replace('Rome conquered', 'brass is a hard metal, and Rome conquered'),
      ),
    ).toMatch(
      /^content\/lessons\/033\/look-back\.md:10: "Brass" is explained in the margin and again/,
    );
  });
});
