import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';

import type { Block, SiteFile } from '../content/schema.ts';
import { passagesOf } from './blocks.ts';
import { CHAPTERS, content, textOf } from './fixtures.ts';
import { compileGarden } from './garden.ts';
import { linesOf } from './source.ts';
import { retold } from './once.ts';

const NOTE = 'garden/notes/babylon.md';
const TYPES = 'garden/types/babylon.jsonl';

type Note = Extract<SiteFile, { readonly _tag: 'Note' }>;

const garden = Effect.runSync(compileGarden(content, CHAPTERS));
const notes = [...garden.files.values()].filter((file): file is Note => file._tag === 'Note');
const text = notes.find(({ id }) => id === 'babylon')?.text ?? [];
const opens = notes.find(({ id }) => id === 'babylon')?.opens.verses ?? {};
const blocksOf = <K extends Block['_tag']>(tag: K) =>
  text.filter((block): block is Extract<Block, { readonly _tag: K }> => block._tag === tag);

const refusalOf = (file: string, from: string, to: string) => {
  expect(textOf(file)).toContain(from);
  return Effect.runSync(
    compileGarden(new Map([...content, [file, textOf(file).replace(from, to)]]), CHAPTERS).pipe(
      Effect.match({ onFailure: (problem) => problem.message, onSuccess: () => '' }),
    ),
  );
};

describe('a full note', () => {
  test('has what it was, its name, what it stands for, its types and its lessons, in that order', () => {
    expect(blocksOf('Heading').map((block) => block.text)).toEqual([
      'What it was',
      'What the name means',
      'What it stands for',
      'Type and antitype',
      'Where it is taught',
    ]);
    expect(blocksOf('Slot').map(({ kind }) => kind)).toEqual([
      'painting',
      'map',
      'photograph',
      'photograph',
    ]);
  });

  test('is refused with a section missing, out of its order, or with no place for a picture', () => {
    expect(refusalOf(NOTE, '## What the name means', '## The name')).toMatch(
      /^content\/garden\/notes\/babylon\.md:\d+: a full note has the sections What it was, What the name means, /,
    );
    expect(refusalOf(NOTE, '(slot)', '(city.jpg)')).toContain('there is no picture "city.jpg"');
    expect(refusalOf(NOTE, '![map: ', '![chart: ')).toContain('"chart" is no kind of picture');
  });

  test('and a short one leave no mark of a link in their words', () => {
    const blocks = notes.flatMap((note) => [...note.text, ...note.neighbours]);
    const marked = [
      ...blocks
        .flatMap((block) => (block._tag === 'Named' && block.rows) || [])
        .map(({ name }) => name),
      ...blocks.flatMap(passagesOf).flatMap((runs) => runs.map((run) => run.text)),
    ];
    expect(marked.length).toBeGreaterThan(100);
    expect(marked.filter((words) => /\[\[|\]\]|[{}]/.test(words))).toEqual([]);
  });

  test('names a lesson only by a link to it', () => {
    const bare = [...content]
      .filter(([file]) => file.startsWith('garden/notes/'))
      .flatMap(([file, words]) => linesOf(file, words.replace(/\[\[[^\]]*\]\]/g, '')))
      .filter((line) => /\blessons? \d/i.test(line.text));
    expect(bare).toEqual([]);
    expect(refusalOf(NOTE, '[[lesson:140|', '[[lesson:192|')).toContain('lesson "192"');
  });

  test('explains no word in a sentence that its margin explains', () => {
    const told = [...content]
      .filter(([file]) => file.startsWith('garden/notes/'))
      .flatMap(([file, words]) => retold(linesOf(file, words)));
    expect(told).toEqual([]);
  });
});

