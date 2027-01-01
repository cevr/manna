/* oxlint-disable effect/noNodeBuiltinImport -- a law over the drawings themselves, which the compile knows only by the mark of their bytes: it reads the committed files. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';
import { Option, Schema } from 'effect';

import type { Block, Target, Tie } from '../content/schema.ts';
import { sizeIn } from '../content/screen.ts';
import { passagesOf } from './blocks.ts';
import { BOOKS } from './books.ts';
import { content, textOf } from './fixtures.ts';
import { chapters, lessons, ofTag, site } from './garden-fixtures.ts';
import { isGlossed, letterOf } from './letters.ts';
import { targetsOf, wordsOf } from './links.ts';
import { retold } from './once.ts';
import { CONTENT } from './read-content.ts';
import { linesOf } from './source.ts';
import { WRITTEN } from './written-fixtures.ts';
import { placeOf } from './years.ts';

/** What a teacher's key says where its lesson leaves the years out. */
const NO_DATES = 'We give the learner no dates in this lesson';

const notes = ofTag('Note');
const books = ofTag('Book');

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

  test('are counted back: a note lists everything that links to it, and nothing else', () => {
    for (const note of notes) {
      const from = pointing(`note:${note.id}`);
      const names = namesOf(note.linkedFrom);
      const linked = new Set([...from.lessons, ...from.written, ...from.notes, ...from.chapters]);
      expect(names.toSorted()).toEqual([...linked].toSorted());
    }
    const written = WRITTEN.filter((lesson) => lesson.notes.includes('babylon')).map(({ n }) => n);
    const planned = [28, 29, 32, 35, 38, 44, 140, 146, 150].filter(
      (each) => !WRITTEN.some(({ n }) => n === each),
    );
    const babylon = notes.find((note) => note.id === 'babylon');
    expect(namesOf(babylon?.linkedFrom ?? [])).toEqual([
      ...[...planned, ...written].toSorted((a, b) => a - b).map((n) => `lesson:${String(n)}`),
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
});

/** The blocks of a page under each of its headings, those before the first among them. */
const sectionsOf = (blocks: ReadonlyArray<Block>) => {
  const starts = [0, ...blocks.flatMap((block, at) => (block._tag === 'Heading' && at) || [])];
  return starts.map((start, at) => blocks.slice(start, starts[at + 1] ?? blocks.length));
};

describe('the margin’s marks', () => {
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
    expect(WRITTEN.map(({ n }) => ({ n, marks: count(`lesson ${String(n)}`) }))).toEqual(
      WRITTEN.map(({ n, marks }) => ({ n, marks })),
    );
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
});

describe('a written chapter, read down its headings and bold lines', () => {
  const sections = lessons
    .filter(({ text }) => text.length > 0)
    .flatMap(({ n, text }) =>
      sectionsOf(text.filter(({ _tag }) => _tag !== 'SayBack' && _tag !== 'LookBack'))
        .filter(([first]) => first?._tag === 'Heading' && first.id !== 'look-back')
        .map(([, ...blocks]) => ({ n, blocks })),
    );
  /** The lessons with a section that breaks a rule of the pattern. */
  const breaking = (
    isKept: (blocks: ReadonlyArray<Block>) => boolean,
    from: ReadonlyArray<{ readonly n: number; readonly blocks: ReadonlyArray<Block> }> = sections,
  ) => [...new Set(from.filter(({ blocks }) => !isKept(blocks)).map(({ n }) => n))];

  test('has the verses of each section, small, under its heading', () => {
    const hasVerses = ([verses]: ReadonlyArray<Block>) =>
      verses?._tag === 'Words' &&
      verses.runs
        .filter(({ text }) => text.trim() !== '')
        .every(
          ({ footnote, link }) => footnote === true && [link ?? []].flat()[0]?.kind === 'verse',
        );
    expect(breaking(hasVerses)).toEqual([]);
  });

  test('opens each section with one bold sentence, and has no other bold words in it', () => {
    const hasLead = ([, lead, ...rest]: ReadonlyArray<Block>) => {
      const [bold, ...after] = runsOf([lead ?? []].flat());
      return (
        bold?.stress === 'strong' &&
        /^[^.?!]+[.?!]$/.test(bold.text) &&
        [...after, ...runsOf(rest)].every(({ stress }) => stress !== 'strong')
      );
    };
    expect(breaking(hasLead)).toEqual([]);
  });

  describe('the end of its last section', () => {
    const last = sections.filter(({ n }, at) => sections[at + 1]?.n !== n);
    /** An appeal is marked as one: a paragraph of its own, one sentence, all of it in italics. */
    const isAppeal = (block: Block) =>
      block._tag === 'Words' &&
      block.runs.every(({ stress }) => stress === 'em') &&
      /^[^.?!]+[.?!]$/.test(wordsOf(block.runs));
    const hasAppeal = (blocks: ReadonlyArray<Block>) => {
      const [appeal, verse] = blocks.slice(-2);
      const [under] = blocks;
      return (
        [appeal ?? []].flat().some(isAppeal) &&
        verse?._tag === 'Quote' &&
        under?._tag === 'Words' &&
        wordsOf(under.runs).includes(verse.ref)
      );
    };
    const without = (change: (blocks: ReadonlyArray<Block>) => ReadonlyArray<Block>) =>
      breaking(
        hasAppeal,
        last.map(({ n, blocks }) => ({ n, blocks: change(blocks) })),
      );
    const all = last.map(({ n }) => n);

    test('is an appeal, marked as one, and the verse of it, quoted', () => {
      expect(breaking(hasAppeal, last)).toEqual([]);
    });

    test('is found wanting with the appeal taken out, or its mark', () => {
      expect(without((blocks) => blocks.filter((_, at) => at !== blocks.length - 2))).toEqual(all);
      expect(
        without((blocks) =>
          blocks.map((block) => {
            if (!isAppeal(block) || block._tag !== 'Words') return block;
            return { ...block, runs: [{ text: wordsOf(block.runs) }] };
          }),
        ),
      ).toEqual(all);
    });

    test('is found wanting with the verse taken out, or another verse in its place', () => {
      expect(without((blocks) => blocks.slice(0, -1))).toEqual(all);
      expect(
        without((blocks) =>
          blocks.map((block) => {
            if (block._tag !== 'Quote') return block;
            return { ...block, ref: 'Job 1:1' };
          }),
        ),
      ).toEqual(all);
    });
  });
});

describe('a drawing of a written lesson', () => {
  /** The widest a screen may be that is given the tall form, 30rem in `text.tsx`, in pixels. */
  const NARROW = 480;
  const drawings = lessons.flatMap(({ n, text }) =>
    text
      .filter((block) => block._tag === 'Picture')
      .map(({ address, narrow }) => ({ n, address, narrow })),
  );
  const acrossOf = (address: string) => {
    const file = site.pictures.get(address.replace('/course/', '')) ?? '';
    return Number(/viewBox="0 0 (\d+) /.exec(readFileSync(join(CONTENT, file), 'utf8'))?.[1]);
  };

  test('is served at an address that ends with its size, its tall form too', () => {
    const unsized = drawings
      .flatMap(({ address, narrow }) => [address, narrow ?? address])
      .filter((address) => Number(sizeIn(address).width) !== acrossOf(address));
    expect(unsized).toEqual([]);
  });

  test('wider than a phone has a tall form no wider than one', () => {
    const wide = drawings.filter(({ address }) => acrossOf(address) > NARROW);
    expect(
      WRITTEN.map(({ n }) => ({ n, wide: wide.filter((each) => each.n === n).length })),
    ).toEqual(WRITTEN.map(({ n, wide: due }) => ({ n, wide: due })));
    const without = wide.filter(({ address, narrow }) => acrossOf(narrow ?? address) > NARROW);
    expect(without).toEqual([]);
  });
});

describe('a lesson whose key says the learner is given no dates', () => {
  const YEAR = /\b\d+ ?B\.C\.|\bA\.D\. ?\d+/;
  const undated = [...content]
    .filter(([file, text]) => /^lessons\/.+\/key\.md$/.test(file) && text.includes(NO_DATES))
    .map(([file]) => file.slice(0, -'key.md'.length));

  test('has none in its forms or its drawings', () => {
    expect(undated.length).toBeGreaterThan(0);
    const dated = [...content]
      .filter(([file]) => /\.(?:md|svg)$/.test(file) && !/\/(?:key|sources)\.md$/.test(file))
      .filter(([file]) => undated.some((folder) => file.startsWith(folder)))
      .filter(([file]) => YEAR.test(readFileSync(join(CONTENT, file), 'utf8')))
      .map(([file]) => file);
    expect(dated).toEqual([]);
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
});

describe('Go deeper', () => {
  const written = lessons.filter((lesson) => lesson.text.length > 0);

  test('lists each source of a written lesson once, whatever its plan calls it', () => {
    const lists = written.map(({ deeper }) => deeper.map(({ to, where }) => to?.id ?? where));
    expect(lists).toEqual(WRITTEN.map(({ deeper }) => deeper.map(({ chapter }) => chapter)));
    expect(lists.filter((list) => new Set(list).size !== list.length)).toEqual([]);
  });

  test('leads on from every quote to its own paragraph of its chapter', () => {
    const ways = written.flatMap(({ deeper }) =>
      deeper.map(({ to, excerpt }) => ({ to: to?.kind, at: excerpt?.at })),
    );
    expect(ways).toEqual(
      WRITTEN.flatMap(({ deeper }) =>
        deeper.map(({ at }) => ({
          to: Option.fromUndefinedOr(at).pipe(
            Option.map(() => 'chapter' as const),
            Option.getOrUndefined,
          ),
          at,
        })),
      ),
    );
  });

  test('has no way on only to a book the library does not hold', () => {
    const held = BOOKS.filter(({ id }) => books.some((book) => book.id === id));
    const unread = WRITTEN.flatMap(({ deeper }) =>
      deeper.filter(({ at }) => Option.isNone(Option.fromUndefinedOr(at))),
    );
    expect(held.length).toBeGreaterThan(0);
    expect(
      unread.filter(({ chapter }) =>
        held.some(({ id, code }) => chapter.startsWith(`${code} `) || chapter.startsWith(`${id}-`)),
      ),
    ).toEqual([]);
  });
});

describe('the years drawn to scale', () => {
  const { years } = site.front;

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

/** The Father or the Son, named. */
const GOD = /\b(?:God|Father|Ancient of days|Jesus|Christ|Son of (?:man|God)|fourth man)\b/i;
/** What only a figure has or does. */
const FIGURE =
  /\b(?:faces?|beard(?:ed)?|hair(?:ed)?|robed?|robes|his hands?|feet|kneels|sits|seated|stands bound|in shining white)\b/i;

/**
 * No picture shows the Father or the Son as a figure, only as a form of light or far off. The test
 * reads what the lesson says its pictures show: a sentence that names Him, with no quoted words.
 */
const figuresIn = (said: string) =>
  said
    .replace(/“[^”]*”|"[^"]*"/g, '')
    .split(/(?<=[.!?;])\s/)
    .filter((sentence) => GOD.test(sentence) && FIGURE.test(sentence));

const recordOf = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Struct({ picture: Schema.Struct({ alt: Schema.String, caption: Schema.String }) }),
  ),
);

describe('no picture shows the Father or the Son as a figure', () => {
  test.each(WRITTEN.map(({ n }) => String(n).padStart(3, '0')))(
    'by the words of lesson %s',
    (n) => {
      const { picture } = recordOf(textOf(`garden/lessons/${n}.json`));
      const forms = ['chapter', 'guide', 'key', 'outline-study', 'deck'].map((form) =>
        textOf(`lessons/${n}/${form}.md`),
      );
      const shown = forms.flatMap((text) =>
        [...text.matchAll(/^- \*\*Picture:\*\* (.+)$|!\[([^\]]*)\]/gm)].map(
          ([, painted, drawn]) => painted ?? drawn ?? '',
        ),
      );
      expect(shown.length).toBeGreaterThan(0);
      expect([picture.alt, picture.caption, ...shown].flatMap(figuresIn)).toEqual([]);
    },
  );
});
