import { useAtomValue } from '@manna/atom-solid';
import { Show } from '@solidjs/web';
import { Option } from 'effect';
import { For, untrack } from 'solid-js';

import type { ChapterRef, ReadChapter } from '../content/schema.ts';
import { idsOf, keptMarks, tallyOf } from './marks.ts';
import { Link } from './go.ts';
import { Name } from './row.tsx';
import { Article, Piece, Step, Ties } from './text.tsx';
import { to } from './url.ts';

/** The way into a chapter's study, with how the reader stands in it if he has begun. */
const Invitation = (props: { readonly chapter: ReadChapter }) => {
  const chapter = untrack(() => props.chapter);
  const ids = idsOf(chapter);
  const kept = keptMarks(chapter);
  const marks = useAtomValue(() => kept);
  const tally = () => tallyOf(ids, marks());
  return (
    <section class="end invite">
      <h2>How much of this chapter can you remember?</h2>
      <p>
        Read a passage again, cover it, and answer from memory. Then uncover it and see if you were
        right.{' '}
        <Show
          when={tally().left < ids.length}
          fallback={`There are ${String(ids.length)} questions.`}
        >
          So far you have found {tally().found} of {ids.length} answers.
        </Show>
      </p>
      <Link class="on" href={to.study(chapter.book.id, chapter.n)}>
        <Show when={tally().left < ids.length} fallback="Study this chapter">
          Go on with the study
        </Show>
      </Link>
    </section>
  );
};

/** A chapter of an old book, whole, and under it the way into its study where its questions have their places. */
export const ChapterPage = (props: { readonly chapter: ReadChapter }) => {
  const chapter = untrack(() => props.chapter);
  const step = (says: string, at: Option.Option<ChapterRef>) => (
    <Step
      says={says}
      to={Option.map(at, ({ n, printed, title }) => ({
        href: to.chapter(chapter.book.id, n),
        text: `${String(printed)}. ${title}`,
      }))}
    />
  );
  return (
    <Article>
      <p class="kicker">
        <Link href={to.book(chapter.book.id)}>{chapter.book.title}</Link>, by {chapter.book.author}
        <Show when={chapter.section !== ''}> · {chapter.section}</Show> · Chapter {chapter.printed}
      </p>
      <h1>
        <Name runs={chapter.heading} />
      </h1>
      <Show when={chapter.supplied}>
        <p class="fine">
          The heading of this chapter is missing from our copy. We took its title from the book’s
          own list of questions.
        </p>
      </Show>
      <For each={chapter.text}>{(block) => <Piece block={block} opens={chapter.opens} />}</For>
      <Show when={chapter.passages.length > 0}>
        <Invitation chapter={chapter} />
      </Show>
      <Ties title="Linked from" ties={chapter.linkedFrom} />
      <nav class="step" aria-label="Chapters">
        {step('Before this', chapter.before)}
        {step('After this', chapter.after)}
      </nav>
    </Article>
  );
};