describe('a quotation in a note', () => {
  test('is refused with two of its words changed, in an old book or in a verse', () => {
    expect(refusalOf(NOTE, 'the same call was given', 'the very call was made')).toMatch(
      /^content\/garden\/notes\/babylon\.md:\d+: these words are not at SSP 311\.2: To the Jews in Babylon, the very call was made$/,
    );
    expect(refusalOf(NOTE, 'My people, go ye out', 'My children, come ye out')).toMatch(
      /: these words are not at .*Jeremiah 51:45.*: My children, come ye out/,
    );
    expect(
      refusalOf(NOTE, '> "Come out of her, my people', '> "Go out of her, my children'),
    ).toMatch(/: these words are not at Revelation 18:4: Go out of her, my children/);
  });

  test('is refused with no reference, at one that is no paragraph, under a verse it does not name, or left open', () => {
    expect(refusalOf(NOTE, ' {Stephen Haskell, SSP 311.2}', '')).toContain(
      'a quotation stands with no reference: To the Jews in Babylon',
    );
    expect(refusalOf(NOTE, 'SSP 311.2}', 'SSP 311.9}')).toContain(
      'SSP 311.9 is no paragraph of the books that are here',
    );
    expect(refusalOf(NOTE, '|Jeremiah 51:45]]', '|Jeremiah 51:44]]')).toContain(
      'this names Jeremiah 51:45 as "Jeremiah 51:44"',
    );
    expect(refusalOf(NOTE, 'call was given"', 'call was given')).toContain(
      'a quotation is not closed',
    );
  });

  test('of the Bible is the King James text: the verses kept for the notes are those of the record', () => {
    const chapters = new Map(
      textOf('books/verses.jsonl')
        .split('\n')
        .map((line) => [/^\{"id":"([^"]+)"/.exec(line)?.[1] ?? '', line.replaceAll("'", '’')]),
    );
    const differ = Object.entries(opens).filter(([id, opened]) => {
      const chapter = chapters.get(/^(.+?-\d+)-/.exec(id)?.[1] ?? '') ?? '';
      return opened.verses.some(
        (verse) => !chapter.includes(`{"n":${String(verse.n)},"text":"${verse.text}`),
      );
    });
    expect(Object.keys(opens).length).toBeGreaterThan(30);
    expect(differ.map(([id]) => id)).toEqual([]);
  });
});

describe('a table of types', () => {
  const [table] = blocksOf('Types');

  test('stands in its section, a verse the page carries in every cell', () => {
    const above = text.slice(
      0,
      text.findIndex((block) => block._tag === 'Types'),
    );
    expect(above.findLast((block) => block._tag === 'Heading')?.text).toBe('Type and antitype');
    expect(table?.head).toEqual({ type: 'Babylon of old', antitype: 'Babylon of Revelation' });
    expect(table?.rows.length).toBeGreaterThan(7);
    const bare = (table?.rows ?? []).filter(({ typeVerses, antitypeVerses }) =>
      [typeVerses, antitypeVerses].some((cell) => {
        const ids = cell.flatMap(({ link }) => link ?? []).map(({ id }) => id);
        return ids.length === 0 || ids.some((id) => !Object.hasOwn(opens, id));
      }),
    );
    expect(bare).toEqual([]);
  });

  test('is refused where a verse is not here, a cell has none, no source is its writer’s, or its sentence is changed', () => {
    expect(refusalOf(TYPES, '"Isaiah 47:8"', '"Isaiah 99:8"')).toMatch(
      /^content\/garden\/types\/babylon\.jsonl:\d+: there is no verse "Isaiah 99:8" here$/,
    );
    expect(refusalOf(TYPES, '["Isaiah 47:8"]', '[]')).toContain(
      'a type and its antitype each need',
    );
    expect(refusalOf(TYPES, '"said":"Stephen Haskell"', '"said":"Uriah Smith"')).toContain(
      'no source of this row is by Uriah Smith',
    );
    expect(refusalOf(TYPES, 'the queen of the earth', 'the lady of the world')).toMatch(
      /: these words are not at SSP 301\.3: /,
    );
  });

  test('takes a row in the register’s own shape, its other fields unread', () => {
    const line =
      '{"id":"x","kind":"city","type":"The gate","antitype":"The end","typeVerses":["Jeremiah 51:58"],"antitypeVerses":["Revelation 18:8"],"said":"the Bible","sources":[]}';
    const files = Effect.runSync(
      compileGarden(new Map([...content, [TYPES, `${textOf(TYPES)}${line}\n`]]), CHAPTERS),
    ).files;
    const rows = [...files.values()].flatMap((file) => {
      if (file._tag !== 'Note' || file.id !== 'babylon') return [];
      return file.text.flatMap((block) => (block._tag === 'Types' && block.rows) || []);
    });
    expect(rows.length).toBe((table?.rows.length ?? 0) + 1);
    expect(rows.at(-1)?.said).toBe('the Bible');
  });
});
