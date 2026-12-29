/**
 * Holds one book's questions to the Written law and the Copy law, and says where each chapter stands:
 * `bun run questions <book> [chapter]`, or every book with no words after it. It fails where a
 * question breaks a law. A chapter named is held as if it were
 * marked written.
 */
import * as BunRuntime from '@effect/platform-bun/BunRuntime';
import * as BunServices from '@effect/platform-bun/BunServices';
import { Console, Effect, Option, Schema } from 'effect';
import { Argument, Command } from 'effect/cli';

import { pagesRead, tellsIn } from '../src/compile/copy.ts';
import { type Judged, readQuestions } from '../src/compile/questions-law.ts';
import { readContent } from '../src/compile/read-content.ts';
import { questionsOf } from '../src/content/questions.ts';
import { BookId } from '../src/content/schema.ts';

class QuestionsBreakTheirLaws extends Schema.TaggedError<QuestionsBreakTheirLaws>()(
  'QuestionsBreakTheirLaws',
  { faults: Schema.Int },
) {}

const lineOf = ({ asked, book, class: name, due, n, written }: Judged) =>
  `${book} ${String(n)} ${name}: ${['to write', 'written'][Number(written)] ?? ''}, ${String(asked)} of about ${String(due)} questions`;

const check = Command.make(
  'questions',
  {
    book: Argument.Literals('book', BookId.literals).pipe(Argument.optional),
    chapter: Argument.Int('chapter').pipe(Argument.optional),
  },
  Effect.fn('questions.check')(function* ({ book, chapter }) {
    const isOurs = (file: string) =>
      Option.match(book, {
        onNone: () => true,
        onSome: (id) => file.startsWith(`books/${id}/`) || file.startsWith(questionsOf.folder(id)),
      });
    const content = readContent(isOurs);
    const { chapters, faults } = yield* readQuestions(content, { book, chapter });
    const tells = pagesRead(
      new Map([...content].filter(([file]) => /^\w+-questions\//.test(file) && isOurs(file))),
    ).flatMap(tellsIn);
    const broken = [
      ...faults,
      ...tells.map(({ line, name, words }) => ({ at: line, says: `${name}: ${words}` })),
    ].map(({ at, says }) => `content/${at.file}:${String(at.line)}: ${says}`);
    yield* Effect.forEach(chapters, (each) => Console.log(lineOf(each)));
    const sum = (count: (each: Judged) => number) =>
      String(chapters.reduce((total, each) => total + count(each), 0));
    yield* Console.log(
      `${sum(({ written }) => Number(written))} of ${String(chapters.length)} chapters written, ${sum(({ asked }) => asked)} of about ${sum(({ due }) => due)} questions`,
    );
    yield* Effect.forEach(broken, (fault) => Console.log(`FAIL ${fault}`));
    if (broken.length > 0) return yield* QuestionsBreakTheirLaws.make({ faults: broken.length });
    yield* Console.log('the questions keep their laws');
  }),
);

BunRuntime.runMain(Command.run(check, { version: '1' }).pipe(Effect.provide(BunServices.layer)));
