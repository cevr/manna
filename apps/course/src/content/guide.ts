/**
 * A source book's study guide, a chapter at a time: two Markdown files under `content/guides/`, the
 * learner's sheet and the teacher's key, kept apart so that the sheet can be handed out alone.
 */
import { Schema } from 'effect';

import { BookId } from './schema.ts';

/** The two forms a chapter's guide has: what the learner holds, and what the teacher holds. */
export const GuideForm = Schema.Literals(['guide', 'key']);
export type GuideForm = typeof GuideForm.Type;

/** What the lines between the first two rules of a guide or a key say of it. */
export const GuideHead = Schema.Struct({
  title: Schema.String,
  course: Schema.Literal('prophecy'),
  book: BookId,
  chapter: Schema.FiniteFromString.check(Schema.isInt()),
  form: GuideForm,
});
export type GuideHead = typeof GuideHead.Type;

/** The seven parts of a learner's sheet, in their order (`course.md`, section 3), its questions by the name the book's guide gives them. */
export const guideParts = (questions: string) =>
  [
    'The chapter in three sentences',
    'Words explained',
    'Verses at hand',
    questions,
    'Three plain questions',
    'The picture',
    'Where it goes',
  ] as const;

/** Where a chapter's guide or key is, under `content/`. */
export const guideFile = (book: BookId, chapter: number, form: GuideForm) =>
  `guides/${book}/${String(chapter).padStart(2, '0')}/${form}.md`;
